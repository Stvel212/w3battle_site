-- The site's notifications (the bell) are read from what happened: answers, votes and marks on
-- one's balance proposals. Only when the user last opened them is kept, to count what is new.
-- A new column with 0 for everyone: nothing existing changes.
ALTER TABLE web_users ADD COLUMN notify_seen_at INTEGER NOT NULL DEFAULT 0;
