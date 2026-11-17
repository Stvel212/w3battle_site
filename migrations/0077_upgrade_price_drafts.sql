-- Upgrade price proposals (the /prices page): one per helper and race, the whole race card
-- (a start price and a markup, and the research time, for every upgrade of the race) as JSON,
-- with the reason. Every helper sees everyone's; only the author changes or removes their own.
CREATE TABLE web_upgrade_price_drafts (
  game_id TEXT NOT NULL,
  user_id TEXT NOT NULL REFERENCES web_users(id),
  race TEXT NOT NULL,
  data TEXT NOT NULL,
  reason TEXT NOT NULL DEFAULT '',
  updated_at INTEGER NOT NULL,
  PRIMARY KEY (game_id, race, user_id)
);
