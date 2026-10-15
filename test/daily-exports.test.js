import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
import { environment, request, send, registration, ballot, scores } from "./helpers.js";

const root = "/exports/daily/";
const map = "Survival Chaos Reforged Rank";
const get = (e, path, headers = {}) => worker.fetch(new Request("https://w3ladder.net" + path, { headers }), e);
const body = async (e, path) => {
  const r = await get(e, path);
  assert.equal(r.status, 200, await r.clone().text());
  return r.json();
};
async function session(e, id = "export-match-0001", mode = "ranked") {
  const data = { ...registration(id, mode), map_name: map };
  const response = await send(e, "/v1/ladder/sessions", data);
  assert.equal(response.status, 201);
  return { ...data, ...await response.json() };
}
function game(s, time = "2026-01-01T23:59:59.999Z", extra = {}) {
  return { version: 2, event: "game_started", game_id: s.match_id,
    ladder_match_id: s.match_id, game_number: 8,
    bot_id: "export-bot", bot_name: "GHost Reforged", game_name: "Survival Chaos #8",
    map_name: map, map_version: "1.59", started_at_ms: Date.parse(time),
    mode: s.mode === "test" ? "test" : "live",
    players: s.players.map((p) => ({ ...p, display_name: p.game_name, battle_net_region: "eu" })), ...extra };
}
async function start(e, s, time, extra) {
  const r = await send(e, "/v1/bot/games", game(s, time, extra));
  assert.equal(r.status, 201, await r.clone().text());
}
const receipt = (e, s, slot, event, version = 1) => send(e, "/v1/ladder/receipts", {
  ticket: s.ticket, slot, event, version,
});


test("daily JSON preserves the entire accepted MMD payload and actual per-game metadata", async (t) => {
  const e = await environment(t), s = await session(e);
  await start(e, s);
  const messages = ["init version 1 1", "init pid 0 Alpha",
    "DefVarP race string none track", 'VarP 0 race = "Blood\\ Elf"',
    "DefVarP bonus1 string none track", 'VarP 0 bonus1 = "n032"',
    "DefVarP gold int high track", "VarP 0 gold = 1200", "VarP 0 gold += 32",
    "DefEvent reroll 3 pid from to reroll", "Event reroll 0 Undead Orc",
    "setting mode string Ranked", "custom extra C:\\\\Warcraft\\ III",
    ...ballot(0).messages.slice(1)];
  for (let slot = 0; slot < 4; slot++)
    assert.equal((await send(e, "/v1/reports", { ...ballot(slot, s.match_id), messages })).status, 201);
  const page = await body(e, root + "2026-01-01.json");
  assert.equal(page.timezone, "UTC");
  assert.equal(page.total_matches, 1);
  assert.ok(!Object.hasOwn(page, "next"));
  const [m] = page.matches;
  assert.equal(m.game_name, "Survival Chaos #8");
  assert.equal(m.game_number, 8);
  assert.equal(m.map_version, "1.59");
  assert.equal(m.started_at, "2026-01-01T23:59:59.999Z");
  assert.equal(m.date_source, "bot");
  assert.equal(m.status, "validated");
  assert.match(m.finalized_at, /Z$/);
  assert.deepEqual(m.players.map((p) => p.result), ["WIN", "LOSS", "LOSS", "LOSS"]);
  assert.deepEqual(m.players.map((p) => p.battle_net_region), ["eu", "eu", "eu", "eu"]);
  assert.deepEqual(m.mmd.reports.map((r) => r.sender_slot), [0, 1, 2, 3]);
  for (const r of m.mmd.reports) {
    assert.deepEqual(r.messages, messages);
    assert.equal(r.source, "collector_mmd");
    assert.deepEqual(r.observations, { 0: "WIN", 1: "LOSS", 2: "LOSS", 3: "LOSS" });
  }
  const revision = (await body(e, root + "index.json")).revision;
  const before = scores(e);
  // Terminal identity remains canonical; retries cannot replace the first raw evidence.
  const retry = { ...ballot(0, s.match_id), messages: [...messages].reverse() };
  assert.equal((await send(e, "/v1/reports", retry)).status, 200);
  assert.equal((await body(e, root + "index.json")).revision, revision);
  assert.deepEqual((await body(e, root + "2026-01-01.json")).matches[0].mmd.reports[0].messages, messages);
  assert.deepEqual(scores(e), before);
  const serialized = JSON.stringify(page);
  for (const secret of [s.ticket, "collector_id", "payload_hash", "registration_hash", "token_hash"])
    assert.ok(!serialized.includes(secret), secret);
});

