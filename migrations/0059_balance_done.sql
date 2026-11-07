-- A proposal the developer (admins, the owner) marked done: it is in the game. Apart
-- from the verdict, so a proposal planned for the next patch can be marked done later.
ALTER TABLE web_balance_proposals ADD COLUMN done_at INTEGER;
ALTER TABLE web_balance_proposals ADD COLUMN done_by TEXT REFERENCES web_users(id);
