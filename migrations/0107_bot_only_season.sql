-- Owner's revised scope, 30 November 2026: reset only the host-bot ladder on
-- 1 December at 00:00 Moscow, with three placement games and new season records.
-- W3Champions retains its continuous rating, games, original placement progress
-- and wins/losses. No player rating is changed by this scheduling migration.
DROP VIEW mmr_match_season;
CREATE VIEW mmr_match_season AS
  SELECT m.id AS match_id,CASE WHEN m.mmr_pool='w3c' THEN 0 ELSE
    (SELECT COUNT(*) FROM mmr_seasons s
      WHERE s.starts_at<=replace(substr(m.finalized_at,1,19),'T',' ')) END AS season
  FROM matches m;

-- Keep 0106's atomic, guarded replay, but catch up only the host-bot ladder
-- after replay. W3Champions is replayed continuously in season 0 by the view.
DROP TRIGGER apply_ranking_rebuild;
CREATE TRIGGER apply_ranking_rebuild AFTER INSERT ON ranking_rebuilds BEGIN
  SELECT CASE WHEN NEW.baseline_revision<>(SELECT revision FROM export_revision WHERE id=1)
    OR json_extract(NEW.plan,'$.previous_settlements')<>(SELECT COUNT(*) FROM mmr_settlements)
    OR json_extract(NEW.plan,'$.model') IS NOT (SELECT model FROM mmr_policy WHERE id=1)
    THEN RAISE(ABORT,'stale_ranking_rebuild') END;
  INSERT INTO historical_result_recoveries(match_id,winner_slot,method,rebuild_id)
    SELECT json_extract(value,'$[0]'),json_extract(value,'$[1]'),'three_confirmed_losses',NEW.id
    FROM json_each(NEW.plan,'$.recoveries');
  SELECT CASE WHEN EXISTS(
    SELECT 1 FROM json_each(NEW.plan,'$.settlements') m WHERE
      json_array_length(m.value,'$[1]')<>4 OR
      (SELECT COUNT(DISTINCT json_extract(p.value,'$[0]'))
       FROM json_each(m.value,'$[1]') p JOIN match_players mp
         ON mp.match_id=json_extract(m.value,'$[0]') AND mp.player_id=json_extract(p.value,'$[0]'))<>4
  ) THEN RAISE(ABORT,'invalid_rebuild_roster') END;
  DELETE FROM mmr_events;
  DELETE FROM mmr_settlements;
  UPDATE players SET mmr=(SELECT initial FROM mmr_policy WHERE id=1),mmr_sigma=80,mmr_games=0,
    w3c_mmr=(SELECT initial FROM mmr_policy WHERE id=1),w3c_mmr_sigma=80,w3c_mmr_games=0,
    mmr_season=0,w3c_mmr_season=0,mmr_season_wins=0,mmr_season_losses=0,w3c_season_wins=0,w3c_season_losses=0;
  INSERT INTO mmr_settlements(match_id,model,source,updates)
    SELECT json_extract(m.value,'$[0]'),(SELECT model FROM mmr_policy WHERE id=1),'historical_replay',
      (SELECT json_group_array(json_object('id',json_extract(p.value,'$[0]'),
        'delta',json_extract(p.value,'$[1]'),'factor',json_extract(p.value,'$[2]'),
        'probability',json_extract(p.value,'$[3]'),'delta_milli',json_extract(p.value,'$[4]')))
       FROM json_each(m.value,'$[1]') p)
    FROM json_each(NEW.plan,'$.settlements') m ORDER BY CAST(m.key AS INTEGER);
  SELECT CASE WHEN (SELECT COUNT(*) FROM mmr_settlements)<>
    (SELECT COUNT(*) FROM matches WHERE ranked=1 AND status='validated'
      AND id NOT IN (SELECT match_id FROM unrated_matches))
    OR EXISTS(SELECT 1 FROM mmr_settlements s JOIN matches m ON m.id=s.match_id
      WHERE m.ranked<>1 OR m.status<>'validated' OR m.id IN (SELECT match_id FROM unrated_matches))
    OR (SELECT COUNT(*) FROM mmr_events)<>4*(SELECT COUNT(*) FROM mmr_settlements)
    THEN RAISE(ABORT,'incomplete_ranking_rebuild') END;
  UPDATE players SET mmr=(SELECT initial FROM mmr_policy WHERE id=1),mmr_sigma=80,mmr_games=0,mmr_season_wins=0,mmr_season_losses=0,mmr_season=(SELECT season FROM mmr_season_state WHERE id=1)
    WHERE mmr_season<(SELECT season FROM mmr_season_state WHERE id=1);
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
UPDATE export_revision SET revision=revision+1 WHERE id=1;
