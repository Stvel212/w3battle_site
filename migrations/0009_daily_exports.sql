-- Preserve the first accepted payload without changing terminal-ballot identity.
-- Earlier payloads were discarded: NULL explicitly means unavailable, not empty.
ALTER TABLE mmd_ballots ADD COLUMN messages TEXT CHECK(messages IS NULL OR json_valid(messages));
ALTER TABLE mmd_ballots ADD COLUMN source TEXT NOT NULL DEFAULT 'derived_result'
  CHECK(source IN ('derived_result','collector_mmd','dns_result'));

-- A conservative discovery revision changes even when a late result affects an
-- older day. Consumers re-read the index and revalidate daily pages using ETags.
CREATE TABLE export_revision (
  id INTEGER PRIMARY KEY CHECK(id=1),
  revision INTEGER NOT NULL DEFAULT 0
);
INSERT INTO export_revision(id) VALUES(1);
INSERT INTO schema_versions(version) VALUES(8);
CREATE TRIGGER export_matches_insert AFTER INSERT ON matches BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_matches_update AFTER UPDATE ON matches BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_matches_delete AFTER DELETE ON matches BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_match_players_insert AFTER INSERT ON match_players BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_match_players_update AFTER UPDATE ON match_players BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_match_players_delete AFTER DELETE ON match_players BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_mmd_ballots_insert AFTER INSERT ON mmd_ballots BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_mmd_ballots_update AFTER UPDATE ON mmd_ballots BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_mmd_ballots_delete AFTER DELETE ON mmd_ballots BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_reports_insert AFTER INSERT ON reports BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_reports_update AFTER UPDATE ON reports BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_reports_delete AFTER DELETE ON reports BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_bot_games_insert AFTER INSERT ON bot_games BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_bot_games_update AFTER UPDATE ON bot_games BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_bot_games_delete AFTER DELETE ON bot_games BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_bot_game_players_insert AFTER INSERT ON bot_game_players BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_bot_game_players_update AFTER UPDATE ON bot_game_players BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_bot_game_players_delete AFTER DELETE ON bot_game_players BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_ladder_receipts_insert AFTER INSERT ON ladder_receipts BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_ladder_receipts_update AFTER UPDATE ON ladder_receipts BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_ladder_receipts_delete AFTER DELETE ON ladder_receipts BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_ladder_departures_insert AFTER INSERT ON ladder_departures BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_ladder_departures_update AFTER UPDATE ON ladder_departures BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
CREATE TRIGGER export_ladder_departures_delete AFTER DELETE ON ladder_departures BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
