CREATE TABLE web_tree_ornaments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  season INTEGER NOT NULL,
  user_id TEXT NOT NULL REFERENCES web_users(id),
  shape TEXT NOT NULL CHECK(shape IN ('ball','star','heart','diamond')),
  color TEXT NOT NULL CHECK(color IN ('red','gold','blue','green','purple','pink')),
  wish TEXT NOT NULL CHECK(length(wish) BETWEEN 1 AND 240),
  created_at INTEGER NOT NULL,
  UNIQUE(season,user_id)
);
CREATE INDEX web_tree_season ON web_tree_ornaments(season,id DESC);
