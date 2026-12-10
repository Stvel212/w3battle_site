-- Explicit administrative decisions, separate from raw player evidence.
CREATE TABLE manual_match_results (
  match_id TEXT PRIMARY KEY REFERENCES matches(id),
  winner_slot INTEGER NOT NULL CHECK(winner_slot BETWEEN 0 AND 3),
  actor_id TEXT NOT NULL REFERENCES web_users(id),
  reason TEXT NOT NULL CHECK(length(trim(reason)) BETWEEN 1 AND 300),
  previous_state TEXT NOT NULL CHECK(json_valid(previous_state)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TRIGGER apply_manual_match_result AFTER INSERT ON manual_match_results BEGIN
  SELECT CASE WHEN NOT EXISTS(SELECT 1 FROM matches m WHERE m.id=NEW.match_id
    AND m.status IN ('void','disputed') AND m.ranked=1 AND m.mmr_pool='ladder'
    AND EXISTS(SELECT 1 FROM bot_games g WHERE g.ladder_match_id=m.id AND g.is_test=0)
    AND (SELECT COUNT(*) FROM match_players WHERE match_id=m.id)=4
    AND NOT EXISTS(SELECT 1 FROM w3c_imports WHERE match_id=m.id)
    AND NOT EXISTS(SELECT 1 FROM match_annulments WHERE match_id=m.id)
    AND NOT EXISTS(SELECT 1 FROM mmr_settlements WHERE match_id=m.id))
    THEN RAISE(ABORT,'match_not_recoverable') END;
  -- Existing partial reports already contributed to win/loss records. Replace
  -- those contributions before the ordinary report insertion trigger runs.
  UPDATE players SET
    wins=wins-(SELECT COUNT(*) FROM reports WHERE match_id=NEW.match_id AND player_id=players.id AND result='WIN'),
    losses=losses-(SELECT COUNT(*) FROM reports WHERE match_id=NEW.match_id AND player_id=players.id AND result='LOSS')
    WHERE id IN (SELECT player_id FROM match_players WHERE match_id=NEW.match_id);
  DELETE FROM reports WHERE match_id=NEW.match_id;
  INSERT INTO reports(match_id,player_id,result,received_at)
    SELECT match_id,player_id,CASE slot WHEN NEW.winner_slot THEN 'WIN' ELSE 'LOSS' END,NEW.created_at
    FROM match_players WHERE match_id=NEW.match_id;
  UPDATE matches SET status='validated',finalized_at=NEW.created_at WHERE id=NEW.match_id;
  INSERT INTO web_audit(actor_id,game_id,action,target,details,created_at)
    VALUES(NEW.actor_id,'survival-chaos','match.manual_result',NEW.match_id,
      json_object('winner_slot',NEW.winner_slot,'reason',NEW.reason,'previous_state',json(NEW.previous_state)),
      CAST(strftime('%s',NEW.created_at) AS INTEGER)*1000);
  UPDATE export_revision SET revision=revision+1 WHERE id=1;
END;
