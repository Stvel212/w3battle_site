-- A user's setting: the bell's notifications also sent to them in Discord direct messages
-- (by the site's bot, to the Discord account they linked), in the language they chose it
-- in; what was sent up to. Off for everyone until they turn it on.
ALTER TABLE web_users ADD COLUMN discord_notify INTEGER NOT NULL DEFAULT 0 CHECK(discord_notify IN (0,1));
ALTER TABLE web_users ADD COLUMN discord_notify_lang TEXT NOT NULL DEFAULT 'en' CHECK(discord_notify_lang IN ('en','ru'));
ALTER TABLE web_users ADD COLUMN discord_notified_at INTEGER NOT NULL DEFAULT 0;
CREATE INDEX web_users_discord_notify ON web_users(discord_notify) WHERE discord_notify=1;
