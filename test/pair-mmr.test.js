import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/worker.js";
import { importW3Champions } from "../src/w3champions.js";
import { calculatePair, placementFactor, pairModel, selectable } from "../src/mmr-model.js";
import { replayPools } from "../src/mmr-rebuild.js";
import { reportingContract } from "../src/reporting.js";
import { page } from "../src/site.js";
import { planRebuild } from "../tools/rebuild-history.mjs";
import { environment, request, seasonSchema, send } from "./helpers.js";
import { call, fixture } from "./web-auth-helpers.js";

const V2 = "winner-pool-v2", V3 = "winner-pair-v3";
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
const ratings = (env) => env.db.prepare(`SELECT battletag,mmr,mmr_games,w3c_mmr,w3c_mmr_games FROM players
  ORDER BY battletag`).all().map((p) => ({ ...p }));
const policy = (env) => env.db.prepare("SELECT model FROM mmr_policy WHERE id=1").get().model;
const ledger = (env) => ({
  settlements: env.db.prepare("SELECT * FROM mmr_settlements ORDER BY match_id").all().map((r) => ({ ...r })),
  events: env.db.prepare("SELECT * FROM mmr_events ORDER BY match_id,player_id").all().map((r) => ({ ...r })),
});

async function ladderGame(env, id, winner) {
  assert.equal((await send(env, "/v1/matches", { match_id: id, map_version: "1.59", mode: "ranked",
    players: tags.map((battletag, slot) => ({ slot, battletag, game_name: battletag.split("#")[0] })) })).status, 201);
  for (const slot of [0, 1, 2, 3]) assert.equal((await send(env, "/v1/reports", { match_id: id, sender_slot: slot,
    format: "w3mmd", version: 1, messages: ["init version 1 1",
      ...[0, 1, 2, 3].map((n) => `FlagP ${n} ${n === winner ? "winner" : "loser"}`)] })).status, 201);
  await settle(env);
}
// Three W3Champions games and three ladder games of the same four players.
async function history(env) {
  env.db.prepare("UPDATE w3c_import_state SET since=?").run(since);
  const games = [w3cMatch(1, 100, 0), w3cMatch(2, 200, 0), w3cMatch(3, 300, 1)];
  for (let n = 1; n <= 3; n++) {
    await importW3Champions(env.DB, async () => Response.json({ matches: games.slice(0, n).reverse(), count: n }),
      Date.parse(at(100000)));
    await settle(env);
  }
  await ladderGame(env, "match-ladder-00001", 3);
  await ladderGame(env, "match-ladder-00002", 3);
  await ladderGame(env, "match-ladder-00003", 0);
}
const roster = (mmrs, games = [50, 50, 50, 50]) => mmrs.map((mmr, i) => ({ id: "p" + i, mmr, games: games[i] }));
const stakes = (mmrs, winner, games) => calculatePair(roster(mmrs, games), winner).map((p) => p.delta_milli);

test("pair stakes: each loser pays the winner by their two ratings", () => {
  // A favourite's win over weaker players pays little.
  assert.deepEqual(stakes([1900, 1500, 1500, 1500], 0), [2130, -710, -710, -710]);
  // Losing to a weaker winner costs the favourite more than it costs that winner's equals.
  assert.deepEqual(stakes([1900, 1500, 1500, 1500], 1), [-15290, 31290, -8000, -8000]);
  // One winner, three different losses: the highest rated loser pays the most.
  assert.deepEqual(stakes([1900, 1700, 1500, 1300], 1), [-13164, 16710, -2836, -710]);
  // Equal ratings are what the common stake gives: +24 and three times -8.
  assert.deepEqual(stakes([1500, 1500, 1500, 1500], 2), [-8000, -8000, 24000, -8000]);
  // No stake rounds to nothing, however far apart the ratings are.
  assert.deepEqual(stakes([1e9, -1e9, 0, 0], 0), [3, -1, -1, -1]);
  for (const p of calculatePair(roster([1900, 1700, 1500, 1300]), 1)) {
    assert.equal(p.delta, p.delta_milli / 1000);
    assert.deepEqual([p.factor, p.probability], [1, null]);
  }
});

