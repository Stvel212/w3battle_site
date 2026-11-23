-- A report's reason as the rules' sections name it: manipulation (§2), preteaming and sniping (§3),
-- remaking (§4), leaving (§5), toxicity (§6, the former 'insult'), smurfing (§7), pausing (§8),
-- cheats, other. SQLite keeps a CHECK as the table was made: the table is made again with the new
-- one, every row and column as it was.
PRAGMA defer_foreign_keys = true;
CREATE TABLE web_mod_reports_new (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game_id TEXT NOT NULL,
  reporter_id TEXT NOT NULL REFERENCES web_users(id),
  target TEXT NOT NULL COLLATE NOCASE,
  reason TEXT NOT NULL CHECK(reason IN ('manipulation','teaming','remake','leave','insult','smurf','pause','cheat','other')),
  text TEXT NOT NULL,
  match_id TEXT,
  status TEXT NOT NULL DEFAULT 'new' CHECK(status IN ('new','work','resolved','rejected')),
  resolution TEXT NOT NULL DEFAULT '',
  handled_by TEXT REFERENCES web_users(id),
  handled_at INTEGER,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL,
  platform TEXT NOT NULL DEFAULT 'bnet' CHECK(platform IN ('w3c','bnet')),
  appeal_text TEXT NOT NULL DEFAULT '',
  appeal_at INTEGER,
  appeal_status TEXT CHECK(appeal_status IN ('open','granted','denied')),
  appeal_answer TEXT NOT NULL DEFAULT '',
  appeal_by TEXT REFERENCES web_users(id),
  appeal_decided_at INTEGER,
  punishment_id INTEGER REFERENCES web_mod_punishments(id),
  replay_link TEXT,
  replay_key TEXT,
  replay_name TEXT,
  replay_size INTEGER
);
INSERT INTO web_mod_reports_new(id,game_id,reporter_id,target,reason,text,match_id,status,resolution,handled_by,handled_at,created_at,updated_at,
  platform,appeal_text,appeal_at,appeal_status,appeal_answer,appeal_by,appeal_decided_at,punishment_id,replay_link,replay_key,replay_name,replay_size)
SELECT id,game_id,reporter_id,target,reason,text,match_id,status,resolution,handled_by,handled_at,created_at,updated_at,
  platform,appeal_text,appeal_at,appeal_status,appeal_answer,appeal_by,appeal_decided_at,punishment_id,replay_link,replay_key,replay_name,replay_size
FROM web_mod_reports;
DROP TABLE web_mod_reports;
ALTER TABLE web_mod_reports_new RENAME TO web_mod_reports;
CREATE INDEX web_mod_reports_queue ON web_mod_reports(game_id,status,id DESC);
CREATE INDEX web_mod_reports_reporter ON web_mod_reports(reporter_id,id DESC);
CREATE INDEX web_mod_reports_target ON web_mod_reports(target,id DESC);
