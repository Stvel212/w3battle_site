-- A player's card on the tier lists page may carry a name of their own; without
-- one it is "<name>'s tier list". One per player and game.
CREATE TABLE web_tier_cards (
  game_id TEXT NOT NULL,
  user_id TEXT NOT NULL REFERENCES web_users(id),
  title TEXT NOT NULL CHECK(length(title) BETWEEN 1 AND 80),
  updated_at INTEGER NOT NULL,
  PRIMARY KEY(game_id, user_id)
);
