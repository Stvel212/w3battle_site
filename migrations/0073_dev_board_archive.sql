-- The developers' board: a released patch put in the archive. What was done in it (cards
-- and proposals marked done with that patch) leaves the board; the rows themselves stay.
CREATE TABLE web_dev_archived_patches (
  game_id TEXT NOT NULL,
  patch TEXT NOT NULL CHECK(length(patch) BETWEEN 1 AND 40),
  user_id TEXT REFERENCES web_users(id),
  archived_at INTEGER NOT NULL,
  PRIMARY KEY (game_id, patch)
);