test("midnight boundaries and late results update the start day and invalidate conditional reads", async (t) => {
  const e = await environment(t), s = await session(e), second = await session(e, "export-match-0002");
  await start(e, s);
  await start(e, second, "2026-01-02T00:00:00Z");
  const index1 = await body(e, root + "index.json");
  assert.deepEqual(index1.days.map((d) => [d.date, d.matches]), [["2026-01-02", 1], ["2026-01-01", 1]]);
  const first = await get(e, root + "2026-01-01.json"), etag = first.headers.get("ETag");
  assert.ok(etag);
  assert.equal((await get(e, root + "2026-01-01.json", { "If-None-Match": etag })).status, 304);
  assert.equal((await get(e, root + "2026-01-01.json", { "If-None-Match": '"other", W/' + etag })).status, 304);
  for (let slot = 0; slot < 4; slot++) await send(e, "/v1/reports", ballot(slot, s.match_id));
  const changed = await get(e, root + "2026-01-01.json", { "If-None-Match": etag });
  assert.equal(changed.status, 200);
  assert.notEqual(changed.headers.get("ETag"), etag);
  assert.equal((await changed.json()).matches[0].status, "validated");
  const index2 = await body(e, root + "index.json");
  assert.ok(index2.revision > index1.revision);
  assert.deepEqual(index2.days, index1.days);
});

test("a complete daily document contains more than 100 matches without pagination", async (t) => {
  const e = await environment(t);
  const s = await session(e);
  for (let n = 0; n < 105; n++) {
    await start(e, s, "2026-01-01T12:00:00Z", {
      game_id: "export-untracked-" + String(n).padStart(4, "0"), ladder_match_id: null,
    });
  }
  const page = await body(e, root + "2026-01-01.json");
  assert.equal(page.total_matches, 105);
  assert.equal(page.matches.length, 105);
  assert.equal(new Set(page.matches.map((m) => m.id)).size, 105);
  assert.ok(!Object.hasOwn(page, "next"));
  await start(e, s, "2026-01-02T12:00:00Z", { game_id: "export-day-two-0001", ladder_match_id: null });
  const index = await body(e, root + "index.json");
  assert.deepEqual(index.days.map((d) => d.date), ["2026-01-02", "2026-01-01"]);
  assert.ok(!Object.hasOwn(index, "next"));});

test("exports exclude tests, unused tickets, unrelated maps and observer slots", async (t) => {
  const e = await environment(t), live = await session(e), hidden = await session(e, "export-test-0001", "test");
  await start(e, hidden);
  for (let slot = 0; slot < 4; slot++) await send(e, "/v1/reports", ballot(slot, hidden.match_id));
  await start(e, live, undefined, { game_id: "unrelated-map-0001", ladder_match_id: null, map_name: "Legion TD" });
  assert.deepEqual((await body(e, root + "index.json")).days, []);
  assert.deepEqual((await body(e, root + "2026-01-01.json")).matches, []);
  await start(e, live, undefined, { game_id: "visible-game-0001", ladder_match_id: null,
    players: [...game(live).players, { slot: 23, battletag: "Observer#1234", role: "observer" }] });
  const [m] = (await body(e, root + "2026-01-01.json")).matches;
  assert.equal(m.status, "untracked");
  assert.equal(m.players.length, 4);
  assert.ok(m.players.every((p) => p.result === null));
  assert.deepEqual(m.mmd.reports, []);
});

