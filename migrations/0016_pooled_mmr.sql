-- Expand the ledger before switching policy. Existing deployments keep v1
-- until the audited, atomic recalibration explicitly activates v2.
CREATE TABLE mmr_policy (
  id INTEGER PRIMARY KEY CHECK(id=1),
  model TEXT NOT NULL CHECK(model IN ('winner-pl-v1','winner-pool-v2')),
  initial INTEGER NOT NULL CHECK(initial IN (1000,1500)),
  CHECK((model='winner-pl-v1' AND initial=1000) OR (model='winner-pool-v2' AND initial=1500))
);
INSERT INTO mmr_policy SELECT 1,
  CASE WHEN EXISTS(SELECT 1 FROM players) THEN 'winner-pl-v1' ELSE 'winner-pool-v2' END,
  CASE WHEN EXISTS(SELECT 1 FROM players) THEN 1000 ELSE 1500 END;

CREATE TABLE mmr_v1_settlements AS SELECT * FROM mmr_settlements;
CREATE UNIQUE INDEX mmr_v1_settlement_id ON mmr_v1_settlements(match_id);
CREATE TABLE mmr_v1_events AS SELECT * FROM mmr_events;
CREATE UNIQUE INDEX mmr_v1_event_id ON mmr_v1_events(match_id,player_id);
CREATE TABLE mmr_v1_players AS SELECT id,mmr,mmr_sigma,mmr_games FROM players;
CREATE UNIQUE INDEX mmr_v1_player_id ON mmr_v1_players(id);

DROP TRIGGER apply_mmr_settlement;
DROP TRIGGER apply_ranking_rebuild;
DROP TABLE mmr_events;
DROP TABLE mmr_settlements;
CREATE TABLE mmr_settlements (
  match_id TEXT PRIMARY KEY REFERENCES matches(id),
  model TEXT NOT NULL CHECK(model IN ('winner-pl-v1','winner-pool-v2')),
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
INSERT INTO mmr_settlements SELECT * FROM mmr_v1_settlements;
INSERT INTO mmr_events SELECT *,NULL FROM mmr_v1_events;

ALTER TABLE mmr_rosters ADD COLUMN initial INTEGER NOT NULL DEFAULT 1000;
DROP TRIGGER capture_mmr_roster;
CREATE TRIGGER capture_mmr_roster AFTER INSERT ON match_players BEGIN
  INSERT INTO mmr_rosters SELECT NEW.match_id,p.id,p.mmr,p.mmr_sigma,p.mmr_games,p.wins,p.losses,
    CASE WHEN p.mmr_games>=3 THEN 1+(SELECT COUNT(*) FROM players q
      WHERE q.mmr_games>=3 AND q.mmr>p.mmr) END,(SELECT initial FROM mmr_policy WHERE id=1)
    FROM players p WHERE p.id=NEW.player_id;
END;
CREATE TRIGGER initial_mmr_policy AFTER INSERT ON players
WHEN NEW.mmr_games=0 AND NEW.mmr=1000 BEGIN
  UPDATE players SET mmr=(SELECT initial FROM mmr_policy WHERE id=1) WHERE id=NEW.id;
END;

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
    SELECT NEW.match_id,p.id,p.mmr,
      CASE WHEN NEW.model='winner-pool-v2' THEN
        (ROUND(p.mmr*1000)+json_extract(j.value,'$.delta_milli'))/1000.0
        ELSE p.mmr+json_extract(j.value,'$.delta') END,
      p.mmr_sigma,MAX(40.0,p.mmr_sigma*json_extract(j.value,'$.factor')),
      p.mmr_games,json_extract(j.value,'$.probability'),json_extract(j.value,'$.delta_milli')
    FROM json_each(NEW.updates) j JOIN players p ON p.id=json_extract(j.value,'$.id');
  SELECT CASE WHEN (SELECT COUNT(*) FROM mmr_events WHERE match_id=NEW.match_id)<>4
    THEN RAISE(ABORT,'incomplete_mmr_settlement') END;
  UPDATE players SET
    mmr=(SELECT mmr_after FROM mmr_events WHERE match_id=NEW.match_id AND player_id=players.id),
    mmr_sigma=(SELECT sigma_after FROM mmr_events WHERE match_id=NEW.match_id AND player_id=players.id),
    mmr_games=mmr_games+1
    WHERE id IN (SELECT player_id FROM mmr_events WHERE match_id=NEW.match_id);
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;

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
  UPDATE players SET mmr=(SELECT initial FROM mmr_policy WHERE id=1),mmr_sigma=80,mmr_games=0;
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

CREATE TABLE mmr_model_changes (
  id TEXT PRIMARY KEY,
  baseline_revision INTEGER NOT NULL,
  plan TEXT NOT NULL CHECK(json_valid(plan)),
  applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
-- Upload large administrative plans in bounded statements. These rows alone
-- never alter rankings; the final insert still performs one atomic cutover.
CREATE TABLE ranking_rebuild_chunks (
  id TEXT NOT NULL,
  ordinal INTEGER NOT NULL CHECK(ordinal>=0),
  payload TEXT NOT NULL,
  PRIMARY KEY(id,ordinal)
);
CREATE TRIGGER activate_pooled_mmr AFTER INSERT ON mmr_model_changes BEGIN
  SELECT CASE WHEN (SELECT model FROM mmr_policy WHERE id=1)<>'winner-pl-v1'
    OR json_extract(NEW.plan,'$.model') IS NOT 'winner-pool-v2'
    OR json_array_length(NEW.plan,'$.recoveries') IS NOT 0
    THEN RAISE(ABORT,'invalid_mmr_model_change') END;
  INSERT OR IGNORE INTO mmr_v1_settlements SELECT * FROM mmr_settlements;
  INSERT OR IGNORE INTO mmr_v1_events SELECT match_id,player_id,mmr_before,mmr_after,
    sigma_before,sigma_after,games_before,probability FROM mmr_events;
  DELETE FROM mmr_v1_players;
  INSERT INTO mmr_v1_players SELECT id,mmr,mmr_sigma,mmr_games FROM players;
  UPDATE mmr_policy SET model='winner-pool-v2',initial=1500 WHERE id=1;
  INSERT INTO ranking_rebuilds(id,baseline_revision,plan) VALUES(NEW.id,NEW.baseline_revision,NEW.plan);
END;
INSERT INTO schema_versions(version) VALUES(15);
