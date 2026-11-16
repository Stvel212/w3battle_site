import test from "node:test";
import assert from "node:assert/strict";
import worker, { w3cImportCron } from "../src/worker.js";
import { importW3Champions } from "../src/w3champions.js";
import { readFileSync } from "node:fs";
import { environment, request } from "./helpers.js";

const since = "2026-10-25T12:00:00.000Z";
const at = (minutes) => new Date(Date.parse(since) + minutes * 60000).toISOString();
// Every test sweep runs long after its games ended.
const later = Date.parse(at(100000));
const tags = ["Rengo#2857", "YobaDrake#2755", "youus#3325", "FobelendTV#2871"];

// The shape of website-backend.w3champions.com/api/matches: teams ordered by final rank.
function w3cMatch(n, start, { players = tags, winner = 0, mode = 1002, teams, countries = [] } = {}) {
  return {
    id: n.toString(16).padStart(24, "0"), map: "3SurvivalChaosRebornv1_59afix", mapName: "Survival Chaos Reborn",
    gameMode: mode, startTime: at(start), endTime: at(start + 90), durationInSeconds: 5400,
    teams: teams ?? players.map((battleTag, rank) => ({ matchRanking: rank,
      players: [{ battleTag, won: rank === winner, matchRanking: rank, oldMmr: 1500, location: "RU",
        countryCode: null, ...countries[rank] }] })),
  };
}

function api(pages) {
  const calls = [], replays = [];
  const fetcher = async (url) => {
    // A game five hours old without statistics: its replay (src/w3c-replay.js), not found here.
    if (url.includes("/api/replays/")) return replays.push(url), new Response("", { status: 404 });
    calls.push(url);
    const offset = +new URL(url).searchParams.get("offset");
    const matches = pages[offset / 50] ?? [];
    return new Response(JSON.stringify({ matches, count: 26950 }), { status: 200 });
  };
  return { fetcher, calls };
}

async function setup(t) {
  const env = await environment(t);
  env.db.prepare("UPDATE w3c_import_state SET since=?").run(since);
  return env;
}
const imports = (env) => env.db.prepare("SELECT w3c_id,match_id,number,started_at FROM w3c_imports ORDER BY number").all();
const listing = async (env) => (await (await worker.fetch(request("/v1/matches"), env)).json()).matches;

test("finished W3Champions games become validated ranked matches, numbered by start", async (t) => {
  const env = await setup(t);
  // Newest first, like the API.
  const { fetcher, calls } = api([[w3cMatch(2, 120, { winner: 2 }), w3cMatch(1, 30)]]);
  await importW3Champions(env.DB, fetcher, later);
  assert.equal(calls.length, 1);
  assert.match(calls[0], /gameMode=1002/);
  assert.deepEqual(imports(env).map((r) => [r.w3c_id.slice(-1), r.number, r.started_at]),
    [["1", 1, at(30)], ["2", 2, at(120)]]);
  const matches = await listing(env);
  assert.deepEqual(matches.map((m) => [m.source, m.game_name, m.game_number, m.status, m.winner, m.started_at]), [
    ["w3c", "W3Champion game #2", 2, "validated", "youus#3325", at(120)],
    ["w3c", "W3Champion game #1", 1, "validated", "Rengo#2857", at(30)]]);
  // Slots follow the BattleTags, never the final rank.
  assert.deepEqual(matches[1].players.map((p) => [p.slot, p.battletag, p.result]), [
    [0, "FobelendTV#2871", "LOSS"], [1, "Rengo#2857", "WIN"], [2, "YobaDrake#2755", "LOSS"], [3, "youus#3325", "LOSS"]]);
  const view = await (await worker.fetch(request("/v1/matches/w3c-" + "1".padStart(24, "0")), env)).json();
  assert.deepEqual([view.source, view.game_name, view.status, view.players.filter((p) => p.mmr_after !== null).length],
    ["w3c", "W3Champion game #1", "validated", 4]);
  const rengo = env.db.prepare("SELECT wins,losses FROM players WHERE battletag='Rengo#2857'").get();
  assert.deepEqual({ ...rengo }, { wins: 1, losses: 1 });
});

