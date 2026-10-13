-- Independent experiment storage; this does not change the ladder schema contract.
CREATE TABLE canary_receivers (
  id TEXT PRIMARY KEY,
  webhook_hash TEXT NOT NULL UNIQUE CHECK(length(webhook_hash)=64),
  reader_hash TEXT NOT NULL UNIQUE CHECK(length(reader_hash)=64),
  expires_at TEXT NOT NULL
);
CREATE TABLE canary_tokens (
  token TEXT PRIMARY KEY,
  receiver_id TEXT NOT NULL REFERENCES canary_receivers(id),
  lane TEXT NOT NULL CHECK(lane IN ('native','control')),
  UNIQUE(receiver_id,lane)
);
CREATE TABLE canary_receipts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  receiver_id TEXT NOT NULL REFERENCES canary_receivers(id),
  event_hash TEXT NOT NULL CHECK(length(event_hash)=64),
  body_hash TEXT NOT NULL CHECK(length(body_hash)=64),
  kind TEXT NOT NULL CHECK(kind IN ('validation','dns')),
  lane TEXT NOT NULL CHECK(lane IN ('validation','native','control')),
  token TEXT NOT NULL,
  reported_at TEXT NOT NULL,
  generic_data TEXT,
  received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(receiver_id,event_hash)
);
CREATE INDEX canary_receipts_receiver ON canary_receipts(receiver_id,id);
