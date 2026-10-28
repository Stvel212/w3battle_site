-- Admins annul a game from the site: the match becomes void, its results leave
-- the players' records, and the ratings are replayed without it, so every MMR
-- is what it would be had the game never been played. A restore puts the game
-- back exactly as it was. Each annulment or restore is one row of
-- match_annulment_actions; match_annulments holds the games annulled now.
CREATE TABLE match_annulments (
  match_id TEXT PRIMARY KEY REFERENCES matches(id),
  previous_status TEXT NOT NULL CHECK(previous_status IN ('pending','validated','disputed','void')),
  actor_id TEXT REFERENCES web_users(id),
  reason TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL,
  -- Set only inside a restore, while the previous status comes back.
  restoring INTEGER NOT NULL DEFAULT 0 CHECK(restoring IN (0,1))
);
CREATE TABLE match_annulment_actions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  match_id TEXT NOT NULL REFERENCES matches(id),
  action TEXT NOT NULL CHECK(action IN ('annul','restore')),
  -- The export revision the caller planned against; a newer settlement or
  -- result in between refuses the action and the rating replay with it.
  baseline_revision INTEGER NOT NULL,
  actor_id TEXT REFERENCES web_users(id),
  reason TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL
);
CREATE INDEX match_annulment_actions_match ON match_annulment_actions(match_id,id);

-- Results of an annulled game never count, even one that arrives afterwards.
DROP TRIGGER apply_record;
CREATE TRIGGER apply_record AFTER INSERT ON reports
WHEN (SELECT ranked FROM matches WHERE id=NEW.match_id)=1
  AND NOT EXISTS(SELECT 1 FROM match_annulments WHERE match_id=NEW.match_id) BEGIN
  UPDATE players SET
    wins=wins+CASE NEW.result WHEN 'WIN' THEN 1 ELSE 0 END,
    losses=losses+CASE NEW.result WHEN 'LOSS' THEN 1 ELSE 0 END
    WHERE id=NEW.player_id;
END;
DROP TRIGGER apply_w3c_record;
CREATE TRIGGER apply_w3c_record AFTER INSERT ON reports
WHEN (SELECT mmr_pool FROM matches WHERE id=NEW.match_id AND ranked=1)='w3c'
  AND NOT EXISTS(SELECT 1 FROM match_annulments WHERE match_id=NEW.match_id) BEGIN
  UPDATE players SET
    w3c_wins=w3c_wins+CASE NEW.result WHEN 'WIN' THEN 1 ELSE 0 END,
    w3c_losses=w3c_losses+CASE NEW.result WHEN 'LOSS' THEN 1 ELSE 0 END
    WHERE id=NEW.player_id;
END;

-- An annulled game stays void until it is restored.
CREATE TRIGGER keep_annulled_void BEFORE UPDATE OF status ON matches
WHEN NEW.status<>'void' AND EXISTS(SELECT 1 FROM match_annulments WHERE match_id=NEW.id AND restoring=0) BEGIN
  SELECT RAISE(ABORT,'match_annulled');
END;

CREATE TRIGGER apply_match_annulment_action AFTER INSERT ON match_annulment_actions BEGIN
  SELECT CASE WHEN NEW.baseline_revision<>(SELECT revision FROM export_revision WHERE id=1)
    THEN RAISE(ABORT,'stale_match_annulment') END;
  SELECT CASE WHEN NOT EXISTS(SELECT 1 FROM matches WHERE id=NEW.match_id)
    THEN RAISE(ABORT,'unknown_match') END;
  SELECT CASE WHEN NEW.action='annul' AND EXISTS(SELECT 1 FROM match_annulments WHERE match_id=NEW.match_id)
    THEN RAISE(ABORT,'match_already_annulled') END;
  SELECT CASE WHEN NEW.action='restore' AND NOT EXISTS(SELECT 1 FROM match_annulments WHERE match_id=NEW.match_id)
    THEN RAISE(ABORT,'match_not_annulled') END;

  -- Annul: remember the status, take the game's results out of the records.
  INSERT INTO match_annulments(match_id,previous_status,actor_id,reason,created_at)
    SELECT id,status,NEW.actor_id,NEW.reason,NEW.created_at FROM matches
    WHERE id=NEW.match_id AND NEW.action='annul';
  UPDATE matches SET status='void',finalized_at=COALESCE(finalized_at,CURRENT_TIMESTAMP)
    WHERE id=NEW.match_id AND NEW.action='annul' AND status<>'void';

  -- Restore: the previous status comes back before the annulment row goes,
  -- then the results return to the records.
  UPDATE match_annulments SET restoring=1 WHERE match_id=NEW.match_id AND NEW.action='restore';
  UPDATE matches SET status=(SELECT previous_status FROM match_annulments WHERE match_id=NEW.match_id)
    WHERE id=NEW.match_id AND NEW.action='restore';
  DELETE FROM match_annulments WHERE match_id=NEW.match_id AND NEW.action='restore';

  UPDATE players SET
    wins=wins+(CASE NEW.action WHEN 'annul' THEN -1 ELSE 1 END)*(SELECT COUNT(*) FROM reports r
      WHERE r.match_id=NEW.match_id AND r.player_id=players.id AND r.result='WIN'),
    losses=losses+(CASE NEW.action WHEN 'annul' THEN -1 ELSE 1 END)*(SELECT COUNT(*) FROM reports r
      WHERE r.match_id=NEW.match_id AND r.player_id=players.id AND r.result='LOSS')
    WHERE id IN (SELECT player_id FROM reports WHERE match_id=NEW.match_id)
      AND (SELECT ranked FROM matches WHERE id=NEW.match_id)=1;
  UPDATE players SET
    w3c_wins=w3c_wins+(CASE NEW.action WHEN 'annul' THEN -1 ELSE 1 END)*(SELECT COUNT(*) FROM reports r
      WHERE r.match_id=NEW.match_id AND r.player_id=players.id AND r.result='WIN'),
    w3c_losses=w3c_losses+(CASE NEW.action WHEN 'annul' THEN -1 ELSE 1 END)*(SELECT COUNT(*) FROM reports r
      WHERE r.match_id=NEW.match_id AND r.player_id=players.id AND r.result='LOSS')
    WHERE id IN (SELECT player_id FROM reports WHERE match_id=NEW.match_id)
      AND (SELECT mmr_pool FROM matches WHERE id=NEW.match_id AND ranked=1)='w3c';
END;
INSERT INTO schema_versions(version) VALUES(22);
