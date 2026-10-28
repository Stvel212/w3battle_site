import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/worker.js";
import { importW3Champions } from "../src/w3champions.js";
import { planRebuild } from "../tools/rebuild-history.mjs";
import { environment, request, send, registration, ballot } from "./helpers.js";

const since = "2026-10-25T12:00:00.000Z";
const at = (minutes) => new Date(Date.parse(since) + minutes * 60000).toISOString();
const later = Date.parse(at(100000));
// The same four players play on both W3Champions and the ladder.
const tags = ["Alpha#1234", "Beta#1234", "Gamma#1234", "Delta#1234"];

function w3cMatch(n, start, winner) {
  return {
    id: n.toString(16).padStart(24, "0"), map: "3SurvivalChaosRebornv1_59afix", mapName: "Survival Chaos Reborn",
    gameMode: 1002, startTime: at(start), endTime: at(start + 90), durationInSeconds: 5400,
    teams: tags.map((battleTag, rank) => ({ matchRanking: rank,
      players: [{ battleTag, won: rank === winner, matchRanking: rank, oldMmr: 1500, location: "RU", countryCode: null }] })),
  };
}
const fetcher = (matches) => async () => new Response(JSON.stringify({ matches, count: matches.length }), { status: 200 });
const get = async (env, path) => {
  const response = await worker.fetch(request(path), env);
  return { status: response.status, body: await response.json() };
};
const pools = (env) => Object.fromEntries(env.db.prepare(`SELECT battletag,mmr,mmr_games,wins,losses,
  w3c_mmr,w3c_mmr_games,w3c_wins,w3c_losses FROM players ORDER BY battletag`).all().map((p) => [p.battletag, { ...p }]));

async function w3cGames(env, { settle = false } = {}) {
  env.db.prepare("UPDATE w3c_import_state SET since=?").run(since);
  const games = [w3cMatch(1, 100, 0), w3cMatch(2, 200, 0), w3cMatch(3, 300, 1)];
  // Newest first, like the API; Alpha wins two, Beta one. One sweep imports all
  // three; settling after each import makes every snapshot current instead.
  if (!settle) return importW3Champions(env.DB, fetcher(games.slice().reverse()), later);
  for (let n = 1; n <= 3; n++) {
    await importW3Champions(env.DB, fetcher(games.slice(0, n).reverse()), later);
    assert.equal((await get(env, "/v1/leaderboard")).status, 200);
  }
}
async function ladderGame(env, id = "match-ladder-00001") {
  assert.equal((await send(env, "/v1/matches", registration(id))).status, 201);
  for (const slot of [0, 1, 2, 3]) assert.equal((await send(env, "/v1/reports", ballot(slot, id, 3))).status, 201);
}

test("W3Champions games rate in their own pool and never move the ladder MMR", async (t) => {
  const env = await environment(t);
  await w3cGames(env);
  assert.deepEqual(env.db.prepare("SELECT DISTINCT mmr_pool FROM matches").all().map((r) => r.mmr_pool), ["w3c"]);
  // Reading the leaderboard settles the queue.
  assert.equal((await get(env, "/v1/leaderboard")).status, 200);
  let p = pools(env);
  for (const tag of tags) {
    assert.equal(p[tag].mmr, 1500, tag);
    assert.equal(p[tag].mmr_games, 0, tag);
    assert.equal(p[tag].w3c_mmr_games, 3, tag);
  }
  assert.equal(Object.values(p).reduce((s, x) => s + x.w3c_mmr, 0), 6000);
  assert.deepEqual([p["Alpha#1234"].w3c_wins, p["Alpha#1234"].w3c_losses, p["Beta#1234"].w3c_wins], [2, 1, 1]);
  assert.ok(p["Alpha#1234"].w3c_mmr > p["Beta#1234"].w3c_mmr && p["Beta#1234"].w3c_mmr > p["Gamma#1234"].w3c_mmr);

  // The ladder table is empty; the W3Champions table holds the four players with their W3C record.
  const ladder = await get(env, "/v1/leaderboard");
  assert.deepEqual([ladder.body.pool, ladder.body.players.length], ["ladder", 0]);
  const w3c = await get(env, "/v1/leaderboard?pool=w3c");
  assert.equal(w3c.body.pool, "w3c");
  // Tied players share a rank; their order inside the tie is not part of the API.
  assert.deepEqual(w3c.body.players.map((x) => [x.battletag, x.rank, x.wins, x.losses, x.mmr_games])
    .sort((a, b) => a[1] - b[1] || a[0].localeCompare(b[0])), [
    ["Alpha#1234", 1, 2, 1, 3], ["Beta#1234", 2, 1, 2, 3], ["Delta#1234", 3, 0, 3, 3], ["Gamma#1234", 3, 0, 3, 3]]);
  assert.equal((await get(env, "/v1/leaderboard?pool=everything")).status, 400);

  // A ladder game afterwards moves only the ladder rating.
  await ladderGame(env);
  assert.equal((await get(env, "/v1/leaderboard")).status, 200);
  const before = p;
  p = pools(env);
  assert.equal(env.db.prepare("SELECT mmr_pool FROM matches WHERE id='match-ladder-00001'").get().mmr_pool, "ladder");
  for (const tag of tags) {
    assert.equal(p[tag].mmr_games, 1, tag);
    assert.equal(p[tag].w3c_mmr, before[tag].w3c_mmr, tag);
    assert.equal(p[tag].w3c_mmr_games, 3, tag);
  }
  assert.equal(p["Delta#1234"].mmr, 1500 + 3 * 8);
  // The pregame snapshot of a ladder game reads the ladder record, not the W3Champions one.
  const roster = env.db.prepare("SELECT mmr,games,wins,losses FROM mmr_rosters WHERE match_id='match-ladder-00001' ORDER BY player_id").all();
  assert.ok(roster.every((r) => r.mmr === 1500 && r.games === 0 && r.wins === 0 && r.losses === 0));

  // The profile shows the ladder record and, apart, the W3Champions one.
  const alpha = (await get(env, "/v1/players?battletag=Alpha%231234")).body;
  assert.deepEqual([alpha.wins, alpha.losses, alpha.mmr_games, alpha.rank], [0, 1, 1, null]);
  assert.deepEqual([alpha.w3c.wins, alpha.w3c.losses, alpha.w3c.mmr_games, alpha.w3c.rank], [2, 1, 3, 1]);
  assert.equal(alpha.matches.find((m) => m.id.startsWith("w3c-")).mmr_pool, "w3c");
  // The hosting bots see the ladder record only.
  const roster4 = (await get(env, "/v1/profiles?" + tags.map((x) => "battletag=" + encodeURIComponent(x)).join("&") + "&rating=mmr")).body;
  assert.deepEqual(roster4.players.map((x) => [x.wins, x.losses, x.mmr_games]), [[0, 1, 1], [0, 1, 1], [0, 1, 1], [1, 0, 1]]);
});

