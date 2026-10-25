-- Finished Survival Chaos Reborn games of W3Champions, read hourly from its
-- public match API. In game FLO names every player "Player N": only the API
-- knows the BattleTags. Each import is a ranked match with four ballots.
CREATE TABLE w3c_imports (
  w3c_id TEXT PRIMARY KEY CHECK(length(w3c_id)=24 AND NOT w3c_id GLOB '*[^0-9a-f]*'),
  match_id TEXT NOT NULL UNIQUE REFERENCES matches(id),
  number INTEGER NOT NULL UNIQUE CHECK(number>0),
  started_at TEXT NOT NULL,
  ended_at TEXT NOT NULL,
  imported_at INTEGER NOT NULL
);
-- Only games started after this migration are imported: no history.
CREATE TABLE w3c_import_state (
  id INTEGER PRIMARY KEY CHECK(id=1),
  since TEXT NOT NULL
);
INSERT INTO w3c_import_state(id,since) VALUES(1,strftime('%Y-%m-%dT%H:%M:%fZ','now'));
INSERT INTO schema_versions(version) VALUES(18);
