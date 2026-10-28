-- W3Champions games get their own MMR. Every ranked match belongs to one pool:
-- 'ladder' (hosting-bot lobbies and Battle.net custom games) or 'w3c'
-- (W3Champions, imported or declared by the map). A settlement moves only its
-- pool's rating of the four players, so a W3Champions game never changes the
-- ladder MMR that the bots, the lobby packets and tournament seeding use.
--
-- The existing ledger was settled as one pool. This migration only separates
-- the books; the audited history rebuild (tools/rebuild-history.mjs) replays
-- every validated match into its own pool once.
ALTER TABLE matches ADD COLUMN mmr_pool TEXT NOT NULL DEFAULT 'ladder' CHECK(mmr_pool IN ('ladder','w3c'));
-- The same rule the game history uses for a W3Champion game: never a bot lobby,
-- and either imported from the W3Champions API or declared as one by the map.
UPDATE matches SET mmr_pool='w3c'
  WHERE NOT EXISTS(SELECT 1 FROM bot_games g WHERE g.ladder_match_id=matches.id)
    AND (EXISTS(SELECT 1 FROM w3c_imports w WHERE w.match_id=matches.id)
      OR EXISTS(SELECT 1 FROM custom_games c WHERE c.id=matches.id AND c.status='admitted' AND c.source='w3c'));

ALTER TABLE players ADD COLUMN w3c_mmr REAL NOT NULL DEFAULT 1500;
ALTER TABLE players ADD COLUMN w3c_mmr_sigma REAL NOT NULL DEFAULT 80 CHECK(w3c_mmr_sigma BETWEEN 40 AND 80);
ALTER TABLE players ADD COLUMN w3c_mmr_games INTEGER NOT NULL DEFAULT 0 CHECK(w3c_mmr_games>=0);
-- players.wins/losses stay the record of every ranked game; these count the
-- W3Champions part, so the ladder record is wins-w3c_wins.
ALTER TABLE players ADD COLUMN w3c_wins INTEGER NOT NULL DEFAULT 0 CHECK(w3c_wins>=0);
ALTER TABLE players ADD COLUMN w3c_losses INTEGER NOT NULL DEFAULT 0 CHECK(w3c_losses>=0);
UPDATE players SET w3c_mmr=(SELECT initial FROM mmr_policy WHERE id=1),
  w3c_wins=(SELECT COUNT(*) FROM reports r JOIN matches m ON m.id=r.match_id
    WHERE r.player_id=players.id AND m.ranked=1 AND m.mmr_pool='w3c' AND r.result='WIN'),
  w3c_losses=(SELECT COUNT(*) FROM reports r JOIN matches m ON m.id=r.match_id
    WHERE r.player_id=players.id AND m.ranked=1 AND m.mmr_pool='w3c' AND r.result='LOSS');
CREATE INDEX players_w3c_mmr ON players(w3c_mmr DESC) WHERE w3c_mmr_games>=3;
CREATE INDEX matches_mmr_pool ON matches(mmr_pool) WHERE mmr_pool<>'ladder';

-- The database labels new W3Champions matches itself, whatever code inserts
-- them (also the previous worker during a deploy): an import names its match,
-- and a map-declared game becomes a match after its admission names the source.
-- Both run before the roster is inserted, so the snapshot reads the right pool.
CREATE TRIGGER w3c_import_pool AFTER INSERT ON w3c_imports BEGIN
  UPDATE matches SET mmr_pool='w3c' WHERE id=NEW.match_id
    AND NOT EXISTS(SELECT 1 FROM bot_games g WHERE g.ladder_match_id=NEW.match_id);
END;
CREATE TRIGGER w3c_declared_pool AFTER INSERT ON matches
WHEN EXISTS(SELECT 1 FROM custom_games c WHERE c.id=NEW.id AND c.status='admitted' AND c.source='w3c') BEGIN
  UPDATE matches SET mmr_pool='w3c' WHERE id=NEW.id;
END;

CREATE TRIGGER initial_w3c_mmr_policy AFTER INSERT ON players WHEN NEW.w3c_mmr_games=0 BEGIN
  UPDATE players SET w3c_mmr=(SELECT initial FROM mmr_policy WHERE id=1) WHERE id=NEW.id;
END;
-- The same ledger rows as apply_record, counted for the W3Champions record.
CREATE TRIGGER apply_w3c_record AFTER INSERT ON reports
WHEN (SELECT mmr_pool FROM matches WHERE id=NEW.match_id AND ranked=1)='w3c' BEGIN
  UPDATE players SET
    w3c_wins=w3c_wins+CASE NEW.result WHEN 'WIN' THEN 1 ELSE 0 END,
    w3c_losses=w3c_losses+CASE NEW.result WHEN 'LOSS' THEN 1 ELSE 0 END
    WHERE id=NEW.player_id;
END;

