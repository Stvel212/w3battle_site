-- Launcher grants inherit the browser session's lifetime and disappear on logout.
CREATE TABLE launcher_codes (
 hash TEXT PRIMARY KEY, challenge TEXT NOT NULL, web_hash TEXT NOT NULL REFERENCES web_sessions(token_hash) ON DELETE CASCADE,
 expires INTEGER NOT NULL
);
CREATE INDEX launcher_codes_exp ON launcher_codes(expires);
CREATE INDEX launcher_codes_web ON launcher_codes(web_hash);
CREATE TABLE launcher_sessions (
 hash TEXT PRIMARY KEY, web_hash TEXT NOT NULL REFERENCES web_sessions(token_hash) ON DELETE CASCADE,
 created INTEGER NOT NULL, expires INTEGER NOT NULL
);
CREATE INDEX launcher_sessions_web ON launcher_sessions(web_hash);
CREATE TABLE launcher_server (
 id INTEGER PRIMARY KEY CHECK(id=1), pin TEXT NOT NULL, expires INTEGER NOT NULL
);
CREATE TABLE launcher_tickets (
 hash TEXT PRIMARY KEY, session_hash TEXT NOT NULL REFERENCES launcher_sessions(hash) ON DELETE CASCADE,
 pin TEXT NOT NULL, expires INTEGER NOT NULL
);
CREATE INDEX launcher_tickets_session ON launcher_tickets(session_hash);
CREATE INDEX launcher_tickets_exp ON launcher_tickets(expires);
