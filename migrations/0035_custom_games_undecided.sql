-- Every request and the minute cron ask whether a map-declared game is due for its
-- decision. W3Champions games keep status 'collecting' once linked, so
-- custom_games_due walked all of them each time (about 930 rows, 8 million row
-- reads a day): with w3c_state in the key the check reaches the undecided games only.
CREATE INDEX custom_games_undecided ON custom_games(status,w3c_state,first_valid_at);
