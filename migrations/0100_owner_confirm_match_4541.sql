-- Owner's explicit decision on 2026-11-25: TvoeSchastye#2444 won bot game #4541.
-- A genuine WIN and complete winner statistics arrived, but three terminal
-- ballots did not. Preserve those receipts exactly as received. Score only this
-- roster, audit the decision, and let the existing settleMmr apply the active
-- winner-pair-v3 formula from the match's stored pregame snapshot.
-- The short-lived trigger makes the audit and result one operation. The unique
-- audit target and reports/settlements primary keys prevent duplicate scoring.
CREATE TRIGGER owner_confirm_match_4541 AFTER INSERT ON web_audit
WHEN NEW.action='match.owner_result' AND NEW.target='16e03051d336a9e62b2151eadf4f6e48' BEGIN
  INSERT INTO reports(match_id,player_id,result,received_at)
    SELECT p.match_id,p.player_id,CASE p.slot WHEN 0 THEN 'WIN' ELSE 'LOSS' END,
      (SELECT received_at FROM mmd_ballots WHERE match_id=p.match_id AND sender_slot=0)
    FROM match_players p WHERE p.match_id=NEW.target
    ON CONFLICT(match_id,player_id) DO NOTHING;
  SELECT CASE WHEN (SELECT COUNT(*) FROM reports r JOIN match_players p
      ON p.match_id=r.match_id AND p.player_id=r.player_id
      WHERE r.match_id=NEW.target AND r.result=CASE p.slot WHEN 0 THEN 'WIN' ELSE 'LOSS' END)<>4
    THEN RAISE(ABORT,'owner_match_4541_result_conflict') END;
  UPDATE matches SET status='validated',finalized_at=
    (SELECT received_at FROM mmd_ballots WHERE match_id=NEW.target AND sender_slot=0)
    WHERE id=NEW.target AND status='pending';
END;

INSERT INTO web_audit(actor_id,game_id,action,target,details,created_at)
  SELECT (SELECT id FROM web_users WHERE battletag='Deadnoobs#21401'),
    'survival-chaos','match.owner_result',m.id,
    'Результат матча #4541 подтверждён владельцем 25.11.2026: победитель TvoeSchastye#2444, остальные участники — поражения. Штатная формула MMR.',
    CAST(strftime('%s','now') AS INTEGER)*1000
  FROM matches m WHERE m.id='16e03051d336a9e62b2151eadf4f6e48'
    AND m.status='pending' AND m.ranked=1 AND m.mmr_pool='ladder'
    AND (SELECT model FROM mmr_policy WHERE id=1)='winner-pair-v3'
    AND EXISTS(SELECT 1 FROM bot_games g WHERE g.ladder_match_id=m.id AND g.game_number=4541 AND g.is_test=0)
    AND (SELECT COUNT(*) FROM match_players WHERE match_id=m.id)=4
    AND (SELECT COUNT(*) FROM match_players p JOIN players u ON u.id=p.player_id
      WHERE p.match_id=m.id AND ((p.slot=0 AND u.battletag='TvoeSchastye#2444')
        OR (p.slot=1 AND u.battletag='Arystokrates#2877')
        OR (p.slot=2 AND u.battletag='NOLIMIT#21920')
        OR (p.slot=3 AND u.battletag='Sabo#22862')))=4
    AND EXISTS(SELECT 1 FROM mmd_ballots b WHERE b.match_id=m.id AND b.sender_slot=0 AND b.outcome='WIN')
    AND EXISTS(SELECT 1 FROM match_statistics s WHERE s.match_id=m.id AND s.sender_slot=0
      AND json_extract(s.payload,'$.winner_slot')=0)
    AND NOT EXISTS(SELECT 1 FROM match_statistics s WHERE s.match_id=m.id
      AND json_extract(s.payload,'$.winner_slot') IS NOT 0)
    AND NOT EXISTS(SELECT 1 FROM mmd_ballots b WHERE b.match_id=m.id
      AND (b.outcome='VOID' OR (b.outcome='WIN' AND b.sender_slot<>0)))
    AND NOT EXISTS(SELECT 1 FROM reports r JOIN match_players p
      ON p.match_id=r.match_id AND p.player_id=r.player_id
      WHERE r.match_id=m.id AND r.result<>CASE p.slot WHEN 0 THEN 'WIN' ELSE 'LOSS' END)
    AND NOT EXISTS(SELECT 1 FROM ladder_sessions s JOIN ladder_receipts r ON r.ticket=s.ticket
      WHERE s.match_id=m.id AND r.event='v')
    AND NOT EXISTS(SELECT 1 FROM report_conflicts WHERE match_id=m.id)
    AND NOT EXISTS(SELECT 1 FROM match_annulments WHERE match_id=m.id)
    AND NOT EXISTS(SELECT 1 FROM mmr_settlements WHERE match_id=m.id)
    AND NOT EXISTS(SELECT 1 FROM web_audit a WHERE a.target=m.id AND a.action='match.owner_result');

DROP TRIGGER owner_confirm_match_4541;
