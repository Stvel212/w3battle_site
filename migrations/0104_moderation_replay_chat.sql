-- A Battle.net report comes with its replay: the file goes up first, waits here for the report
-- (a day at most), and the report takes it. The replay's chat, read from the file, is kept with
-- the report on a table of its own, so the queue's lists do not carry it; the report keeps how
-- many messages it has.
CREATE TABLE web_mod_replay_stage (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game_id TEXT NOT NULL,
  user_id TEXT NOT NULL REFERENCES web_users(id),
  key TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  size INTEGER NOT NULL,
  chat TEXT NOT NULL,
  chat_n INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL
);
CREATE INDEX web_mod_replay_stage_age ON web_mod_replay_stage(created_at);
CREATE TABLE web_mod_replay_chats (
  report_id INTEGER PRIMARY KEY REFERENCES web_mod_reports(id),
  chat TEXT NOT NULL
);
ALTER TABLE web_mod_reports ADD COLUMN replay_chat_n INTEGER;
