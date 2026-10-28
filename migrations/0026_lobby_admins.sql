-- Lobby admins of the hosting bots: kick, hold the start and reserve a slot.
ALTER TABLE web_users ADD COLUMN lobby_admin INTEGER NOT NULL DEFAULT 0;
