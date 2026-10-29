-- The DNS receiver delivers the map's receipts for every host bot with a single
-- key: the one it shares with the bot of the operator who runs it. A relay key
-- may deliver receipts for another collector's ladder session, which the worker
-- then processes as that collector's, as if its bot had sent them. Any other
-- key still reaches only its own sessions.
ALTER TABLE ingestion_keys ADD COLUMN relays_receipts INTEGER NOT NULL DEFAULT 0
  CHECK(relays_receipts IN (0,1));
-- Only the receiver posts the map's own declarations, so the keys that own
-- custom games are the receiver's.
UPDATE ingestion_keys SET relays_receipts=1
  WHERE id IN (SELECT DISTINCT collector_id FROM custom_games);
INSERT INTO schema_versions(version) VALUES(23);
