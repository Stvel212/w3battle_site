import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
import { environment, request } from "./helpers.js";

// The edge cache as the runtime gives it (responses by URL), a clock the test moves,
// and a count of the statements the database is asked to run.
async function shared(t) {
  const store = new Map(), previous = globalThis.caches, clock = Date.now;
  // Before the first season: from 1 December the site checks for a new season on a request, a read these tests do not count.
  let now = Date.UTC(2026, 10, 28, 12);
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
  // Every page and region of the rating is cut from the one kept read; the other rating is another read.
  assert.equal((await read("/v1/leaderboard?page=1&limit=100&unknown=1")).statements, 0);
  const second = await read("/v1/leaderboard?limit=1&page=2");
  assert.equal(second.statements, 0);
  assert.deepEqual(second.body.pagination, { page: 1, limit: 1, total: 1, total_pages: 1 });
  assert.equal((await read("/v1/leaderboard?region=unknown")).statements, 0);
  assert.ok((await read("/v1/leaderboard?limit=100&page=1&pool=w3c")).statements > 0);
  advance(15000);
  const later = await read("/v1/leaderboard?limit=100&page=1");
  assert.ok(later.statements > 0);
  assert.deepEqual(later.body.players.map((p) => p.battletag), ["Second#2", "First#1"]);
});

test("a ladder request that cannot be answered is refused before any read", async (t) => {
  const { read, store } = await shared(t);
  for (const path of ["/v1/leaderboard?region=moon", "/v1/leaderboard?page=0", "/v1/leaderboard?pool=other"]) {
    const refused = await read(path);
    assert.equal(refused.response.status, 400);
    assert.equal(refused.statements, 0);
  }
  assert.equal(store.size, 0);
});

test("one look at the ladder, every page of it, is one read of the ranking", async (t) => {
  const { e, read } = await shared(t);
  for (let i = 0; i < 250; i++) rated(e, "Player" + i + "#" + (1000 + i), 1500 + i);
  let ranking = 0;
  const prepare = e.DB.prepare;
  e.DB.prepare = (sql) => { if (/RANK\(\) OVER/.test(sql)) ranking++; return prepare(sql); };
  const pages = await Promise.all([1, 2, 3].map((page) => read("/v1/leaderboard?limit=100&page=" + page)));
  assert.deepEqual(pages.map((p) => p.body.players.length), [100, 100, 50]);
  assert.deepEqual(pages[0].body.pagination, { page: 1, limit: 100, total: 250, total_pages: 3 });
  assert.equal(pages[2].body.players.at(-1).rank, 250);
  assert.equal(pages[1].body.players[0].rank, 101);
  // The first page reads; the others, asked for at the same moment, may each read once, and from then on none does.
  const before = ranking;
  await Promise.all([1, 2, 3].map((page) => read("/v1/leaderboard?limit=100&page=" + page)));
  assert.equal(ranking, before);
  assert.ok(before <= 3);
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

test("the season's table is read once a minute for the visitors of a data centre", async (t) => {
  const { read, advance } = await shared(t), path = "/season/standings?game=survival-chaos&year=2026&quarter=4";
  const first = await read(path);
  assert.equal(first.response.status, 200);
  assert.ok(first.statements > 0);
  assert.deepEqual(first.body.players, []);
  const again = await read(path);
  assert.equal(again.statements, 0);
  assert.equal(again.body.computedAt, first.body.computedAt);
  assert.ok((await read(path + "&pool=w3c")).statements > 0, "the other rating has a table of its own");
  assert.equal((await read("/season/standings?game=survival-chaos&year=1999&quarter=4")).response.status, 400);
  advance(60000);
  assert.ok((await read(path)).statements > 0);
});
