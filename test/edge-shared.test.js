import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
import { shared as here } from "../src/edge-cache.js";
import { edgeCache as edge, environment, request } from "./helpers.js";
const pause = (ms) => new Promise((done) => setTimeout(done, ms));
// Timers and the clock in the test's hands: `pass` lets the time go by.
function slowly(t) {
  t.mock.timers.enable({ apis: ["setTimeout", "Date"], now: Date.UTC(2026, 10, 28, 12) });
  return async (ms, step = 1) => {
    for (let gone = 0; gone < ms; gone += step) {
      t.mock.timers.tick(step);
      await new Promise((done) => setImmediate(done));
    }
  };
}
// Other instances of the worker in the same data centre: a memory of their own, the same edge.
const instance = async (name) => (await import("../src/edge-cache.js?" + name)).shared;
const there = await instance("another-instance");

// An edge cache, a clock the test moves, and a count of the statements the database is asked to run.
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
  ["/season/standings?game=survival-chaos&season=0", /eligible AS MATERIALIZED/],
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

test("live host snapshots never use shared answers or queue a cache write", async (t) => {
  const { e, store } = await shared(t), finished = [];
  for (const path of ["/v1/bots", "/v1/bots?source=host"]) {
    const response = await worker.fetch(request(path), e, { waitUntil: (work) => finished.push(work) });
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("Cache-Control"), "no-store");
    assert.equal((await response.json()).source, "host");
  }
  assert.equal(finished.length, 0);
  assert.equal(store.size, 0);
});

test("every shared read is finished and kept for the others even if its own visitor leaves", async (t) => {
  const { e, store } = await shared(t);
  // The home page's numbers and the favourite races are prepared by the minute's sweep.
  e.REPLAYS = { get: async (key) => /home-facts|favourite-races/.test(key) ? new Response("{}") : null };
  const paths = [...heavy.map(([path]) => path), `/exports/daily/${today}.json`, "/v1/activity", "/v1/home-facts", "/v1/favourite-races", "/community/tree", "/community/tree-summary"];
  for (const path of paths) {
    store.clear();
    // A write, so that the search for an unrated match is one of the reads.
    e.db.exec("UPDATE export_revision SET revision=revision+1 WHERE id=1");
    const finished = [];
    assert.equal((await worker.fetch(request(path), e, { waitUntil: (work) => finished.push(work) })).status, 200, path);
    await Promise.all(finished);
    const answers = [...store.keys()].filter((url) => url.includes("/shared-answers/"));
    assert.ok(answers.length > 0, path);
    assert.equal(finished.length, answers.length, path + ": " + answers.join(" "));
  }
});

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
  const ended = performance.now();
  end();
  await assert.rejects(first, /overloaded/);
  assert.deepEqual(await Promise.all(others), ["answer", "answer", "answer", "answer"]);
  assert.ok(performance.now() - ended < 5000, "they do not wait for the failed one's mark to go out");
  assert.ok(read.count <= 3, "the failed read and one in each instance: " + read.count);
});

// Eight instances asked while the first mark is still on its way to the edge: nobody sees another's.
const eight = await Promise.all(Array.from({ length: 8 }, (_, i) => instance("instance-" + i)));
// A mark of another instance, whose reader will never be done.
const foreign = () => new Response("", { headers: { "X-Read-At": String(Date.now()), "X-Reader": "another" } });
const lost = (name) => caches.default.put(new Request("https://w3battle.net/shared-reads" + name), foreign());

test("of the instances that begin at one moment one makes the heavy read, the one whose mark stands", async (t) => {
  edge(t, { look: 5, keep: 25 });
  const pass = slowly(t), got = [];
  let begun = 0, heavy = 0;
  const read = async (alone) => { begun++; await alone(); heavy++; await pause(40); return "answer " + heavy; };
  // Further apart than a look takes, so the first of them has its look before the next one's mark is there.
  eight.forEach(async (ask, i) => { await pause(i * 8); got.push(await ask("/table", 15, read)); });
  await pass(500);
  assert.ok(begun > 2, "several did begin: " + begun);
  assert.equal(heavy, 1);
  assert.deepEqual(got, Array(8).fill("answer 1"));
});

test("two as far apart as they can be without seeing each other's mark make one heavy read", async (t) => {
  const store = edge(t, { keep: 25 }), pass = slowly(t);
  // A look may tell what was there when it began.
  caches.default.match = async (key) => { const entry = store.get(key.url)?.clone(); await pause(8); return entry; };
  let heavy = 0;
  const read = async (alone) => { await alone(); heavy++; await pause(40); return "answer"; };
  eight[0]("/table", 15, read);
  await pass(30);
  eight[1]("/table", 15, read);
  await pass(500);
  assert.equal(heavy, 1);
});

