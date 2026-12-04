-- A W3Champions punishment for manipulation (§2) is a mute or a ban, as the moderator chooses: the
-- choice is kept with it. NULL: as the offence says (a chat offence a mute, one in the game a ban).
ALTER TABLE web_mod_punishments ADD COLUMN kind TEXT CHECK (kind IN ('mute','ban'));
