-- W3Champions knows the country of many players: the flag of their profile, or
-- its own estimate when they chose none. It only fills a player we have none for;
-- a later DNS observation still replaces it, as one replaces an older one.
CREATE TABLE player_countries_next (
  player_id TEXT PRIMARY KEY REFERENCES players(id),
  country_code TEXT NOT NULL CHECK(length(country_code)=2 AND country_code GLOB '[A-Z][A-Z]'),
  country_source TEXT NOT NULL CHECK(country_source IN ('dns_ecs','w3champions')),
  country_observed_at INTEGER NOT NULL
);
INSERT INTO player_countries_next(player_id,country_code,country_source,country_observed_at)
  SELECT player_id,country_code,country_source,country_observed_at FROM player_countries;
DROP TABLE player_countries;
ALTER TABLE player_countries_next RENAME TO player_countries;
INSERT INTO schema_versions(version) VALUES(19);