-- The pregame snapshot reads the match's own pool: its rating, record and rank.
DROP TRIGGER capture_mmr_roster;
CREATE TRIGGER capture_mmr_roster AFTER INSERT ON match_players BEGIN
  INSERT INTO mmr_rosters SELECT NEW.match_id,p.id,
    CASE WHEN COALESCE(m.mmr_pool,'ladder')='w3c' THEN p.w3c_mmr ELSE p.mmr END,
    CASE WHEN COALESCE(m.mmr_pool,'ladder')='w3c' THEN p.w3c_mmr_sigma ELSE p.mmr_sigma END,
    CASE WHEN COALESCE(m.mmr_pool,'ladder')='w3c' THEN p.w3c_mmr_games ELSE p.mmr_games END,
    CASE WHEN COALESCE(m.mmr_pool,'ladder')='w3c' THEN p.w3c_wins ELSE p.wins-p.w3c_wins END,
    CASE WHEN COALESCE(m.mmr_pool,'ladder')='w3c' THEN p.w3c_losses ELSE p.losses-p.w3c_losses END,
    CASE WHEN COALESCE(m.mmr_pool,'ladder')='w3c' THEN
      CASE WHEN p.w3c_mmr_games>=3 THEN 1+(SELECT COUNT(*) FROM players q
        WHERE q.w3c_mmr_games>=3 AND q.w3c_mmr>p.w3c_mmr) END
    ELSE
      CASE WHEN p.mmr_games>=3 THEN 1+(SELECT COUNT(*) FROM players q
        WHERE q.mmr_games>=3 AND q.mmr>p.mmr) END
    END,(SELECT initial FROM mmr_policy WHERE id=1)
    FROM players p LEFT JOIN matches m ON m.id=NEW.match_id WHERE p.id=NEW.player_id;
END;

-- Unchanged checks; the events and the player update use the match's pool.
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
  INSERT INTO mmr_events
    SELECT NEW.match_id,p.id,s.mmr,
      CASE WHEN NEW.model='winner-pool-v2' THEN
        (ROUND(s.mmr*1000)+json_extract(j.value,'$.delta_milli'))/1000.0
        ELSE s.mmr+json_extract(j.value,'$.delta') END,
      s.sigma,MAX(40.0,s.sigma*json_extract(j.value,'$.factor')),
      s.games,json_extract(j.value,'$.probability'),json_extract(j.value,'$.delta_milli')
    FROM json_each(NEW.updates) j JOIN players p ON p.id=json_extract(j.value,'$.id')
    JOIN (SELECT q.id,
        CASE m.mmr_pool WHEN 'w3c' THEN q.w3c_mmr ELSE q.mmr END AS mmr,
        CASE m.mmr_pool WHEN 'w3c' THEN q.w3c_mmr_sigma ELSE q.mmr_sigma END AS sigma,
        CASE m.mmr_pool WHEN 'w3c' THEN q.w3c_mmr_games ELSE q.mmr_games END AS games
      FROM players q JOIN matches m ON m.id=NEW.match_id) s ON s.id=p.id;
  SELECT CASE WHEN (SELECT COUNT(*) FROM mmr_events WHERE match_id=NEW.match_id)<>4
    THEN RAISE(ABORT,'incomplete_mmr_settlement') END;
  UPDATE players SET
    mmr=(SELECT mmr_after FROM mmr_events WHERE match_id=NEW.match_id AND player_id=players.id),
    mmr_sigma=(SELECT sigma_after FROM mmr_events WHERE match_id=NEW.match_id AND player_id=players.id),
    mmr_games=mmr_games+1
    WHERE id IN (SELECT player_id FROM mmr_events WHERE match_id=NEW.match_id)
      AND (SELECT mmr_pool FROM matches WHERE id=NEW.match_id)='ladder';
  UPDATE players SET
    w3c_mmr=(SELECT mmr_after FROM mmr_events WHERE match_id=NEW.match_id AND player_id=players.id),
    w3c_mmr_sigma=(SELECT sigma_after FROM mmr_events WHERE match_id=NEW.match_id AND player_id=players.id),
    w3c_mmr_games=w3c_mmr_games+1
    WHERE id IN (SELECT player_id FROM mmr_events WHERE match_id=NEW.match_id)
      AND (SELECT mmr_pool FROM matches WHERE id=NEW.match_id)='w3c';
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;

-- A rebuild starts both pools from the initial rating; each replayed
-- settlement then moves only its own pool through the trigger above.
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
    w3c_mmr=(SELECT initial FROM mmr_policy WHERE id=1),w3c_mmr_sigma=80,w3c_mmr_games=0;
  INSERT INTO mmr_settlements(match_id,model,source,updates)
    SELECT json_extract(m.value,'$[0]'),(SELECT model FROM mmr_policy WHERE id=1),'historical_replay',
      (SELECT json_group_array(json_object('id',json_extract(p.value,'$[0]'),
        'delta',json_extract(p.value,'$[1]'),'factor',json_extract(p.value,'$[2]'),
        'probability',json_extract(p.value,'$[3]'),'delta_milli',json_extract(p.value,'$[4]')))
       FROM json_each(m.value,'$[1]') p)
    FROM json_each(NEW.plan,'$.settlements') m ORDER BY CAST(m.key AS INTEGER);
  SELECT CASE WHEN (SELECT COUNT(*) FROM mmr_settlements)<>
    (SELECT COUNT(*) FROM matches WHERE ranked=1 AND status='validated')
    OR EXISTS(SELECT 1 FROM mmr_settlements s JOIN matches m ON m.id=s.match_id
      WHERE m.ranked<>1 OR m.status<>'validated')
    OR (SELECT COUNT(*) FROM mmr_events)<>4*(SELECT COUNT(*) FROM mmr_settlements)
    THEN RAISE(ABORT,'incomplete_ranking_rebuild') END;
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
INSERT INTO schema_versions(version) VALUES(21);
