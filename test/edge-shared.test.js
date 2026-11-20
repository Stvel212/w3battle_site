import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
import { environment, request } from "./helpers.js";

// The edge cache as the runtime gives it (responses by URL), a clock the test moves,
// and a count of the statements the database is asked to run.
async function shared(t) {
  const store = new Map(), previous = globalThis.caches, clock = Date.now;
  let now = clock();
  globalThis.caches = { default: {
    match: async (key) => store.get(key.url)?.clone(),
    put: async (key, response) => { store.set(key.url, response); },
  } };
  Date.now = () => now;
  t.after(() => { globalThis.caches = previous; Date.now = clock; });
  const e = await environment(t), prepare = e.DB.prepare;
  let statements = 0;
  e.DB.prepare = (sql) => { statements++; return prepare(sql); };
  const read = async (path) => {
    const before = statements, response = await worker.fetch(request(path), e);
    return { response, body: await response.json(), statements: statements - before };
  };
  return { e, store, read, advance: (ms) => { now += ms; } };
}
const rated = (e, tag, mmr) => e.db.prepare("INSERT INTO players(id,battletag,mmr,mmr_games,wins) VALUES(?,?,?,5,5)").run(tag, tag, mmr);

test("the ladder is read from the database once in fifteen seconds, whoever asks", async (t) => {
  const { e, read, advance } = await shared(t);
  rated(e, "First#1", 1600);
  const first = await read("/v1/leaderboard?limit=100&page=1");
  assert.equal(first.response.headers.get("Cache-Control"), "public, max-age=15");
  assert.deepEqual(first.body.players.map((p) => p.battletag), ["First#1"]);
  assert.ok(first.statements > 0);
  rated(e, "Second#2", 1700);
  const again = await read("/v1/leaderboard?limit=100&page=1");
  assert.equal(again.statements, 0, "the kept answer asks the database nothing, not even to settle ratings");
  assert.deepEqual(again.body, first.body);
  // The same page asked for in other words is the same answer; another page or rating is not.
  assert.equal((await read("/v1/leaderboard?page=1&limit=100&unknown=1")).statements, 0);
  assert.ok((await read("/v1/leaderboard?limit=100&page=1&pool=w3c")).statements > 0);
  assert.ok((await read("/v1/leaderboard?limit=1&page=2")).statements > 0);
  advance(15000);
  const later = await read("/v1/leaderboard?limit=100&page=1");
  assert.ok(later.statements > 0);
  assert.deepEqual(later.body.players.map((p) => p.battletag), ["Second#2", "First#1"]);
});

test("a refused ladder request is not kept", async (t) => {
  const { read, store } = await shared(t);
  assert.equal((await read("/v1/leaderboard?region=moon")).response.status, 400);
  assert.equal((await read("/v1/leaderboard?page=0")).response.status, 400);
  assert.equal(store.size, 0);
});

test("the count of games in progress is read once in fifteen seconds", async (t) => {
  const { read, advance } = await shared(t);
  const first = await read("/v1/activity");
  assert.equal(first.response.headers.get("Cache-Control"), "public, max-age=15");
  assert.deepEqual([first.body.players, first.body.matches], [0, 0]);
  assert.equal(first.statements, 1);
  assert.equal((await read("/v1/activity")).statements, 0);
  advance(15000);
  assert.equal((await read("/v1/activity")).statements, 1);
});

test("without an edge cache every request reads the database", async (t) => {
  const e = await environment(t);
  rated(e, "First#1", 1600);
  const names = async () => (await (await worker.fetch(request("/v1/leaderboard"), e)).json()).players.map((p) => p.battletag);
  assert.deepEqual(await names(), ["First#1"]);
  rated(e, "Second#2", 1700);
  assert.deepEqual(await names(), ["Second#2", "First#1"]);
});
