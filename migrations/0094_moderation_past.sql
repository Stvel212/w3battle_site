-- What was known of a player before the site's Moderation section: the punishments announced and
-- the reports filed elsewhere (the Discord channel), brought in by an admin from a file. A row a
-- player and source; the staff see it beside a report on that player.
CREATE TABLE web_mod_past (
  game_id TEXT NOT NULL,
  source TEXT NOT NULL,
  battletag TEXT NOT NULL COLLATE NOCASE,
  punishments TEXT NOT NULL DEFAULT '[]' CHECK(json_valid(punishments)),
  punished INTEGER NOT NULL DEFAULT 0,
  reports INTEGER NOT NULL DEFAULT 0,
  reporters INTEGER NOT NULL DEFAULT 0,
  passed_on INTEGER NOT NULL DEFAULT 0,
  first_at TEXT,
  last_at TEXT,
  details TEXT NOT NULL DEFAULT '{}' CHECK(json_valid(details)),
  imported_by TEXT REFERENCES web_users(id),
  imported_at INTEGER NOT NULL,
  PRIMARY KEY(game_id,source,battletag)
);
CREATE INDEX web_mod_past_player ON web_mod_past(battletag);
