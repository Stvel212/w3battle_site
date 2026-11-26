-- A narrowly scoped fallback for ONE missing ballot in a hosted bot game.
-- A full r8 card from the winner and an identical card from a losing player,
-- both with their own start and terminal receipts, corroborate the missing loss.
-- Tickets are shared capabilities, not cryptographic player authentication.
-- Preserve the three real ballots and audit the inferred scoring result separately.
CREATE VIEW corroborated_bot_results AS
SELECT m.id AS match_id,w.sender_slot AS winner_slot,
  (SELECT p.slot FROM match_players p WHERE p.match_id=m.id AND NOT EXISTS(
    SELECT 1 FROM mmd_ballots b WHERE b.match_id=p.match_id AND b.sender_slot=p.slot)) AS missing_slot,
  w.payload AS statistics_payload,MIN(l.sender_slot) AS witness_slot,
  (SELECT MAX(received_at) FROM mmd_ballots WHERE match_id=m.id) AS result_at
FROM matches m
JOIN ladder_sessions s ON s.match_id=m.id
JOIN match_statistics w ON w.match_id=m.id
JOIN match_statistics l ON l.match_id=m.id AND l.sender_slot<>w.sender_slot
  AND json(l.payload)=json(w.payload)
WHERE m.ranked=1 AND m.mmr_pool='ladder'
  AND (m.status='pending' OR (m.status='void' AND EXISTS(
    SELECT 1 FROM stale_match_closures c WHERE c.match_id=m.id AND c.reason='missing_ballots')))
  AND EXISTS(SELECT 1 FROM bot_games g WHERE g.ladder_match_id=m.id AND g.is_test=0)
  AND (SELECT COUNT(*) FROM match_players WHERE match_id=m.id)=4
  AND (SELECT COUNT(*) FROM mmd_ballots WHERE match_id=m.id)=3
  AND json_extract(w.payload,'$.wire_version')=8
  AND json_extract(w.payload,'$.winner_slot')=w.sender_slot
  AND EXISTS(SELECT 1 FROM mmd_ballots b WHERE b.match_id=m.id
    AND b.sender_slot=w.sender_slot AND b.outcome='WIN' AND b.source='dns_result')
  AND EXISTS(SELECT 1 FROM mmd_ballots b WHERE b.match_id=m.id
    AND b.sender_slot=l.sender_slot AND b.outcome='LOSS' AND b.source='dns_result')
  AND EXISTS(SELECT 1 FROM ladder_receipts r WHERE r.ticket=s.ticket AND r.slot=w.sender_slot AND r.event='s')
  AND EXISTS(SELECT 1 FROM ladder_receipts r WHERE r.ticket=s.ticket AND r.slot=l.sender_slot AND r.event='s')
  AND EXISTS(SELECT 1 FROM ladder_receipts r WHERE r.ticket=s.ticket AND r.slot=w.sender_slot AND r.event='w'||w.sender_slot)
  AND EXISTS(SELECT 1 FROM ladder_receipts r WHERE r.ticket=s.ticket AND r.slot=l.sender_slot AND r.event='l')
  AND NOT EXISTS(SELECT 1 FROM mmd_ballots b WHERE b.match_id=m.id
    AND b.outcome<>CASE b.sender_slot WHEN w.sender_slot THEN 'WIN' ELSE 'LOSS' END)
  AND NOT EXISTS(SELECT 1 FROM mmd_ballots b,json_each(b.observations) o WHERE b.match_id=m.id
    AND o.value<>CASE CAST(o.key AS INTEGER) WHEN w.sender_slot THEN 'WIN' ELSE 'LOSS' END)
  AND NOT EXISTS(SELECT 1 FROM match_statistics st WHERE st.match_id=m.id AND json(st.payload)<>json(w.payload))
  AND NOT EXISTS(SELECT 1 FROM reports r JOIN match_players p ON p.match_id=r.match_id AND p.player_id=r.player_id
    WHERE r.match_id=m.id AND r.result<>CASE p.slot WHEN w.sender_slot THEN 'WIN' ELSE 'LOSS' END)
  AND NOT EXISTS(SELECT 1 FROM ladder_receipts r WHERE r.ticket=s.ticket AND
    (r.event='v' OR (r.event LIKE 'w%' AND (r.slot<>w.sender_slot OR r.event<>'w'||w.sender_slot))
      OR (r.slot=w.sender_slot AND r.event='l')))
  AND NOT EXISTS(SELECT 1 FROM ladder_departures d WHERE d.ticket=s.ticket AND d.leaver_slot=w.sender_slot)
  AND NOT EXISTS(SELECT 1 FROM report_conflicts WHERE match_id=m.id)
  AND NOT EXISTS(SELECT 1 FROM match_annulments WHERE match_id=m.id)
  AND NOT EXISTS(SELECT 1 FROM mmr_settlements WHERE match_id=m.id)
GROUP BY m.id,w.sender_slot,w.payload;

CREATE TABLE corroborated_result_recoveries (
  match_id TEXT PRIMARY KEY REFERENCES matches(id),
  winner_slot INTEGER NOT NULL CHECK(winner_slot BETWEEN 0 AND 3),
  missing_slot INTEGER NOT NULL CHECK(missing_slot BETWEEN 0 AND 3),
  witness_slot INTEGER NOT NULL CHECK(witness_slot BETWEEN 0 AND 3),
  statistics_payload TEXT NOT NULL CHECK(json_valid(statistics_payload)),
  method TEXT NOT NULL DEFAULT 'matching_final_cards' CHECK(method='matching_final_cards'),
  recovered_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Recheck the evidence inside the same transaction as results, records and audit.
CREATE TRIGGER apply_corroborated_result AFTER INSERT ON corroborated_result_recoveries BEGIN
  SELECT CASE WHEN NOT EXISTS(SELECT 1 FROM corroborated_bot_results c WHERE c.match_id=NEW.match_id
    AND c.winner_slot=NEW.winner_slot AND c.missing_slot=NEW.missing_slot
    AND c.witness_slot=NEW.witness_slot AND c.statistics_payload=NEW.statistics_payload)
    THEN RAISE(ABORT,'corroborated_result_not_proven') END;
  INSERT INTO reports(match_id,player_id,result,received_at)
    SELECT p.match_id,p.player_id,CASE p.slot WHEN NEW.winner_slot THEN 'WIN' ELSE 'LOSS' END,
      (SELECT result_at FROM corroborated_bot_results WHERE match_id=NEW.match_id)
    FROM match_players p WHERE p.match_id=NEW.match_id
    ON CONFLICT(match_id,player_id) DO NOTHING;
  UPDATE matches SET status='validated',finalized_at=
    (SELECT result_at FROM corroborated_bot_results WHERE match_id=NEW.match_id)
    WHERE id=NEW.match_id;
  INSERT INTO web_audit(game_id,action,target,details,created_at)
    VALUES('survival-chaos','match.corroborated_result',NEW.match_id,
      json_object('method',NEW.method,'winner_slot',NEW.winner_slot,'witness_slot',NEW.witness_slot,
        'missing_slot',NEW.missing_slot,'received_ballots',3),CAST(strftime('%s','now') AS INTEGER)*1000);
END;

CREATE TRIGGER export_corroborated_result AFTER INSERT ON corroborated_result_recoveries BEGIN
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
