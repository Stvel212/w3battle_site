-- Character ornaments retain a bauble fallback for older versions of the site.
ALTER TABLE web_tree_ornaments ADD COLUMN ornament_character TEXT
  CHECK(ornament_character IS NULL OR ornament_character IN ('pikachu'));
