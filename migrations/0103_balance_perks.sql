-- Patch 1.6 perk cards on Balance (/balance/perks): a proposal for a race or one of its bonuses
-- whose change is a list of perks (cold and fire resistance, damage to a race) as JSON
-- [{"t":"cold"|"fire"|"dmg","v":integer,"r":race code for dmg}]. NULL for every other proposal.
ALTER TABLE web_balance_proposals ADD COLUMN perks TEXT;
