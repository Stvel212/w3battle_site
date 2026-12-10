-- Explicit owner decision, 2026-12-10: accept Aspen's final card and three
-- ballots; assign the missing WildPants result LOSS. This is NOT automatic
-- corroboration. Preserve every original receipt, ballot and closure record.
CREATE VIEW restore_8353_guard AS
SELECT m.id FROM matches m
WHERE m.id='f4dd2fe4ef67a820f685860bf94d5b1f'
  AND m.status='void' AND m.ranked=1 AND m.mmr_pool='ladder'
  AND EXISTS(SELECT 1 FROM stale_match_closures WHERE match_id=m.id AND reason='missing_ballots')
  AND EXISTS(SELECT 1 FROM bot_games WHERE ladder_match_id=m.id AND game_number=8353 AND is_test=0)
  AND (SELECT COUNT(*) FROM match_players p JOIN players u ON u.id=p.player_id WHERE p.match_id=m.id
    AND ((p.slot=0 AND u.battletag='Aspen#2590') OR (p.slot=1 AND u.battletag='Camuss#11603')
      OR (p.slot=2 AND u.battletag='Cemsso#2236') OR (p.slot=3 AND u.battletag='WildPants#22914')))=4
  AND (SELECT COUNT(*) FROM mmd_ballots WHERE match_id=m.id)=3
  AND (SELECT COUNT(*) FROM mmd_ballots WHERE match_id=m.id AND source='dns_result'
    AND ((sender_slot=0 AND outcome='WIN') OR (sender_slot IN (1,2) AND outcome='LOSS')))=3
  AND EXISTS(SELECT 1 FROM match_statistics WHERE match_id=m.id AND sender_slot=0
    AND json_extract(payload,'$.wire_version')=8 AND json_extract(payload,'$.winner_slot')=0
    AND json_extract(payload,'$.duration_ms')=3382000)
  AND NOT EXISTS(SELECT 1 FROM reports r JOIN match_players p ON p.match_id=r.match_id AND p.player_id=r.player_id
    WHERE r.match_id=m.id AND r.result<>CASE p.slot WHEN 0 THEN 'WIN' ELSE 'LOSS' END)
  AND NOT EXISTS(SELECT 1 FROM report_conflicts WHERE match_id=m.id)
  AND NOT EXISTS(SELECT 1 FROM match_annulments WHERE match_id=m.id)
  AND NOT EXISTS(SELECT 1 FROM mmr_settlements WHERE match_id=m.id);

INSERT INTO web_audit(actor_id,game_id,action,target,details,created_at)
SELECT (SELECT id FROM web_users WHERE battletag='Deadnoobs#21401'),'survival-chaos',
  'match.owner_restore',id,
  'Owner override 2026-12-10, #8353, without replay: Aspen#2590 WIN; Camuss#11603, Cemsso#2236, WildPants#22914 LOSS. Winner final statistics and three received ballots accepted by owner. WildPants did not submit a ballot; his loss is manually assigned. Ordinary MMR formula; automatic validation rules unchanged.',
  CAST(strftime('%s','now') AS INTEGER)*1000
FROM restore_8353_guard g WHERE NOT EXISTS(SELECT 1 FROM web_audit WHERE target=g.id AND action='match.owner_restore');

INSERT INTO reports(match_id,player_id,result,received_at)
SELECT p.match_id,p.player_id,CASE p.slot WHEN 0 THEN 'WIN' ELSE 'LOSS' END,CURRENT_TIMESTAMP
FROM match_players p JOIN restore_8353_guard g ON g.id=p.match_id
WHERE 1 ON CONFLICT(match_id,player_id) DO NOTHING;

-- Use the manual decision time for the newly queued settlement, not a fictional
-- historical receipt time. The original game start/statistics remain unchanged.
UPDATE matches SET status='validated',finalized_at=CURRENT_TIMESTAMP
WHERE id IN (SELECT id FROM restore_8353_guard);
UPDATE export_revision SET revision=revision+1 WHERE id=1 AND changes()>0;
DROP VIEW restore_8353_guard;
