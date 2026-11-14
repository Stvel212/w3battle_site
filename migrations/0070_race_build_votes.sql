-- "Useful" marks on race builds: one a signed-in player, never on their own build. The list
-- sorts by them. A new table only: every build stays as it is, with none yet.
CREATE TABLE web_race_build_votes (
  build_id INTEGER NOT NULL REFERENCES web_race_builds(id),
  user_id TEXT NOT NULL REFERENCES web_users(id),
  created_at INTEGER NOT NULL,
  PRIMARY KEY (build_id, user_id)
);
CREATE INDEX web_race_build_votes_user ON web_race_build_votes(user_id);
