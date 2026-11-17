-- A third rating model, 'winner-pair-v3': each losing player pays the winner a
-- stake of their own (by the two players' ratings), and a player's first games
-- count several times for their own rating. This migration only lets the ledger
-- hold it. The active model stays as it is until an admin switches it on the
-- admin page, which replays every validated game under the chosen model.
--
-- SQLite cannot widen a CHECK, so the three tables are rebuilt with the same
-- rows, as migration 0016 did. The copies fire no trigger: the settlement
-- trigger is created after the rows are back.
CREATE TABLE mmr_0078_policy AS SELECT * FROM mmr_policy;
DROP TABLE mmr_policy;
CREATE TABLE mmr_policy (
  id INTEGER PRIMARY KEY CHECK(id=1),
  model TEXT NOT NULL CHECK(model IN ('winner-pl-v1','winner-pool-v2','winner-pair-v3')),
  initial INTEGER NOT NULL CHECK(initial IN (1000,1500)),
  CHECK((model='winner-pl-v1' AND initial=1000) OR (model IN ('winner-pool-v2','winner-pair-v3') AND initial=1500))
);
INSERT INTO mmr_policy SELECT * FROM mmr_0078_policy;
DROP TABLE mmr_0078_policy;

CREATE TABLE mmr_0078_settlements AS SELECT * FROM mmr_settlements;
CREATE TABLE mmr_0078_events AS SELECT * FROM mmr_events;
DROP TABLE mmr_events;
DROP TABLE mmr_settlements;
CREATE TABLE mmr_settlements (
  match_id TEXT PRIMARY KEY REFERENCES matches(id),
  model TEXT NOT NULL CHECK(model IN ('winner-pl-v1','winner-pool-v2','winner-pair-v3')),
  source TEXT NOT NULL CHECK(source IN ('pregame','historical_replay')),
  updates TEXT NOT NULL CHECK(json_valid(updates) AND json_array_length(updates)=4),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE mmr_events (
  match_id TEXT NOT NULL REFERENCES mmr_settlements(match_id),
  player_id TEXT NOT NULL REFERENCES players(id),
  mmr_before REAL NOT NULL, mmr_after REAL NOT NULL,
  sigma_before REAL NOT NULL, sigma_after REAL NOT NULL,
  games_before INTEGER NOT NULL, probability REAL,
  delta_milli INTEGER,
  PRIMARY KEY(match_id,player_id)
);
INSERT INTO mmr_settlements SELECT * FROM mmr_0078_settlements;
INSERT INTO mmr_events SELECT * FROM mmr_0078_events;
DROP TABLE mmr_0078_settlements;
DROP TABLE mmr_0078_events;

-- The checks of 0027, and the pair model's own: four whole stakes, the winner
-- up and the three others down, none larger than three placement-weighted full
-- stakes (3 x 3 x 16 MMR). Its transfers need not sum to zero.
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
