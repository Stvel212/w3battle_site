-- Balance access granted before the player's first sign-in, by BattleTag or Battle.net
-- account id; the sign-in that matches it sets web_users.balance_role and removes it.
CREATE TABLE web_balance_invites (
  who TEXT PRIMARY KEY COLLATE NOCASE,
  role TEXT NOT NULL CHECK(role IN ('helper','developer')),
  granted_by TEXT REFERENCES web_users(id),
  created_at INTEGER NOT NULL
);
