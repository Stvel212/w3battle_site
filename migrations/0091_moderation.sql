-- The Moderation page: the site's rules, one text per language (Markdown, written by the
-- admins), and players' reports on other players, handled by the staff.
CREATE TABLE web_mod_rules (
  game_id TEXT PRIMARY KEY,
  text_ru TEXT NOT NULL DEFAULT '',
  text_en TEXT NOT NULL DEFAULT '',
  user_id TEXT REFERENCES web_users(id),
  updated_at INTEGER NOT NULL
);
-- The reported player is kept by battletag: a ladder player need not have signed in to the site.
CREATE TABLE web_mod_reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game_id TEXT NOT NULL,
  reporter_id TEXT NOT NULL REFERENCES web_users(id),
  target TEXT NOT NULL COLLATE NOCASE,
  reason TEXT NOT NULL CHECK(reason IN ('insult','leave','cheat','teaming','other')),
  text TEXT NOT NULL,
  match_id TEXT,
  status TEXT NOT NULL DEFAULT 'new' CHECK(status IN ('new','work','resolved','rejected')),
  resolution TEXT NOT NULL DEFAULT '',
  handled_by TEXT REFERENCES web_users(id),
  handled_at INTEGER,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX web_mod_reports_queue ON web_mod_reports(game_id,status,id DESC);
CREATE INDEX web_mod_reports_reporter ON web_mod_reports(reporter_id,id DESC);
