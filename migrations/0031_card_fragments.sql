-- The compact c02 match card (map branch "ladder") arrives as short r8 fragments,
-- like statistics_fragments but variable length: 1-3 base32 pieces of up to 25
-- characters. A complete set is decoded and stored in match_statistics.
CREATE TABLE card_fragments (
  match_id TEXT NOT NULL REFERENCES matches(id),
  sender_slot INTEGER NOT NULL CHECK(sender_slot BETWEEN 0 AND 3),
  part INTEGER NOT NULL CHECK(part BETWEEN 0 AND 2),
  parts INTEGER NOT NULL CHECK(parts BETWEEN 1 AND 3),
  payload TEXT NOT NULL CHECK(length(payload) BETWEEN 1 AND 25),
  received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(match_id,sender_slot,part)
);
INSERT INTO schema_versions(version) VALUES(24);
