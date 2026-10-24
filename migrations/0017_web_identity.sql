CREATE TABLE web_users (
  id TEXT PRIMARY KEY,
  battletag TEXT NOT NULL COLLATE NOCASE UNIQUE,
  created_at INTEGER NOT NULL,
  seen_at INTEGER NOT NULL,
  role TEXT CHECK(role IN ('moderator','admin')),
  mute_until INTEGER NOT NULL DEFAULT 0,
  mute_reason TEXT NOT NULL DEFAULT '',
  muted_by TEXT,
  muted_at INTEGER
);
CREATE TABLE web_sessions (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES web_users(id),
  expires_at INTEGER NOT NULL
);
CREATE INDEX web_sessions_expiry ON web_sessions(expires_at);
CREATE TABLE web_oauth_states (
  state_hash TEXT PRIMARY KEY,
  browser_hash TEXT NOT NULL,
  code_verifier TEXT NOT NULL,
  redirect_uri TEXT NOT NULL,
  return_path TEXT NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE TABLE web_audit (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  actor_id TEXT REFERENCES web_users(id),
  game_id TEXT NOT NULL DEFAULT 'survival-chaos',
  action TEXT NOT NULL,
  target TEXT NOT NULL DEFAULT '',
  details TEXT NOT NULL DEFAULT '',
  created_at INTEGER NOT NULL
);
CREATE INDEX web_audit_game ON web_audit(game_id,id DESC);
CREATE TABLE web_limits (key TEXT PRIMARY KEY, bucket INTEGER NOT NULL, count INTEGER NOT NULL);
CREATE TABLE web_settings (
  game_id TEXT NOT NULL,
  key TEXT NOT NULL,
  value TEXT NOT NULL CHECK(json_valid(value)),
  PRIMARY KEY(game_id,key)
);
CREATE TABLE web_chat (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  game_id TEXT NOT NULL,
  user_id TEXT NOT NULL REFERENCES web_users(id),
  text TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  deleted_at INTEGER
);
CREATE INDEX web_chat_room ON web_chat(game_id,id DESC);
