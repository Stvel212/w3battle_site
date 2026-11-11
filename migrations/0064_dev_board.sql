-- The developers' board (/balance/board): their own cards beside the balance proposals,
-- which the board reads live from web_balance_proposals. A plan is work for a patch to
-- come; a note is anything the developers keep for themselves. A card with a patch
-- ("1.60") goes into that patch's notes: under `section` (global, fixes, races, other,
-- tech), and for races under the race `race` (a rawcode, or a name) and its `sub`
-- heading ("Balance Changes"). Only the balance developers (admins, the owner) see them.
CREATE TABLE web_dev_cards (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game_id TEXT NOT NULL,
  kind TEXT NOT NULL CHECK(kind IN ('plan','note')),
  title TEXT NOT NULL CHECK(length(title) BETWEEN 1 AND 200),
  text TEXT NOT NULL DEFAULT '' CHECK(length(text) <= 20000),
  patch TEXT NOT NULL DEFAULT '' CHECK(length(patch) <= 40),
  section TEXT NOT NULL DEFAULT 'global' CHECK(section IN ('global','fixes','races','other','tech')),
  race TEXT NOT NULL DEFAULT '' CHECK(length(race) <= 40),
  sub TEXT NOT NULL DEFAULT '' CHECK(length(sub) <= 60),
  color TEXT NOT NULL DEFAULT '' CHECK(color IN ('','red','orange','yellow','green','blue','purple')),
  user_id TEXT NOT NULL REFERENCES web_users(id),
  updated_by TEXT REFERENCES web_users(id),
  done_at INTEGER,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  deleted_at INTEGER
);
CREATE INDEX web_dev_cards_list ON web_dev_cards(game_id, deleted_at, created_at);
