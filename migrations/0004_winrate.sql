-- Keep historical ratings for compatibility; new results only update records.
DROP TRIGGER apply_validated_rating;
CREATE TRIGGER apply_validated_record AFTER UPDATE OF status ON matches
WHEN OLD.status='pending' AND NEW.status='validated' AND NEW.ranked=1 BEGIN
  INSERT INTO reports(match_id,player_id,result)
    SELECT p.match_id,p.player_id,b.outcome FROM match_players p
      JOIN mmd_ballots b ON b.match_id=p.match_id AND b.sender_slot=p.slot
      WHERE p.match_id=NEW.id;
  UPDATE players SET
    wins=wins+CASE (SELECT result FROM reports WHERE match_id=NEW.id AND player_id=players.id) WHEN 'WIN' THEN 1 ELSE 0 END,
    losses=losses+CASE (SELECT result FROM reports WHERE match_id=NEW.id AND player_id=players.id) WHEN 'LOSS' THEN 1 ELSE 0 END
    WHERE id IN (SELECT player_id FROM match_players WHERE match_id=NEW.id);
END;
CREATE INDEX players_winrate ON players((1.0*wins/(wins+losses)) DESC,id)
  WHERE wins+losses>=3;
INSERT INTO schema_versions(version) VALUES(4);
