-- W3Champions games the map's card has not reached five hours after their end:
-- what the map did send (reason), and the statistics read from the game's
-- W3Champions replay (payload, in the card's shape) once a try succeeds.
CREATE TABLE w3c_gaps (
  w3c_id TEXT PRIMARY KEY REFERENCES w3c_imports(w3c_id),
  match_id TEXT NOT NULL REFERENCES matches(id),
  noticed_at INTEGER NOT NULL,
  reason TEXT NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 0,
  tried_at INTEGER,
  outcome TEXT,
  payload TEXT CHECK(payload IS NULL OR json_valid(payload))
);
CREATE INDEX w3c_gaps_match ON w3c_gaps(match_id);
CREATE TRIGGER export_w3c_gap_statistics AFTER UPDATE OF payload ON w3c_gaps WHEN NEW.payload IS NOT NULL BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
