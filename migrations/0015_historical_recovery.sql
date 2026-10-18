-- Administrative, audited replay. No public endpoint can insert these rows.
CREATE TABLE ranking_rebuilds (
  id TEXT PRIMARY KEY,
  baseline_revision INTEGER NOT NULL,
  plan TEXT NOT NULL CHECK(json_valid(plan)),
  applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE historical_result_recoveries (
  match_id TEXT PRIMARY KEY REFERENCES matches(id),
  winner_slot INTEGER NOT NULL CHECK(winner_slot BETWEEN 0 AND 3),
  method TEXT NOT NULL CHECK(method='three_confirmed_losses'),
  rebuild_id TEXT NOT NULL REFERENCES ranking_rebuilds(id),
  recovered_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TRIGGER recover_historical_result AFTER INSERT ON historical_result_recoveries BEGIN
  SELECT CASE WHEN NOT EXISTS (
    SELECT 1 FROM matches m WHERE m.id=NEW.match_id AND m.ranked=1 AND m.status='pending'
      AND m.map_name='Survival Chaos Reforged Rank' AND m.map_version='1.59'
      AND (SELECT COUNT(*) FROM match_players WHERE match_id=m.id)=4
      AND (SELECT COUNT(*) FROM mmd_ballots WHERE match_id=m.id)=3
      AND (SELECT COUNT(*) FROM mmd_ballots WHERE match_id=m.id AND outcome='LOSS')=3
      AND NOT EXISTS(SELECT 1 FROM mmd_ballots WHERE match_id=m.id AND sender_slot=NEW.winner_slot)
      AND NOT EXISTS(SELECT 1 FROM report_conflicts WHERE match_id=m.id)
      AND NOT EXISTS(SELECT 1 FROM reports r JOIN match_players p
        ON p.match_id=r.match_id AND p.player_id=r.player_id
        WHERE r.match_id=m.id AND (r.result<>'LOSS' OR p.slot=NEW.winner_slot))
      AND NOT EXISTS(SELECT 1 FROM mmd_ballots b,json_each(b.observations) x
        WHERE b.match_id=m.id AND (x.value<>'LOSS' OR CAST(x.key AS INTEGER)=NEW.winner_slot))
      AND NOT EXISTS(SELECT 1 FROM ladder_sessions s JOIN ladder_receipts r ON r.ticket=s.ticket
        WHERE s.match_id=m.id AND (r.event='v' OR r.event LIKE 'w%'
          OR (r.event='l' AND r.slot=NEW.winner_slot)))
      AND NOT EXISTS(SELECT 1 FROM match_statistics st WHERE st.match_id=m.id
        AND json_extract(st.payload,'$.winner_slot') IS NOT NEW.winner_slot)
      AND NOT EXISTS(SELECT 1 FROM ladder_sessions s JOIN ladder_departures d ON d.ticket=s.ticket
        WHERE s.match_id=m.id AND d.leaver_slot=NEW.winner_slot)
      AND EXISTS(SELECT 1 FROM bot_games g WHERE g.ladder_match_id=m.id AND g.is_test=0)
      AND (SELECT MAX(received_at) FROM mmd_ballots WHERE match_id=m.id)
        <=json_extract((SELECT plan FROM ranking_rebuilds WHERE id=NEW.rebuild_id),'$.cutoff')
  ) THEN RAISE(ABORT,'historical_recovery_not_proven') END;
  -- Preserve the three real ballots. The inferred winner is a scored result,
  -- never a fabricated fourth received message.
  INSERT INTO reports(match_id,player_id,result,received_at)
    SELECT p.match_id,p.player_id,'WIN',
      (SELECT MAX(received_at) FROM mmd_ballots WHERE match_id=NEW.match_id)
    FROM match_players p WHERE p.match_id=NEW.match_id AND p.slot=NEW.winner_slot;
  UPDATE matches SET status='validated',finalized_at=
    (SELECT MAX(received_at) FROM mmd_ballots WHERE match_id=NEW.match_id)
    WHERE id=NEW.match_id;
END;
CREATE TRIGGER apply_ranking_rebuild AFTER INSERT ON ranking_rebuilds BEGIN
  SELECT CASE WHEN NEW.baseline_revision<>(SELECT revision FROM export_revision WHERE id=1)
    OR json_extract(NEW.plan,'$.previous_settlements')<>(SELECT COUNT(*) FROM mmr_settlements)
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
  UPDATE players SET mmr=1000,mmr_sigma=80,mmr_games=0;
  -- Each insertion uses the existing atomic four-player settlement trigger.
  INSERT INTO mmr_settlements(match_id,model,source,updates)
    SELECT json_extract(m.value,'$[0]'),'winner-pl-v1','historical_replay',
      (SELECT json_group_array(json_object('id',json_extract(p.value,'$[0]'),
        'delta',json_extract(p.value,'$[1]'),'factor',json_extract(p.value,'$[2]'),
        'probability',json_extract(p.value,'$[3]'))) FROM json_each(m.value,'$[1]') p)
    FROM json_each(NEW.plan,'$.settlements') m ORDER BY CAST(m.key AS INTEGER);
  SELECT CASE WHEN (SELECT COUNT(*) FROM mmr_settlements)<>
    (SELECT COUNT(*) FROM matches WHERE ranked=1 AND status='validated')
    OR EXISTS(SELECT 1 FROM mmr_settlements s JOIN matches m ON m.id=s.match_id
      WHERE m.ranked<>1 OR m.status<>'validated')
    OR (SELECT COUNT(*) FROM mmr_events)<>4*(SELECT COUNT(*) FROM mmr_settlements)
    THEN RAISE(ABORT,'incomplete_ranking_rebuild') END;
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
INSERT INTO schema_versions(version) VALUES(14);
