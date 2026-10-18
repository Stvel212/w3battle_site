-- Ranking eligibility changes; past frozen rosters and rating events stay intact.
DROP INDEX players_mmr;
CREATE INDEX players_mmr ON players(mmr DESC) WHERE mmr_games>=3;
DROP TRIGGER capture_mmr_roster;
CREATE TRIGGER capture_mmr_roster AFTER INSERT ON match_players BEGIN
  INSERT INTO mmr_rosters SELECT NEW.match_id,p.id,p.mmr,p.mmr_sigma,p.mmr_games,p.wins,p.losses,
    CASE WHEN p.mmr_games>=3 THEN 1+(SELECT COUNT(*) FROM players q
      WHERE q.mmr_games>=3 AND q.mmr>p.mmr) END
    FROM players p WHERE p.id=NEW.player_id;
END;
INSERT INTO schema_versions(version) VALUES(13);
