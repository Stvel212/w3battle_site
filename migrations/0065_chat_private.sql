CREATE TABLE web_private_messages (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 sender TEXT NOT NULL REFERENCES web_users(id),
 recipient TEXT NOT NULL REFERENCES web_users(id),
 text TEXT NOT NULL, created_at INTEGER NOT NULL
);
CREATE INDEX private_recipient ON web_private_messages(recipient,id);
CREATE INDEX private_sender ON web_private_messages(sender,id);
ALTER TABLE web_private_messages ADD COLUMN media TEXT;
CREATE TABLE web_chat_files (
 key TEXT PRIMARY KEY, user_id TEXT NOT NULL, recipient TEXT,
 name TEXT NOT NULL, size INTEGER NOT NULL, created_at INTEGER NOT NULL,
 published INTEGER NOT NULL DEFAULT 0
);
