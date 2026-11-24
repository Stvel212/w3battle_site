-- Game access is independent of the site's mute/ban. Keep an append-only audit of both directions.
ALTER TABLE host_bots ADD COLUMN moderation_seen_at INTEGER;
CREATE TABLE web_game_ban_events (
  id TEXT PRIMARY KEY,
  game_id TEXT NOT NULL,
  target TEXT NOT NULL COLLATE NOCASE,
  action TEXT NOT NULL CHECK(action IN ('ban','unban')),
  until INTEGER,
  reason TEXT NOT NULL,
  actor_id TEXT NOT NULL REFERENCES web_users(id),
  source TEXT NOT NULL CHECK(source IN ('site','lobby')),
  lobby TEXT NOT NULL DEFAULT '',
  request_hash TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  CHECK((action='ban' AND until>created_at) OR (action='unban' AND until IS NULL))
);
CREATE INDEX web_game_ban_target ON web_game_ban_events(game_id,target,created_at);