test("pair stakes: a player's first twenty games count more for their own rating", () => {
  assert.deepEqual([0, 9, 10, 19, 20, 500].map(placementFactor), [3, 3, 2, 2, 1, 1]);
  assert.deepEqual(stakes([1500, 1500, 1500, 1500], 0, [0, 9, 10, 20]), [72000, -24000, -16000, -8000]);
  // The winner's own factor, not the losers', scales the winner's gain.
  assert.deepEqual(stakes([1500, 1500, 1500, 1500], 3, [19, 0, 0, 10]), [-16000, -24000, -24000, 48000]);
  assert.throws(() => calculatePair([1500, 1500, 1500, 1500].map((mmr, i) => ({ id: "p" + i, mmr })), 0), /invalid_mmr_roster/);
  assert.throws(() => calculatePair(roster([1500, 1500, 1500]), 0), /invalid_mmr_roster/);
  assert.throws(() => calculatePair(roster([1500, 1500, 1500, NaN]), 0), /invalid_mmr_roster/);
  assert.deepEqual(selectable, [V2, V3]);
});

test("the public rules and the reporting contract describe the pair model", () => {
  assert.match(page(V3), /stake of their own/);
  assert.doesNotMatch(page(V3), /1,000 MMR/);
  const contract = reportingContract(V3);
  assert.match(contract.policy.ranking, /pairwise/);
  assert.equal(contract.policy.mmr.id, V3);
});

test("migration 0078 keeps a populated ledger and its ratings as they are", async (t) => {
  const env = await environment(t, { through: "0077_upgrade_price_drafts.sql" });
  // Current reporting reads the additive recovery metadata; keep 0078 unapplied.
  env.db.exec(readFileSync(new URL('../migrations/0101_corroborated_bot_results.sql',import.meta.url),'utf8'));
  seasonSchema(env.db);
  await history(env);
  const before = { ledger: ledger(env), ratings: ratings(env), policy: policy(env),
    revision: env.db.prepare("SELECT revision FROM export_revision").get().revision };
  assert.equal(before.ledger.settlements.length, 6);
  assert.equal(before.ledger.events.length, 24);
  env.db.exec(readFileSync(new URL("../migrations/0078_pair_mmr.sql", import.meta.url), "utf8"));
  assert.deepEqual(ledger(env), before.ledger);
  assert.deepEqual(ratings(env), before.ratings);
  assert.equal(policy(env), before.policy);
  assert.equal(env.db.prepare("SELECT revision FROM export_revision").get().revision, before.revision);
  assert.deepEqual(env.db.prepare("PRAGMA foreign_key_check").all(), []);
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM sqlite_master WHERE name LIKE 'mmr_0078%'").get().n, 0);
  // The next game still settles, under the model that was active.
  await ladderGame(env, "match-ladder-00004", 1);
  assert.equal(env.db.prepare("SELECT model FROM mmr_settlements WHERE match_id='match-ladder-00004'").get().model, V2);
  assert.equal(ledger(env).events.length, 28);
});