test("compact DNS results, peer departures and historical ballots remain distinguishable", async (t) => {
  const e = await environment(t), s = await session(e);
  await start(e, s);
  await receipt(e, s, 0, "s");
  await receipt(e, s, 0, "l1", 2);
  await receipt(e, s, 0, "l");
  await receipt(e, s, 0, "v");
  const [m] = (await body(e, root + "2026-01-01.json")).matches;
  assert.equal(m.drawn, true);
  assert.equal(m.status, "void");
  assert.equal(m.players[1].result, "LOSS");
  assert.equal(m.players[2].result, null);
  const [self, peer] = m.mmd.reports;
  assert.equal(self.source, "dns_result");
  assert.deepEqual(self.messages, ["FlagP 0 loser"]);
  assert.equal(peer.source, "derived_result");
  assert.equal(peer.messages, null);
  assert.deepEqual(m.departures.map((r) => [r.sender_slot, r.leaver_slot]), [[0, 1]]);
  assert.ok(!JSON.stringify(m).includes(s.ticket));
});

test("a late bot start corrects the index date while preserving the same match identity", async (t) => {
  const e = await environment(t), s = await session(e);
  await receipt(e, s, 0, "s");
  e.db.exec("UPDATE ladder_receipts SET received_at='2026-01-02 00:00:01'");
  const initial = await body(e, root + "index.json");
  assert.equal(initial.days[0].date, "2026-01-02");
  await start(e, s);
  const final = await body(e, root + "index.json");
  assert.ok(final.revision > initial.revision);
  assert.deepEqual(final.days.map((d) => d.date), ["2026-01-01"]);
  assert.deepEqual((await body(e, root + "2026-01-02.json")).matches, []);
  assert.equal((await body(e, root + "2026-01-01.json")).matches[0].id, s.match_id);
});

test("legacy matches use an explicit registration fallback and never invent missing MMD", async (t) => {
  const e = await environment(t);
  await send(e, "/v1/matches", registration());
  for (let slot = 0; slot < 4; slot++) await send(e, "/v1/reports", ballot(slot));
  e.db.exec("UPDATE matches SET created_at='2026-01-01 23:59:59'; UPDATE mmd_ballots SET messages=NULL,source='derived_result'");
  const [m] = (await body(e, root + "2026-01-01.json")).matches;
  assert.equal(m.date_source, "registration");
  assert.equal(m.started_at, null);
  assert.ok(m.mmd.reports.every((r) => r.messages === null && r.source === "derived_result"));
});

test("public discovery, CORS, HEAD, date validation and limits work without collector credentials", async (t) => {
  const e = await environment(t);
  const contract = await body(e, root);
  assert.equal(contract.schema_version, 1);
  assert.match(contract.statistics.transport, /r4 DNS/);
  for (const path of [root, root + "index.json", root + "2026-01-01.json"]) {
    const response = await get(e, path, { Origin: "https://survivalchaos.uk" });
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("Access-Control-Allow-Origin"), "*");
    assert.match(response.headers.get("Content-Type"), /application\/json/);
    const head = await worker.fetch(request(path, "HEAD"), e);
    assert.equal(head.status, 200);
    assert.equal(await head.text(), "");
    assert.equal(head.headers.get("ETag"), response.headers.get("ETag"));
    const options = await worker.fetch(request(path, "OPTIONS"), e);
    assert.equal(options.status, 204);
    assert.match(options.headers.get("Access-Control-Allow-Headers"), /If-None-Match/);
    assert.equal((await worker.fetch(request(path, "POST", {}), e)).status, 405);
  }
  for (const path of ["2026-02-30.json", "2026-02-29.json", "2026-1-1.json",
    "2026-01-01.json?limit=101", "2026-01-01.json?limit=0", "2026-01-01.json?after=bad",
    "index.json?before=2026-02-31", "index.json?limit=1000"]) {
    const response = await get(e, root + path);
    assert.equal(response.status, 400, path);
    assert.equal(response.headers.get("Access-Control-Allow-Origin"), "*");
  }
  assert.equal((await get(e, root + "2024-02-29.json")).status, 200);
  assert.equal((await get(e, root + "unknown/path")).status, 404);
  assert.ok((await worker.fetch(new Request("https://api.w3ladder.net/"), e)).status === 200);
});


