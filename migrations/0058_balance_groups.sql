-- The author's own grouping of proposals (Race Rework): a short name, empty when ungrouped.
ALTER TABLE web_balance_proposals ADD COLUMN grp TEXT NOT NULL DEFAULT '';