test("admins switch the rating model: the history is replayed under it, and back again", async (t) => {
  const env = await fixture(t);
  await history(env);
  const original = ratings(env);
  const status = await (await call(env, "/admin/mmr-pools", { user: "admin" })).json();
  assert.deepEqual([status.model, status.models], [V2, [V2, V3]]);

  const change = (user, body) => call(env, "/admin/mmr-pools/model", { method: "POST", user, body });
  assert.equal((await change("moderator", { model: V3, confirm: true })).status, 403);
  assert.equal((await change("admin", { model: V3 })).status, 400);
  for (const model of ["winner-pl-v1", "nonsense", 3, undefined]) {
    const r = await change("admin", { model, confirm: true });
    assert.deepEqual([r.status, (await r.json()).error], [400, "invalid_mmr_model"]);
  }
  const same = await change("admin", { model: V2, confirm: true });
  assert.deepEqual([same.status, (await same.json()).error], [409, "mmr_model_active"]);
  assert.deepEqual([policy(env), ratings(env)], [V2, original], "refused requests change nothing");

  const done = await change("admin", { model: V3, confirm: true });
  assert.equal(done.status, 200);
  const body = await done.json();
  assert.deepEqual([body.ok, body.model, body.previous_model, body.matches, body.w3c_matches, body.separated],
    [true, V3, V2, 6, 3, true]);
  assert.equal(policy(env), V3);
  assert.deepEqual(env.db.prepare("SELECT DISTINCT model,source FROM mmr_settlements").all().map((r) => ({ ...r })),
    [{ model: V3, source: "historical_replay" }]);
  // All four players are in placement (three games each), so every change counts three times:
  // the first ladder game is +72 for the winner and -24 for each other player.
  const first = env.db.prepare(`SELECT p.battletag,e.delta_milli,e.mmr_before,e.mmr_after FROM mmr_events e
    JOIN players p ON p.id=e.player_id WHERE e.match_id='match-ladder-00001' ORDER BY p.battletag`).all();
  assert.deepEqual(first.map((e) => [e.battletag, e.delta_milli, e.mmr_before, e.mmr_after]),
    [["Alpha#1234", -24000, 1500, 1476], ["Beta#1234", -24000, 1500, 1476],
      ["Delta#1234", 72000, 1500, 1572], ["Gamma#1234", -24000, 1500, 1476]]);
  // The same ratings as the command-line replay of the same ledger under the active model.
  const plan = planRebuild(env.db, { cutoff: "2099-01-01 00:00:00" });
  assert.equal(plan.summary.model, V3);
  const switched = ratings(env);
  for (const x of switched) {
    const id = env.db.prepare("SELECT id FROM players WHERE battletag=?").get(x.battletag).id;
    assert.equal(x.mmr, plan.states.get(id).mmr, x.battletag);
    assert.equal(x.w3c_mmr, plan.w3cStates.get(id).mmr, x.battletag);
  }
  assert.notDeepEqual(switched.map((x) => x.mmr), original.map((x) => x.mmr));
  assert.ok(switched.every((x) => x.mmr_games === 3 && x.w3c_mmr_games === 3));
  const audit = env.db.prepare("SELECT actor_id,target,details FROM web_audit WHERE action='mmr.model'").all();
  assert.deepEqual(audit.map((a) => [a.actor_id, a.target]), [["102", V3]]);
  assert.match(audit[0].details, /^winner-pool-v2 -> winner-pair-v3, 6 matches, 3 W3Champions$/);
  assert.equal((await (await call(env, "/admin/mmr-pools", { user: "admin" })).json()).model, V3);
  assert.equal((await (await worker.fetch(request("/health"), env)).json()).mmr_model, V3);

  // A game played after the switch settles under the pair model, from the frozen ratings.
  const frozen = switched.map((x) => ({ id: x.battletag, mmr: x.mmr, games: x.mmr_games }));
  const order = ["Alpha#1234", "Beta#1234", "Gamma#1234", "Delta#1234"].map((tag) => frozen.find((p) => p.id === tag));
  await ladderGame(env, "match-ladder-00004", 1);
  const live = env.db.prepare(`SELECT s.model,s.source,p.battletag,e.delta_milli FROM mmr_events e
    JOIN mmr_settlements s ON s.match_id=e.match_id JOIN players p ON p.id=e.player_id
    WHERE e.match_id='match-ladder-00004'`).all();
  assert.ok(live.every((e) => e.model === V3 && e.source === "pregame"));
  for (const expected of calculatePair(order, 1))
    assert.equal(live.find((e) => e.battletag === expected.id).delta_milli, expected.delta_milli, expected.id);
  // The recount keeps the model, and annulling that game is the earlier state again.
  assert.equal((await call(env, "/admin/mmr-pools/rebuild", { method: "POST", user: "admin", body: { confirm: true } })).status, 200);
  assert.equal(policy(env), V3);
  assert.equal((await call(env, "/admin/matches/annul", { method: "POST", user: "admin",
    body: { match_id: "match-ladder-00004", reason: "test", confirm: true } })).status, 200);
  assert.deepEqual(ratings(env).map((x) => [x.mmr, x.w3c_mmr]), switched.map((x) => [x.mmr, x.w3c_mmr]));

  // Back to the common stake: exactly the ratings it had given.
  const back = await change("owner", { model: V2, confirm: true });
  assert.equal(back.status, 200);
  assert.equal((await back.json()).previous_model, V3);
  assert.equal(policy(env), V2);
  assert.deepEqual(ratings(env).map((x) => [x.battletag, x.mmr, x.w3c_mmr]), original.map((x) => [x.battletag, x.mmr, x.w3c_mmr]));
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM ranking_rebuild_chunks").get().n, 0);
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM ranking_rebuild_parts").get().n, 0);
});

