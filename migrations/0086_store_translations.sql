ALTER TABLE web_store_services ADD COLUMN source_lang TEXT NOT NULL DEFAULT 'ru';
ALTER TABLE web_store_services ADD COLUMN translations TEXT NOT NULL DEFAULT '{}';
ALTER TABLE web_store_services ADD COLUMN translation_retry_at INTEGER NOT NULL DEFAULT 0;
ALTER TABLE web_store_grants ADD COLUMN source_lang TEXT NOT NULL DEFAULT 'ru';
ALTER TABLE web_store_grants ADD COLUMN translations TEXT NOT NULL DEFAULT '{}';
CREATE TABLE web_store_translation_cache (
 id TEXT PRIMARY KEY,
 translated TEXT NOT NULL,
 created_at INTEGER NOT NULL
);
