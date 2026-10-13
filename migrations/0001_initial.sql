CREATE TABLE IF NOT EXISTS schema_versions (version INTEGER PRIMARY KEY, applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS players (
  id TEXT PRIMARY KEY,
  battletag TEXT NOT NULL UNIQUE COLLATE NOCASE,
  rating INTEGER NOT NULL DEFAULT 1000,
  wins INTEGER NOT NULL DEFAULT 0 CHECK(wins >= 0),
  losses INTEGER NOT NULL DEFAULT 0 CHECK(losses >= 0),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS players_rating ON players(rating DESC, id);
CREATE TABLE IF NOT EXISTS matches (
  id TEXT PRIMARY KEY,
  map_version TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','validated','disputed','void')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  finalized_at TEXT
);
CREATE TABLE IF NOT EXISTS match_players (
  match_id TEXT NOT NULL REFERENCES matches(id),
  player_id TEXT NOT NULL REFERENCES players(id),
  slot INTEGER NOT NULL CHECK(slot BETWEEN 0 AND 3),
  PRIMARY KEY(match_id, player_id),
  UNIQUE(match_id, slot)
);
CREATE TABLE IF NOT EXISTS reports (
  match_id TEXT NOT NULL,
  player_id TEXT NOT NULL,
  result TEXT NOT NULL CHECK(result IN ('WIN','LOSS')),
  received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(match_id, player_id),
  FOREIGN KEY(match_id, player_id) REFERENCES match_players(match_id, player_id)
);
CREATE TABLE IF NOT EXISTS rating_events (
  match_id TEXT NOT NULL,
  player_id TEXT NOT NULL,
  rating_before INTEGER NOT NULL,
  rating_after INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(match_id, player_id),
  FOREIGN KEY(match_id, player_id) REFERENCES match_players(match_id, player_id)
);
INSERT OR IGNORE INTO schema_versions(version) VALUES (1);