test("a switch planned before a newer settlement is refused: neither the model nor a rating changes", async (t) => {
  const env = await fixture(t);
  await history(env);
  const before = ratings(env), books = ledger(env);
  env.db.exec(`CREATE TRIGGER race_settlement BEFORE INSERT ON ranking_rebuilds BEGIN
    UPDATE export_revision SET revision=revision+1 WHERE id=1; END`);
  const r = await call(env, "/admin/mmr-pools/model", { method: "POST", user: "admin", body: { model: V3, confirm: true } });
  assert.deepEqual([r.status, (await r.json()).error], [409, "rebuild_stale"]);
  assert.equal(policy(env), V2);
  assert.deepEqual(ratings(env), before);
  assert.deepEqual(ledger(env), books);
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM ranking_rebuild_chunks").get().n, 0);
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM ranking_rebuild_parts").get().n, 0);
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM web_audit WHERE action='mmr.model'").get().n, 0);
});

test("the ledger refuses pair settlements that are not one winner paid by three losers", async (t) => {
  const env = await fixture(t);
  await history(env);
  assert.equal((await call(env, "/admin/mmr-pools/model", { method: "POST", user: "admin",
    body: { model: V3, confirm: true } })).status, 200);
  const id = "match-ladder-00003";
  const good = JSON.parse(env.db.prepare("SELECT updates FROM mmr_settlements WHERE match_id=?").get(id).updates);
  const base = ratings(env);
  // Undo that one settlement by hand, so it can be offered again.
  for (const u of good) env.db.prepare("UPDATE players SET mmr=(ROUND(mmr*1000)-?)/1000.0,mmr_games=mmr_games-1 WHERE id=?")
    .run(u.delta_milli, u.id);
  env.db.prepare("DELETE FROM mmr_events WHERE match_id=?").run(id);
  env.db.prepare("DELETE FROM mmr_settlements WHERE match_id=?").run(id);
  const offer = (updates, model = V3) => env.db.prepare(
    "INSERT INTO mmr_settlements(match_id,model,source,updates) VALUES(?,?,'historical_replay',?)").run(id, model, JSON.stringify(updates));
  const winner = good.findIndex((u) => u.delta_milli > 0), loser = good.findIndex((u) => u.delta_milli < 0);
  const changed = (index, patch) => good.map((u, i) => i === index ? { ...u, ...patch } : u);
  assert.throws(() => offer(changed(loser, { delta_milli: 5 })), /invalid_pair_mmr_stake/);
  assert.throws(() => offer(changed(loser, { delta_milli: 0 })), /invalid_pair_mmr_stake/);
  assert.throws(() => offer(changed(winner, { delta_milli: -5 })), /invalid_pair_mmr_stake/);
  assert.throws(() => offer(changed(winner, { delta_milli: 144001 })), /invalid_pair_mmr_stake/);
  assert.throws(() => offer(changed(loser, { delta_milli: -8000.5 })), /invalid_pair_mmr_stake/);
  assert.throws(() => offer(changed(loser, { factor: 0.9 })), /invalid_pair_mmr_stake/);
  assert.throws(() => offer(good, V2), /stale_mmr_policy/);
  offer(good);
  assert.deepEqual(ratings(env), base);
});

