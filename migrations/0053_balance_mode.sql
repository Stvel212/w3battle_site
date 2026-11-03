-- A balance proposal is made in one of three modes: a rebalance of what a race has now,
-- a rework of it, or a concept of something new. Older proposals are rebalances.
ALTER TABLE web_balance_proposals ADD COLUMN mode TEXT NOT NULL DEFAULT 'rebalance' CHECK(mode IN ('rebalance','rework','concept'));
