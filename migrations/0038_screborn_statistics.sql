-- W3Champions games the map's own card never reached take races, bonuses, aura,
-- ultimate and places from screborn.uk, which reads the same games' replays and
-- publishes them once a day. Each game is asked at most twice a day.
CREATE TABLE screborn_statistics (
  match_id TEXT PRIMARY KEY REFERENCES matches(id),
  payload TEXT NOT NULL CHECK(json_valid(payload)),
  imported_at INTEGER NOT NULL
);
CREATE TABLE screborn_lookups (
  w3c_id TEXT PRIMARY KEY REFERENCES w3c_imports(w3c_id),
  looked_up_at INTEGER NOT NULL
);
CREATE TRIGGER export_screborn_insert AFTER INSERT ON screborn_statistics BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
