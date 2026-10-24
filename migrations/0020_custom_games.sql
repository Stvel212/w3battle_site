-- Battle.net custom and W3Champions games declared by the map (r7). Nothing in
-- these tables reaches the ranked ledger until one admission batch promotes an
-- id: it then becomes a ranked match and a ladder session with the same id.
CREATE TABLE custom_games (
  id TEXT PRIMARY KEY CHECK(length(id)=16 AND substr(id,1,1)='g' AND NOT substr(id,2) GLOB '*[^0-9a-f]*'),
  collector_id TEXT NOT NULL REFERENCES ingestion_keys(id),
  status TEXT NOT NULL DEFAULT 'collecting' CHECK(status IN ('collecting','admitted','refused','unconfirmed')),
  created_at INTEGER NOT NULL,
  -- T0: server time of the first valid declaration, in milliseconds.
  first_valid_at INTEGER,
  decided_at INTEGER,
  reason TEXT,
  fingerprint TEXT,
  source TEXT CHECK(source IN ('w3c','custom')),
  -- Public per-source number. NULL when the admission linked an unseeded bot game.
  number INTEGER CHECK(number>0),
  contradicted_at INTEGER,
  UNIQUE(source,number),
  CHECK(status<>'admitted' OR (fingerprint IS NOT NULL AND source IS NOT NULL))
);
CREATE INDEX custom_games_due ON custom_games(status,first_valid_at);

-- Parts may arrive in any order and repeatedly. A different payload for the
-- same part is a separate row so a sender's second record can veto.
CREATE TABLE custom_declaration_parts (
  game_id TEXT NOT NULL REFERENCES custom_games(id),
  sender_slot INTEGER NOT NULL CHECK(sender_slot BETWEEN 0 AND 3),
  part_count INTEGER NOT NULL CHECK(part_count BETWEEN 1 AND 4),
  part INTEGER NOT NULL CHECK(part>=0 AND part<part_count),
  payload TEXT NOT NULL CHECK(length(payload) BETWEEN 1 AND 180),
  received_at INTEGER NOT NULL,
  PRIMARY KEY(game_id,sender_slot,part_count,part,payload)
);
-- Every check-passing record per sender (3 to 450 bytes). The fingerprint is
-- the record bytes in hex.
CREATE TABLE custom_declarations (
  game_id TEXT NOT NULL REFERENCES custom_games(id),
  sender_slot INTEGER NOT NULL CHECK(sender_slot BETWEEN 0 AND 3),
  fingerprint TEXT NOT NULL CHECK(length(fingerprint) BETWEEN 6 AND 900),
  valid INTEGER NOT NULL CHECK(valid IN (0,1)),
  received_at INTEGER NOT NULL,
  PRIMARY KEY(game_id,sender_slot,fingerprint)
);
-- Receipts for an id that is not admitted yet, replayed in arrival order. An id
-- may be unknown here: a start receipt can overtake the declaration.
CREATE TABLE custom_receipts (
  seq INTEGER PRIMARY KEY AUTOINCREMENT,
  game_id TEXT NOT NULL CHECK(length(game_id)=16),
  collector_id TEXT NOT NULL,
  identity TEXT NOT NULL,
  body TEXT NOT NULL CHECK(json_valid(body)),
  received_at INTEGER NOT NULL,
  UNIQUE(game_id,identity)
);
CREATE INDEX custom_receipts_age ON custom_receipts(received_at);
INSERT INTO schema_versions(version) VALUES(17);