test("who comes to its heavy statement when another has answered takes that answer", async (t) => {
  edge(t, { look: 5, keep: 25 });
  const pass = slowly(t), got = [];
  let heavy = 0;
  const read = (light) => async (alone) => { await pause(light); await alone(); const n = ++heavy; await pause(40); return "answer " + n; };
  // Both begin. The second one's mark is on top, and it is gone again when the first has settled the ratings.
  for (const [i, light] of [400, 20].entries()) {
    eight[i]("/table", 15, read(light)).then((body) => got.push(body));
    await pass(5);
  }
  await pass(700);
  assert.deepEqual(got, ["answer 1", "answer 1"]);
});

test("an edge slow to take a mark holds a heavy read up for half a second at most", async (t) => {
  const store = edge(t, { look: 5 }), { put } = caches.default, pass = slowly(t);
  for (const [name, way] of [["/slow", () => pause(400)], ["/slower", () => pause(3000)], ["/never", () => new Promise(() => {})]]) {
    const began = Date.now(), at = [];
    caches.default.put = async (key, response) => { await way(); await put(key, response); };
    here(name, 15, async (alone) => { await alone(); at.push(Date.now() - began); return "own"; }, { waitUntil() {} })
      .then((body) => at.push(body));
    await pass(100);
    // Who has no mark there after half a second gives way to nobody: its own would come later and stand for no read.
    store.set("https://w3battle.net/shared-reads" + name, foreign());
    await pass(900);
    assert.ok(at[0] <= 520, name + " after " + at[0] + " ms");
    assert.equal(at[1], "own");
  }
});

test("a read that is alone at once waits for nobody", async (t) => {
  edge(t, { look: 5, keep: 25 });
  const pass = slowly(t), began = Date.now(), at = [];
  here("/table", 15, async (alone) => {
    await pause(80);
    at.push(Date.now() - began);
    await alone();
    at.push(Date.now() - began);
    return "answer";
  });
  await pass(200);
  // The settling before it is longer than a mark's way: what is left is one look at the edge.
  assert.deepEqual(at, [90, 95]);
});

test("a visitor has the answer when it is read, and who comes before it is kept waits for it", async (t) => {
  edge(t, { look: 5, keep: 25 });
  const { put } = caches.default, pass = slowly(t), began = Date.now(), got = [], after = [];
  // An answer is longer than a mark and takes longer to keep.
  caches.default.put = async (key, response) => {
    if (key.url.includes("/shared-answers/")) await pause(60);
    await put(key, response);
  };
  let reads = 0;
  const read = async () => { reads++; await pause(40); return "answer"; };
  const visit = (ask) => ask("/table", 15, read, { waitUntil: (work) => after.push(work) })
    .then((body) => got.push([body, Date.now() - began]));
  visit(here);
  await pass(52);
  // Two looks at the edge, for the answer and for a mark, and the read itself.
  assert.deepEqual(got, [["answer", 50]]);
  visit(here);
  visit(there);
  await pass(200);
  assert.deepEqual(got.map(([body]) => body), ["answer", "answer", "answer"]);
  assert.equal(reads, 1);
  await Promise.all(after);
});

test("the answer is kept and the mark gone when the work given to waitUntil ends, or the call itself without it", async (t) => {
  const store = edge(t, { keep: 20 }), work = [], left = ["https://w3battle.net/shared-answers/table"];
  await here("/table", 15, async () => "answer", { waitUntil: (promise) => work.push(promise) });
  await Promise.all(work);
  assert.deepEqual([...store.keys()], left);
  store.clear();
  await there("/table", 15, async () => "answer");
  assert.deepEqual([...store.keys()], left);
});

test("a read refused before its mark is at the edge leaves none there", async (t) => {
  const store = edge(t, { look: 5, keep: 25 }), pass = slowly(t);
  here("/table", 15, async () => { throw new Error("D1 DB is overloaded"); }).catch(() => {});
  await pass(200);
  assert.deepEqual([...store.keys()], []);
});

test("a read that fails while another instance makes it does not take that one's mark away", async (t) => {
  edge(t, { look: 5, keep: 25 });
  const pass = slowly(t), got = [];
  let heavy = 0;
  const read = async (alone) => { await alone(); heavy++; await pause(150); return "answer"; };
  const fails = async () => { await pause(60); throw new Error("D1 DB is overloaded"); };
  eight[0]("/table", 15, fails).catch((error) => got.push(error.message));
  await pass(5);
  eight[1]("/table", 15, read).then((body) => got.push(body));
  await pass(120);
  assert.deepEqual(got, ["D1 DB is overloaded"]);
  eight[2]("/table", 15, read).then((body) => got.push(body));
  await pass(400);
  assert.deepEqual(got, ["D1 DB is overloaded", "answer", "answer"]);
  assert.equal(heavy, 1);
});

