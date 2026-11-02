-- Balance proposals also cover a race's heroes and fortress skills (Z/X), and the
-- shrines and ultimates every race shares; those have no race (''). SQLite cannot
-- change a CHECK, so both tables are rebuilt as in 0045, keeping proposals and votes.
CREATE TABLE web_balance_proposals_new (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game_id TEXT NOT NULL,
  user_id TEXT NOT NULL REFERENCES web_users(id),
  kind TEXT NOT NULL CHECK(kind IN ('race','bonus','upgrade','hero','skill','shrine','ultimate')),
  race TEXT NOT NULL CHECK(length(race) IN (0,4)),
  code TEXT NOT NULL CHECK(length(code) = 4),
  before TEXT NOT NULL DEFAULT '' CHECK(length(before) <= 2000),
  text TEXT NOT NULL CHECK(length(text) BETWEEN 1 AND 2000),
  reason TEXT NOT NULL DEFAULT '' CHECK(length(reason) <= 2000),
  created_at INTEGER NOT NULL,
  closes_at INTEGER NOT NULL,
  verdict TEXT CHECK(verdict IN ('wontfix','next','backlog')),
  verdict_note TEXT NOT NULL DEFAULT '' CHECK(length(verdict_note) <= 500),
  verdict_by TEXT REFERENCES web_users(id),
  verdict_at INTEGER,
  deleted_at INTEGER
);
INSERT INTO web_balance_proposals_new SELECT * FROM web_balance_proposals;
CREATE TABLE web_balance_votes_copy AS SELECT * FROM web_balance_votes;
DROP TABLE web_balance_votes;
DROP TABLE web_balance_proposals;
ALTER TABLE web_balance_proposals_new RENAME TO web_balance_proposals;
CREATE INDEX web_balance_proposals_recent ON web_balance_proposals(game_id, deleted_at, created_at DESC);
CREATE TABLE web_balance_votes (
  proposal_id INTEGER NOT NULL REFERENCES web_balance_proposals(id),
  user_id TEXT NOT NULL REFERENCES web_users(id),
  vote INTEGER NOT NULL CHECK(vote IN (1,-1)),
  comment TEXT NOT NULL DEFAULT '' CHECK(length(comment) <= 1000 AND (vote = 1 OR length(comment) >= 1)),
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY(proposal_id, user_id)
);
INSERT INTO web_balance_votes SELECT proposal_id,user_id,vote,comment,created_at,updated_at FROM web_balance_votes_copy;
DROP TABLE web_balance_votes_copy;
