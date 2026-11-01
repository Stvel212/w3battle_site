-- Players we know no country for are looked up on W3Champions (the flag of their
-- profile, else its own estimate), at most once a week each.
CREATE TABLE w3c_country_lookups (
  player_id TEXT PRIMARY KEY REFERENCES players(id),
  looked_up_at INTEGER NOT NULL
);
