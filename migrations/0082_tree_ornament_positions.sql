-- Keep the original fields readable by older clients while adding decorations and placement.
ALTER TABLE web_tree_ornaments ADD COLUMN ornament_type TEXT CHECK(ornament_type IS NULL OR ornament_type IN ('ball','star','heart','diamond','bell','icicle','candy','gift'));
ALTER TABLE web_tree_ornaments ADD COLUMN ornament_color TEXT CHECK(ornament_color IS NULL OR ornament_color IN ('red','gold','blue','green','purple','pink','silver'));
ALTER TABLE web_tree_ornaments ADD COLUMN pos_x REAL CHECK(pos_x IS NULL OR (pos_x BETWEEN 0 AND 100));
ALTER TABLE web_tree_ornaments ADD COLUMN pos_y REAL CHECK(pos_y IS NULL OR (pos_y BETWEEN 0 AND 100));
ALTER TABLE web_tree_ornaments ADD COLUMN ornament_wish TEXT CHECK(ornament_wish IS NULL OR length(ornament_wish)<=60);
