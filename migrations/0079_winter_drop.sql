CREATE TABLE web_winter_drop_runs (
 id TEXT PRIMARY KEY,
 game_id TEXT NOT NULL,
 user_id TEXT NOT NULL REFERENCES web_users(id),
 version INTEGER NOT NULL,
 seed INTEGER NOT NULL,
 started_at INTEGER NOT NULL,
 expires_at INTEGER NOT NULL,
 finished_at INTEGER,
 caught INTEGER CHECK(caught IS NULL OR caught >= 0),
 frames INTEGER,
 replay_hash TEXT
);
CREATE INDEX winter_drop_best ON web_winter_drop_runs(game_id,caught DESC,finished_at,id) WHERE finished_at IS NOT NULL;
CREATE INDEX winter_drop_recent ON web_winter_drop_runs(game_id,finished_at DESC,id) WHERE finished_at IS NOT NULL;
CREATE INDEX winter_drop_personal ON web_winter_drop_runs(game_id,user_id,caught DESC) WHERE finished_at IS NOT NULL;
CREATE INDEX winter_drop_pending ON web_winter_drop_runs(user_id,expires_at) WHERE finished_at IS NULL;
