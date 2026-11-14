-- The developers' board: the developer who took a card or a proposal to do ("I'll take it").
-- Only new empty columns: every card and proposal keeps what it has, with no one on it yet.
ALTER TABLE web_dev_cards ADD COLUMN owner_id TEXT REFERENCES web_users(id);
ALTER TABLE web_balance_proposals ADD COLUMN owner_id TEXT REFERENCES web_users(id);
