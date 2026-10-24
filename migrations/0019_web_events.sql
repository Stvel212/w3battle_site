-- Bounded event documents commit each bracket transition as one D1 write.
CREATE TABLE web_tournaments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  creation_key TEXT NOT NULL UNIQUE,
  game_id TEXT NOT NULL,
  revision INTEGER NOT NULL DEFAULT 1 CHECK(revision > 0),
  data TEXT NOT NULL CHECK(json_valid(data)),
  updated_at INTEGER NOT NULL
);
CREATE INDEX web_tournaments_game ON web_tournaments(game_id,id DESC);

CREATE TABLE web_season_prizes (
  game_id TEXT PRIMARY KEY,
  revision INTEGER NOT NULL CHECK(revision > 0),
  data TEXT NOT NULL CHECK(json_valid(data)),
  updated_at INTEGER NOT NULL
);
CREATE TABLE web_stream_lists (
  game_id TEXT PRIMARY KEY,
  revision INTEGER NOT NULL CHECK(revision > 0),
  data TEXT NOT NULL CHECK(json_valid(data)),
  updated_at INTEGER NOT NULL
);

-- Public provider metadata only. Access tokens and client secrets are never stored.
CREATE TABLE web_stream_status (
  game_id TEXT PRIMARY KEY,
  list_revision INTEGER NOT NULL,
  lease_token TEXT NOT NULL,
  lease_until INTEGER NOT NULL,
  checked_at INTEGER NOT NULL DEFAULT 0,
  data TEXT CHECK(data IS NULL OR json_valid(data))
);