test("when the one who reads fails, one of those who gave way to it reads", async (t) => {
  edge(t, { look: 5, keep: 25 });
  const pass = slowly(t), got = [];
  let heavy = 0;
  const read = async (alone) => {
    await alone();
    if (++heavy === 1) throw new Error("D1 DB is overloaded");
    await pause(40);
    return "answer";
  };
  for (const ask of eight) ask("/table", 15, read).then((body) => got.push(body), (error) => got.push(error.message));
  await pass(1000);
  assert.deepEqual(got, ["D1 DB is overloaded", ...Array(7).fill("answer")]);
  assert.equal(heavy, 2);
});

test("who finds the mark gone looks for the answer before reading", async (t) => {
  const store = edge(t), pass = slowly(t);
  // A look at the mark that begins during the read may take long: by its end the answer is there and the mark is not.
  const slow = (key) => key.url.includes("/shared-reads/") && !store.has(key.url.replace("/shared-reads/", "/shared-answers/"));
  caches.default.match = async (key) => { await pause(slow(key) ? 100 : 1); return store.get(key.url)?.clone(); };
  for (const [name, lasts, later] of [["/short", 50, []], ["/long", 300, eight.slice(2, 6)]]) {
    const got = [];
    let heavy = 0;
    const read = async (alone) => { await alone(); const n = ++heavy; await pause(lasts); return "answer " + n; };
    // Two begin at one moment and one of them gives way; who comes later finds the other's mark.
    eight.slice(0, 2).forEach((ask) => ask(name, 15, read).then((body) => got.push(body)));
    await pass(150);
    for (const ask of later) { ask(name, 15, read).then((body) => got.push(body)); await pass(20); }
    await pass(1500);
    assert.deepEqual(got, Array(2 + later.length).fill("answer 1"), name);
    assert.equal(heavy, 1, name);
  }
});

test("an answer the edge did not keep holds nobody up, and an edge that fails costs a read, not the answer", async (t) => {
  edge(t, { look: 5, keep: 25 });
  const { put, match } = caches.default, pass = slowly(t), lost = new Error("Network connection lost."), fail = async () => { throw lost; };
  let reads = 0;
  const read = async (alone) => { await alone(); const n = ++reads; await pause(40); return "answer " + n; };
  const visit = async (ask) => {
    let got;
    ask("/table", 15, read).then((body) => { got = body; }, (error) => { got = error.message; });
    await pass(200);
    return got;
  };
  caches.default.put = (key, response) => key.url.includes("/shared-answers/") ? pause(25) : put(key, response);
  assert.equal(await visit(here), "answer 1");
  assert.equal(await visit(there), "answer 2");
  caches.default.put = fail;
  assert.equal(await visit(here), "answer 3");
  caches.default.put = put;
  assert.equal(await visit(there), "answer 4");
  // That one is kept, and breaks off on its way from the edge.
  const broken = () => new ReadableStream({ pull: (body) => body.error(lost) });
  caches.default.match = async (key) => { const entry = await match(key); return entry && new Response(broken(), entry); };
  assert.equal(await visit(here), "answer 5");
  // A mark that cannot be taken away is not the visitor's error either.
  caches.default.match = async (key) => key.url.includes("/shared-reads/") ? match(key) : undefined;
  caches.default.delete = fail;
  assert.equal(await visit(there), "answer 6");
  caches.default.match = fail;
  assert.equal(await visit(here), "answer 7");
});

test("who gives up on the reader of its own instance looks first whether another has answered", async (t) => {
  edge(t);
  const pass = slowly(t), got = [];
  let reads = 0;
  here("/table", 15, async () => { await pause(100); throw new Error("D1 DB is overloaded"); }).catch(() => {});
  await pass(50);
  here("/table", 15, async () => { reads++; return "own"; }).then((body) => got.push(body));
  await pass(50);
  // Another reader before that visitor has looked again, and this one is never done.
  here("/table", 15, () => new Promise(() => {}));
  await pass(5000, 50);
  caches.default.put(new Request("https://w3battle.net/shared-answers/table"),
    new Response("theirs", { headers: { "X-Read-At": String(Date.now()) } }));
  await pass(5200, 50);
  assert.deepEqual(got, ["theirs"]);
  assert.equal(reads, 0);
});

