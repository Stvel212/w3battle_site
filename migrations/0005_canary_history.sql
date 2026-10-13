ALTER TABLE canary_tokens ADD COLUMN history_auth TEXT;
ALTER TABLE canary_tokens ADD COLUMN history_next_sync_after INTEGER NOT NULL DEFAULT 0;
ALTER TABLE canary_tokens ADD COLUMN history_synced_at TEXT;
ALTER TABLE canary_tokens ADD COLUMN history_status TEXT NOT NULL DEFAULT 'not_configured';
ALTER TABLE canary_receipts ADD COLUMN receipt_source TEXT NOT NULL DEFAULT 'webhook'
  CHECK(receipt_source IN ('webhook','canary_history'));
