import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
import { environment, send, request, registration, scores } from "./helpers.js";

const map = "Survival Chaos Reforged Rank";
async function prepare(e, id = "started-match-001", mode = "ranked") {
  const data = { ...registration(id, mode), map_name: map };
  const response = await send(e, "/v1/ladder/sessions", data);
  assert.equal(response.status, 201);
  return { ...data, ...(await response.json()) };
}
const start = (s, extra = {}) => ({
  version: 2, event: "game_started", game_id: s.match_id,
  ladder_match_id: s.match_id, game_number: 21,
  bot_id: "history-test", bot_name: "GHost Reforged",
  game_name: "[RANKED] Survival Chaos #21", map_name: map, map_version: "1.59",
  started_at_ms: Date.parse("2026-01-01T12:00:00Z"),
  mode: s.mode === "test" ? "test" : "live", players: s.players, ...extra,
});
const history = async (e) => (await (await worker.fetch(request("/v1/matches"), e)).json()).matches;
const receipt = (e, s, slot, event, version) => send(e, "/v1/ladder/receipts", {
  ticket: s.ticket, slot, event, ...(version ? { version } : {}),
});

test("prepared lobbies stay hidden; a confirmed start publishes its exact roster, name and time once", async (t) => {
  const e = await environment(t), s = await prepare(e);
  assert.deepEqual(await history(e), []);
  const replies = await Promise.all(Array.from({ length: 8 }, () => send(e, "/v1/bot/games", start(s))));
  assert.equal(replies.filter((r) => r.status === 201).length, 1);
  assert.equal(replies.filter((r) => r.status === 200).length, 7);
  const [row] = await history(e);
  assert.equal(row.game_name, "[RANKED] Survival Chaos #21");
  assert.equal(row.game_number, 21);
  assert.equal(row.started_at, "2026-01-01T12:00:00.000Z");
  assert.equal(row.time_source, "bot");
  assert.equal(row.winner, null);
  assert.equal(row.status, "pending");
  assert.equal(row.players.length, 4);
  assert.ok(row.players.every((p) => p.result === null));
  assert.ok(scores(e).every((p) => p.wins + p.losses === 0));
});

test("departures and a later draw update the same started row without inventing other losses", async (t) => {
  const e = await environment(t), s = await prepare(e);
  await send(e, "/v1/bot/games", start(s));
  await receipt(e, s, 0, "s");
  await receipt(e, s, 0, "l1", 2);
  let rows = await history(e);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].winner, null);
  assert.deepEqual(rows[0].players.map((p) => p.result), [null, "LOSS", null, null]);
  await receipt(e, s, 0, "v");
  rows = await history(e);
  assert.equal(rows[0].drawn, true);
  assert.equal(rows[0].status, "void");
  assert.deepEqual(rows[0].players.map((p) => p.result), [null, "LOSS", null, null]);
});

test("DNS results can precede the bot retry; linking preserves one row, one winner and three losses", async (t) => {
  const e = await environment(t), s = await prepare(e);
  for (let n = 0; n < 4; n++) {
    await receipt(e, s, n, "s");
    await receipt(e, s, n, "w0");
  }
  assert.equal((await history(e)).length, 1);
  assert.equal((await history(e))[0].game_name, null);
  await send(e, "/v1/bot/games", start(s));
  const rows = await history(e);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].winner, "Alpha#1234");
  assert.equal(rows[0].players.filter((p) => p.result === "LOSS").length, 3);
  assert.equal(rows[0].game_name, start(s).game_name);
  assert.deepEqual(scores(e).map((p) => [p.wins,p.losses]), [[1,0],[0,1],[0,1],[0,1]]);
});

test("starts without a ladder session are visible; unrelated maps and test games stay out", async (t) => {
  const e = await environment(t), s = await prepare(e, "started-test-001", "test");
  assert.equal((await send(e, "/v1/bot/games", start(s))).status, 201);
  assert.deepEqual(await history(e), []);
  const body = start(s, { game_id: "unseeded-game-001", ladder_match_id: null, mode: "live" });
  assert.equal((await send(e, "/v1/bot/games", body)).status, 201);
  await send(e, "/v1/bot/games", { ...body, game_id: "unrelated-game-001", map_name: "Legion TD" });
  const rows = await history(e);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].status, "untracked");
});

test("start links reject changed identities, map, mode, duplicate sessions and invalid versions", async (t) => {
  const e = await environment(t), s = await prepare(e);
  for (const change of [
    { map_name: "Another map" }, { mode: "test" },
    { players: s.players.map((p, i) => i ? p : { ...p, battletag: "Other#1234" }) },
    { players: s.players.map((p, i) => ({ ...p, slot: (i + 1) % 4 })) },
  ]) assert.equal((await send(e, "/v1/bot/games", start(s, change))).status, 409);
  for (const change of [{ version: 3 }, { game_number: 0 }, { started_at_ms: -1 }])
    assert.equal((await send(e, "/v1/bot/games", start(s, change))).status, 400);
  assert.equal(e.db.prepare("SELECT COUNT(*) n FROM bot_games").get().n, 0);
  await send(e, "/v1/bot/games", start(s));
  assert.equal((await send(e, "/v1/bot/games", start(s, { game_id: "duplicate-start-001" }))).status, 409);
  assert.equal((await send(e, "/v1/bot/games", start(s, { game_name: "Changed" }))).status, 409);
  assert.equal((await history(e)).length, 1);
});


