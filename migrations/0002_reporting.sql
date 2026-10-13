CREATE TABLE ingestion_keys (
  id TEXT PRIMARY KEY,
  token_hash TEXT NOT NULL UNIQUE CHECK(length(token_hash) = 64),
  enabled INTEGER NOT NULL DEFAULT 1 CHECK(enabled IN (0,1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
ALTER TABLE matches ADD COLUMN map_name TEXT NOT NULL DEFAULT 'Survival Chaos Reborn';
ALTER TABLE matches ADD COLUMN registration_hash TEXT;
ALTER TABLE matches ADD COLUMN collector_id TEXT REFERENCES ingestion_keys(id);
ALTER TABLE matches ADD COLUMN ranked INTEGER NOT NULL DEFAULT 1 CHECK(ranked IN (0,1));
ALTER TABLE match_players ADD COLUMN game_name TEXT NOT NULL DEFAULT '';

CREATE TABLE mmd_ballots (
  match_id TEXT NOT NULL,
  sender_slot INTEGER NOT NULL CHECK(sender_slot BETWEEN 0 AND 3),
  outcome TEXT NOT NULL CHECK(outcome IN ('WIN','LOSS','VOID')),
  observations TEXT NOT NULL CHECK(json_valid(observations)),
  void_reason TEXT CHECK(void_reason IN ('remake','practice','draw')),
  payload_hash TEXT NOT NULL CHECK(length(payload_hash)=64),
  received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(match_id,sender_slot),
  FOREIGN KEY(match_id,sender_slot) REFERENCES match_players(match_id,slot)
);
CREATE TABLE report_conflicts (
  match_id TEXT NOT NULL,
  sender_slot INTEGER NOT NULL,
  payload_hash TEXT NOT NULL,
  received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(match_id,sender_slot,payload_hash),
  FOREIGN KEY(match_id,sender_slot) REFERENCES match_players(match_id,slot)
);
CREATE INDEX matches_recent ON matches(ranked,created_at DESC);

-- D1 serializes these writes. Closing the match and applying its four deltas
-- happen in the same SQLite transaction, including concurrent HTTP retries.
CREATE TRIGGER finalize_mmd_ballot AFTER INSERT ON mmd_ballots BEGIN
  UPDATE matches SET status='void',finalized_at=CURRENT_TIMESTAMP
    WHERE id=NEW.match_id AND status='pending' AND NEW.outcome='VOID';
  UPDATE matches SET status='disputed',finalized_at=CURRENT_TIMESTAMP
    WHERE id=NEW.match_id AND status='pending' AND (
      (SELECT COUNT(*) FROM mmd_ballots WHERE match_id=NEW.match_id AND outcome='WIN') > 1
      OR EXISTS (
        SELECT 1 FROM mmd_ballots a, json_each(a.observations) x,
                      mmd_ballots b, json_each(b.observations) y
        WHERE a.match_id=NEW.match_id AND b.match_id=a.match_id
          AND x.key=y.key AND x.value<>y.value
      )
    );
  UPDATE matches SET status=CASE
      WHEN (SELECT COUNT(*) FROM mmd_ballots WHERE match_id=NEW.match_id AND outcome='WIN')=1
        THEN 'validated' ELSE 'void' END,
      finalized_at=CURRENT_TIMESTAMP
    WHERE id=NEW.match_id AND status='pending'
      AND (SELECT COUNT(*) FROM mmd_ballots WHERE match_id=NEW.match_id)=4;
END;

CREATE TRIGGER apply_validated_rating AFTER UPDATE OF status ON matches
WHEN OLD.status='pending' AND NEW.status='validated' AND NEW.ranked=1 BEGIN
  INSERT INTO reports(match_id,player_id,result)
    SELECT p.match_id,p.player_id,b.outcome FROM match_players p
      JOIN mmd_ballots b ON b.match_id=p.match_id AND b.sender_slot=p.slot
      WHERE p.match_id=NEW.id;
  INSERT INTO rating_events(match_id,player_id,rating_before,rating_after)
    SELECT r.match_id,r.player_id,p.rating,p.rating+CASE r.result WHEN 'WIN' THEN 24 ELSE -8 END
      FROM reports r JOIN players p ON p.id=r.player_id WHERE r.match_id=NEW.id;
  UPDATE players SET
    rating=(SELECT rating_after FROM rating_events WHERE match_id=NEW.id AND player_id=players.id),
    wins=wins+CASE (SELECT result FROM reports WHERE match_id=NEW.id AND player_id=players.id) WHEN 'WIN' THEN 1 ELSE 0 END,
    losses=losses+CASE (SELECT result FROM reports WHERE match_id=NEW.id AND player_id=players.id) WHEN 'LOSS' THEN 1 ELSE 0 END
    WHERE id IN (SELECT player_id FROM match_players WHERE match_id=NEW.id);
END;
INSERT INTO schema_versions(version) VALUES(2);
