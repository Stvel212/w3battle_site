-- A private command-address book for Warcraft's local !mute / !unmute.
-- Entries do not issue commands, ban players or mute any website chat.
CREATE TABLE web_personal_warcraft_ignore (
  user_id TEXT NOT NULL REFERENCES web_users(id) ON DELETE CASCADE,
  target_key TEXT NOT NULL,
  battletag TEXT NOT NULL CHECK(length(battletag) BETWEEN 6 AND 64),
  created_at INTEGER NOT NULL,
  PRIMARY KEY(user_id,target_key)
);
