-- A proposal's text, the old text and the reason have no 2000 character limit any more.
-- SQLite cannot change a CHECK, so the proposals table is rebuilt as in 0048, keeping
-- proposals, votes and comments.
PRAGMA defer_foreign_keys = on;
CREATE TABLE web_balance_proposals_new (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game_id TEXT NOT NULL,
  user_id TEXT NOT NULL REFERENCES web_users(id),
  kind TEXT NOT NULL CHECK(kind IN ('race','bonus','upgrade','hero','skill','shrine','ultimate')),
  race TEXT NOT NULL CHECK(length(race) IN (0,4)),
  code TEXT NOT NULL CHECK(length(code) = 4),
  before TEXT NOT NULL DEFAULT '',
  text TEXT NOT NULL CHECK(length(text) >= 1),
  reason TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL,
  closes_at INTEGER NOT NULL,
  verdict TEXT CHECK(verdict IN ('wontfix','next','backlog')),
  verdict_note TEXT NOT NULL DEFAULT '' CHECK(length(verdict_note) <= 500),
  verdict_by TEXT REFERENCES web_users(id),
  verdict_at INTEGER,
  deleted_at INTEGER,
  mode TEXT NOT NULL DEFAULT 'rebalance' CHECK(mode IN ('rebalance','rework','concept')),
  edited_at INTEGER
);
INSERT INTO web_balance_proposals_new(id,game_id,user_id,kind,race,code,before,text,reason,created_at,closes_at,verdict,verdict_note,verdict_by,verdict_at,deleted_at,mode,edited_at)
  SELECT id,game_id,user_id,kind,race,code,before,text,reason,created_at,closes_at,verdict,verdict_note,verdict_by,verdict_at,deleted_at,mode,edited_at FROM web_balance_proposals;
CREATE TABLE web_balance_votes_copy AS SELECT * FROM web_balance_votes;
CREATE TABLE web_balance_comments_copy AS SELECT * FROM web_balance_comments;
DROP TABLE web_balance_votes;
DROP TABLE web_balance_comments;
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
CREATE TABLE web_balance_comments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  proposal_id INTEGER NOT NULL REFERENCES web_balance_proposals(id),
  user_id TEXT NOT NULL REFERENCES web_users(id),
  text TEXT NOT NULL CHECK(length(text) BETWEEN 1 AND 1000),
  created_at INTEGER NOT NULL,
  deleted_at INTEGER
);
INSERT INTO web_balance_comments SELECT id,proposal_id,user_id,text,created_at,deleted_at FROM web_balance_comments_copy;
CREATE INDEX web_balance_comments_proposal ON web_balance_comments(proposal_id, deleted_at, created_at);
CREATE INDEX web_balance_comments_recent ON web_balance_comments(deleted_at, created_at DESC);
DROP TABLE web_balance_votes_copy;
DROP TABLE web_balance_comments_copy;
