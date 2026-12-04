-- Shrine ability cards on Balance (/balance/shrine-abilities): a proposal for a shrine ability (kind shrine)
-- written as levels, {"n": the ability's name, "l": ["level 1 text", ...]} with 1 to 9 levels.
-- NULL for every other proposal.
ALTER TABLE web_balance_proposals ADD COLUMN shrine TEXT;
