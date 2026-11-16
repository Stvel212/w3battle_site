-- Bot games still pending six hours after their start are closed as void (no MMR);
-- each keeps why: what the map had sent by then, to debug or fix it later.
--   no_receipts      the map sent nothing for the game, not even its start
--   start_only       start receipts only, no result or departure from anyone
--   missing_ballots  some results came, but fewer than the four the result needs
CREATE TABLE stale_match_closures (
  match_id TEXT PRIMARY KEY REFERENCES matches(id),
  reason TEXT NOT NULL CHECK(reason IN ('no_receipts','start_only','missing_ballots')),
  detail TEXT NOT NULL CHECK(json_valid(detail)),
  closed_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