test("only games started after activation are imported: no history", async (t) => {
  const env = await setup(t);
  const { fetcher, calls } = api([[w3cMatch(3, 10), w3cMatch(4, -5), w3cMatch(5, -600)], [w3cMatch(6, -700)]]);
  await importW3Champions(env.DB, fetcher, later);
  assert.deepEqual(imports(env).map((r) => r.w3c_id.slice(-1)), ["3"]);
  // The first page already reached older games: the next one is never read.
  assert.equal(calls.length, 1);
});

test("a long game that started before activation does not hide the next page", async (t) => {
  const env = await setup(t);
  const page = (first) => Array.from({ length: 50 }, (_, i) => w3cMatch(first + i, 10));
  // Ordered by end: a game begun before activation ends among the new ones.
  const long = { ...w3cMatch(200, -60), endTime: at(95) };
  const { fetcher, calls } = api([[...page(100).slice(0, 49), long], [w3cMatch(300, 2), w3cMatch(301, -200)]]);
  await importW3Champions(env.DB, fetcher, later);
  assert.equal(calls.length, 2);
  assert.equal(imports(env).length, 50);
  assert.ok(imports(env).some((r) => r.w3c_id.endsWith((300).toString(16))));
});

test("W3Champions fills only the countries we do not know", async (t) => {
  const env = await setup(t);
  env.db.prepare("INSERT INTO players(id,battletag) VALUES('known','FobelendTV#2871')").run();
  env.db.prepare("INSERT INTO player_countries VALUES('known','FR','dns_ecs',1792900000)").run();
  // By rank: a chosen flag, its estimate only, a bad code and nothing, a known player.
  await importW3Champions(env.DB, api([[w3cMatch(20, 3, { countries: [
    { countryCode: "BR", location: "PT" }, { location: "rs" }, { countryCode: "ZZ", location: null }, { countryCode: "DE" }],
  })]]).fetcher, Date.parse(at(200)));
  const rows = env.db.prepare(`SELECT p.battletag,c.country_code,c.country_source,c.country_observed_at
    FROM player_countries c JOIN players p ON p.id=c.player_id ORDER BY p.battletag`).all().map((r) => ({ ...r }));
  const imported = Math.floor(Date.parse(at(200)) / 1000);
  assert.deepEqual(rows.map((r) => [r.battletag, r.country_code, r.country_source, r.country_observed_at]), [
    ["FobelendTV#2871", "FR", "dns_ecs", 1792900000],
    ["Rengo#2857", "BR", "w3champions", imported],
    ["YobaDrake#2755", "RS", "w3champions", imported]]);
  const [match] = await listing(env);
  assert.deepEqual(match.players.map((p) => [p.battletag, p.country_code]), [
    ["FobelendTV#2871", "FR"], ["Rengo#2857", "BR"], ["YobaDrake#2755", "RS"], ["youus#3325", null]]);
});

test("a later sweep imports only the new games and keeps the numbers", async (t) => {
  const env = await setup(t);
  await importW3Champions(env.DB, api([[w3cMatch(7, 20)]]).fetcher, later);
  await importW3Champions(env.DB, api([[w3cMatch(8, 80), w3cMatch(7, 20)]]).fetcher, later);
  await importW3Champions(env.DB, api([[w3cMatch(8, 80), w3cMatch(7, 20)]]).fetcher, later);
  assert.deepEqual(imports(env).map((r) => [r.w3c_id.slice(-1), r.number]), [["7", 1], ["8", 2]]);
  assert.equal(env.db.prepare("SELECT COUNT(*) AS n FROM mmd_ballots").get().n, 8);
});

test("a game the ladder cannot rank is skipped, not guessed", async (t) => {
  const env = await setup(t);
  const anonymous = ["Player 1", "Player 2", "Player 3", "Player 4"];
  const three = w3cMatch(11, 1).teams.slice(0, 3);
  await importW3Champions(env.DB, api([[
    w3cMatch(9, 1, { players: anonymous }), w3cMatch(10, 1, { winner: -1 }), w3cMatch(12, 1, { teams: three }),
    w3cMatch(13, 1, { players: [tags[0], tags[0].toUpperCase(), tags[2], tags[3]] }),
    w3cMatch(14, 1, { mode: 1001 }), { ...w3cMatch(15, 1), id: "../matches" }, { ...w3cMatch(16, 1), endTime: "never" },
    w3cMatch(17, 1), // id ...11: the only rankable game
  ]]).fetcher, later);
  assert.deepEqual(imports(env).map((r) => [r.w3c_id.slice(-2), r.number]), [["11", 1]]);
});

