-- r6 preserves printable object IDs, including punctuation from Wurst's ID generator.
-- Keep the previously published r5 decoder and rows intact.
CREATE TABLE timeline6_fragments (
  match_id TEXT NOT NULL REFERENCES matches(id),
  sender_slot INTEGER NOT NULL CHECK(sender_slot BETWEEN 0 AND 3),
  part INTEGER NOT NULL CHECK(part BETWEEN 0 AND 314),
  header TEXT NOT NULL CHECK(length(header)=14),
  payload TEXT NOT NULL CHECK(length(payload)=156),
  conflicted INTEGER NOT NULL DEFAULT 0 CHECK(conflicted IN (0,1)),
  received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(match_id,sender_slot,part)
);
CREATE TRIGGER export_timeline6_insert AFTER INSERT ON timeline6_fragments BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_timeline6_update AFTER UPDATE ON timeline6_fragments BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_timeline6_delete AFTER DELETE ON timeline6_fragments BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
INSERT INTO schema_versions(version) VALUES(11);
