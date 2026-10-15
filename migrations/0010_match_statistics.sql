CREATE TABLE statistics_fragments (
  match_id TEXT NOT NULL REFERENCES matches(id),
  sender_slot INTEGER NOT NULL CHECK(sender_slot BETWEEN 0 AND 3),
  part INTEGER NOT NULL CHECK(part BETWEEN 0 AND 2),
  payload TEXT NOT NULL CHECK(length(payload)=CASE part WHEN 2 THEN 95 ELSE 100 END),
  received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(match_id,sender_slot,part)
);
CREATE TABLE match_statistics (
  match_id TEXT NOT NULL REFERENCES matches(id),
  sender_slot INTEGER NOT NULL CHECK(sender_slot BETWEEN 0 AND 3),
  payload TEXT NOT NULL CHECK(json_valid(payload)),
  received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(match_id,sender_slot)
);
CREATE TRIGGER export_statistics_insert AFTER INSERT ON match_statistics BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_statistics_update AFTER UPDATE ON match_statistics BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_statistics_delete AFTER DELETE ON match_statistics BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
INSERT INTO schema_versions(version) VALUES(9);
