import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
import { importW3Champions } from "../src/w3champions.js";
import { planRebuild } from "../tools/rebuild-history.mjs";
import { request, send } from "./helpers.js";
import { call, fixture } from "./web-auth-helpers.js";

const since = "2026-10-25T12:00:00.000Z";
const at = (minutes) => new Date(Date.parse(since) + minutes * 60000).toISOString();
const tags = ["Alpha#1234", "Beta#1234", "Gamma#1234", "Delta#1234"];
const settle = async (env) => assert.equal((await worker.fetch(request("/v1/leaderboard"), env)).status, 200);
const players = (env) => env.db.prepare(`SELECT battletag,mmr,mmr_games,wins,losses,w3c_mmr,w3c_mmr_games,w3c_wins,w3c_losses
  FROM players WHERE battletag IN ('Alpha#1234','Beta#1234','Gamma#1234','Delta#1234') ORDER BY battletag`).all().map((p) => ({ ...p }));
const status = (env, id) => env.db.prepare("SELECT status FROM matches WHERE id=?").get(id).status;
const act = (env, what, body, user = "admin") =>
  call(env, "/admin/matches/" + what, { method: "POST", user, body: { confirm: true, ...body } });

async function ladderGame(env, id, winner) {
  assert.equal((await send(env, "/v1/matches", { match_id: id, map_version: "1.59", mode: "ranked",
    players: tags.map((battletag, slot) => ({ slot, battletag, game_name: battletag.split("#")[0] })) })).status, 201);
  for (const slot of [0, 1, 2, 3]) assert.equal((await send(env, "/v1/reports", { match_id: id, sender_slot: slot,
    format: "w3mmd", version: 1, messages: ["init version 1 1", ...[0, 1, 2, 3].map((n) => `FlagP ${n} ${n === winner ? "winner" : "loser"}`)] })).status, 201);
  await settle(env);
}
async function w3cGames(env) {
  env.db.prepare("UPDATE w3c_import_state SET since=?").run(since);
  const games = [1, 2].map((n) => ({ id: n.toString(16).padStart(24, "0"), map: "3SurvivalChaosRebornv1_59afix",
    mapName: "Survival Chaos Reborn", gameMode: 1002, startTime: at(n * 100), endTime: at(n * 100 + 90), durationInSeconds: 5400,
    teams: tags.map((battleTag, rank) => ({ matchRanking: rank,
      players: [{ battleTag, won: rank === n - 1, matchRanking: rank, oldMmr: 1500, location: "RU", countryCode: null }] })) }));
  for (let n = 1; n <= 2; n++) {
    await importW3Champions(env.DB, async () => Response.json({ matches: games.slice(0, n).reverse(), count: n }), Date.parse(at(100000)));
    await settle(env);
  }
  return env.db.prepare("SELECT match_id FROM w3c_imports ORDER BY number").all().map((r) => r.match_id);
}
// The live ratings must always be the replay of the validated history.
function assertReplayed(env) {
  const plan = planRebuild(env.db, { cutoff: "2099-01-01 00:00:00" });
  for (const p of players(env)) {
    const id = env.db.prepare("SELECT id FROM players WHERE battletag=?").get(p.battletag).id;
    assert.equal(p.mmr, plan.states.get(id)?.mmr ?? 1500, p.battletag);
    assert.equal(p.w3c_mmr, plan.w3cStates.get(id)?.mmr ?? 1500, p.battletag);
  }
}

test("an admin annuls a ladder game: its results leave the records and the ratings return", async (t) => {
  const env = await fixture(t);
  await ladderGame(env, "match-ladder-00001", 0);
  const afterFirst = players(env);
  await ladderGame(env, "match-ladder-00002", 3);
  await ladderGame(env, "match-ladder-00003", 1);
  const full = players(env);

  // Only moderators and admins, only with a reason and a confirmation.
  assert.equal((await act(env, "annul", { match_id: "match-ladder-00002", reason: "abuse" }, "alice")).status, 403);
  assert.equal((await act(env, "annul", { match_id: "match-ladder-00002" }, "moderator")).status, 400);
  assert.equal((await act(env, "annul", { match_id: "match-ladder-00002" })).status, 400);
  assert.equal((await call(env, "/admin/matches/annul", { method: "POST", user: "admin",
    body: { match_id: "match-ladder-00002", reason: "abuse" } })).status, 400);
  assert.equal((await act(env, "annul", { match_id: "nope", reason: "x" })).status, 404);
  assert.deepEqual(players(env), full, "refused requests change nothing");

  const r = await act(env, "annul", { match_id: "match-ladder-00002", reason: "Договорной матч" });
  assert.equal(r.status, 200);
  const body = await r.json();
  assert.deepEqual([body.ok, body.rated, body.matches], [true, true, 2]);
  assert.equal(status(env, "match-ladder-00002"), "void");
  let p = players(env);
  // Two games remain: Alpha and Beta won one each.
  assert.deepEqual(p.map((x) => [x.battletag, x.wins, x.losses, x.mmr_games]), [
    ["Alpha#1234", 1, 1, 2], ["Beta#1234", 1, 1, 2], ["Delta#1234", 0, 2, 2], ["Gamma#1234", 0, 2, 2]]);
  assertReplayed(env);
  assert.notDeepEqual(p, full);
  assert.equal((await act(env, "annul", { match_id: "match-ladder-00002", reason: "again" })).status, 409);

  // The annulled game is listed with who annulled it and why.
  const list = await (await call(env, "/admin/annulments", { user: "admin" })).json();
  assert.deepEqual(list.matches.map((m) => [m.match_id, m.previous_status, m.reason]), [["match-ladder-00002", "validated", "Договорной матч"]]);
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM web_audit WHERE action='match.annul' AND target='match-ladder-00002'").get().n, 1);

  // A restore brings back exactly the ratings and records of the full history.
  assert.equal((await act(env, "restore", { match_id: "match-ladder-00002" })).status, 200);
  assert.equal(status(env, "match-ladder-00002"), "validated");
  assert.deepEqual(players(env), full);
  assert.equal((await act(env, "restore", { match_id: "match-ladder-00002" })).status, 409);

  // Annulling the latest game leaves the ratings as they were before it.
  assert.equal((await act(env, "annul", { match_id: "match-ladder-00003", reason: "bug" })).status, 200);
  assert.equal((await act(env, "annul", { match_id: "match-ladder-00002", reason: "bug" })).status, 200);
  assert.deepEqual(players(env), afterFirst);
  // New games keep settling normally on top.
  await ladderGame(env, "match-ladder-00004", 2);
  assertReplayed(env);
});