test("the replay under the pair model moves each pool on its own, with its own placement", () => {
  const players = ["a", "b", "c", "d"].map((id) => ({ id }));
  const games = [];
  for (let n = 0; n < 12; n++) games.push({ id: "l" + n, pool: "ladder", players, winner: 0 });
  games.push({ id: "w0", pool: "w3c", players, winner: 1 });
  const { states, settlements } = replayPools(pairModel, games);
  // Twelve ladder games do not shorten the W3Champions placement.
  assert.deepEqual(settlements.at(-1)[1].map((p) => p[4]), [-24000, 72000, -24000, -24000]);
  assert.equal(states.get("w3c:b").mmr, 1572);
  assert.equal(states.get("ladder:a").games, 12);
  // The eleventh game counts twice for everyone here, the first one three times.
  assert.deepEqual(settlements[0][1].map((p) => p[4]), [72000, -24000, -24000, -24000]);
  const eleventh = settlements[10][1].map((p) => p[4]);
  assert.equal(eleventh[0], -(eleventh[1] + eleventh[2] + eleventh[3]));
  assert.ok(eleventh.every((d) => d % 2 === 0) && eleventh[0] < 2 * 24000);
  assert.ok(states.get("ladder:a").mmr > 1700 && states.get("ladder:b").mmr < 1450);
});

test("placement counts the games settled before a game, also for games imported in one sweep", async (t) => {
  const env = await fixture(t);
  assert.equal((await call(env, "/admin/mmr-pools/model", { method: "POST", user: "admin",
    body: { model: V3, confirm: true } })).status, 200);
  env.db.prepare("UPDATE w3c_import_state SET since=?").run(since);
  // Eleven games arrive together: every lobby is frozen before the first of them settles.
  const sweep = Array.from({ length: 11 }, (_, n) => w3cMatch(n + 1, 100 * (n + 1), n % 4));
  await importW3Champions(env.DB, async () => Response.json({ matches: sweep.slice().reverse(), count: 11 }),
    Date.parse(at(100000)));
  await settle(env);
  const placements = env.db.prepare(`SELECT s.updates FROM mmr_settlements s JOIN matches m ON m.id=s.match_id
    ORDER BY m.finalized_at,m.id`).all().map((s) => JSON.parse(s.updates).map((u) => u.placement));
  // The first ten games count three times, the eleventh twice, as the replay counts them.
  assert.deepEqual(placements, [...Array(10).fill([3, 3, 3, 3]), [2, 2, 2, 2]]);
  const games = (pool) => env.db.prepare(`SELECT e.games_before,ABS(e.delta_milli) AS moved FROM mmr_events e
    JOIN matches m ON m.id=e.match_id WHERE m.mmr_pool=? ORDER BY m.finalized_at,m.id,e.player_id`).all(pool).map((e) => ({ ...e }));
  const live = games("w3c");
  assert.deepEqual(live.slice(-4).map((e) => e.games_before), [10, 10, 10, 10]);
  // A recount gives the eleventh game the same weight.
  assert.equal((await call(env, "/admin/mmr-pools/rebuild", { method: "POST", user: "admin", body: { confirm: true } })).status, 200);
  const replayed = games("w3c");
  assert.deepEqual(replayed.map((e) => e.games_before), live.map((e) => e.games_before));
});
