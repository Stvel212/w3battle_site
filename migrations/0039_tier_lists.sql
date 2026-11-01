-- Players' tier lists: races, or one race's bonuses, laid out in rows like TierMaker.
-- tiers is [{"name":"S","color":"#ff7f7f","items":[codes]},...], top row first;
-- unranked items are not stored.
-- race is the race whose bonuses a bonus list ranks ('' for a race list).
CREATE TABLE web_tier_lists (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game_id TEXT NOT NULL,
  user_id TEXT NOT NULL REFERENCES web_users(id),
  kind TEXT NOT NULL CHECK(kind IN ('race','bonus')),
  race TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL CHECK(length(title) BETWEEN 1 AND 80),
  tiers TEXT NOT NULL CHECK(json_valid(tiers)),
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  deleted_at INTEGER
);
CREATE INDEX web_tier_lists_recent ON web_tier_lists(game_id, deleted_at, updated_at DESC);
CREATE INDEX web_tier_lists_author ON web_tier_lists(user_id, updated_at DESC);
