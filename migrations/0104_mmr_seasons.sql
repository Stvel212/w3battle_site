-- Rating seasons. Season 0 is all history before the first reset; each row of
-- mmr_seasons starts a season at its moment (UTC, 'YYYY-MM-DD HH:MM:SS'). At that
-- moment every rating of both pools goes back to the initial one, and a player's
-- first games of the season are placement games again. src/seasons.js holds the
-- same list for the pages and the replay.
--
-- A game belongs to the season its validation (matches.finalized_at) falls in:
-- the order games settle and replay in. A player's rating is reset by the first
-- game of a newer season they settle (in the settlement trigger below), so a
-- rebuild, which replays every game, gives the same ratings; the worker resets
-- those who have not played yet once the season starts (src/mmr-season.js).
CREATE TABLE mmr_seasons (
  id INTEGER PRIMARY KEY CHECK(id>=1),
  starts_at TEXT NOT NULL UNIQUE
    -- 'YYYY-MM-DD HH:MM:SS', as datetime() writes it (D1 refuses a long GLOB pattern).
    CHECK(length(starts_at)=19 AND datetime(starts_at) IS starts_at)
);
INSERT INTO mmr_seasons(id,starts_at) VALUES(1,'2026-12-01 00:00:00');

-- The season each pool's rating of a player stands in.
ALTER TABLE players ADD COLUMN mmr_season INTEGER NOT NULL DEFAULT 0;
ALTER TABLE players ADD COLUMN w3c_mmr_season INTEGER NOT NULL DEFAULT 0;

-- The last season the worker reset everyone for: one row, read each minute.
CREATE TABLE mmr_season_state (id INTEGER PRIMARY KEY CHECK(id=1), season INTEGER NOT NULL);
INSERT INTO mmr_season_state(id,season) VALUES(1,0);

-- A match's season by its validation moment.
CREATE VIEW mmr_match_season AS
  SELECT m.id AS match_id,(SELECT COUNT(*) FROM mmr_seasons s
    WHERE s.starts_at<=replace(substr(m.finalized_at,1,19),'T',' ')) AS season
  FROM matches m;

-- The checks of 0078 unchanged. A player whose rating stands in an older season
-- than the match's starts it from the initial rating, sigma 80 and no games.
-- A game of an older season settled after the player's rating moved on (a result
-- recovered later with its own past moment, src/corroborated-results.js) is recorded,
-- and counts for its own season's table, but leaves the newer season's rating as it
-- is: a rebuild replays it in its season, before the reset.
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
    mmr_season=MAX(mmr_season,(SELECT season FROM mmr_match_season WHERE match_id=NEW.match_id))
    WHERE id IN (SELECT player_id FROM mmr_events WHERE match_id=NEW.match_id)
      AND (SELECT mmr_pool FROM matches WHERE id=NEW.match_id)='ladder' AND mmr_season<=(SELECT season FROM mmr_match_season WHERE match_id=NEW.match_id);
  UPDATE players SET
    w3c_mmr=(SELECT mmr_after FROM mmr_events WHERE match_id=NEW.match_id AND player_id=players.id),
    w3c_mmr_sigma=(SELECT sigma_after FROM mmr_events WHERE match_id=NEW.match_id AND player_id=players.id),
    w3c_mmr_games=CASE WHEN w3c_mmr_season<(SELECT season FROM mmr_match_season WHERE match_id=NEW.match_id) THEN 0 ELSE w3c_mmr_games END+1,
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
    mmr_season=0,w3c_mmr_season=0;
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
  UPDATE players SET mmr=(SELECT initial FROM mmr_policy WHERE id=1),mmr_sigma=80,mmr_games=0,mmr_season=(SELECT season FROM mmr_season_state WHERE id=1)
    WHERE mmr_season<(SELECT season FROM mmr_season_state WHERE id=1);
  UPDATE players SET w3c_mmr=(SELECT initial FROM mmr_policy WHERE id=1),w3c_mmr_sigma=80,w3c_mmr_games=0,w3c_mmr_season=(SELECT season FROM mmr_season_state WHERE id=1)
    WHERE w3c_mmr_season<(SELECT season FROM mmr_season_state WHERE id=1);
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
