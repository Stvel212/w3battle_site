-- A hosting bot uploads the native .w3g replay of a game it stayed in until the
-- score screen. The file lives in R2 under replays/<game_id>/<sha256>.w3g, so an
-- upload is immutable; this row is its registration and the parsed summary.
CREATE TABLE bot_game_replays (
  game_id TEXT PRIMARY KEY REFERENCES bot_games(id),
  size INTEGER NOT NULL CHECK(size BETWEEN 1 AND 16777216),
  sha256 TEXT NOT NULL CHECK(length(sha256)=64),
  uploaded_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  -- Set once by the parser: a JSON summary, or the reason it could not be read.
  parsed_at TEXT,
  analysis TEXT,
  parse_error TEXT,
  -- Sweeps retry a parse the upload request did not finish, a few times only:
  -- a replay that exhausts the worker's CPU must not be retried forever.
  parse_attempts INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX bot_game_replays_unparsed ON bot_game_replays(uploaded_at) WHERE parsed_at IS NULL;
-- Daily exports list replay_url, so a new replay is a source change.
CREATE TRIGGER export_bot_game_replays_insert AFTER INSERT ON bot_game_replays BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_bot_game_replays_delete AFTER DELETE ON bot_game_replays BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
INSERT INTO schema_versions(version) VALUES(25);
