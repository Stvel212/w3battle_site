-- A proposal's author, or a developer, can correct its text; edited_at says when.
ALTER TABLE web_balance_proposals ADD COLUMN edited_at INTEGER;
