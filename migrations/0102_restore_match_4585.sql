-- Owner requested restoration on 26.11.2026. The supplied replay identifies
-- bot game #4585 and MMD winner Sanpol#21570 (slot 2), agreeing with BOTH r8 cards.
-- Replay SHA256: d342e2e7bbbdda140e6acb77c12b45fb206209476102aebe2dee213cbe9c93e3.
-- Only this exact roster/game/pool with the required corroboration can be restored.
INSERT INTO corroborated_result_recoveries(match_id,winner_slot,missing_slot,witness_slot,statistics_payload)
  SELECT c.match_id,c.winner_slot,c.missing_slot,c.witness_slot,c.statistics_payload
  FROM corroborated_bot_results c JOIN matches m ON m.id=c.match_id
  WHERE m.id='2f5d9fe701400f96046d79ad6f1c9918' AND c.winner_slot=2 AND c.missing_slot=0
    AND (SELECT model FROM mmr_policy WHERE id=1)='winner-pair-v3'
    AND EXISTS(SELECT 1 FROM bot_games g WHERE g.ladder_match_id=m.id AND g.game_number=4585 AND g.is_test=0)
    AND (SELECT COUNT(*) FROM match_players p JOIN players u ON u.id=p.player_id WHERE p.match_id=m.id
      AND ((p.slot=0 AND u.battletag='Azgel#2651') OR (p.slot=1 AND u.battletag='PijanyŁotr#24354')
        OR (p.slot=2 AND u.battletag='Sanpol#21570') OR (p.slot=3 AND u.battletag='Krestor#2294')))=4
  ON CONFLICT(match_id) DO NOTHING;

INSERT INTO web_audit(actor_id,game_id,action,target,details,created_at)
  SELECT (SELECT id FROM web_users WHERE battletag='Deadnoobs#21401'),'survival-chaos','match.owner_restore',c.match_id,
    'Восстановление #4585 по запросу владельца 26.11.2026: победитель Sanpol#21570. Реплей SHA256 d342e2e7bbbdda140e6acb77c12b45fb206209476102aebe2dee213cbe9c93e3 и две совпадающие итоговые карточки. Штатная формула MMR.',
    CAST(strftime('%s','now') AS INTEGER)*1000
  FROM corroborated_result_recoveries c WHERE c.match_id='2f5d9fe701400f96046d79ad6f1c9918'
    AND NOT EXISTS(SELECT 1 FROM web_audit a WHERE a.target=c.match_id AND a.action='match.owner_restore');