test("each season counts the games of its own rating", async (t) => {
  const env = await environment(t);
  await w3cGames(env);
  await ladderGame(env);
  assert.equal((await get(env, "/v1/leaderboard")).status, 200);
  const season = async (pool) => (await get(env, `/season/standings?year=2026&quarter=4${pool ? "&pool=" + pool : ""}`)).body;
  const ladder = await season(), w3c = await season("w3c");
  assert.deepEqual([ladder.pool, ladder.matches, w3c.pool, w3c.matches], ["ladder", 1, "w3c", 3]);
  assert.deepEqual(w3c.players.map((x) => [x.tag, x.games, x.rank]).slice(0, 2), [["Alpha#1234", 3, 1], ["Beta#1234", 3, 2]]);
  assert.ok(ladder.players.every((x) => x.games === 1));
});

test("a history rebuild replays each pool on its own and reproduces the live ratings", async (t) => {
  const env = await environment(t);
  await w3cGames(env, { settle: true });
  // Settle each game before the next registers, so live snapshots match the replay.
  await ladderGame(env);
  assert.equal((await get(env, "/v1/leaderboard")).status, 200);
  await ladderGame(env, "match-ladder-00002");
  assert.equal((await get(env, "/v1/leaderboard")).status, 200);
  const live = pools(env);
  const plan = planRebuild(env.db, { cutoff: "2099-01-01 00:00:00" });
  assert.deepEqual([plan.summary.validated_after, plan.summary.w3c_matches, plan.summary.ranked_players, plan.summary.w3c_ranked_players], [5, 3, 0, 4]);
  for (const tag of tags) {
    const id = env.db.prepare("SELECT id FROM players WHERE battletag=?").get(tag).id;
    assert.equal(plan.states.get(id).mmr, live[tag].mmr, tag);
    assert.equal(plan.w3cStates.get(id).mmr, live[tag].w3c_mmr, tag);
  }
  env.db.exec(plan.sql);
  assert.deepEqual(pools(env), live);
});

test("the migration assigns every existing ranked match to the pool its history source names", async (t) => {
  const env = await environment(t);
  await w3cGames(env);
  await ladderGame(env);
  const sql = readFileSync(new URL("../migrations/0027_w3c_mmr_pool.sql", import.meta.url), "utf8");
  const backfill = /UPDATE matches SET mmr_pool='w3c'[\s\S]*?;/.exec(sql)[0];
  env.db.exec("UPDATE matches SET mmr_pool='ladder'");
  env.db.exec(backfill);
  const listed = (await get(env, "/v1/matches")).body.matches;
  assert.equal(listed.length, 4);
  for (const m of listed)
    assert.equal(env.db.prepare("SELECT mmr_pool FROM matches WHERE id=?").get(m.match_id ?? m.id).mmr_pool,
      m.source === "w3c" ? "w3c" : "ladder", m.id);
});

test("the database labels W3Champions matches even when the inserting code knows nothing of pools", async (t) => {
  const env = await environment(t);
  // As the previous worker would during a deploy: no mmr_pool in its inserts.
  env.db.exec(`INSERT INTO matches(id,map_version,map_name,ranked) VALUES('w3c-old','1.59','Survival Chaos Reborn',1);
    INSERT INTO w3c_imports(w3c_id,match_id,number,started_at,ended_at,imported_at)
      VALUES('00000000000000000000abcd','w3c-old',1,'2026-10-25T12:00:00.000Z','2026-10-25T13:00:00.000Z',0);
    INSERT INTO matches(id,map_version,map_name,ranked) VALUES('ladder-new','1.59','Survival Chaos Reforged Rank',1);`);
  const pool = (id) => env.db.prepare("SELECT mmr_pool FROM matches WHERE id=?").get(id).mmr_pool;
  assert.equal(pool("w3c-old"), "w3c");
  assert.equal(pool("ladder-new"), "ladder");
});
