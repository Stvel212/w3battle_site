-- The public Map page and the map selected for bot1 are independent.
CREATE TABLE host_bots (
  id TEXT PRIMARY KEY,
  game_id TEXT NOT NULL,
  token_hash TEXT,
  pairing_hash TEXT,
  pairing_until INTEGER,
  revision INTEGER NOT NULL DEFAULT 0,
  seen_at INTEGER,
  report TEXT NOT NULL DEFAULT '{}' CHECK(json_valid(report))
);
INSERT INTO host_bots(id,game_id) VALUES('bot1','survival-chaos');
CREATE TABLE host_bot_map_jobs (
  id TEXT PRIMARY KEY,
  bot_id TEXT NOT NULL REFERENCES host_bots(id),
  revision INTEGER NOT NULL,
  file_id INTEGER REFERENCES web_map_files(id),
  name TEXT NOT NULL,
  version TEXT NOT NULL,
  size INTEGER NOT NULL CHECK(size>0 AND size<=536870912),
  sha256 TEXT NOT NULL CHECK(length(sha256)=64),
  r2_key TEXT NOT NULL,
  mode TEXT NOT NULL CHECK(mode IN ('empty','immediate')),
  state TEXT NOT NULL CHECK(state IN ('queued','downloading','waiting','applying','verifying','rolling_back','succeeded','failed','rolled_back','cancelled')),
  message TEXT NOT NULL DEFAULT '',
  actor_id TEXT REFERENCES web_users(id),
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  UNIQUE(bot_id,revision)
);
CREATE UNIQUE INDEX host_bot_one_active ON host_bot_map_jobs(bot_id)
  WHERE state IN ('queued','downloading','waiting','applying','verifying','rolling_back');
