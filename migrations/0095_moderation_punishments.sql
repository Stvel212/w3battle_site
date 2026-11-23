-- Punishments given on reports: by a member of the staff, or by the site itself (by_id NULL: the
-- W3Battle auto-moderation). days: 0 a warning, -1 permanent. until: the site mute this punishment
-- set (W3Battle only), 0 when it set none. A cancelled punishment stays, marked.
CREATE TABLE web_mod_punishments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  key TEXT NOT NULL UNIQUE,
  game_id TEXT NOT NULL,
  platform TEXT NOT NULL CHECK(platform IN ('w3c','bnet')),
  target TEXT NOT NULL COLLATE NOCASE,
  step INTEGER NOT NULL CHECK(step BETWEEN 0 AND 9),
  days INTEGER NOT NULL CHECK(days >= -1),
  by_id TEXT REFERENCES web_users(id),
  until INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL,
  cancelled_at INTEGER,
  cancelled_by TEXT REFERENCES web_users(id)
);
CREATE INDEX web_mod_punishments_target ON web_mod_punishments(game_id,target);
-- The reports a punishment answers (the auto-moderation answers several at once).
ALTER TABLE web_mod_reports ADD COLUMN punishment_id INTEGER REFERENCES web_mod_punishments(id);
-- The admins' switch for the W3Battle auto-moderation; off until an admin turns it on.
CREATE TABLE web_mod_settings (
  game_id TEXT PRIMARY KEY,
  auto_bnet INTEGER NOT NULL DEFAULT 0 CHECK(auto_bnet IN (0,1)),
  updated_by TEXT REFERENCES web_users(id),
  updated_at INTEGER NOT NULL DEFAULT 0
);
