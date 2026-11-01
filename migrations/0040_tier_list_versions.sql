-- Tier lists name the map version they rank, and rank more: a race's tower
-- upgrades ('tower') and pairs of its bonuses ('combo', items "code+code").
-- SQLite cannot widen a CHECK, so the table is rebuilt; version '' means unspecified.
CREATE TABLE web_tier_lists_next (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game_id TEXT NOT NULL,
  user_id TEXT NOT NULL REFERENCES web_users(id),
  kind TEXT NOT NULL CHECK(kind IN ('race','bonus','tower','combo')),
  race TEXT NOT NULL DEFAULT '',
  version TEXT NOT NULL DEFAULT '' CHECK(length(version) <= 24),
  title TEXT NOT NULL CHECK(length(title) BETWEEN 1 AND 80),
  tiers TEXT NOT NULL CHECK(json_valid(tiers)),
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  deleted_at INTEGER
);
INSERT INTO web_tier_lists_next(id,game_id,user_id,kind,race,version,title,tiers,created_at,updated_at,deleted_at)
  SELECT id,game_id,user_id,kind,race,'',title,tiers,created_at,updated_at,deleted_at FROM web_tier_lists;
DROP TABLE web_tier_lists;
ALTER TABLE web_tier_lists_next RENAME TO web_tier_lists;
CREATE INDEX web_tier_lists_recent ON web_tier_lists(game_id, deleted_at, updated_at DESC);
CREATE INDEX web_tier_lists_author ON web_tier_lists(user_id, updated_at DESC);
