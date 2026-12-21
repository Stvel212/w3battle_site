-- Host control identities are separate from the ranked game collectors in bots.
-- BOT2 starts unpaired, with its own revision, empty report and no pending command.
INSERT INTO host_bots(id,game_id) VALUES('bot2','survival-chaos');
-- A lost exchange response may only be retried with that same code AND key.
ALTER TABLE host_bots ADD COLUMN paired_code_hash TEXT;
CREATE UNIQUE INDEX host_bot_agent_key ON host_bots(token_hash) WHERE token_hash IS NOT NULL;
CREATE UNIQUE INDEX host_bot_pairing_code ON host_bots(pairing_hash) WHERE pairing_hash IS NOT NULL;

-- Bans still cover the whole game. Only their origin is specific to a lobby.
ALTER TABLE web_game_ban_events ADD COLUMN bot_id TEXT REFERENCES host_bots(id);
UPDATE web_game_ban_events SET bot_id='bot1' WHERE source='lobby';

-- Avoid counting BOT2's last lobby heartbeat after its match has already started.
CREATE INDEX bot_games_bot2_number ON bot_games(game_number,bot_id)
  WHERE is_test=0 AND game_number>=1000000;
