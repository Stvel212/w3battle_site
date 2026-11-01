-- Admins pin the best tier lists to the top of the tier list page.
ALTER TABLE web_tier_lists ADD COLUMN pinned_at INTEGER;
CREATE INDEX web_tier_lists_pinned ON web_tier_lists(game_id, pinned_at DESC) WHERE pinned_at IS NOT NULL AND deleted_at IS NULL;
