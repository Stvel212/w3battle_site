-- The map's changelogs, one per released version, that the Map page shows: what changed,
-- section by section (global changes, buffs, nerfs, reworks, bug fixes, other), each as
-- Markdown in `sections` (JSON). The map file itself is not kept: `download_url` points
-- at the post that carries it (a Discord message, as a rule). Admins write and publish
-- them; a draft is seen by the staff only.
CREATE TABLE web_map_changelogs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game_id TEXT NOT NULL,
  version TEXT NOT NULL CHECK(length(version) BETWEEN 1 AND 40),
  title TEXT NOT NULL CHECK(length(title) <= 120),
  released_at INTEGER NOT NULL,
  sections TEXT NOT NULL CHECK(length(sections) <= 60000),
  download_url TEXT NOT NULL DEFAULT '' CHECK(length(download_url) <= 300),
  published INTEGER NOT NULL DEFAULT 0 CHECK(published IN (0, 1)),
  user_id TEXT REFERENCES web_users(id),
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  deleted_at INTEGER
);
CREATE INDEX web_map_changelogs_list ON web_map_changelogs(game_id, deleted_at, released_at DESC);
CREATE UNIQUE INDEX web_map_changelogs_version ON web_map_changelogs(game_id, version) WHERE deleted_at IS NULL;
