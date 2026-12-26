-- The database read some 90 billion rows a month, more than three times what the plan has,
-- most of it by going through the whole history again to find a few rows. The tables and
-- indexes here say where those rows are. Triggers keep them, so every way of writing a game
-- is covered; the answers still come from the tables they were read from before.
--
-- A trigger here must never refuse a game, so the tables have no keys to other tables and no
-- checks. Each part goes: table, triggers, then the rows there are already. A game written
-- between two of these steps is caught by the triggers, and the filling skips what it finds.
-- test/helpers.js compares the tables with the whole history at the end of every test.

-- 1. The matches waiting for their rating. The search for one read every validated match,
-- 44,000 rows a call and 20,000 calls a day. A match too many in the queue is harmless: the
-- search looks at it once more (src/mmr.js). One that is missing would never be rated.
CREATE TABLE mmr_queue (match_id TEXT PRIMARY KEY);
-- What belongs in it: validated, rated at all, and not settled yet.
CREATE VIEW mmr_due AS SELECT m.id AS match_id FROM matches m
  WHERE m.ranked=1 AND m.status='validated'
    AND NOT EXISTS(SELECT 1 FROM unrated_matches u WHERE u.match_id=m.id)
    AND NOT EXISTS(SELECT 1 FROM mmr_settlements s WHERE s.match_id=m.id);
-- Whatever may change that names the match here, and it is put in or taken out.
CREATE VIEW mmr_queue_refresh AS SELECT NULL AS match_id;
CREATE TRIGGER mmr_queue_refresh_match INSTEAD OF INSERT ON mmr_queue_refresh BEGIN
  DELETE FROM mmr_queue WHERE match_id=NEW.match_id AND NOT EXISTS(SELECT 1 FROM mmr_due WHERE match_id=NEW.match_id);
  INSERT INTO mmr_queue(match_id) SELECT match_id FROM mmr_due WHERE match_id=NEW.match_id
    AND NOT EXISTS(SELECT 1 FROM mmr_queue WHERE match_id=NEW.match_id);
END;
CREATE TRIGGER mmr_queue_match_insert AFTER INSERT ON matches WHEN NEW.status='validated' BEGIN
  INSERT INTO mmr_queue_refresh(match_id) VALUES(NEW.id);
END;
CREATE TRIGGER mmr_queue_match_update AFTER UPDATE OF status,ranked ON matches BEGIN
  INSERT INTO mmr_queue_refresh(match_id) VALUES(NEW.id);
END;
CREATE TRIGGER mmr_queue_settled AFTER INSERT ON mmr_settlements BEGIN
  DELETE FROM mmr_queue WHERE match_id=NEW.match_id;
END;
-- A rebuild of the ranking takes every settlement away and writes them anew.
CREATE TRIGGER mmr_queue_unsettled AFTER DELETE ON mmr_settlements BEGIN
  INSERT INTO mmr_queue_refresh(match_id) VALUES(OLD.match_id);
END;
-- A custom game moves no rating until it is found to be a hosted lobby's.
CREATE TRIGGER mmr_queue_lobby_insert AFTER INSERT ON bot_games WHEN NEW.ladder_match_id IS NOT NULL BEGIN
  INSERT INTO mmr_queue_refresh(match_id) VALUES(NEW.ladder_match_id);
END;
CREATE TRIGGER mmr_queue_lobby_update AFTER UPDATE OF ladder_match_id ON bot_games WHEN NEW.ladder_match_id IS NOT NULL BEGIN
  INSERT INTO mmr_queue_refresh(match_id) VALUES(NEW.ladder_match_id);
END;
CREATE TRIGGER mmr_queue_custom_game_update AFTER UPDATE OF status,source,decided_at ON custom_games WHEN OLD.status='admitted' BEGIN
  INSERT INTO mmr_queue_refresh(match_id) VALUES(NEW.id);
END;
CREATE TRIGGER mmr_queue_custom_game_delete AFTER DELETE ON custom_games WHEN OLD.status='admitted' BEGIN
  INSERT INTO mmr_queue_refresh(match_id) VALUES(OLD.id);
END;
INSERT INTO mmr_queue(match_id) SELECT match_id FROM mmr_due
  WHERE NOT EXISTS(SELECT 1 FROM mmr_queue q WHERE q.match_id=mmr_due.match_id);
