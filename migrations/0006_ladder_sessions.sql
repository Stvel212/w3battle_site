-- Tickets bind DNS reports to a host-registered, immutable roster.
CREATE TABLE ladder_sessions (
  match_id TEXT PRIMARY KEY REFERENCES matches(id),
  ticket TEXT NOT NULL UNIQUE CHECK(length(ticket)=15),
  snapshot TEXT NOT NULL CHECK(json_valid(snapshot)),
  expires_at INTEGER NOT NULL
);
CREATE TABLE ladder_receipts (
  ticket TEXT NOT NULL REFERENCES ladder_sessions(ticket),
  slot INTEGER NOT NULL CHECK(slot BETWEEN 0 AND 3),
  event TEXT NOT NULL CHECK(event IN ('s','l','w0','w1','w2','w3','v')),
  received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(ticket,slot,event)
);
INSERT INTO schema_versions(version) VALUES(5);
