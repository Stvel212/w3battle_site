import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
import { environment, request } from "./helpers.js";

// The edge cache as the runtime gives it: responses by URL. Its size here is the documents kept.
function edgeCache(t) {
  const store = new Map(), previous = globalThis.caches;
  globalThis.caches = { default: {
    match: async (key) => store.get(key.url)?.clone(),
    put: async (key, response) => { store.set(key.url, response); },
    delete: async (key) => store.delete(key.url),
  } };
  t.after(() => { globalThis.caches = previous; });
  return { get size() { return [...store.keys()].filter((url) => url.includes("/shared-answers/exports/")).length; } };
}
// A W3Champions game of the given day, by its number.
const game = (e, day, number) => e.db.exec(`INSERT INTO matches(id,map_version,map_name,ranked) VALUES('w${number}','1.59a','Survival Chaos Reborn',1);
  INSERT INTO w3c_imports(w3c_id,match_id,number,started_at,ended_at,imported_at)
    VALUES('00000000000000000000abc${number}','w${number}',${number},'${day}T09:00:00.000Z','${day}T10:00:00.000Z',0);`);
const numbers = async (e, path) => (await (await worker.fetch(request(path), e)).json()).matches.map((m) => m.game_number).sort();
const utcDay = (ms) => new Date(ms).toISOString().slice(0, 10);

test("the export of today or yesterday is read once per revision and never served after a write", async (t) => {
  const store = edgeCache(t), e = await environment(t), clock = Date.now, now = clock();
  // One moment for the whole test: read twice, the clock could pass midnight between the readings.
  Date.now = () => now;
  t.after(() => { Date.now = clock; });
  for (const day of [utcDay(now), utcDay(now - 86400000)]) {
    const path = `/exports/daily/${day}.json`, before = store.size, first = day === utcDay(now) ? 1 : 3;
    game(e, day, first);
    assert.deepEqual(await numbers(e, path), [first]);
    assert.equal(store.size, before + 1);
    // Served from the cache: a change no trigger counts waits for the cache to expire...
    e.db.exec("UPDATE ranked_maps SET name=name||' (old)' WHERE name='Survival Chaos Reborn'");
    assert.deepEqual(await numbers(e, path), [first]);
    assert.equal(store.size, before + 1);
    e.db.exec("UPDATE ranked_maps SET name='Survival Chaos Reborn' WHERE name='Survival Chaos Reborn (old)'");
    // ...while a counted write moves the revision and the next read sees it.
    game(e, day, first + 1);
    assert.deepEqual(await numbers(e, path), [first, first + 1]);
    assert.equal(store.size, before + 2);
  }
});

test("who asks after a write does not wait for, or get, the answer of a read begun before it", async (t) => {
  edgeCache(t);
  const e = await environment(t), path = "/exports/daily/2026-11-01.json", prepare = e.DB.prepare;
  let end, reads = 0;
  const held = new Promise((done) => { end = done; });
  e.DB.prepare = (sql) => {
    const statement = prepare(sql);
    return !/selected AS/.test(sql) || reads++ ? statement : { bind: (...values) => ({ all: async () => {
      const read = await statement.bind(...values).all();
      await held;
      return read;
    } }) };
  };
  game(e, "2026-11-01", 1);
  const before = numbers(e, path);
  while (!reads) await new Promise((done) => setImmediate(done));
  game(e, "2026-11-01", 2);
  assert.deepEqual(await numbers(e, path), [1, 2]);
  end();
  assert.deepEqual(await before, [1]);
});

test("without a bucket to keep them in, an older day's export follows the revision like the newest", async (t) => {
  edgeCache(t);
  const e = await environment(t), path = "/exports/daily/2026-11-01.json";
  game(e, "2026-11-01", 1);
  assert.deepEqual(await numbers(e, path), [1]);
  game(e, "2026-11-01", 2);
  assert.deepEqual(await numbers(e, path), [1, 2]);
});

test("the site's view of a day is kept at the edge by revision, made from the one read of the day", async (t) => {
  const store = edgeCache(t), e = await environment(t), clock = Date.now, now = clock(), day = utcDay(now);
  Date.now = () => now;
  t.after(() => { Date.now = clock; });
  let dayReads = 0;
  const prepare = e.DB.prepare;
  e.DB.prepare = (sql) => { if (/selected AS/.test(sql)) dayReads++; return prepare(sql); };
  game(e, day, 1);
  const view = async () => (await worker.fetch(request(`/exports/daily/${day}.json?view=site`), e)).json();
  assert.equal((await view()).view, "site");
  assert.equal(store.size, 2, "the whole document and its view");
  assert.deepEqual(await numbers(e, `/exports/daily/${day}.json`), [1]);
  await view();
  assert.equal(dayReads, 1);
  game(e, day, 2);
  assert.deepEqual((await view()).matches.map((m) => m.game_number).sort(), [1, 2]);
  assert.equal(dayReads, 2);
});
