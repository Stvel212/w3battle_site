CREATE TABLE web_profile_friends (
  low_id TEXT NOT NULL REFERENCES web_users(id),
  high_id TEXT NOT NULL REFERENCES web_users(id),
  sender_id TEXT NOT NULL REFERENCES web_users(id),
  accepted INTEGER NOT NULL DEFAULT 0 CHECK(accepted IN (0,1)),
  created_at INTEGER NOT NULL,
  PRIMARY KEY(low_id,high_id),
  CHECK(low_id < high_id),
  CHECK(sender_id IN (low_id,high_id))
);
CREATE INDEX web_profile_friends_high ON web_profile_friends(high_id,accepted);
CREATE TABLE web_profile_wall (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  owner_id TEXT NOT NULL REFERENCES web_users(id),
  author_id TEXT NOT NULL REFERENCES web_users(id),
  text TEXT NOT NULL CHECK(length(text) BETWEEN 1 AND 1000),
  created_at INTEGER NOT NULL,
  deleted_at INTEGER
);
CREATE INDEX web_profile_wall_owner ON web_profile_wall(owner_id,deleted_at,id DESC);
CREATE TABLE web_profile_visits (
  owner_id TEXT NOT NULL REFERENCES web_users(id),
  visitor_id TEXT NOT NULL REFERENCES web_users(id),
  seen_at INTEGER NOT NULL,
  PRIMARY KEY(owner_id,visitor_id)
);
CREATE INDEX web_profile_visits_recent ON web_profile_visits(owner_id,seen_at DESC);
CREATE TABLE web_profile_thanks (
  owner_id TEXT NOT NULL REFERENCES web_users(id),
  author_id TEXT NOT NULL REFERENCES web_users(id),
  created_at INTEGER NOT NULL,
  PRIMARY KEY(owner_id,author_id),
  CHECK(owner_id <> author_id)
);
