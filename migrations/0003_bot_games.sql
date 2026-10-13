CREATE TABLE bots (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  collector_id TEXT NOT NULL REFERENCES ingestion_keys(id),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE bot_games (
  id TEXT PRIMARY KEY,
  bot_id TEXT NOT NULL REFERENCES bots(id),
  game_name TEXT NOT NULL,
  map_name TEXT NOT NULL,
  map_version TEXT,
  started_at TEXT NOT NULL,
  is_test INTEGER NOT NULL DEFAULT 0 CHECK(is_test IN (0,1)),
  payload_hash TEXT NOT NULL CHECK(length(payload_hash)=64),
  received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE bot_game_players (
  game_id TEXT NOT NULL REFERENCES bot_games(id),
  player_id TEXT NOT NULL REFERENCES players(id),
  slot INTEGER NOT NULL CHECK(slot BETWEEN 0 AND 23),
  display_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK(role IN ('player','observer')),
  battle_net_region TEXT CHECK(battle_net_region IN ('eu','us','use','usw','kr','cn')),
  PRIMARY KEY(game_id,player_id),
  UNIQUE(game_id,slot)
);
CREATE INDEX bot_games_recent ON bot_games(is_test,started_at DESC,id DESC);
CREATE INDEX bot_games_by_bot ON bot_games(bot_id,is_test,started_at DESC,id DESC);
CREATE INDEX bot_participations_by_player ON bot_game_players(player_id,role,game_id);
INSERT INTO schema_versions(version) VALUES (3);