test("new MMR map stays visible when a late bot start links its result", async (t) => {
  const e = await environment(t);
  const map_name = "Survival Chaos Reforged 1.59a Ranked";
  const data = { ...registration("mmr-history-map-001"), map_name,
    map_version: "1.59a", packet_version: 4 };
  const response = await send(e, "/v1/ladder/sessions", data);
  assert.equal(response.status, 201);
  const s = { ...data, ...(await response.json()) };
  for (let slot = 0; slot < 4; slot++) {
    await receipt(e, s, slot, "s");
    await receipt(e, s, slot, "w0");
  }
  assert.equal((await history(e)).length, 1);
  const body = start(s, { map_name, map_version: "1.59a" });
  assert.equal((await send(e, "/v1/bot/games", body)).status, 201);
  const rows = await history(e);
  assert.equal(rows.length, 1);
  assert.equal(rows[0].game_name, body.game_name);
  assert.equal(rows[0].winner, "Alpha#1234");
  assert.equal(rows[0].status, "validated");
  assert.equal(rows[0].map_name, map_name);
  assert.equal(rows[0].players.length, 4);
  assert.equal((await send(e, "/v1/bot/games", { ...body,
    game_id: "mmr-unseeded-game-001", ladder_match_id: null })).status, 201);
  assert.equal((await history(e)).length, 2);
});

test("the 1.59a fix5 Ranked map opens an MMR session and its bot game is listed", async (t) => {
  const e = await environment(t);
  const map_name = "Survival Chaos Reborn 1.59a_fix5 Ranked", map_version = "1.59a_fix5";
  const data = { ...registration("mmr-fix5-map-001"), map_name, map_version, packet_version: 4 };
  const response = await send(e, "/v1/ladder/sessions", data);
  assert.equal(response.status, 201);
  const s = { ...data, ...(await response.json()) };
  assert.equal(s.version, 3);
  assert.equal((await send(e, "/v1/bot/games", start(s, { map_name, map_version }))).status, 201);
  const rows = await history(e);
  assert.deepEqual([rows.length, rows[0].map_name], [1, map_name]);
});

test("the bot's 1.59a games since it took up the 1.59b map show 1.59b; its own record keeps what it reported", async (t) => {
  const e = await environment(t);
  const map_name = "Survival Chaos Reforged 1.59a Ranked", map_version = "1.59a";
  const game = async (id, at) => {
    const data = { ...registration(id), map_name, map_version, packet_version: 4 };
    const s = { ...data, ...(await (await send(e, "/v1/ladder/sessions", data)).json()) };
    const body = start(s, { map_name, map_version, game_id: id, started_at_ms: Date.parse(at) });
    assert.equal((await send(e, "/v1/bot/games", body)).status, 201);
  };
  await game("bot-before-159b-01", "2026-11-16T01:58:59Z");
  await game("bot-after-159b-001", "2026-11-16T02:18:48Z");
  const rows = Object.fromEntries((await history(e)).map((r) => [r.game_id, [r.map_version, r.map_name]]));
  assert.deepEqual(rows["bot-before-159b-01"], ["1.59a", "Survival Chaos Reforged 1.59a Ranked"]);
  assert.deepEqual(rows["bot-after-159b-001"], ["1.59b", "Survival Chaos Reforged 1.59b Ranked"]);
  const bot = await (await worker.fetch(request("/v1/bot/games/bot-after-159b-001"), e)).json();
  assert.equal(bot.map_version, "1.59a");
});

test("the bot's games since it took up the 1.59c map show 1.59c, under its 1.59a or 1.59b name", async (t) => {
  const e = await environment(t);
  let map_name = "Survival Chaos Reforged 1.59b Ranked", map_version = "1.59b";
  // The admin listed this map in the ranked maps; the migrations do not.
  e.db.prepare("INSERT OR IGNORE INTO ranked_maps(name,versions,session) VALUES(?,?,'mmr')").run(map_name, map_version);
  const game = async (id, at) => {
    const data = { ...registration(id), map_name, map_version, packet_version: 4 };
    const s = { ...data, ...(await (await send(e, "/v1/ladder/sessions", data)).json()) };
    const body = start(s, { map_name, map_version, game_id: id, started_at_ms: Date.parse(at) });
    assert.equal((await send(e, "/v1/bot/games", body)).status, 201);
  };
  await game("bot-before-159c-01", "2026-11-24T16:44:35Z");
  await game("bot-after-159c-001", "2026-11-24T16:48:39Z");
  [map_name, map_version] = ["Survival Chaos Reforged 1.59a Ranked", "1.59a"];
  await game("bot-a-before-159c", "2026-11-24T16:44:35Z");
  await game("bot-a-after-159c-1", "2026-11-24T16:48:39Z");
  const rows = Object.fromEntries((await history(e)).map((r) => [r.game_id, [r.map_version, r.map_name]]));
  assert.deepEqual(rows["bot-before-159c-01"], ["1.59b", "Survival Chaos Reforged 1.59b Ranked"]);
  assert.deepEqual(rows["bot-after-159c-001"], ["1.59c", "Survival Chaos Reforged 1.59c Ranked"]);
  assert.deepEqual(rows["bot-a-before-159c"], ["1.59b", "Survival Chaos Reforged 1.59b Ranked"]);
  assert.deepEqual(rows["bot-a-after-159c-1"], ["1.59c", "Survival Chaos Reforged 1.59c Ranked"]);
});
