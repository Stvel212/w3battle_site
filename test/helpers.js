import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFileSync, readdirSync } from "node:fs";
import { digest } from "../src/http.js";
import { visibleMatches } from "../src/match-history.js";
import worker from "../src/worker.js";

export const token = "test_collector_key_abcdefghijklmnopqrstuvwxyz0123456789";
export async function environment(t, { through } = {}) {
  const db = new DatabaseSync(":memory:");
  db.exec("PRAGMA foreign_keys=ON");
  // As in D1, where a write whose triggers call each other deeper than this is refused, and its game with it.
  if (db.limits) db.limits.triggerDepth = 10;
  for (const file of readdirSync(new URL("../migrations/", import.meta.url))
    .filter((f) => f.endsWith(".sql") && (!through || f <= through))
    .sort())
    db.exec(
      readFileSync(new URL("../migrations/" + file, import.meta.url), "utf8"),
    );
  // The rating seasons (migrations/0104_mmr_seasons.sql) start by the real clock, which the
  // database's own CURRENT_TIMESTAMP follows: a test that needs them puts them back, so no
  // other test depends on the day it runs.
  if (!through || through >= "0104") db.exec("DELETE FROM mmr_seasons");
  db.prepare("INSERT INTO ingestion_keys(id,token_hash) VALUES(?,?)").run(
    "test",
    await digest(token),
  );
  const wrap = (sql, values = []) => ({
    bind: (...args) => wrap(sql, args),
    first: async () => db.prepare(sql).get(...values) ?? null,
    all: async () => ({ results: db.prepare(sql).all(...values) }),
    execute: () => {
      const statement = db.prepare(sql);
      if (statement.columns().length) {
        const results = statement.all(...values);
        const changes = /^\s*(SELECT|PRAGMA|EXPLAIN)\b/i.test(sql) ? 0
          : db.prepare('SELECT changes() AS count').get().count;
        return { success: true, results, meta: { changes: Number(changes) } };
      }
      const value = statement.run(...values);
      return {
        success: true,
        results: [],
        meta: { changes: Number(value.changes) },
      };
    },
  });
  const env = {
    db,
    ASSETS: {
      fetch: async (req) => {
        const path = new URL(req.url).pathname;
        try {
          const content = readFileSync(new URL('../public' + path, import.meta.url));
          const ext = path.split('.').pop();
          const type = { html: 'text/html', js: 'text/javascript', css: 'text/css',
            svg: 'image/svg+xml', webp: 'image/webp', png: 'image/png' }[ext] || 'application/octet-stream';
          return new Response(req.method === 'HEAD' ? null : content, { headers: { 'Content-Type': type } });
        } catch { return new Response('Not found', { status: 404 }); }
      },
    },
    DB: {
      prepare: (sql) => wrap(sql),
      batch: async (statements) => {
        db.exec("BEGIN IMMEDIATE");
        try {
          const results = statements.map((statement) => statement.execute());
          db.exec("COMMIT");
          return results;
        } catch (error) {
          db.exec("ROLLBACK");
          throw error;
        }
      },
    },
  };
  t?.after(() => {
    try { keptTables(db); } finally { db.close(); }
  });
  return env;
}
// The tables that triggers keep (migrations/0120_rows_read.sql) against what they are kept from. Every test ends
// with this look, so each way of writing a game that the tests know is a check of the triggers too.
export function keptTables(db) {
  // A test that writes rows pointing at nothing (foreign keys off) makes a base the site cannot have.
  if (!db.prepare("PRAGMA foreign_keys").get().foreign_keys) return;
  const has = (name) => db.prepare("SELECT 1 FROM sqlite_schema WHERE name=?").get(name);
  const rows = (sql) => db.prepare(sql).all().map((row) => ({ ...row }));
  if (has("mmr_queue"))
    assert.deepEqual(rows("SELECT match_id FROM mmr_due WHERE match_id NOT IN (SELECT match_id FROM mmr_queue)"), [],
      "a match waits for its rating and is not in mmr_queue");
  if (has("history_games")) {
    // The history as the site's own rules give it (src/match-history.js), the maps the ranked list leaves out too.
    const every = visibleMatches.replaceAll("g.map_name IN (SELECT name FROM ranked_maps)", "TRUE");
    assert.notEqual(every, visibleMatches);
    const shown = rows(`${every} SELECT h.id,h.game_id,h.match_id,COALESCE(g.map_name,'') AS map_name,
      julianday(COALESCE(h.started_at,h.created_at)) AS at,date(COALESCE(h.started_at,h.created_at)) AS day
      FROM history h LEFT JOIN bot_games g ON g.id=h.game_id ORDER BY h.id,h.game_id`);
    assert.deepEqual(rows("SELECT id,game_id,match_id,map_name,at,day FROM history_games ORDER BY id,game_id"), shown,
      "history_games is not the history");
    const days = Object.groupBy(shown, (g) => g.day + " " + g.map_name);
    assert.deepEqual(rows("SELECT day,map_name,games FROM history_days WHERE games<>0 ORDER BY day,map_name")
      .map((d) => [d.day + " " + d.map_name, d.games]), Object.keys(days).sort().map((key) => [key, days[key].length]),
      "history_days does not count the history's games");
  }
  if (has("player_regions"))
    assert.deepEqual(rows("SELECT player_id,battle_net_region,game_id FROM player_regions ORDER BY player_id"),
      rows(`SELECT p.id AS player_id,gp.battle_net_region,gp.game_id FROM players p JOIN bot_game_players gp ON gp.player_id=p.id
        AND gp.game_id=(SELECT g.id FROM bot_game_players o JOIN bot_games g ON g.id=o.game_id
          WHERE o.player_id=p.id AND o.role='player' AND g.is_test=0 AND o.battle_net_region IS NOT NULL
          ORDER BY g.started_at DESC,g.id DESC LIMIT 1) ORDER BY p.id`), "player_regions is not the region of the last hosted game");
}
export function request(path, method = "GET", data, authenticated = false) {
  return new Request("https://w3battle.net" + path, {
    method,
    headers: {
      ...(authenticated ? { Authorization: "Bearer " + token } : {}),
      ...(data !== undefined ? { "Content-Type": "application/json" } : {}),
    },
    ...(data !== undefined ? { body: JSON.stringify(data) } : {}),
  });
}
export const send = (env, path, data) =>
  worker.fetch(request(path, "POST", data, true), env);