test("an unavailable API imports nothing and never throws", async (t) => {
  const env = await setup(t);
  t.mock.method(console, "error", () => {});
  await importW3Champions(env.DB, async () => new Response("busy", { status: 503 }), later);
  await importW3Champions(env.DB, async () => { throw new TypeError("network"); }, later);
  await importW3Champions(env.DB, async () => new Response("not json", { status: 200 }), later);
  assert.equal(imports(env).length, 0);
  assert.equal(console.error.mock.callCount(), 3);
});

test("only the hourly trigger reads W3Champions; the minute trigger does not", async (t) => {
  const env = await setup(t);
  const { fetcher, calls } = api([[w3cMatch(18, 5)]]);
  t.mock.method(globalThis, "fetch", fetcher);
  t.mock.timers.enable({ apis: ["Date"], now: later });
  await worker.scheduled({ cron: "* * * * *" }, env);
  assert.equal(calls.length, 0);
  await worker.scheduled({ cron: w3cImportCron }, env);
  assert.deepEqual(imports(env).map((r) => r.number), [1]);
});

test("the country source migration keeps every country already known", async (t) => {
  const env = await environment(t, { through: "0021_w3champions_imports.sql" });
  env.db.prepare("INSERT INTO players(id,battletag) VALUES('p','Alpha#1234')").run();
  env.db.prepare("INSERT INTO player_countries VALUES('p','FR','dns_ecs',1792900000)").run();
  env.db.exec(readFileSync(new URL("../migrations/0022_w3champions_countries.sql", import.meta.url), "utf8"));
  assert.deepEqual({ ...env.db.prepare("SELECT * FROM player_countries").get() },
    { player_id: "p", country_code: "FR", country_source: "dns_ecs", country_observed_at: 1792900000 });
  assert.throws(() => env.db.prepare("INSERT INTO player_countries VALUES('p','FR','guess',1)").run());
});

test("W3Champions' own ratings and replay link ride along, also for games imported before", async (t) => {
  const env = await setup(t);
  const rated = (n, start) => {
    const match = w3cMatch(n, start);
    match.teams.forEach((team, rank) => Object.assign(team.players[0],
      { oldMmr: 1300 - rank * 50, currentMmr: 1300 - rank * 50 + (rank ? -5 : 17) }));
    return match;
  };
  // Game 1 was imported before ratings were kept: the next sweep fills them in.
  await importW3Champions(env.DB, api([[w3cMatch(1, 30)]]).fetcher, later);
  assert.equal(env.db.prepare("SELECT count(*) AS n FROM w3c_import_ratings").get().n, 0);
  await importW3Champions(env.DB, api([[rated(2, 120), rated(1, 30)]]).fetcher, later);
  assert.equal(env.db.prepare("SELECT count(*) AS n FROM w3c_import_ratings").get().n, 8);
  const [second] = await listing(env);
  assert.equal(second.replay_url, "https://website-backend.w3champions.com/api/replays/" + "2".padStart(24, "0"));
  const rengo = second.players.find((p) => p.battletag === "Rengo#2857");
  assert.deepEqual([rengo.w3c_mmr_before, rengo.w3c_mmr_after], [1300, 1317]);
  const view = await (await worker.fetch(request("/v1/matches/w3c-" + "1".padStart(24, "0")), env)).json();
  assert.equal(view.replay_url, "https://website-backend.w3champions.com/api/replays/" + "1".padStart(24, "0"));
  assert.deepEqual(view.players.map((p) => [p.battletag, p.w3c_mmr_before, p.w3c_mmr_after]), [
    ["FobelendTV#2871", 1150, 1145], ["Rengo#2857", 1300, 1317], ["YobaDrake#2755", 1250, 1245], ["youus#3325", 1200, 1195]]);
  // A later sweep never writes them twice; a game without currentMmr keeps none.
  await importW3Champions(env.DB, api([[rated(2, 120), rated(1, 30), w3cMatch(3, 200)]]).fetcher, later);
  assert.equal(env.db.prepare("SELECT count(*) AS n FROM w3c_import_ratings").get().n, 8);
});
