-- A W3Champions game the map declared waits here, with its staged statistics and
-- timeline, until the hourly import finds the same game in the W3Champions API:
-- the API gives the BattleTags and the result, the map the slots and the details.
ALTER TABLE custom_games ADD COLUMN w3c_state TEXT CHECK(w3c_state IN ('waiting','linked'));
ALTER TABLE custom_games ADD COLUMN w3c_match_id TEXT REFERENCES matches(id);
-- Few games wait at once: the sweeps read them through these partial indexes only.
CREATE INDEX custom_games_w3c_start ON custom_games(first_valid_at) WHERE w3c_state='waiting';
CREATE INDEX custom_games_w3c_decided ON custom_games(decided_at) WHERE w3c_state='waiting';
-- Writes to matches check this reference: never by scanning the games.
CREATE INDEX custom_games_w3c_match ON custom_games(w3c_match_id);
INSERT INTO schema_versions(version) VALUES(20);
