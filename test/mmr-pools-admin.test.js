import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/worker.js";
import { importW3Champions } from "../src/w3champions.js";
import { planRebuild } from "../tools/rebuild-history.mjs";
import { request, send } from "./helpers.js";
import { call, fixture } from "./web-auth-helpers.js";

const since = "2026-10-25T12:00:00.000Z";
const at = (minutes) => new Date(Date.parse(since) + minutes * 60000).toISOString();
const tags = ["Alpha#1234", "Beta#1234", "Gamma#1234", "Delta#1234"];
const w3cMatch = (n, start, winner) => ({
  id: n.toString(16).padStart(24, "0"), map: "3SurvivalChaosRebornv1_59afix", mapName: "Survival Chaos Reborn",
  gameMode: 1002, startTime: at(start), endTime: at(start + 90), durationInSeconds: 5400,
  teams: tags.map((battleTag, rank) => ({ matchRanking: rank,
    players: [{ battleTag, won: rank === winner, matchRanking: rank, oldMmr: 1500, location: "RU", countryCode: null }] })),
});
const settle = async (env) => assert.equal((await worker.fetch(request("/v1/leaderboard"), env)).status, 200);
const players = (env) => env.db.prepare(`SELECT battletag,mmr,mmr_games,w3c_mmr,w3c_mmr_games FROM players
  WHERE battletag IN ('Alpha#1234','Beta#1234','Gamma#1234','Delta#1234') ORDER BY battletag`).all().map((p) => ({ ...p }));

// Production today: every game was settled into the one shared rating.
async function sharedHistory(env) {
  env.db.prepare("UPDATE w3c_import_state SET since=?").run(since);
  const games = [w3cMatch(1, 100, 0), w3cMatch(2, 200, 0), w3cMatch(3, 300, 1)];
  for (let n = 1; n <= 3; n++) {
    await importW3Champions(env.DB, async () => Response.json({ matches: games.slice(0, n).reverse(), count: n }),
      Date.parse(at(100000)));
    env.db.exec("UPDATE matches SET mmr_pool='ladder'");
    await settle(env);
  }
  for (const id of ["match-ladder-00001", "match-ladder-00002"]) {
    assert.equal((await send(env, "/v1/matches", { match_id: id, map_version: "1.59", mode: "ranked",
      players: tags.map((battletag, slot) => ({ slot, battletag, game_name: battletag.split("#")[0] })) })).status, 201);
    for (const slot of [0, 1, 2, 3]) assert.equal((await send(env, "/v1/reports", { match_id: id, sender_slot: slot,
      format: "w3mmd", version: 1, messages: ["init version 1 1", ...[0, 1, 2, 3].map((n) => `FlagP ${n} ${n === 3 ? "winner" : "loser"}`)] })).status, 201);
    await settle(env);
  }
  // Migration 0027 then labels the W3Champions matches.
  const sql = readFileSync(new URL("../migrations/0027_w3c_mmr_pool.sql", import.meta.url), "utf8");
  env.db.exec(/UPDATE matches SET mmr_pool='w3c'[\s\S]*?;/.exec(sql)[0]);
}

test("admins recount a shared history into the W3Ladder and W3Champions ratings from the admin page", async (t) => {
  const env = await fixture(t);
  await sharedHistory(env);
  let p = players(env);
  assert.ok(p.every((x) => x.mmr_games === 5 && x.w3c_mmr_games === 0), "shared history");
  const status = await (await call(env, "/admin/mmr-pools", { user: "admin" })).json();
  assert.deepEqual([status.ladder_matches, status.w3c_matches, status.separated], [2, 3, false]);
  assert.equal((await call(env, "/admin/mmr-pools", { user: "alice" })).status, 403);

  const rebuild = (user, body) => call(env, "/admin/mmr-pools/rebuild", { method: "POST", user, body });
  assert.equal((await rebuild("moderator", { confirm: true })).status, 403);
  assert.equal((await rebuild("admin", {})).status, 400);
  const before = players(env);
  assert.deepEqual(players(env), before, "a refused request changes nothing");

  const done = await rebuild("admin", { confirm: true });
  assert.equal(done.status, 200);
  const body = await done.json();
  assert.deepEqual([body.ok, body.matches, body.w3c_matches, body.separated, body.w3c_ranked], [true, 5, 3, true, 4]);
  p = players(env);
  assert.ok(p.every((x) => x.mmr_games === 2 && x.w3c_mmr_games === 3));
  // The same ratings as the command-line rebuild of the same ledger.
  const plan = planRebuild(env.db, { cutoff: "2099-01-01 00:00:00" });
  for (const x of p) {
    const id = env.db.prepare("SELECT id FROM players WHERE battletag=?").get(x.battletag).id;
    assert.equal(x.mmr, plan.states.get(id).mmr, x.battletag);
    assert.equal(x.w3c_mmr, plan.w3cStates.get(id).mmr, x.battletag);
  }
  // Stakes move between the four players: each rating keeps its total (to the model's thousandths).
  assert.equal(Math.round(p.reduce((s, x) => s + x.mmr, 0) * 1000), 4 * 1500 * 1000);
  assert.equal(Math.round(p.reduce((s, x) => s + x.w3c_mmr, 0) * 1000), 4 * 1500 * 1000);
  const w3c = await (await worker.fetch(request("/v1/leaderboard?pool=w3c"), env)).json();
  assert.equal(w3c.players.length, 4);
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM ranking_rebuild_chunks").get().n, 0);
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM ranking_rebuild_parts").get().n, 0);
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM web_audit WHERE action='mmr.rebuild' AND actor_id='102'").get().n, 1);

  // Pressing again replays to the same ratings; a later game settles into its pool.
  assert.equal((await rebuild("owner", { confirm: true })).status, 200);
  assert.deepEqual(players(env), p);
});

test("a recount planned before a newer settlement is refused and changes nothing", async (t) => {
  const env = await fixture(t);
  await sharedHistory(env);
  const before = players(env);
  // Another settlement lands between the plan and its insert.
  env.db.exec(`CREATE TRIGGER race_settlement BEFORE INSERT ON ranking_rebuilds BEGIN
    UPDATE export_revision SET revision=revision+1 WHERE id=1; END`);
  const r = await call(env, "/admin/mmr-pools/rebuild", { method: "POST", user: "admin", body: { confirm: true } });
  assert.equal(r.status, 409);
  assert.equal((await r.json()).error, "rebuild_stale");
  assert.deepEqual(players(env), before);
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM ranking_rebuild_chunks").get().n, 0);
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM ranking_rebuild_parts").get().n, 0);
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM web_audit WHERE action='mmr.rebuild'").get().n, 0);
});
