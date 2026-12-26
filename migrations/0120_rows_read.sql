-- The database read some 90 billion rows a month, more than three times what the plan has,
-- most of it by going through the whole history again to find a few rows. The tables and
-- indexes here say where those rows are. Triggers keep them, so every way of writing a game
-- is covered; the answers still come from the tables they were read from before.
--
-- A trigger here must never refuse a game, so the tables have no keys to other tables and no
-- checks. Each part goes: table, triggers, then the rows there are already. Wrangler sends the
-- file whole and D1 runs it as one transaction, so no game is written in the middle of it.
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

-- 2. The games of the match history: which it shows, when each began, and how many a day. Its
-- rules (src/match-history.js) look into nine tables, so a page of twenty games, the count of all
-- of them, or one day went through every game there has been. The two views below follow the same
-- rules. What a game looks like is still read from its own tables, under those same rules.
CREATE TABLE history_games (
  id TEXT,       -- the match, or a lobby that has none
  game_id TEXT,  -- the hosted lobby
  match_id TEXT,
  map_name TEXT, -- the lobby's: it shows while that is a ranked map. '' for a match without a lobby
  at REAL,       -- its start as julianday() gives it, or its registration when no start is known
  day TEXT       -- the date of the same moment
);
CREATE INDEX history_games_at ON history_games(at DESC,id DESC,map_name);
CREATE INDEX history_games_day ON history_games(day);
CREATE INDEX history_games_lobby ON history_games(game_id) WHERE game_id IS NOT NULL;
CREATE INDEX history_games_match ON history_games(match_id) WHERE match_id IS NOT NULL;
CREATE VIEW history_lobbies AS
  SELECT COALESCE(g.ladder_match_id,g.id) AS id,g.id AS game_id,g.ladder_match_id AS match_id,g.map_name,
    julianday(g.started_at) AS at,date(g.started_at) AS day
  FROM bot_games g WHERE g.is_test=0;
CREATE VIEW history_matches AS
  SELECT id,NULL AS game_id,id AS match_id,'' AS map_name,julianday(began) AS at,date(began) AS day FROM (
    SELECT m.id,COALESCE(strftime('%Y-%m-%dT%H:%M:%fZ',c.first_valid_at/1000.0,'unixepoch'),w.started_at,
      (SELECT MIN(r.received_at) FROM ladder_receipts r JOIN ladder_sessions s ON s.ticket=r.ticket
        WHERE s.match_id=m.id AND r.event='s'),m.created_at) AS began
    FROM matches m LEFT JOIN custom_games c ON c.id=m.id AND c.status='admitted'
      LEFT JOIN w3c_imports w ON w.match_id=m.id
    WHERE m.ranked=1 AND NOT EXISTS(SELECT 1 FROM bot_games g WHERE g.ladder_match_id=m.id)
      AND (c.id IS NOT NULL OR w.match_id IS NOT NULL OR m.status='validated'
        OR EXISTS(SELECT 1 FROM reports WHERE match_id=m.id)
        OR EXISTS(SELECT 1 FROM ladder_receipts r JOIN ladder_sessions s ON s.ticket=r.ticket
          WHERE s.match_id=m.id AND r.event='s')));

-- How many games a day has, by map: the index of the days and the count of the whole list.
CREATE TABLE history_days (day TEXT,map_name TEXT,games INTEGER,PRIMARY KEY(day,map_name));
CREATE TRIGGER history_days_more AFTER INSERT ON history_games BEGIN
  INSERT INTO history_days(day,map_name,games) SELECT NEW.day,NEW.map_name,0
    WHERE NOT EXISTS(SELECT 1 FROM history_days WHERE day IS NEW.day AND map_name IS NEW.map_name);
  UPDATE history_days SET games=games+1 WHERE day IS NEW.day AND map_name IS NEW.map_name;
END;
CREATE TRIGGER history_days_less AFTER DELETE ON history_games BEGIN
  UPDATE history_days SET games=games-1 WHERE day IS OLD.day AND map_name IS OLD.map_name;
END;

-- A match without a lobby is in the history, or not, for one of many reasons, so whatever may
-- change that only names the match here, and its row is made anew from the view if it differs.
CREATE VIEW history_refresh AS SELECT NULL AS match_id;
CREATE TRIGGER history_refresh_match INSTEAD OF INSERT ON history_refresh BEGIN
  DELETE FROM history_games WHERE match_id=NEW.match_id AND game_id IS NULL AND NOT EXISTS(
    SELECT 1 FROM history_matches h WHERE h.match_id=NEW.match_id AND h.at IS history_games.at AND h.day IS history_games.day);
  INSERT INTO history_games(id,game_id,match_id,map_name,at,day)
    SELECT id,game_id,match_id,map_name,at,day FROM history_matches WHERE match_id=NEW.match_id
      AND NOT EXISTS(SELECT 1 FROM history_games WHERE match_id=NEW.match_id AND game_id IS NULL);
