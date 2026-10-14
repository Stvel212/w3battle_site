ALTER TABLE bot_games ADD COLUMN ladder_match_id TEXT REFERENCES matches(id);
ALTER TABLE bot_games ADD COLUMN game_number INTEGER;
CREATE UNIQUE INDEX bot_games_ladder_match ON bot_games(ladder_match_id)
  WHERE ladder_match_id IS NOT NULL;
INSERT INTO schema_versions(version) VALUES(7);
