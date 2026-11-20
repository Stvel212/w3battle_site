-- The card's own status (cancelled, rejected), apart from the developer's mark.
ALTER TABLE web_balance_proposals ADD COLUMN card_status TEXT CHECK(card_status IN ('cancelled','rejected'));
