CREATE TABLE player_countries (
  player_id TEXT PRIMARY KEY REFERENCES players(id),
  country_code TEXT NOT NULL CHECK(length(country_code)=2 AND country_code GLOB '[A-Z][A-Z]'),
  country_source TEXT NOT NULL CHECK(country_source='dns_ecs'),
  country_observed_at INTEGER NOT NULL
);
INSERT INTO schema_versions(version) VALUES (16);
