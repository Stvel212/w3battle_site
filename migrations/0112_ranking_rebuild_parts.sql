-- A recount plan no longer has to fit one D1 value (2 MB): its settlements may
-- come in parts, each a JSON array of whole settlements staged in
-- ranking_rebuild_parts under the rebuild's id within the same batch. The plan
-- row then keeps the header and says how many parts there are; the trigger
-- reads the inline settlements first, then the parts in order, and removes
-- the parts once applied. A plan with inline settlements works as before.
CREATE TABLE ranking_rebuild_parts (
  id TEXT NOT NULL,
  ordinal INTEGER NOT NULL CHECK(ordinal>=0),
  payload TEXT NOT NULL CHECK(json_valid(payload) AND json_type(payload)='array'),
  PRIMARY KEY(id,ordinal)
);
DROP TRIGGER apply_ranking_rebuild;
CREATE TRIGGER apply_ranking_rebuild AFTER INSERT ON ranking_rebuilds BEGIN
  SELECT CASE WHEN NEW.baseline_revision<>(SELECT revision FROM export_revision WHERE id=1)
    OR json_extract(NEW.plan,'$.previous_settlements')<>(SELECT COUNT(*) FROM mmr_settlements)
    OR json_extract(NEW.plan,'$.model') IS NOT (SELECT model FROM mmr_policy WHERE id=1)
    THEN RAISE(ABORT,'stale_ranking_rebuild') END;
  SELECT CASE WHEN COALESCE(json_extract(NEW.plan,'$.parts'),0)<>
    (SELECT COUNT(*) FROM ranking_rebuild_parts WHERE id=NEW.id)
    THEN RAISE(ABORT,'incomplete_ranking_rebuild') END;
  INSERT INTO historical_result_recoveries(match_id,winner_slot,method,rebuild_id)
    SELECT json_extract(value,'$[0]'),json_extract(value,'$[1]'),'three_confirmed_losses',NEW.id
    FROM json_each(NEW.plan,'$.recoveries');
  SELECT CASE WHEN EXISTS(
    SELECT 1 FROM (SELECT j.value AS value,-1 AS part,CAST(j.key AS INTEGER) AS k FROM json_each(NEW.plan,'$.settlements') j
       UNION ALL SELECT j.value,c.ordinal,CAST(j.key AS INTEGER) FROM ranking_rebuild_parts c,json_each(c.payload) j
       WHERE c.id=NEW.id) m WHERE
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
    FROM (SELECT j.value AS value,-1 AS part,CAST(j.key AS INTEGER) AS k FROM json_each(NEW.plan,'$.settlements') j
       UNION ALL SELECT j.value,c.ordinal,CAST(j.key AS INTEGER) FROM ranking_rebuild_parts c,json_each(c.payload) j
       WHERE c.id=NEW.id) m ORDER BY m.part,m.k;
  SELECT CASE WHEN (SELECT COUNT(*) FROM mmr_settlements)<>
    (SELECT COUNT(*) FROM matches WHERE ranked=1 AND status='validated'
      AND id NOT IN (SELECT match_id FROM unrated_matches))
    OR EXISTS(SELECT 1 FROM mmr_settlements s JOIN matches m ON m.id=s.match_id
      WHERE m.ranked<>1 OR m.status<>'validated' OR m.id IN (SELECT match_id FROM unrated_matches))
    OR (SELECT COUNT(*) FROM mmr_events)<>4*(SELECT COUNT(*) FROM mmr_settlements)
    THEN RAISE(ABORT,'incomplete_ranking_rebuild') END;
  -- Those with no game in the season the worker has started (mmr_season_state) start it reset.
  UPDATE players SET mmr=(SELECT initial FROM mmr_policy WHERE id=1),mmr_sigma=80,mmr_games=0,mmr_season_wins=0,mmr_season_losses=0,mmr_season=(SELECT season FROM mmr_season_state WHERE id=1)
    WHERE mmr_season<(SELECT season FROM mmr_season_state WHERE id=1);
  UPDATE players SET w3c_mmr=(SELECT initial FROM mmr_policy WHERE id=1),w3c_mmr_sigma=80,w3c_mmr_games=0,w3c_season_wins=0,w3c_season_losses=0,w3c_mmr_season=(SELECT season FROM mmr_season_state WHERE id=1)
    WHERE w3c_mmr_season<(SELECT season FROM mmr_season_state WHERE id=1);
  DELETE FROM ranking_rebuild_parts WHERE id=NEW.id;
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