test("nobody waits longer than ten seconds, though one lost reader follows another", async (t) => {
  // By the clock: a look at a slow edge is a part of the waiting too.
  edge(t, { look: 40, keep: 40 });
  const pass = slowly(t), began = Date.now(), at = [];
  const own = async () => { at.push(Date.now() - began); return "own"; };
  lost("/table"); lost("/view"); lost("/day");
  await pass(60, 20);
  here("/table", 15, own);
  // An answer made from another one: the ten seconds are the visitor's, not each answer's.
  const ctx = { waitUntil() {} };
  there("/view", 15, () => there("/day", 15, own, ctx), ctx);
  for (let gone = 0; gone < 12000; gone += 3000) {
    lost("/table"); lost("/view"); lost("/day");
    await pass(3000, 20);
  }
  assert.equal(at.length, 2);
  for (const ms of at) assert.ok(ms > 10000 && ms < 10600, "after " + ms + " ms");
});

test("who has waited ten seconds gives way to nobody any more", async (t) => {
  edge(t, { look: 5, keep: 25 });
  const { put } = caches.default, pass = slowly(t), began = Date.now(), at = [];
  // Whenever this instance leaves its mark, another lost reader's comes on top of it.
  caches.default.put = async (key, response) => put(key, key.url.includes("/shared-reads/") ? foreign() : response);
  here("/table", 15, async (alone) => { await alone(); at.push(Date.now() - began); return "own"; });
  await pass(12000, 5);
  assert.equal(at.length, 1);
  assert.ok(at[0] >= 10000 && at[0] < 10300, "after " + at[0] + " ms");
});

test("the mark of a finished read does not hold up the next one, however short the answer is kept", async (t) => {
  edge(t);
  const pass = slowly(t), got = [];
  let reads = 0;
  const visit = async (ask, ms) => {
    ask("/table", 2, async () => "answer " + ++reads).then((body) => got.push(body));
    await pass(ms);
  };
  await visit(here, 1900);
  await visit(there, 200);
  await visit(there, 5);
  await visit(here, 5);
  assert.deepEqual(got, ["answer 1", "answer 1", "answer 2", "answer 2"]);
});

test("a reader that is gone without a word holds the others up for ten seconds and no longer", async (t) => {
  edge(t);
  const pass = slowly(t);
  here("/table", 15, () => new Promise(() => {}));
  await pass(50);
  const got = [];
  for (const ask of [here, here, there, there]) ask("/table", 15, async () => "own").then((body) => got.push(body));
  // These two are not waited for by anybody while they could be.
  here("/other", 60, () => new Promise(() => {}));
  there("/another", 60, () => new Promise(() => {}));
  await pass(9000, 50);
  assert.deepEqual(got, []);
  await pass(2000, 50);
  assert.deepEqual(got, ["own", "own", "own", "own"]);
  here("/other", 60, async () => "at once").then((body) => got.push(body));
  here("/another", 60, async () => "at once").then((body) => got.push(body));
  await pass(5);
  assert.deepEqual(got.slice(4), ["at once", "at once"], "who comes when they are given up waits for nobody");
});

test("each heavy read gives way when another instance has it", async (t) => {
  const { e, read } = await shared(t), { put } = caches.default, prepare = e.DB.prepare, asked = [];
  e.DB.prepare = (sql) => { asked.push(sql); return prepare(sql); };
  // The other instance leaves its mark on top of this one's, and its answer a little later.
  caches.default.put = async (key, response) => {
    await put(key, response);
    if (!key.url.includes("/shared-reads/")) return;
    const headers = { ...Object.fromEntries(response.headers), "X-Reader": "another" };
    await put(key, new Response("", { headers }));
    setTimeout(() => put(new Request(key.url.replace("/shared-reads/", "/shared-answers/")), new Response("[]", { headers })), 40);
  };
  for (const [path, statement] of heavy) {
    const { response, body } = await read(path);
    assert.equal(response.status, 200);
    assert.deepEqual(body.players ?? body, [], "the other's answer");
    assert.equal(asked.filter((sql) => statement.test(sql)).length, 0, path);
  }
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

test("the table of a season some days over is read once an hour, and until then once a minute", async (t) => {
  const { read, advance } = await shared(t), path = "/season/standings?game=survival-chaos&season=0";
  const over = Date.UTC(2026, 11, 1), now = Date.now();
  advance(over + 2 * 86400000 - now);
  await read(path), advance(60000);
  assert.ok((await read(path)).statements > 0, "its last games may still be waiting");
  advance(86400000);
  assert.ok((await read(path)).statements > 0);
  advance(59 * 60000);
  assert.equal((await read(path)).statements, 0);
  advance(60000);
  assert.ok((await read(path)).statements > 0, "a correction shows within the hour");
});