// The edge cache as the runtime gives it: responses by URL. It may be some milliseconds away: `look` of them
// until it answers, `keep` until an entry is there.
export function edgeCache(t, { look = 0, keep = 0 } = {}) {
  const store = new Map(), previous = globalThis.caches;
  const travel = async (ms) => { if (ms) await new Promise((done) => setTimeout(done, ms)); };
  globalThis.caches = { default: {
    match: async (key) => { await travel(look); return store.get(key.url)?.clone(); },
    put: async (key, response) => { await travel(keep); store.set(key.url, response); },
    delete: async (key) => { await travel(keep); return store.delete(key.url); },
  } };
  t.after(() => { globalThis.caches = previous; });
  return store;
}
export const registration = (id = "match-test-000001", mode = "ranked") => ({
  match_id: id,
  map_version: "1.59",
  mode,
  players: ["Alpha", "Beta", "Gamma", "Delta"].map((name, slot) => ({
    slot,
    battletag: name + "#1234",
    game_name: name,
  })),
});
export const ballot = (slot, id = "match-test-000001", winner = 0) => ({
  match_id: id,
  sender_slot: slot,
  format: "w3mmd",
  version: 1,
  messages: [
    "init version 1 1",
    ...Array.from(
      { length: 4 },
      (_, n) => `FlagP ${n} ${n === winner ? "winner" : "loser"}`,
    ),
  ],
});
export const scores = (env) =>
  env.db
    .prepare(
      "SELECT battletag,rating,wins,losses FROM players ORDER BY battletag",
    )
    .all()
    .map((row) => ({ ...row }));

// For a test of an older migration that runs the current settlement: the season
// tables, view and columns of 0104, without its triggers and with no season.
export function seasonSchema(db) {
  const sql = readFileSync(new URL("../migrations/0104_mmr_seasons.sql", import.meta.url), "utf8");
  db.exec(sql.slice(0, sql.indexOf("DROP TRIGGER")));
  const records = readFileSync(new URL('../migrations/0106_season_moscow_records.sql',import.meta.url),'utf8');
  db.exec(records.slice(0,records.indexOf('DROP TRIGGER')));
  db.exec("DELETE FROM mmr_seasons");
  // The tables triggers keep, which the reads begin with now.
  if (!db.prepare("SELECT 1 FROM sqlite_schema WHERE name='unrated_matches'").get()) {
    const unrated = readFileSync(new URL("../migrations/0076_unrated_custom_games.sql", import.meta.url), "utf8");
    db.exec(unrated.slice(0, unrated.indexOf("DROP TRIGGER")));
  }
  db.exec(readFileSync(new URL("../migrations/0120_rows_read.sql", import.meta.url), "utf8"));
}
