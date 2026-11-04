-- The map files of a changelog's version, kept in R2 (the REPLAYS bucket, under maps/):
-- one for W3Champions and one for Battle.net. An admin uploads one in parts (R2's
-- multipart upload, `upload_id` while it runs); it counts once `done_at` is set, and a
-- file uploaded again for the same platform replaces the one before (`deleted_at`).
CREATE TABLE web_map_files (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  changelog_id INTEGER NOT NULL REFERENCES web_map_changelogs(id),
  platform TEXT NOT NULL CHECK(platform IN ('w3c', 'bnet')),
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
CREATE UNIQUE INDEX web_map_files_one ON web_map_files(changelog_id, platform) WHERE done_at IS NOT NULL AND deleted_at IS NULL;
CREATE INDEX web_map_files_changelog ON web_map_files(changelog_id, deleted_at);
