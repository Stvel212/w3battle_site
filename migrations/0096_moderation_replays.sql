-- The replay a report brings: a link to the game on W3Champions, or a .w3g file the reporter
-- uploads (Battle.net), kept in the replays' bucket under moderation/ (src/web-moderation-replay.js).
ALTER TABLE web_mod_reports ADD COLUMN replay_link TEXT;
ALTER TABLE web_mod_reports ADD COLUMN replay_key TEXT;
ALTER TABLE web_mod_reports ADD COLUMN replay_name TEXT;
ALTER TABLE web_mod_reports ADD COLUMN replay_size INTEGER;
