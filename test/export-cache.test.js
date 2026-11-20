import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
import { environment, request } from "./helpers.js";

// The edge cache as the runtime gives it: responses by URL.
function edgeCache(t) {
  const store = new Map(), previous = globalThis.caches;
  globalThis.caches = { default: {
    match: async (key) => store.get(key.url)?.clone(),
    put: async (key, response) => { store.set(key.url, response); },
  } };
  t.after(() => { globalThis.caches = previous; });
  return store;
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

test("an older day's export is kept for ten minutes and read again by a request that names a revision", async (t) => {
  edgeCache(t);
  const e = await environment(t), clock = Date.now, path = "/exports/daily/2026-11-01.json";
  let now = clock(), statements = 0;
  Date.now = () => now;
  t.after(() => { Date.now = clock; });
  const prepare = e.DB.prepare;
  e.DB.prepare = (sql) => { statements++; return prepare(sql); };
  game(e, "2026-11-01", 1);
  assert.deepEqual(await numbers(e, path), [1]);
  game(e, "2026-11-01", 2);
  statements = 0;
  const kept = await worker.fetch(request(path), e), etag = kept.headers.get("ETag");
  assert.deepEqual((await kept.json()).matches.map((m) => m.game_number), [1]);
  assert.equal(statements, 0, "the kept document asks the database nothing, not even to settle ratings");
  const unchanged = await worker.fetch(new Request("https://w3battle.net" + path, { headers: { "If-None-Match": etag } }), e);
  assert.equal(unchanged.status, 304);
  assert.equal(statements, 0);
  now += 600000;
  assert.deepEqual(await numbers(e, path), [1, 2]);
  // Moderators' and admins' pages name the revision and get the day as it is now...
  game(e, "2026-11-01", 3);
  assert.deepEqual(await numbers(e, path), [1, 2]);
  assert.deepEqual(await numbers(e, path + "?revision=7"), [1, 2, 3]);
  // ...and their answer replaces the kept document, so the correction they made shows to everyone.
  statements = 0;
  assert.deepEqual(await numbers(e, path), [1, 2, 3]);
  assert.equal(statements, 0);
});
