-- The balance section's Trello board: a card for each proposal the developer marks for
-- the next patch or the backlog, or marks done; moving a card on the board marks the
-- proposal on the site the same way.
ALTER TABLE web_balance_proposals ADD COLUMN trello_card TEXT;
CREATE UNIQUE INDEX web_balance_trello_card ON web_balance_proposals(trello_card) WHERE trello_card IS NOT NULL;
CREATE TABLE web_balance_trello (
  game_id TEXT PRIMARY KEY,
  board_id TEXT NOT NULL,
  board_name TEXT NOT NULL DEFAULT '',
  board_url TEXT NOT NULL DEFAULT '',
  list_next TEXT NOT NULL,
  list_backlog TEXT NOT NULL,
  list_done TEXT NOT NULL,
  webhook_id TEXT,
  callback TEXT NOT NULL,
  set_by TEXT REFERENCES web_users(id),
  updated_at INTEGER NOT NULL
);
