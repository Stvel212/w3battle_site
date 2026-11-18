CREATE TABLE web_store_services (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL CHECK(length(title) BETWEEN 1 AND 80),
  category TEXT NOT NULL CHECK(length(category) BETWEEN 1 AND 40),
  description TEXT NOT NULL DEFAULT '' CHECK(length(description)<=3000),
  features TEXT NOT NULL DEFAULT '[]',
  icon TEXT NOT NULL DEFAULT 'crown' CHECK(icon IN ('crown','palette','shield','gift','star')),
  color TEXT NOT NULL DEFAULT 'gold' CHECK(color IN ('gold','green','blue','purple','red')),
  days INTEGER NOT NULL DEFAULT 0 CHECK(days BETWEEN 0 AND 3650),
  published INTEGER NOT NULL DEFAULT 0 CHECK(published IN (0,1)),
  sort_order INTEGER NOT NULL DEFAULT 0 CHECK(sort_order BETWEEN 0 AND 9999),
  revision INTEGER NOT NULL DEFAULT 1,
  created_by TEXT NOT NULL REFERENCES web_users(id),
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
CREATE INDEX web_store_catalog ON web_store_services(published,sort_order,title);
CREATE TABLE web_store_grants (
  id TEXT PRIMARY KEY,
  service_id TEXT NOT NULL REFERENCES web_store_services(id),
  user_id TEXT NOT NULL REFERENCES web_users(id),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  features TEXT NOT NULL,
  category TEXT NOT NULL,
  icon TEXT NOT NULL,
  color TEXT NOT NULL,
  days INTEGER NOT NULL,
  granted_by TEXT NOT NULL REFERENCES web_users(id),
  granted_at INTEGER NOT NULL,
  expires_at INTEGER,
  note TEXT NOT NULL DEFAULT '',
  revoked_at INTEGER,
  revoked_by TEXT REFERENCES web_users(id),
  revoke_reason TEXT NOT NULL DEFAULT ''
);
CREATE INDEX web_store_inventory ON web_store_grants(user_id,granted_at DESC);
CREATE INDEX web_store_active ON web_store_grants(user_id,service_id,revoked_at,expires_at);
