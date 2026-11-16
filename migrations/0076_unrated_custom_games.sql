-- Battle.net custom games (Custom Game #N) decided from 2026-11-16T18:00:00Z move no
-- ladder MMR; the ones before keep what they gave. A custom declaration the worker links
-- to a hosted bot lobby is that bot game, and rates. W3Champions games keep their pool.
-- The worker has the same rule (src/mmr.js, unratedCustom); a rebuild checks it here.
CREATE VIEW unrated_matches AS
  SELECT c.id AS match_id FROM custom_games c
  WHERE c.source='custom' AND c.status='admitted' AND c.decided_at>=1794852000000
    AND NOT EXISTS(SELECT 1 FROM bot_games g WHERE g.ladder_match_id=c.id);

-- A rebuild replays every validated rated match: an unrated one has no settlement.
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
    w3c_mmr=(SELECT initial FROM mmr_policy WHERE id=1),w3c_mmr_sigma=80,w3c_mmr_games=0;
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
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
