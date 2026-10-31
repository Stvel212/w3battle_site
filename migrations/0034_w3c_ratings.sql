-- W3Champions' own rating of each imported game, as its match API reports it.
-- Shown beside the site's pools, never mixed into them.
CREATE TABLE w3c_import_ratings (
  w3c_id TEXT NOT NULL REFERENCES w3c_imports(w3c_id),
  battletag TEXT NOT NULL COLLATE NOCASE,
  mmr_before INTEGER NOT NULL CHECK(mmr_before BETWEEN 0 AND 10000),
  mmr_after INTEGER NOT NULL CHECK(mmr_after BETWEEN 0 AND 10000),
  PRIMARY KEY(w3c_id,battletag)
);
-- Daily exports list these ratings, so a new one is a source change.
CREATE TRIGGER export_w3c_import_ratings_insert AFTER INSERT ON w3c_import_ratings BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
INSERT INTO schema_versions(version) VALUES(26);
