-- The ranked maps, edited from the admin panel: the map name the bot reports
-- (the map's own name in war3map.w3i), the versions it may report with it, and
-- what a lobby of it gets: 'mmr' (rating packet v4), 'legacy' (the 1.59 packet)
-- or 'list' (its games only count and are listed, no lobby session).
CREATE TABLE ranked_maps (
  name TEXT PRIMARY KEY CHECK(length(name) BETWEEN 1 AND 100),
  versions TEXT NOT NULL DEFAULT '',
  session TEXT NOT NULL DEFAULT 'mmr' CHECK(session IN ('mmr','legacy','list')),
  updated_at INTEGER NOT NULL DEFAULT 0
);
INSERT INTO ranked_maps(name,versions,session) VALUES
  ('Survival Chaos Reforged Rank','1.59','legacy'),
  ('Survival Chaos Reborn','','list'),
  ('Survival Chaos Reforged 1.59a Ranked','1.59a','mmr'),
  ('Survival Chaos Reborn 1.59a_fix5 Ranked','1.59a,1.59a_fix5,1.59a fix5,1.59a-fix5','mmr');
