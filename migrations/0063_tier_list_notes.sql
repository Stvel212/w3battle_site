-- The author's words on a tier list: a description of the whole list and a short note
-- on any ranked item, as {"note":"...","items":{"<item>":"..."}}.
ALTER TABLE web_tier_lists ADD COLUMN notes TEXT NOT NULL DEFAULT '{}';
