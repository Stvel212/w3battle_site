-- A departure is an independent loss, retained if the remaining players draw.
CREATE TABLE ladder_departures (
  ticket TEXT NOT NULL REFERENCES ladder_sessions(ticket),
  sender_slot INTEGER NOT NULL CHECK(sender_slot BETWEEN 0 AND 3),
  leaver_slot INTEGER NOT NULL CHECK(leaver_slot BETWEEN 0 AND 3),
  received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(ticket,sender_slot,leaver_slot),
  CHECK(sender_slot<>leaver_slot)
);

-- reports is the single scoring ledger. Its primary key makes retries and
-- finalization idempotent, even when several peers report the same departure.
DROP TRIGGER apply_validated_record;
CREATE TRIGGER apply_record AFTER INSERT ON reports
WHEN (SELECT ranked FROM matches WHERE id=NEW.match_id)=1 BEGIN
  UPDATE players SET
    wins=wins+CASE NEW.result WHEN 'WIN' THEN 1 ELSE 0 END,
    losses=losses+CASE NEW.result WHEN 'LOSS' THEN 1 ELSE 0 END
    WHERE id=NEW.player_id;
END;
CREATE TRIGGER apply_validated_record AFTER UPDATE OF status ON matches
WHEN OLD.status='pending' AND NEW.status='validated' AND NEW.ranked=1 BEGIN
  INSERT INTO reports(match_id,player_id,result)
    SELECT p.match_id,p.player_id,b.outcome FROM match_players p
      JOIN mmd_ballots b ON b.match_id=p.match_id AND b.sender_slot=p.slot
      WHERE p.match_id=NEW.id
      ON CONFLICT(match_id,player_id) DO NOTHING;
END;
INSERT INTO schema_versions(version) VALUES(6);
