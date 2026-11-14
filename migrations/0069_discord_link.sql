-- A Discord account linked to a site account (signed in with Battle.net): its id, its name
-- as Discord shows it, and when it was linked. One Discord account links to one site account.
-- A link being made is a state in web_oauth_states, bound to the user who started it.
-- Only new empty columns and an index: every account stays as it is, with no Discord linked.
ALTER TABLE web_users ADD COLUMN discord_id TEXT;
ALTER TABLE web_users ADD COLUMN discord_name TEXT;
ALTER TABLE web_users ADD COLUMN discord_linked_at INTEGER;
CREATE UNIQUE INDEX web_users_discord ON web_users(discord_id) WHERE discord_id IS NOT NULL;
ALTER TABLE web_oauth_states ADD COLUMN user_id TEXT;
