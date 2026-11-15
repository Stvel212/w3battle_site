-- A third map file per version: the one the bot's lobbies host (Deadnoobs), beside
-- W3Champions and Battle.net. SQLite cannot change a CHECK, so the table is rebuilt
-- with the same rows and indexes.
CREATE TABLE web_map_files_new (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  changelog_id INTEGER NOT NULL REFERENCES web_map_changelogs(id),
  platform TEXT NOT NULL CHECK(platform IN ('w3c', 'bnet', 'bot')),
  r2_key TEXT NOT NULL CHECK(length(r2_key) <= 300),
  name TEXT NOT NULL CHECK(length(name) BETWEEN 1 AND 120),
  size INTEGER NOT NULL CHECK(size > 0),
  upload_id TEXT,
  user_id TEXT REFERENCES web_users(id),
  created_at INTEGER NOT NULL,
  done_at INTEGER,
  deleted_at INTEGER,
  downloads INTEGER NOT NULL DEFAULT 0
);
INSERT INTO web_map_files_new(id,changelog_id,platform,r2_key,name,size,upload_id,user_id,created_at,done_at,deleted_at,downloads)
  SELECT id,changelog_id,platform,r2_key,name,size,upload_id,user_id,created_at,done_at,deleted_at,downloads FROM web_map_files;
DROP TABLE web_map_files;
ALTER TABLE web_map_files_new RENAME TO web_map_files;
CREATE UNIQUE INDEX web_map_files_one ON web_map_files(changelog_id, platform) WHERE done_at IS NOT NULL AND deleted_at IS NULL;
CREATE INDEX web_map_files_changelog ON web_map_files(changelog_id, deleted_at);