END;
CREATE TRIGGER history_match_insert AFTER INSERT ON matches BEGIN
  INSERT INTO history_refresh(match_id) VALUES(NEW.id);
END;
CREATE TRIGGER history_match_update AFTER UPDATE OF status,ranked,created_at ON matches BEGIN
  INSERT INTO history_refresh(match_id) VALUES(NEW.id);
END;
CREATE TRIGGER history_match_delete AFTER DELETE ON matches BEGIN
  DELETE FROM history_games WHERE match_id=OLD.id AND game_id IS NULL;
END;
CREATE TRIGGER history_custom_game_insert AFTER INSERT ON custom_games WHEN NEW.status='admitted' BEGIN
  INSERT INTO history_refresh(match_id) VALUES(NEW.id);
END;
CREATE TRIGGER history_custom_game_update AFTER UPDATE OF status,first_valid_at ON custom_games
WHEN NEW.status='admitted' OR OLD.status='admitted' BEGIN
  INSERT INTO history_refresh(match_id) VALUES(NEW.id);
END;
CREATE TRIGGER history_custom_game_delete AFTER DELETE ON custom_games WHEN OLD.status='admitted' BEGIN
  INSERT INTO history_refresh(match_id) VALUES(OLD.id);
END;
CREATE TRIGGER history_import_insert AFTER INSERT ON w3c_imports BEGIN
  INSERT INTO history_refresh(match_id) VALUES(NEW.match_id);
END;
CREATE TRIGGER history_import_update AFTER UPDATE OF match_id,started_at ON w3c_imports BEGIN
  INSERT INTO history_refresh(match_id) SELECT id FROM matches WHERE id IN (OLD.match_id,NEW.match_id);
END;
CREATE TRIGGER history_import_delete AFTER DELETE ON w3c_imports BEGIN
  INSERT INTO history_refresh(match_id) VALUES(OLD.match_id);
END;
CREATE TRIGGER history_report_insert AFTER INSERT ON reports
WHEN NOT EXISTS(SELECT 1 FROM history_games WHERE match_id=NEW.match_id) BEGIN
  INSERT INTO history_refresh(match_id) VALUES(NEW.match_id);
END;
CREATE TRIGGER history_report_delete AFTER DELETE ON reports BEGIN
  INSERT INTO history_refresh(match_id) VALUES(OLD.match_id);
END;
CREATE TRIGGER history_start_insert AFTER INSERT ON ladder_receipts WHEN NEW.event='s' BEGIN
  INSERT INTO history_refresh(match_id) SELECT match_id FROM ladder_sessions WHERE ticket=NEW.ticket;
END;
CREATE TRIGGER history_start_update AFTER UPDATE OF ticket,event,received_at ON ladder_receipts BEGIN
  INSERT INTO history_refresh(match_id) SELECT match_id FROM ladder_sessions WHERE ticket IN (OLD.ticket,NEW.ticket);
END;
CREATE TRIGGER history_start_delete AFTER DELETE ON ladder_receipts BEGIN
  INSERT INTO history_refresh(match_id) SELECT match_id FROM ladder_sessions WHERE ticket=OLD.ticket;
END;
-- A hosted lobby has a row of its own, which takes the place of its match's.
CREATE TRIGGER history_lobby_insert AFTER INSERT ON bot_games BEGIN
  INSERT INTO history_games(id,game_id,match_id,map_name,at,day)
    SELECT id,game_id,match_id,map_name,at,day FROM history_lobbies WHERE game_id=NEW.id;
  INSERT INTO history_refresh(match_id) SELECT NEW.ladder_match_id WHERE NEW.ladder_match_id IS NOT NULL;
END;
CREATE TRIGGER history_lobby_update AFTER UPDATE OF ladder_match_id,map_name,started_at,is_test ON bot_games BEGIN
  DELETE FROM history_games WHERE game_id=NEW.id;
  INSERT INTO history_games(id,game_id,match_id,map_name,at,day)
    SELECT id,game_id,match_id,map_name,at,day FROM history_lobbies WHERE game_id=NEW.id;
  INSERT INTO history_refresh(match_id) SELECT OLD.ladder_match_id WHERE OLD.ladder_match_id IS NOT NULL;
  INSERT INTO history_refresh(match_id) SELECT NEW.ladder_match_id WHERE NEW.ladder_match_id IS NOT NULL;
