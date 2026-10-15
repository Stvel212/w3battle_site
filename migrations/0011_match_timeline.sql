CREATE TABLE timeline_fragments (
  match_id TEXT NOT NULL REFERENCES matches(id),
  sender_slot INTEGER NOT NULL CHECK(sender_slot BETWEEN 0 AND 3),
  part INTEGER NOT NULL CHECK(part BETWEEN 0 AND 272),
  header TEXT NOT NULL CHECK(length(header)=14),
  payload TEXT NOT NULL CHECK(length(payload)=165),
  conflicted INTEGER NOT NULL DEFAULT 0 CHECK(conflicted IN (0,1)),
  received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(match_id,sender_slot,part)
);
CREATE TRIGGER export_timeline_insert AFTER INSERT ON timeline_fragments BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_timeline_update AFTER UPDATE ON timeline_fragments BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_timeline_delete AFTER DELETE ON timeline_fragments BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
INSERT INTO schema_versions(version) VALUES(10);
