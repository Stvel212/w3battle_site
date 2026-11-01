-- Players' builds for a race and map version: the bonuses they take, then by each
-- stage of the game (by 20 minutes, by 30, late) the upgrades and auras to have.
CREATE TABLE web_race_builds (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game_id TEXT NOT NULL,
  user_id TEXT NOT NULL REFERENCES web_users(id),
  race TEXT NOT NULL CHECK(length(race) = 4),
  version TEXT NOT NULL DEFAULT '' CHECK(length(version) <= 24),
  title TEXT NOT NULL CHECK(length(title) BETWEEN 1 AND 80),
  bonuses TEXT NOT NULL DEFAULT '' CHECK(length(bonuses) <= 24),
  data TEXT NOT NULL CHECK(json_valid(data)),
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  deleted_at INTEGER
);
CREATE INDEX web_race_builds_recent ON web_race_builds(game_id, deleted_at, updated_at DESC);
CREATE INDEX web_race_builds_author ON web_race_builds(user_id, updated_at DESC);
