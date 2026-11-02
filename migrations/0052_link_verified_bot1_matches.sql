-- Recover the lobby attribution for these four historical candidates only.
-- Both directions must be unambiguous under the hosted declaration rules.
-- The validated match, reports, number and MMR settlement stay with the match.
WITH wanted(game_id, match_id, lobby, custom_number) AS (VALUES
  ('d530f0480ef23c7a1e343e580a5e4777','ged218fd9850f695',463,16),
  ('1360f660cd3f3a758c55fc676ec9fcc1','g42162f8e768f4e0',464,17),
  ('9755eef5541d96fc9f109e754a64cdab','ge38b460af1c6c92',465,18),
  ('54e337fd02d58abc2552b04e32156783','gf6055f4d98bea8f',466,19)
), candidates AS MATERIALIZED (
  SELECT g.id AS game_id,c.id AS match_id FROM bot_games g
  JOIN bots b ON b.id=g.bot_id
  JOIN custom_games c ON c.first_valid_at BETWEEN
    ROUND((julianday(g.started_at)-2440587.5)*86400000) AND
    ROUND((julianday(g.started_at)-2440587.5)*86400000)+1800000
  JOIN matches m ON m.id=c.id AND m.map_name=g.map_name AND m.map_version=g.map_version
  WHERE (g.id IN (SELECT game_id FROM wanted) OR c.id IN (SELECT match_id FROM wanted))
    AND g.is_test=0 AND c.status='admitted' AND c.source='custom'
    AND (c.collector_id=b.collector_id OR EXISTS(SELECT 1 FROM ingestion_keys k
      WHERE k.id=c.collector_id AND k.enabled=1 AND k.relays_receipts=1))
    AND (SELECT COUNT(*) FROM bot_game_players WHERE game_id=g.id AND role='player')=4
    AND (SELECT COUNT(*) FROM match_players WHERE match_id=m.id)=4
    AND (SELECT COUNT(*) FROM bot_game_players gp JOIN match_players mp
      ON mp.match_id=m.id AND mp.player_id=gp.player_id AND mp.slot=gp.slot
      WHERE gp.game_id=g.id AND gp.role='player')=4
)
UPDATE bot_games AS g SET ladder_match_id=w.match_id
FROM wanted w JOIN candidates p ON p.game_id=w.game_id AND p.match_id=w.match_id
WHERE g.id=w.game_id AND g.bot_id='ghost-5a1d541fed2517cfe77012e116891159'
  AND g.game_name='[MMR>1300]SurvChaos #'||w.lobby AND g.ladder_match_id IS NULL
  AND EXISTS(SELECT 1 FROM custom_games c JOIN matches m ON m.id=c.id
    WHERE c.id=w.match_id AND c.number=w.custom_number AND m.status='validated' AND m.ranked=1)
  AND NOT EXISTS(SELECT 1 FROM bot_games other WHERE other.ladder_match_id=w.match_id)
  AND NOT EXISTS(SELECT 1 FROM candidates other WHERE
    (other.game_id=w.game_id AND other.match_id<>w.match_id) OR
    (other.match_id=w.match_id AND other.game_id<>w.game_id));
