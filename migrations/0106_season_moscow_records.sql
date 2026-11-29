-- Owner's season settings, 30 November 2026: both rating pools reset on
-- 1 December at 00:00 Moscow (30 November 21:00 UTC), with three placement games
-- and separate new-season wins/losses. Keep every historical match and all-time
-- counters. This migration schedules the boundary; it does not reset early.
UPDATE mmr_seasons SET starts_at='2026-11-30 21:00:00' WHERE id=1;
ALTER TABLE players ADD COLUMN mmr_season_wins INTEGER NOT NULL DEFAULT 0 CHECK(mmr_season_wins>=0);
ALTER TABLE players ADD COLUMN mmr_season_losses INTEGER NOT NULL DEFAULT 0 CHECK(mmr_season_losses>=0);
ALTER TABLE players ADD COLUMN w3c_season_wins INTEGER NOT NULL DEFAULT 0 CHECK(w3c_season_wins>=0);
ALTER TABLE players ADD COLUMN w3c_season_losses INTEGER NOT NULL DEFAULT 0 CHECK(w3c_season_losses>=0);
UPDATE export_revision SET revision=revision+1 WHERE id=1;

-- Freeze the season's visible record in the packet sent to the host, alongside
-- the existing pregame rating snapshot. All-time counters remain untouched.
DROP TRIGGER capture_mmr_roster;
CREATE TRIGGER capture_mmr_roster AFTER INSERT ON match_players BEGIN
  INSERT INTO mmr_rosters SELECT NEW.match_id,p.id,
    CASE WHEN COALESCE(m.mmr_pool,'ladder')='w3c' THEN p.w3c_mmr ELSE p.mmr END,
    CASE WHEN COALESCE(m.mmr_pool,'ladder')='w3c' THEN p.w3c_mmr_sigma ELSE p.mmr_sigma END,
    CASE WHEN COALESCE(m.mmr_pool,'ladder')='w3c' THEN p.w3c_mmr_games ELSE p.mmr_games END,
    CASE WHEN COALESCE(m.mmr_pool,'ladder')='w3c' THEN
      CASE WHEN p.w3c_mmr_season>0 THEN p.w3c_season_wins ELSE p.w3c_wins END
      ELSE CASE WHEN p.mmr_season>0 THEN p.mmr_season_wins ELSE p.wins-p.w3c_wins END END,
    CASE WHEN COALESCE(m.mmr_pool,'ladder')='w3c' THEN
      CASE WHEN p.w3c_mmr_season>0 THEN p.w3c_season_losses ELSE p.w3c_losses END
      ELSE CASE WHEN p.mmr_season>0 THEN p.mmr_season_losses ELSE p.losses-p.w3c_losses END END,
    CASE WHEN COALESCE(m.mmr_pool,'ladder')='w3c' THEN
      CASE WHEN p.w3c_mmr_games>=3 THEN 1+(SELECT COUNT(*) FROM players q WHERE q.w3c_mmr_games>=3 AND q.w3c_mmr>p.w3c_mmr) END
      ELSE CASE WHEN p.mmr_games>=3 THEN 1+(SELECT COUNT(*) FROM players q WHERE q.mmr_games>=3 AND q.mmr>p.mmr) END
    END,(SELECT initial FROM mmr_policy WHERE id=1)
    FROM players p LEFT JOIN matches m ON m.id=NEW.match_id WHERE p.id=NEW.player_id;
END;