END;
CREATE TRIGGER history_lobby_delete AFTER DELETE ON bot_games BEGIN
  DELETE FROM history_games WHERE game_id=OLD.id;
  INSERT INTO history_refresh(match_id) SELECT OLD.ladder_match_id WHERE OLD.ladder_match_id IS NOT NULL;
END;
INSERT INTO history_games(id,game_id,match_id,map_name,at,day)
  SELECT id,game_id,match_id,map_name,at,day FROM history_lobbies l
  WHERE NOT EXISTS(SELECT 1 FROM history_games h WHERE h.game_id=l.game_id);
INSERT INTO history_games(id,game_id,match_id,map_name,at,day)
  SELECT id,game_id,match_id,map_name,at,day FROM history_matches m
  WHERE NOT EXISTS(SELECT 1 FROM history_games h WHERE h.match_id=m.match_id);

-- 3. The Battle.net region of each player's last hosted game, which the ranking shows. To find it
-- the ranking went through every hosted game of every ranked player, 140,000 rows a call.
CREATE TABLE player_regions (player_id TEXT PRIMARY KEY,battle_net_region TEXT,started_at TEXT,game_id TEXT);
CREATE VIEW player_last_regions AS
  SELECT player_id,battle_net_region,started_at,game_id FROM (
    SELECT gp.player_id,gp.battle_net_region,g.started_at,g.id AS game_id,
      ROW_NUMBER() OVER(PARTITION BY gp.player_id ORDER BY g.started_at DESC,g.id DESC) AS place
    FROM bot_game_players gp JOIN bot_games g ON g.id=gp.game_id
    WHERE gp.role='player' AND g.is_test=0 AND gp.battle_net_region IS NOT NULL) WHERE place=1;
-- A new game has only to be later than the one kept.
CREATE TRIGGER player_region_insert AFTER INSERT ON bot_game_players
WHEN NEW.role='player' AND NEW.battle_net_region IS NOT NULL BEGIN
  DELETE FROM player_regions WHERE player_id=NEW.player_id
    AND (started_at,game_id)<(SELECT started_at,id FROM bot_games WHERE id=NEW.game_id AND is_test=0);
  INSERT INTO player_regions(player_id,battle_net_region,started_at,game_id)
    SELECT NEW.player_id,NEW.battle_net_region,started_at,id FROM bot_games WHERE id=NEW.game_id AND is_test=0
      AND NOT EXISTS(SELECT 1 FROM player_regions WHERE player_id=NEW.player_id);
END;
-- Any other change looks through the player's games again. The site makes none.
CREATE VIEW player_region_refresh AS SELECT NULL AS player_id;
CREATE TRIGGER player_region_refresh_player INSTEAD OF INSERT ON player_region_refresh BEGIN
  DELETE FROM player_regions WHERE player_id=NEW.player_id;
  INSERT INTO player_regions(player_id,battle_net_region,started_at,game_id)
    SELECT player_id,battle_net_region,started_at,game_id FROM player_last_regions WHERE player_id=NEW.player_id;
END;
CREATE TRIGGER player_region_update AFTER UPDATE ON bot_game_players BEGIN
  INSERT INTO player_region_refresh(player_id) VALUES(OLD.player_id);
  INSERT INTO player_region_refresh(player_id) VALUES(NEW.player_id);
END;
CREATE TRIGGER player_region_delete AFTER DELETE ON bot_game_players BEGIN
  INSERT INTO player_region_refresh(player_id) VALUES(OLD.player_id);
END;
CREATE TRIGGER player_region_lobby_update AFTER UPDATE OF is_test,started_at ON bot_games BEGIN
  INSERT INTO player_region_refresh(player_id) SELECT player_id FROM bot_game_players WHERE game_id=NEW.id;
END;
INSERT INTO player_regions(player_id,battle_net_region,started_at,game_id)
  SELECT player_id,battle_net_region,started_at,game_id FROM player_last_regions
  WHERE player_id NOT IN (SELECT player_id FROM player_regions);

-- 4. The rated matches of a season (src/web-season.js), by the moment their result stood.
CREATE INDEX matches_rated ON matches(mmr_pool,finalized_at) WHERE ranked=1 AND status='validated';

-- 5. A player's matches (src/queries.js): the count in the profile went through every match there is.
CREATE INDEX match_players_by_player ON match_players(player_id,match_id);
