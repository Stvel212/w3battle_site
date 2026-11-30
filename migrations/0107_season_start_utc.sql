-- Owner's time correction, 30 November 2026: the season starts on 1 December
-- at 00:00 UTC (03:00 Moscow), not three hours earlier. Keep the existing scope,
-- 1500 initial MMR, three placement games and new season records.
-- This only reschedules a future boundary; it does not reset anyone now.
UPDATE mmr_seasons SET starts_at='2026-12-01 00:00:00' WHERE id=1;
UPDATE export_revision SET revision=revision+1 WHERE id=1;