DROP TRIGGER apply_mmr_settlement;
CREATE TRIGGER apply_mmr_settlement AFTER INSERT ON mmr_settlements BEGIN
  SELECT CASE WHEN NEW.model<>(SELECT model FROM mmr_policy WHERE id=1)
    THEN RAISE(ABORT,'stale_mmr_policy') END;
  SELECT CASE WHEN NOT EXISTS(SELECT 1 FROM matches WHERE id=NEW.match_id AND ranked=1 AND status='validated')
    OR (SELECT COUNT(DISTINCT mp.player_id) FROM json_each(NEW.updates) j
      JOIN match_players mp ON mp.match_id=NEW.match_id AND mp.player_id=json_extract(j.value,'$.id'))<>4
    THEN RAISE(ABORT,'invalid_mmr_settlement_roster') END;
  SELECT CASE WHEN NEW.model='winner-pool-v2' AND (
    (SELECT COUNT(*) FROM json_each(NEW.updates) WHERE json_type(value,'$.delta_milli')='integer')<>4
    OR (SELECT SUM(json_extract(value,'$.delta_milli')) FROM json_each(NEW.updates))<>0
    OR (SELECT COUNT(*) FROM json_each(NEW.updates) j JOIN reports r
      ON r.match_id=NEW.match_id AND r.player_id=json_extract(j.value,'$.id')
      WHERE (r.result='WIN' AND json_extract(j.value,'$.delta_milli')>0)
         OR (r.result='LOSS' AND json_extract(j.value,'$.delta_milli')<0))<>4
    OR (SELECT COUNT(DISTINCT json_extract(value,'$.delta_milli')) FROM json_each(NEW.updates)
      WHERE json_extract(value,'$.delta_milli')<0)<>1
    OR (SELECT COUNT(*) FROM json_each(NEW.updates) WHERE json_extract(value,'$.delta_milli')<0)<>3
    OR EXISTS(SELECT 1 FROM json_each(NEW.updates)
      WHERE json_extract(value,'$.factor') IS NOT 1 OR json_extract(value,'$.probability') IS NOT NULL)
  ) THEN RAISE(ABORT,'invalid_common_mmr_stake') END;
  SELECT CASE WHEN NEW.model='winner-pair-v3' AND (
    (SELECT COUNT(*) FROM json_each(NEW.updates) WHERE json_type(value,'$.delta_milli')='integer'
      AND ABS(json_extract(value,'$.delta_milli')) BETWEEN 1 AND 144000)<>4
    OR (SELECT COUNT(*) FROM json_each(NEW.updates) j JOIN reports r
      ON r.match_id=NEW.match_id AND r.player_id=json_extract(j.value,'$.id')
      WHERE (r.result='WIN' AND json_extract(j.value,'$.delta_milli')>0)
         OR (r.result='LOSS' AND json_extract(j.value,'$.delta_milli')<0))<>4
    OR EXISTS(SELECT 1 FROM json_each(NEW.updates)
      WHERE json_extract(value,'$.factor') IS NOT 1 OR json_extract(value,'$.probability') IS NOT NULL)
  ) THEN RAISE(ABORT,'invalid_pair_mmr_stake') END;
  INSERT INTO mmr_events
    SELECT NEW.match_id,p.id,s.mmr,
      CASE WHEN NEW.model IN ('winner-pool-v2','winner-pair-v3') THEN
        (ROUND(s.mmr*1000)+json_extract(j.value,'$.delta_milli'))/1000.0
        ELSE s.mmr+json_extract(j.value,'$.delta') END,
      s.sigma,MAX(40.0,s.sigma*json_extract(j.value,'$.factor')),
      s.games,json_extract(j.value,'$.probability'),json_extract(j.value,'$.delta_milli')
    FROM json_each(NEW.updates) j JOIN players p ON p.id=json_extract(j.value,'$.id')
    JOIN (SELECT x.id,
        CASE WHEN x.fresh THEN (SELECT initial FROM mmr_policy WHERE id=1) ELSE x.mmr END AS mmr,
        CASE WHEN x.fresh THEN 80 ELSE x.sigma END AS sigma,
        CASE WHEN x.fresh THEN 0 ELSE x.games END AS games
      FROM (SELECT q.id,
          CASE m.mmr_pool WHEN 'w3c' THEN q.w3c_mmr ELSE q.mmr END AS mmr,
          CASE m.mmr_pool WHEN 'w3c' THEN q.w3c_mmr_sigma ELSE q.mmr_sigma END AS sigma,
          CASE m.mmr_pool WHEN 'w3c' THEN q.w3c_mmr_games ELSE q.mmr_games END AS games,
          CASE m.mmr_pool WHEN 'w3c' THEN q.w3c_mmr_season ELSE q.mmr_season END<(SELECT season FROM mmr_match_season WHERE match_id=NEW.match_id) AS fresh
        FROM players q JOIN matches m ON m.id=NEW.match_id) x) s ON s.id=p.id;
  SELECT CASE WHEN (SELECT COUNT(*) FROM mmr_events WHERE match_id=NEW.match_id)<>4
    THEN RAISE(ABORT,'incomplete_mmr_settlement') END;
  UPDATE players SET
    mmr=(SELECT mmr_after FROM mmr_events WHERE match_id=NEW.match_id AND player_id=players.id),
    mmr_sigma=(SELECT sigma_after FROM mmr_events WHERE match_id=NEW.match_id AND player_id=players.id),
    mmr_games=CASE WHEN mmr_season<(SELECT season FROM mmr_match_season WHERE match_id=NEW.match_id) THEN 0 ELSE mmr_games END+1,
    mmr_season_wins=CASE WHEN mmr_season<(SELECT season FROM mmr_match_season WHERE match_id=NEW.match_id) THEN 0 ELSE mmr_season_wins END+(SELECT result='WIN' FROM reports WHERE match_id=NEW.match_id AND player_id=players.id),
    mmr_season_losses=CASE WHEN mmr_season<(SELECT season FROM mmr_match_season WHERE match_id=NEW.match_id) THEN 0 ELSE mmr_season_losses END+(SELECT result='LOSS' FROM reports WHERE match_id=NEW.match_id AND player_id=players.id),
    mmr_season=MAX(mmr_season,(SELECT season FROM mmr_match_season WHERE match_id=NEW.match_id))
    WHERE id IN (SELECT player_id FROM mmr_events WHERE match_id=NEW.match_id)
      AND (SELECT mmr_pool FROM matches WHERE id=NEW.match_id)='ladder' AND mmr_season<=(SELECT season FROM mmr_match_season WHERE match_id=NEW.match_id);
  UPDATE players SET
    w3c_mmr=(SELECT mmr_after FROM mmr_events WHERE match_id=NEW.match_id AND player_id=players.id),
    w3c_mmr_sigma=(SELECT sigma_after FROM mmr_events WHERE match_id=NEW.match_id AND player_id=players.id),
    w3c_mmr_games=CASE WHEN w3c_mmr_season<(SELECT season FROM mmr_match_season WHERE match_id=NEW.match_id) THEN 0 ELSE w3c_mmr_games END+1,
    w3c_season_wins=CASE WHEN w3c_mmr_season<(SELECT season FROM mmr_match_season WHERE match_id=NEW.match_id) THEN 0 ELSE w3c_season_wins END+(SELECT result='WIN' FROM reports WHERE match_id=NEW.match_id AND player_id=players.id),
    w3c_season_losses=CASE WHEN w3c_mmr_season<(SELECT season FROM mmr_match_season WHERE match_id=NEW.match_id) THEN 0 ELSE w3c_season_losses END+(SELECT result='LOSS' FROM reports WHERE match_id=NEW.match_id AND player_id=players.id),
    w3c_mmr_season=MAX(w3c_mmr_season,(SELECT season FROM mmr_match_season WHERE match_id=NEW.match_id))
    WHERE id IN (SELECT player_id FROM mmr_events WHERE match_id=NEW.match_id)
      AND (SELECT mmr_pool FROM matches WHERE id=NEW.match_id)='w3c' AND w3c_mmr_season<=(SELECT season FROM mmr_match_season WHERE match_id=NEW.match_id);
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;

