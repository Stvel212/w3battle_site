import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
import { PART_BYTES, splitSettlements } from "../src/mmr-rebuild.js";
import { planRebuild } from "../tools/rebuild-history.mjs";
import { request, send } from "./helpers.js";
import { call, fixture } from "./web-auth-helpers.js";

const tags = ["Alpha#1234", "Beta#1234", "Gamma#1234", "Delta#1234"];
const settle = async (env) => assert.equal((await worker.fetch(request("/v1/leaderboard"), env)).status, 200);
const ratings = (env) => env.db.prepare(`SELECT battletag,mmr,mmr_sigma,mmr_games,wins,losses,mmr_season_wins,mmr_season_losses
  FROM players WHERE battletag IN ('Alpha#1234','Beta#1234','Gamma#1234','Delta#1234') ORDER BY battletag`).all().map((p) => ({ ...p }));
const act = (env, what, body) =>
  call(env, "/admin/matches/" + what, { method: "POST", user: "admin", body: { confirm: true, ...body } });
const count = (env, table) => env.db.prepare(`SELECT COUNT(*) n FROM ${table}`).get().n;

async function ladderGame(env, id, winner) {
  assert.equal((await send(env, "/v1/matches", { match_id: id, map_version: "1.59", mode: "ranked",
    players: tags.map((battletag, slot) => ({ slot, battletag, game_name: battletag.split("#")[0] })) })).status, 201);
  for (const slot of [0, 1, 2, 3]) assert.equal((await send(env, "/v1/reports", { match_id: id, sender_slot: slot,
    format: "w3mmd", version: 1, messages: ["init version 1 1", ...[0, 1, 2, 3].map((n) => `FlagP ${n} ${n === winner ? "winner" : "loser"}`)] })).status, 201);
  await settle(env);
}

// Copies of a played game, validated after it, each with its own long id and
// winner: enough of them that the recount plan no longer fits one D1 value.
function cloneHistory(env, seed, n) {
  const columns = (table) => env.db.prepare(`SELECT name FROM pragma_table_info('${table}')`).all().map((c) => c.name);
  const copy = (table, set) => {
    const cols = columns(table);
    return env.db.prepare(`INSERT INTO ${table}(${cols.join(",")}) SELECT ${cols.map((c) => set[c] ?? c).join(",")}
      FROM ${table} WHERE match_id=?`.replace("match_id=?", table === "matches" ? "id=?" : "match_id=?"));
  };
  const games = copy("matches", { id: "?1", finalized_at: "datetime(finalized_at,'+'||?2||' seconds')" });
  const players = copy("match_players", { match_id: "?1" });
  const reports = copy("reports", { match_id: "?1", result: "CASE WHEN player_id=(SELECT player_id FROM match_players WHERE match_id=?3 AND slot=?2%4) THEN 'WIN' ELSE 'LOSS' END" });
  env.db.exec("BEGIN");
  for (let i = 1; i <= n; i++) {
    const id = "bulk-" + String(i).padStart(6, "0") + "-" + "x".repeat(110);
    games.run(id, i, seed);
    players.run(id, seed);
    reports.run(id, i, seed, seed);
  }
  env.db.exec("COMMIT");
}

