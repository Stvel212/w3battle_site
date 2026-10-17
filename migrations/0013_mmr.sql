-- Legacy rating and W/L remain intact. MMR is a separate, versioned ledger.
ALTER TABLE players ADD COLUMN mmr REAL NOT NULL DEFAULT 1000;
ALTER TABLE players ADD COLUMN mmr_sigma REAL NOT NULL DEFAULT 80 CHECK(mmr_sigma BETWEEN 40 AND 80);
ALTER TABLE players ADD COLUMN mmr_games INTEGER NOT NULL DEFAULT 0 CHECK(mmr_games>=0);
CREATE INDEX players_mmr ON players(mmr DESC) WHERE mmr_games>=10;

-- Freeze the pregame estimate in the same transaction that registers the roster.
CREATE TABLE mmr_rosters (
  match_id TEXT NOT NULL REFERENCES matches(id),
  player_id TEXT NOT NULL REFERENCES players(id),
  mmr REAL NOT NULL, sigma REAL NOT NULL, games INTEGER NOT NULL,
  wins INTEGER NOT NULL, losses INTEGER NOT NULL, rank INTEGER,
  PRIMARY KEY(match_id,player_id)
);
CREATE TRIGGER capture_mmr_roster AFTER INSERT ON match_players BEGIN
  INSERT INTO mmr_rosters SELECT NEW.match_id,p.id,p.mmr,p.mmr_sigma,p.mmr_games,p.wins,p.losses,
    CASE WHEN p.mmr_games>=10 THEN 1+(SELECT COUNT(*) FROM players q
      WHERE q.mmr_games>=10 AND q.mmr>p.mmr) END
    FROM players p WHERE p.id=NEW.player_id;
END;
CREATE TABLE mmr_settlements (
  match_id TEXT PRIMARY KEY REFERENCES matches(id),
  model TEXT NOT NULL CHECK(model='winner-pl-v1'),
  source TEXT NOT NULL CHECK(source IN ('pregame','historical_replay')),
  updates TEXT NOT NULL CHECK(json_valid(updates) AND json_array_length(updates)=4),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE mmr_events (
  match_id TEXT NOT NULL REFERENCES mmr_settlements(match_id),
  player_id TEXT NOT NULL REFERENCES players(id),
  mmr_before REAL NOT NULL, mmr_after REAL NOT NULL,
  sigma_before REAL NOT NULL, sigma_after REAL NOT NULL,
  games_before INTEGER NOT NULL, probability REAL NOT NULL,
  PRIMARY KEY(match_id,player_id)
);
-- One insertion commits all four deltas and all four player states atomically.
CREATE TRIGGER apply_mmr_settlement AFTER INSERT ON mmr_settlements BEGIN
  INSERT INTO mmr_events
    SELECT NEW.match_id,p.id,p.mmr,p.mmr+json_extract(j.value,'$.delta'),
      p.mmr_sigma,MAX(40.0,p.mmr_sigma*json_extract(j.value,'$.factor')),
      p.mmr_games,json_extract(j.value,'$.probability')
    FROM json_each(NEW.updates) j JOIN players p ON p.id=json_extract(j.value,'$.id');
  SELECT CASE WHEN (SELECT COUNT(*) FROM mmr_events WHERE match_id=NEW.match_id)<>4
    THEN RAISE(ABORT,'incomplete_mmr_settlement') END;
  UPDATE players SET
    mmr=(SELECT mmr_after FROM mmr_events WHERE match_id=NEW.match_id AND player_id=players.id),
    mmr_sigma=(SELECT sigma_after FROM mmr_events WHERE match_id=NEW.match_id AND player_id=players.id),
    mmr_games=mmr_games+1
    WHERE id IN (SELECT player_id FROM mmr_events WHERE match_id=NEW.match_id);
END;
INSERT INTO schema_versions(version) VALUES(12);