-- 0076's rebuild, which also puts every player back into season 0 before the
-- replay: the settlements it inserts then reset them season by season.
DROP TRIGGER apply_ranking_rebuild;
CREATE TRIGGER apply_ranking_rebuild AFTER INSERT ON ranking_rebuilds BEGIN
  SELECT CASE WHEN NEW.baseline_revision<>(SELECT revision FROM export_revision WHERE id=1)
    OR json_extract(NEW.plan,'$.previous_settlements')<>(SELECT COUNT(*) FROM mmr_settlements)
    OR json_extract(NEW.plan,'$.model') IS NOT (SELECT model FROM mmr_policy WHERE id=1)
    THEN RAISE(ABORT,'stale_ranking_rebuild') END;
  INSERT INTO historical_result_recoveries(match_id,winner_slot,method,rebuild_id)
    SELECT json_extract(value,'$[0]'),json_extract(value,'$[1]'),'three_confirmed_losses',NEW.id
    FROM json_each(NEW.plan,'$.recoveries');
  SELECT CASE WHEN EXISTS(
    SELECT 1 FROM json_each(NEW.plan,'$.settlements') m WHERE
      json_array_length(m.value,'$[1]')<>4 OR
      (SELECT COUNT(DISTINCT json_extract(p.value,'$[0]'))
       FROM json_each(m.value,'$[1]') p JOIN match_players mp
         ON mp.match_id=json_extract(m.value,'$[0]') AND mp.player_id=json_extract(p.value,'$[0]'))<>4
  ) THEN RAISE(ABORT,'invalid_rebuild_roster') END;
  DELETE FROM mmr_events;
  DELETE FROM mmr_settlements;
  UPDATE players SET mmr=(SELECT initial FROM mmr_policy WHERE id=1),mmr_sigma=80,mmr_games=0,
    w3c_mmr=(SELECT initial FROM mmr_policy WHERE id=1),w3c_mmr_sigma=80,w3c_mmr_games=0,
    mmr_season=0,w3c_mmr_season=0,mmr_season_wins=0,mmr_season_losses=0,w3c_season_wins=0,w3c_season_losses=0;
  INSERT INTO mmr_settlements(match_id,model,source,updates)
    SELECT json_extract(m.value,'$[0]'),(SELECT model FROM mmr_policy WHERE id=1),'historical_replay',
      (SELECT json_group_array(json_object('id',json_extract(p.value,'$[0]'),
        'delta',json_extract(p.value,'$[1]'),'factor',json_extract(p.value,'$[2]'),
        'probability',json_extract(p.value,'$[3]'),'delta_milli',json_extract(p.value,'$[4]')))
       FROM json_each(m.value,'$[1]') p)
    FROM json_each(NEW.plan,'$.settlements') m ORDER BY CAST(m.key AS INTEGER);
  SELECT CASE WHEN (SELECT COUNT(*) FROM mmr_settlements)<>
    (SELECT COUNT(*) FROM matches WHERE ranked=1 AND status='validated'
      AND id NOT IN (SELECT match_id FROM unrated_matches))
    OR EXISTS(SELECT 1 FROM mmr_settlements s JOIN matches m ON m.id=s.match_id
      WHERE m.ranked<>1 OR m.status<>'validated' OR m.id IN (SELECT match_id FROM unrated_matches))
    OR (SELECT COUNT(*) FROM mmr_events)<>4*(SELECT COUNT(*) FROM mmr_settlements)
    THEN RAISE(ABORT,'incomplete_ranking_rebuild') END;
  -- Those with no game in the season the worker has started (mmr_season_state) start it reset.
  UPDATE players SET mmr=(SELECT initial FROM mmr_policy WHERE id=1),mmr_sigma=80,mmr_games=0,mmr_season_wins=0,mmr_season_losses=0,mmr_season=(SELECT season FROM mmr_season_state WHERE id=1)
    WHERE mmr_season<(SELECT season FROM mmr_season_state WHERE id=1);
  UPDATE players SET w3c_mmr=(SELECT initial FROM mmr_policy WHERE id=1),w3c_mmr_sigma=80,w3c_mmr_games=0,w3c_season_wins=0,w3c_season_losses=0,w3c_mmr_season=(SELECT season FROM mmr_season_state WHERE id=1)
    WHERE w3c_mmr_season<(SELECT season FROM mmr_season_state WHERE id=1);
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