test("a game is annulled and restored when the recount plan is larger than one D1 value", async (t) => {
  const env = await fixture(t);
  await ladderGame(env, "match-ladder-00001", 0);
  await ladderGame(env, "match-ladder-00002", 3);
  await ladderGame(env, "match-ladder-00003", 1);
  cloneHistory(env, "match-ladder-00003", 6000);
  // The command-line recount settles every copy, staged in parts too.
  const seeded = planRebuild(env.db, { cutoff: "2099-01-01 00:00:00" });
  assert.ok(seeded.sql.includes("ranking_rebuild_parts") && !seeded.sql.includes("ranking_rebuild_chunks"));
  env.db.exec("BEGIN;" + seeded.sql + "COMMIT;");
  assert.equal(count(env, "mmr_settlements"), 6003);
  const full = ratings(env);

  // The plan to recount without the second game is past D1's 2 MB per value.
  const expected = planRebuild(env.db, { cutoff: "2099-01-01 00:00:00" });
  assert.ok(JSON.stringify(expected.plan).length > 2_000_000, "the plan alone is larger than one D1 value");

  // Every value it writes stays far below D1's limits: none is longer than a part.
  const prepare = env.DB.prepare, bound = [];
  env.DB.prepare = (sql) => {
    const statement = prepare(sql), bind = statement.bind;
    return { ...statement, bind: (...args) => { bound.push(...args.map((v) => String(v).length)); return bind(...args); } };
  };
  const annul = await act(env, "annul", { match_id: "match-ladder-00002", reason: "Договорной матч" });
  env.DB.prepare = prepare;
  assert.equal(annul.status, 200, await annul.clone().text());
  assert.deepEqual(Object.entries(await annul.json()).filter(([k]) => ["ok", "rated", "matches"].includes(k)),
    [["ok", true], ["rated", true], ["matches", 6002]]);
  assert.ok(bound.length > 200 && Math.max(...bound) <= PART_BYTES, String(Math.max(...bound)));

  // The ratings are exactly the replay of the history without the game, and no part is left.
  const after = planRebuild(env.db, { cutoff: "2099-01-01 00:00:00" });
  for (const p of ratings(env)) {
    const id = env.db.prepare("SELECT id FROM players WHERE battletag=?").get(p.battletag).id;
    assert.equal(p.mmr, after.states.get(id).mmr, p.battletag);
    assert.equal(p.mmr_games, 6002);
  }
  assert.notDeepEqual(ratings(env), full);
  assert.equal(count(env, "mmr_settlements"), 6002);
  assert.equal(count(env, "ranking_rebuild_parts"), 0);
  assert.equal(env.db.prepare("SELECT status FROM matches WHERE id='match-ladder-00002'").get().status, "void");
  assert.ok(env.db.prepare("SELECT length(plan) n FROM ranking_rebuilds ORDER BY rowid DESC LIMIT 1").get().n < 1000,
    "the stored plan keeps only its header");

  // Restoring it brings back exactly the ratings it had.
  const restore = await act(env, "restore", { match_id: "match-ladder-00002" });
  assert.equal(restore.status, 200, await restore.clone().text());
  assert.deepEqual(ratings(env), full);
  assert.equal(count(env, "ranking_rebuild_parts"), 0);
});

test("a recount whose parts are missing or stale changes nothing", async (t) => {
  const env = await fixture(t);
  await ladderGame(env, "match-ladder-00001", 0);
  await ladderGame(env, "match-ladder-00002", 3);
  const before = ratings(env), settled = count(env, "mmr_settlements");
  const plan = planRebuild(env.db, { cutoff: "2099-01-01 00:00:00" }).plan;
  const revision = env.db.prepare("SELECT revision FROM export_revision WHERE id=1").get().revision;
  const parts = splitSettlements(plan.settlements, 200);
  assert.ok(parts.length === 2, "one settlement per part");
  const header = JSON.stringify({ ...plan, settlements: [], parts: parts.length });
  const stage = (id, list) => list.forEach((part, i) =>
    env.db.prepare("INSERT INTO ranking_rebuild_parts(id,ordinal,payload) VALUES(?,?,?)").run(id, i, part));
  const insert = (id, baseline) => env.db.prepare("INSERT INTO ranking_rebuilds(id,baseline_revision,plan) VALUES(?,?,?)").run(id, baseline, header);
  // A part is not a fragment of text: it must be a JSON array.
  assert.throws(() => env.db.prepare("INSERT INTO ranking_rebuild_parts(id,ordinal,payload) VALUES('x',0,'[[\"a\"')").run());

  env.db.exec("BEGIN");
  stage("missing", parts.slice(0, 1));
  assert.throws(() => insert("missing", revision), /incomplete_ranking_rebuild/);
  env.db.exec("ROLLBACK");
  env.db.exec("BEGIN");
  stage("stale", parts);
  assert.throws(() => insert("stale", revision - 1), /stale_ranking_rebuild/);
  env.db.exec("ROLLBACK");
  assert.deepEqual(ratings(env), before);
  assert.equal(count(env, "mmr_settlements"), settled);
  assert.equal(count(env, "ranking_rebuild_parts"), 0);

  stage("whole", parts);
  insert("whole", revision);
  assert.deepEqual(ratings(env), before, "the same history replayed gives the same ratings");
  assert.equal(count(env, "ranking_rebuild_parts"), 0);
});
