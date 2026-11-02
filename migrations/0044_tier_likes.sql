CREATE TABLE web_tier_likes (
  list_id INTEGER NOT NULL REFERENCES web_tier_lists(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES web_users(id) ON DELETE CASCADE,
  PRIMARY KEY (list_id, user_id)
);
