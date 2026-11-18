CREATE TABLE web_store_images (
 id TEXT PRIMARY KEY,
 created_by TEXT NOT NULL REFERENCES web_users(id),
 created_at INTEGER NOT NULL
);
ALTER TABLE web_store_services ADD COLUMN image_id TEXT NOT NULL DEFAULT '';
ALTER TABLE web_store_grants ADD COLUMN image_id TEXT NOT NULL DEFAULT '';