test("a W3Champions game cannot be annulled, by an admin or a moderator", async (t) => {
  const env = await fixture(t);
  const [, second] = await w3cGames(env);
  const before = players(env);
  const refused = await act(env, "annul", { match_id: second, reason: "smurf" });
  assert.equal(refused.status, 409);
  assert.equal((await refused.json()).error, "match_w3c");
  assert.notEqual((await act(env, "annul", { match_id: second, reason: "smurf" }, "moderator")).status, 200);
  assert.deepEqual(players(env), before);
  assert.equal(env.db.prepare("SELECT COUNT(*) AS n FROM match_annulments").get().n, 0);
  assertReplayed(env);
});

test("an unfinished game can be annulled: it never counts, even for results that arrive later", async (t) => {
  const env = await fixture(t);
  await ladderGame(env, "match-ladder-00001", 0);
  const before = players(env);
  const id = "match-ladder-00002";
  assert.equal((await send(env, "/v1/matches", { match_id: id, map_version: "1.59", mode: "ranked",
    players: tags.map((battletag, slot) => ({ slot, battletag, game_name: battletag.split("#")[0] })) })).status, 201);
  const r = await act(env, "annul", { match_id: id, reason: "crash" });
  assert.equal(r.status, 200);
  assert.equal((await r.json()).rated, false);
  assert.equal(status(env, id), "void");
  // The bots still report the game: nothing moves.
  for (const slot of [0, 1, 2, 3]) await send(env, "/v1/reports", { match_id: id, sender_slot: slot,
    format: "w3mmd", version: 1, messages: ["init version 1 1", ...[0, 1, 2, 3].map((n) => `FlagP ${n} ${n === 1 ? "winner" : "loser"}`)] });
  await settle(env);
  assert.equal(status(env, id), "void");
  assert.deepEqual(players(env), before);
  // A void game cannot be annulled twice; a restore makes it pending again.
  assert.equal((await act(env, "restore", { match_id: id })).status, 200);
  assert.equal(status(env, id), "pending");
  assert.deepEqual(players(env), before);
});

test("an annulment planned before a newer result is refused and changes nothing", async (t) => {
  const env = await fixture(t);
  await ladderGame(env, "match-ladder-00001", 0);
  await ladderGame(env, "match-ladder-00002", 1);
  const before = players(env);
  // Another result lands between the plan and the batch.
  env.db.exec(`CREATE TRIGGER race_result BEFORE INSERT ON match_annulment_actions BEGIN
    UPDATE export_revision SET revision=revision+1 WHERE id=1; END`);
  const r = await act(env, "annul", { match_id: "match-ladder-00001", reason: "x" });
  assert.equal(r.status, 409);
  assert.equal((await r.json()).error, "rebuild_stale");
  assert.equal(status(env, "match-ladder-00001"), "validated");
  assert.deepEqual(players(env), before);
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM match_annulments").get().n, 0);
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM web_audit WHERE action LIKE 'match.%'").get().n, 0);
});

test("a moderator annuls a game and restores it, logged under their name", async (t) => {
  const env = await fixture(t);
  await ladderGame(env, "match-ladder-00001", 0);
  const before = players(env);
  assert.equal((await act(env, "annul", { match_id: "match-ladder-00001", reason: "leaver abuse" }, "moderator")).status, 200);
  assert.notDeepEqual(players(env), before);
  assert.equal(env.db.prepare("SELECT COUNT(*) AS n FROM match_annulments").get().n, 1);
  assert.equal((await act(env, "restore", { match_id: "match-ladder-00001" }, "moderator")).status, 200);
  assert.deepEqual(players(env), before);
});
