import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
import { decodeStatistics } from "../src/match-statistics.js";
import { environment, send, request, registration, scores } from "./helpers.js";

const number = (n, width) => n.toString(16).padStart(width, "0");
const code = (s) => s ? Buffer.from(s, "ascii").toString("hex") : "00000000";
function packet(duration = 120) {
  return "0" + number(duration, 6) + Array.from({ length: 4 }, (_, slot) =>
    ["A19C", "halt", "nefm", "A0AE", "A24P"].map(code).join("") +
    number(slot + 1, 1) + number(duration - slot * 10, 6) + "1" +
    ["A190", "A19C", null].map(code).join("")).join("");
}
async function session(e, mode = "ranked") {
  const r = await send(e, "/v1/ladder/sessions", { ...registration("statistics-test-0001", mode),
    map_name: "Survival Chaos Reforged Rank" });
  assert.equal(r.status, 201);
  return r.json();
}
const fragment = (e, s, part, hex = packet(), slot = 0) => send(e, "/v1/ladder/receipts", {
  version: 3, event: "stats", ticket: s.ticket, slot, part, payload: hex.slice(part * 100, part * 100 + 100),
});
const event = (e, s, slot, kind) => send(e, "/v1/ladder/receipts", { ticket: s.ticket, slot, event: kind });
const view = async (e, s, authenticated = false) => {
  const r = await worker.fetch(request("/v1/matches/" + s.match_id, "GET", undefined, authenticated), e);
  assert.equal(r.status, 200);
  return r.json();
};
async function daily(e) {
  const day = new Date().toISOString().slice(0, 10);
  return (await worker.fetch(request(`/exports/daily/${day}.json`), e)).json();
}

test("r3 preserves case-sensitive pick rawcodes, milliseconds and optional values", () => {
  const hex = packet(), decoded = decodeStatistics(hex);
  assert.equal(hex.length, 295);
  assert.equal(decoded.duration_ms, 120000);
  assert.deepEqual(decoded.players[0], { slot: 0, race: "A19C", bonus: ["halt", "nefm"],
    aura: "A0AE", ultimate: "A24P", place: 1, time_alive_ms: 120000,
    rerolls: 1, initial_race: "A190", reroll_races: ["A19C"] });
  const unknown = hex.slice(0, 119) + "0" + hex.slice(120);
  assert.equal(decodeStatistics(unknown).players[1].time_alive_ms, null);
  for (const bad of [hex.slice(1), hex.toUpperCase(), "4" + hex.slice(1), packet(86401),
    hex.slice(0, 7) + "ffffffff" + hex.slice(15), hex.slice(0, 119) + "1" + hex.slice(120),
    hex.slice(0, 54) + "2" + hex.slice(55)]) assert.throws(() => decodeStatistics(bad));
});

test("unordered r3 fragments assemble once, stay private until start/result, and never score", async (t) => {
  const e = await environment(t), s = await session(e), initial = scores(e);
  for (const part of [2, 0]) assert.equal((await fragment(e, s, part)).status, 201);
  assert.equal(e.db.prepare("SELECT count(*) AS n FROM match_statistics").get().n, 0);
  assert.equal((await fragment(e, s, 1)).status, 201);
  assert.equal((await view(e, s)).statistics.status, "missing");
  await event(e, s, 0, "w0");
  assert.equal((await view(e, s)).statistics.status, "missing");
  await event(e, s, 0, "s");
  assert.equal((await view(e, s)).statistics.status, "reported");
  for (const part of [0, 1, 2]) assert.equal((await fragment(e, s, part)).status, 200);
  assert.equal(e.db.prepare("SELECT count(*) AS n FROM match_statistics").get().n, 1);
  assert.deepEqual(scores(e), initial);
  const card = (await daily(e)).matches[0].survivalchaos;
  assert.equal(card.platform, "W3Ladder");
  assert.equal(card.duration, 120000);
  assert.equal(card.players[0].name, "Alpha#1234");
  assert.equal(card.players[0].race, "A19C");
  assert.equal(card.players[0].quantile, null);
});

test("r3 duplicates are immutable, conflicting reporters suppress the public card", async (t) => {
  const e = await environment(t), s = await session(e);
  for (const slot of [0, 1]) {
    await event(e, s, slot, "s");
    await event(e, s, slot, "w0");
    for (const part of [0, 1, 2]) await fragment(e, s, part, packet(), slot);
  }
  assert.equal((await view(e, s)).statistics.status, "corroborated");
  assert.equal((await fragment(e, s, 0, packet(121))).status, 409);
  await event(e, s, 2, "s");
  await event(e, s, 2, "l");
  for (const part of [0, 1, 2]) await fragment(e, s, part, packet(121), 2);
  assert.equal((await view(e, s)).statistics.status, "conflicting");
  assert.equal((await daily(e)).matches[0].survivalchaos, null);
});

test("r3 validates ownership, expiry, parts and complete payload; test data never exports", async (t) => {
  const e = await environment(t), s = await session(e, "test");
  assert.equal((await worker.fetch(request("/v1/ladder/receipts", "POST", {}), e)).status, 401);
  for (const part of [-1, 3, "0"]) assert.equal((await fragment(e, s, part)).status, 400);
  assert.equal((await fragment(e, { ...s, ticket: "000000000000000" }, 0)).status, 404);
  assert.equal((await fragment(e, s, 0, packet(), 4)).status, 400);
  for (const part of [0, 1, 2]) assert.equal((await fragment(e, s, part)).status, 201);
  await event(e, s, 0, "s");
  await event(e, s, 0, "w0");
  assert.equal((await view(e, s, true)).statistics.status, "reported");
  assert.equal((await worker.fetch(request("/v1/matches/" + s.match_id), e)).status, 401);
  assert.equal((await daily(e)).total_matches, 0);
  e.db.prepare("INSERT INTO ingestion_keys(id,token_hash) VALUES('other',?)").run("1".repeat(64));
  e.db.prepare("UPDATE matches SET collector_id='other'").run();
  assert.equal((await fragment(e, s, 0)).status, 404);
  e.db.prepare("UPDATE matches SET collector_id='test'").run();
  e.db.prepare("UPDATE ladder_sessions SET expires_at=0").run();
  assert.equal((await fragment(e, s, 0)).status, 410);
});
