-- The Trello board keeps its own lists (by version): the balance cards start in its
-- Balance list, Next patch and Backlog are labels, and done is the card's check mark.
-- No board was connected with the lists of 0060, so its table is made anew.
DROP TABLE IF EXISTS web_balance_trello;
CREATE TABLE web_balance_trello (
  game_id TEXT PRIMARY KEY,
  board_id TEXT NOT NULL,
  board_name TEXT NOT NULL DEFAULT '',
  board_url TEXT NOT NULL DEFAULT '',
  list_inbox TEXT NOT NULL,
  label_next TEXT NOT NULL,
  label_backlog TEXT NOT NULL,
  webhook_id TEXT,
  callback TEXT NOT NULL,
  set_by TEXT REFERENCES web_users(id),
  updated_at INTEGER NOT NULL
);
