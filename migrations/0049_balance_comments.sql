-- Helpers discuss a proposal in comments of their own, apart from their votes; the
-- author answers there too. A comment is removed by its author or the developer.
CREATE TABLE web_balance_comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  proposal_id INTEGER NOT NULL REFERENCES web_balance_proposals(id),
  user_id TEXT NOT NULL REFERENCES web_users(id),
  text TEXT NOT NULL CHECK(length(text) BETWEEN 1 AND 1000),
  created_at INTEGER NOT NULL,
  deleted_at INTEGER
);
CREATE INDEX web_balance_comments_proposal ON web_balance_comments(proposal_id, deleted_at, created_at);
CREATE INDEX web_balance_comments_recent ON web_balance_comments(deleted_at, created_at DESC);
