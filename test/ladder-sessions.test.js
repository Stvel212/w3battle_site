import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
import { packetFits } from "../src/ladder-sessions.js";
import { digest } from "../src/http.js";
import { readFileSync } from "node:fs";
import { environment, send, request, registration, scores } from "./helpers.js";

async function session(env, id = "session-test-0001", mode = "ranked") {
  const body = { ...registration(id, mode), map_name: "Survival Chaos Reforged Rank" };
  const response = await send(env, "/v1/ladder/sessions", body);
  assert.equal(response.status, 201);
  return { body, ...(await response.json()) };
}
const receipt = (e, ticket, slot, event) => send(e, "/v1/ladder/receipts", { ticket, slot, event });

test("session ticket and profile snapshot survive retries and reject roster edits", async (t) => {
  const e = await environment(t), s = await session(e);
  assert.match(s.ticket, /^[0-9a-f]{15}$/);
  assert.equal(s.version, 2);
  const again = await send(e, "/v1/ladder/sessions", s.body);
  assert.equal(again.status, 200);
  assert.equal((await again.json()).ticket, s.ticket);
  const changed = structuredClone(s.body);
  changed.players[0].battletag = "Changed#1234";
  assert.equal((await send(e, "/v1/ladder/sessions", changed)).status, 409);
  assert.equal((await worker.fetch(request("/v1/ladder/sessions", "POST", s.body), e)).status, 401);
  assert.equal((await receipt(e, "000000000000000", 0, "s")).status, 404);
  assert.equal((await receipt(e, s.ticket, 4, "s")).status, 400);
});

test("four start and terminal receipts count once, including reversed DNS order", async (t) => {
  const e = await environment(t), s = await session(e);
  for (let slot = 0; slot < 4; slot++) {
    assert.equal((await receipt(e, s.ticket, slot, slot === 0 ? "w0" : "l")).status, 201);
  }
  assert.ok(scores(e).every((p) => p.wins + p.losses === 0));
  for (let slot = 0; slot < 4; slot++) {
    assert.equal((await receipt(e, s.ticket, slot, "s")).status, 201);
    if (slot < 3) assert.ok(scores(e).every((p) => p.wins + p.losses === 0));
  }
  assert.deepEqual(scores(e).map((p) => [p.wins, p.losses]), [[1,0],[0,1],[0,1],[0,1]]);
  for (let slot = 0; slot < 4; slot++) {
    assert.equal((await receipt(e, s.ticket, slot, slot === 0 ? "w0" : "l")).status, 200);
    assert.equal((await receipt(e, s.ticket, slot, "s")).status, 200);
  }
  assert.equal(scores(e)[0].wins, 1);
});

test("missing player reports remain pending, contradictory winners never score", async (t) => {
  const e = await environment(t), s = await session(e);
  for (let slot = 0; slot < 3; slot++) {
    await receipt(e, s.ticket, slot, "s");
    await receipt(e, s.ticket, slot, "w0");
  }
  assert.equal(e.db.prepare("SELECT status FROM matches").get().status, "pending");
  await receipt(e, s.ticket, 3, "s");
  await receipt(e, s.ticket, 3, "w3");
  assert.equal(e.db.prepare("SELECT status FROM matches").get().status, "disputed");
  assert.ok(scores(e).every((p) => p.wins + p.losses === 0));
});

test("remake after early elimination is void and test matches never change statistics", async (t) => {
  const e = await environment(t), s = await session(e);
  await receipt(e, s.ticket, 0, "s");
  await receipt(e, s.ticket, 0, "l");
  await receipt(e, s.ticket, 0, "v");
  assert.equal(e.db.prepare("SELECT status FROM matches WHERE id=?").get(s.match_id).status, "void");
  const isolated = await session(e, "session-test-mode-2", "test");
  for (let slot = 0; slot < 4; slot++) {
    await receipt(e, isolated.ticket, slot, "s");
    await receipt(e, isolated.ticket, slot, "w0");
  }
  assert.equal(e.db.prepare("SELECT status FROM matches WHERE id=?").get(isolated.match_id).status, "validated");
  assert.ok(scores(e).every((p) => p.wins + p.losses === 0));
});

test("expired tickets cannot be reused and profiles must fit without truncation", async (t) => {
  const e = await environment(t), s = await session(e);
  e.db.prepare("UPDATE ladder_sessions SET expires_at=0").run();
  assert.equal((await receipt(e, s.ticket, 0, "s")).status, 410);
  assert.equal((await send(e, "/v1/ladder/sessions", s.body)).status, 410);
  assert.equal(packetFits(Array(4).fill({ rank: 64, wins: 258, losses: 120 })), true);
  assert.equal(packetFits(Array(4).fill({ rank: 4095, wins: 4095, losses: 4095 })), false);
});

const as = (e, key, path, data) => worker.fetch(new Request("https://w3battle.net" + path, {
  method: "POST", headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
  body: JSON.stringify(data) }), e);

test("the DNS receiver's relay key delivers another host bot's receipts; other keys never do", async (t) => {
  const e = await environment(t);
  const second = "second_host_bot_key_abcdefghijklmnopqrstuvwxyz0123456789";
  const other = "third_key_abcdefghijklmnopqrstuvwxyz0123456789";
  for (const [id, key] of [["second", second], ["other", other]])
    e.db.prepare("INSERT INTO ingestion_keys(id,token_hash) VALUES(?,?)").run(id, await digest(key));
  const created = await as(e, second, "/v1/ladder/sessions",
    { ...registration("session-relay-0001"), map_name: "Survival Chaos Reforged Rank" });
  assert.equal(created.status, 201);
  const { ticket, match_id } = await created.json();
  // Until it is marked as the receiver's relay, the "test" key is just another collector.
  assert.equal((await receipt(e, ticket, 0, "s")).status, 404);
  e.db.prepare("UPDATE ingestion_keys SET relays_receipts=1 WHERE id='test'").run();
  assert.equal((await as(e, other, "/v1/ladder/receipts", { ticket, slot: 0, event: "s" })).status, 404);
  for (let slot = 0; slot < 4; slot++) {
    assert.equal((await receipt(e, ticket, slot, "s")).status, 201);
    assert.equal((await receipt(e, ticket, slot, slot === 0 ? "w0" : "l")).status, 201);
  }
  assert.deepEqual(scores(e).map((p) => [p.wins, p.losses]), [[1, 0], [0, 1], [0, 1], [0, 1]]);
  const match = e.db.prepare("SELECT status,collector_id FROM matches WHERE id=?").get(match_id);
  assert.equal(match.collector_id, "second");
  assert.notEqual(match.status, "pending");
});

test("the relay migration marks only the keys that own custom games", async (t) => {
  const e = await environment(t, { through: "0029_deadnoobs_collector.sql" });
  e.db.prepare("INSERT INTO ingestion_keys(id,token_hash) VALUES('receiver',?),('bot',?)")
    .run("a".repeat(64), "b".repeat(64));
  e.db.prepare("INSERT INTO custom_games(id,collector_id,created_at) VALUES('g0123456789abcde','receiver',0)").run();
  e.db.exec(readFileSync(new URL("../migrations/0030_receipt_relays.sql", import.meta.url), "utf8"));
  const relays = e.db.prepare("SELECT id FROM ingestion_keys WHERE relays_receipts=1").all().map((r) => r.id);
  assert.deepEqual(relays, ["receiver"]);
});
