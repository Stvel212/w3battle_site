import test from "node:test";
import assert from "node:assert/strict";
import { environment, send, registration, scores } from "./helpers.js";

async function fixture(t, mode = "ranked") {
  const env = await environment(t);
  const res = await send(env, "/v1/ladder/sessions", {
    ...registration("departures-test-0001", mode), map_name: "Survival Chaos Reforged Rank",
  });
  assert.equal(res.status, 201);
  const { ticket } = await res.json();
  const receipt = async (slot, event, version) => {
    const r = await send(env, "/v1/ladder/receipts", { ticket, slot, event, version });
    const body = await r.json();
    assert.ok(r.status === 200 || r.status === 201, JSON.stringify(body));
    return body;
  };
  const record = () => scores(env).map(p => [p.wins, p.losses]);
  return { env, ticket, receipt, record };
}

test("three remaining clients and their retries count one immediate loss", async t => {
  const { env, receipt, record } = await fixture(t);
  for (const slot of [0, 2, 3]) {
    await receipt(slot, "s");
    await receipt(slot, "l1", 2);
    assert.equal((await receipt(slot, "l1", 2)).duplicate, true);
    assert.deepEqual(record(), [[0,0],[0,1],[0,0],[0,0]]);
  }
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM reports").get().n, 1);
  assert.equal(env.db.prepare("SELECT status FROM matches").get().status, "pending");
});

test("normal final result counts missing leavers once without their own start", async t => {
  const { receipt, record } = await fixture(t);
  await receipt(0, "s");
  await receipt(0, "l1", 2);
  await receipt(0, "l2", 2);
  await receipt(3, "s");
  await receipt(3, "w0");
  assert.equal((await receipt(0, "w0")).match.status, "validated");
  assert.deepEqual(record(), [[1,0],[0,1],[0,1],[0,1]]);
  await receipt(3, "l1", 2);
  await receipt(0, "l2", 2);
  assert.deepEqual(record(), [[1,0],[0,1],[0,1],[0,1]]);
});

test("draw retains only departure losses regardless of DNS delivery order", async t => {
  for (const order of ["leave-first", "draw-first", "start-last"]) {
    await t.test(order, async t => {
      const { receipt, record } = await fixture(t);
      if (order !== "start-last") await receipt(0, "s");
      if (order === "leave-first") await receipt(0, "l1", 2);
      await receipt(0, "v");
      if (order !== "leave-first") await receipt(0, "l1", 2);
      if (order === "start-last") {
        assert.deepEqual(record(), [[0,0],[0,0],[0,0],[0,0]]);
        await receipt(0, "s");
      }
      assert.equal((await receipt(0, "l1", 2)).match.status, "void");
      assert.deepEqual(record(), [[0,0],[0,1],[0,0],[0,0]]);
    });
  }
});

test("self-elimination followed by departure is compatible and never doubled", async t => {
  const { receipt, record } = await fixture(t);
  await receipt(1, "s");
  await receipt(1, "l");
  await receipt(0, "s");
  await receipt(0, "l1", 2);
  await receipt(1, "l");
  assert.deepEqual(record(), [[0,0],[0,1],[0,0],[0,0]]);
  await receipt(0, "v");
  assert.deepEqual(record(), [[0,0],[0,1],[0,0],[0,0]]);
});

test("a penalized leaver cannot later receive a win", async t => {
  const { receipt, record } = await fixture(t);
  await receipt(0, "s");
  await receipt(0, "l1", 2);
  assert.equal((await receipt(0, "w1")).match.status, "disputed");
  assert.deepEqual(record(), [[0,0],[0,1],[0,0],[0,0]]);
});

test("late departure cannot penalize a finalized winner", async t => {
  const { receipt, record } = await fixture(t);
  for (let i = 0; i < 4; i++) {
    await receipt(i, "s");
    await receipt(i, "w0");
  }
  await receipt(1, "l0", 2);
  assert.deepEqual(record(), [[1,0],[0,1],[0,1],[0,1]]);
});

test("test-mode departures and draws never affect public statistics", async t => {
  const { receipt, record } = await fixture(t, "test");
  await receipt(0, "s");
  await receipt(0, "l1", 2);
  await receipt(0, "v");
  assert.deepEqual(record(), [[0,0],[0,0],[0,0],[0,0]]);
});

test("peer-loss wire version, sender, and target are strictly validated", async t => {
  const { env, ticket } = await fixture(t);
  for (const value of [
    { slot: 0, event: "l1" }, { slot: 0, event: "l1", version: 1 },
    { slot: 0, event: "l0", version: 2 }, { slot: 0, event: "l4", version: 2 },
    { slot: 0, event: "w1", version: 2 }, { slot: 4, event: "l0", version: 2 },
    { slot: 0, event: "l1", version: 3 },
  ]) assert.equal((await send(env, "/v1/ladder/receipts", { ticket, ...value })).status, 400);
});
