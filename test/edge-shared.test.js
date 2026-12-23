import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
import { shared as here } from "../src/edge-cache.js";
import { environment, request } from "./helpers.js";
// Another instance of the worker in the same data centre: a memory of its own, the same edge.
const { shared: there } = await import("../src/edge-cache.js?another-instance");

// The edge cache as the runtime gives it: responses by URL.
function edge(t) {
  const store = new Map(), previous = globalThis.caches;
  globalThis.caches = { default: {
    match: async (key) => store.get(key.url)?.clone(),
    put: async (key, response) => { store.set(key.url, response); },
    delete: async (key) => store.delete(key.url),
  } };
  t.after(() => { globalThis.caches = previous; });
  return store;
}
// With it a clock the test moves, and a count of the statements the database is asked to run.
async function shared(t) {
  const store = edge(t), clock = Date.now;
  // Before the first season: from 1 December the site checks for a new season on a request, a read these tests do not count.
  let now = Date.UTC(2026, 10, 28, 12);
  Date.now = () => now;
  t.after(() => { Date.now = clock; });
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
  // One page reads; the others, asked for at the same moment, wait for what it reads.
  assert.equal(ranking, 1);
  await Promise.all([1, 2, 3].map((page) => read("/v1/leaderboard?limit=100&page=" + page)));
  assert.equal(ranking, 1);
});

// What the ladder and the match history ask for, alike for every visitor, with the statement that reads it.
const today = new Date(Date.UTC(2026, 10, 28)).toISOString().slice(0, 10), heavy = [
  ["/v1/leaderboard?limit=100&page=1", /RANK\(\) OVER/],
  ["/season/standings?game=survival-chaos&season=0", /settled AS \(/],
  ["/exports/daily/index.json", /days AS \(/],
  [`/exports/daily/${today}.json?view=site`, /selected AS \(/],
];

// Each visitor of a moment made all of these reads: with eight of them the database refused the
// whole site for seconds, and every page got 503 (24 December 2026).
test("eight visitors at one moment share one read of everything that is alike for all", async (t) => {
  const { e, read } = await shared(t), prepare = e.DB.prepare, asked = [];
  rated(e, "First#1", 1600);
  e.DB.prepare = (sql) => { asked.push(sql); return prepare(sql); };
  const visit = () => Promise.all(heavy.map(([path]) => read(path)));
  const visits = await Promise.all(Array.from({ length: 8 }, visit));
  for (const answers of visits) {
    assert.deepEqual(answers.map((a) => a.response.status), [200, 200, 200, 200]);
    assert.deepEqual(answers.map((a) => a.body), visits[0].map((a) => a.body));
  }
  for (const [path, statement] of heavy)
    assert.equal(asked.filter((sql) => statement.test(sql)).length, 1, path);
  // All four settle the ratings first: at one revision one search for an unrated match does for everybody.
  assert.equal(asked.filter((sql) => /NOT EXISTS\(SELECT 1 FROM mmr_settlements/.test(sql)).length, 1);
});

test("a read is finished for the others even if its own visitor leaves", async (t) => {
  const { e } = await shared(t);
  await worker.fetch(request("/v1/summary"), e);
  for (const [path] of heavy) {
    const finished = [];
    assert.equal((await worker.fetch(request(path), e, { waitUntil: (work) => finished.push(work) })).status, 200);
    assert.ok(finished.length > 0, path);
  }
});

const pause = (ms) => new Promise((done) => setTimeout(done, ms));
// A read that ends when the test lets it.
function held(answer) {
  let end;
  const until = new Promise((done) => { end = done; });
  const read = async () => { read.count++; await until; return answer(read.count); };
  read.count = 0;
  return { read, end };
}

test("who comes during a read waits for its answer, in the reader's instance of the worker and in another", async (t) => {
  edge(t);
  const { read, end } = held(() => "answer");
  const first = here("/table", 15, read);
  await pause(5);
  const others = [here("/table", 15, read), there("/table", 15, read), there("/table", 15, read)];
  // Another table is nobody's to wait for.
  assert.equal(await there("/other", 15, async () => "at once"), "at once");
  await pause(60);
  end();
  assert.deepEqual(await Promise.all([first, ...others]), ["answer", "answer", "answer", "answer"]);
  assert.equal(read.count, 1);
});

test("a read that failed is the error of its own visitor: the others read again, once in an instance", async (t) => {
  edge(t);
  const { read, end } = held((count) => { if (count === 1) throw new Error("D1 DB is overloaded"); return "answer"; });
  const first = here("/table", 15, read);
  await pause(5);
  const others = [here("/table", 15, read), here("/table", 15, read), there("/table", 15, read), there("/table", 15, read)];
  end();
  await assert.rejects(first, /overloaded/);
  assert.deepEqual(await Promise.all(others), ["answer", "answer", "answer", "answer"]);
  assert.ok(read.count <= 3, "the failed read and one in each instance: " + read.count);
});

test("the mark of a finished read does not hold up the next one, however short the answer is kept", async (t) => {
  edge(t);
  t.mock.timers.enable({ apis: ["Date"], now: Date.UTC(2026, 10, 28, 12) });
  let reads = 0;
  const began = performance.now(), ask = (instance) => instance("/table", 2, async () => "answer " + ++reads);
  assert.equal(await ask(here), "answer 1");
  t.mock.timers.tick(1999);
  assert.equal(await ask(there), "answer 1");
  t.mock.timers.tick(1);
  assert.equal(await ask(there), "answer 2");
  assert.equal(await ask(here), "answer 2");
  assert.ok(performance.now() - began < 1000, "nobody waited");
});

test("a reader that is gone without a word holds the others up for ten seconds and no longer", async (t) => {
  edge(t);
  t.mock.timers.enable({ apis: ["setTimeout", "Date"], now: Date.UTC(2026, 10, 28, 12) });
  const pass = async (ms) => {
    for (let gone = 0; gone < ms; gone += 50) {
      t.mock.timers.tick(50);
      await new Promise((done) => setImmediate(done));
    }
  };
  here("/table", 15, () => new Promise(() => {}));
  await pass(50);
  const got = [];
  for (const ask of [here, here, there, there]) ask("/table", 15, async () => "own").then((body) => got.push(body));
  await pass(9000);
  assert.deepEqual(got, []);
  await pass(2000);
  assert.deepEqual(got, ["own", "own", "own", "own"]);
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
