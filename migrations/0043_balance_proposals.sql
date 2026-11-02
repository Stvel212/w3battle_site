-- Balance proposals: helpers propose a change to a race or one of its bonuses, the
-- other helpers vote for or against (against needs a reason) for a week, then the
-- votes close it. The map's developer marks what becomes of it.
-- balance_role: 'helper' votes and proposes; 'developer' also grants helpers and
-- gives verdicts. Admins and the owner act as developers without the column.
ALTER TABLE web_users ADD COLUMN balance_role TEXT CHECK(balance_role IN ('helper','developer'));
-- kind 'race': code is the race; kind 'bonus': code is one of race's bonuses.
-- verdict: 'wontfix' (won't do), 'next' (in the next patch), 'backlog' (good idea, hard to do).
CREATE TABLE web_balance_proposals (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game_id TEXT NOT NULL,
  user_id TEXT NOT NULL REFERENCES web_users(id),
  kind TEXT NOT NULL CHECK(kind IN ('race','bonus')),
  race TEXT NOT NULL CHECK(length(race) = 4),
  code TEXT NOT NULL CHECK(length(code) = 4),
  text TEXT NOT NULL CHECK(length(text) BETWEEN 1 AND 2000),
  created_at INTEGER NOT NULL,
  closes_at INTEGER NOT NULL,
  verdict TEXT CHECK(verdict IN ('wontfix','next','backlog')),
  verdict_note TEXT NOT NULL DEFAULT '' CHECK(length(verdict_note) <= 500),
  verdict_by TEXT REFERENCES web_users(id),
  verdict_at INTEGER,
  deleted_at INTEGER
);
CREATE INDEX web_balance_proposals_recent ON web_balance_proposals(game_id, deleted_at, created_at DESC);
-- vote: 1 for, -1 against; an against vote carries its reason in comment.
CREATE TABLE web_balance_votes (
  proposal_id INTEGER NOT NULL REFERENCES web_balance_proposals(id),
  user_id TEXT NOT NULL REFERENCES web_users(id),
  vote INTEGER NOT NULL CHECK(vote IN (1,-1)),
  comment TEXT NOT NULL DEFAULT '' CHECK(length(comment) <= 1000 AND (vote = 1 OR length(comment) >= 1)),
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  PRIMARY KEY(proposal_id, user_id)
);
