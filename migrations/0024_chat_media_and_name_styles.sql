-- Chat attachments: an uploaded image (stored in the CHAT_MEDIA R2 bucket) or a GIPHY GIF.
ALTER TABLE web_chat ADD COLUMN media TEXT CHECK(media IS NULL OR json_valid(media));
CREATE TABLE web_chat_media (
  key TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES web_users(id),
  game_id TEXT NOT NULL,
  type TEXT NOT NULL CHECK(type IN ('image/jpeg','image/png','image/webp','image/gif')),
  size INTEGER NOT NULL CHECK(size > 0),
  width INTEGER NOT NULL CHECK(width > 0),
  height INTEGER NOT NULL CHECK(height > 0),
  created_at INTEGER NOT NULL,
  message_id INTEGER REFERENCES web_chat(id)
);
CREATE INDEX web_chat_media_user ON web_chat_media(user_id, created_at);
-- Name colour, effect and tags (streamer, caster…) that staff grant; shown next to the name.
ALTER TABLE web_users ADD COLUMN name_color TEXT CHECK(name_color IS NULL OR (length(name_color)=7 AND name_color GLOB '#[0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f][0-9a-f]'));
ALTER TABLE web_users ADD COLUMN name_effect TEXT CHECK(name_effect IS NULL OR name_effect IN ('glow','neon','rainbow','fire','ice','gold','pulse','shadow'));
ALTER TABLE web_users ADD COLUMN name_tags TEXT CHECK(name_tags IS NULL OR json_valid(name_tags));
ALTER TABLE web_users ADD COLUMN name_style_by TEXT;
ALTER TABLE web_users ADD COLUMN name_style_at INTEGER;
