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

test("a day's export is read once per revision and never served after a write", async (t) => {
  const store = edgeCache(t), e = await environment(t);
  e.db.exec(`INSERT INTO matches(id,map_version,map_name,ranked) VALUES('w1','1.59a','Survival Chaos Reborn',1);
    INSERT INTO w3c_imports(w3c_id,match_id,number,started_at,ended_at,imported_at)
      VALUES('00000000000000000000abcd','w1',1,'2026-11-01T09:00:00.000Z','2026-11-01T10:00:00.000Z',0);`);
  const day = async () => (await (await worker.fetch(request("/exports/daily/2026-11-01.json"), e)).json()).matches.map((m) => m.game_number);
  assert.deepEqual(await day(), [1]);
  assert.equal(store.size, 1);
  // Served from the cache: a change no trigger counts waits for the cache to expire...
  e.db.exec("UPDATE ranked_maps SET name=name||' (old)' WHERE name='Survival Chaos Reborn'");
  assert.deepEqual(await day(), [1]);
  assert.equal(store.size, 1);
  e.db.exec("UPDATE ranked_maps SET name='Survival Chaos Reborn' WHERE name='Survival Chaos Reborn (old)'");
  // ...while a counted write moves the revision and the next read sees it.
  e.db.exec(`INSERT INTO matches(id,map_version,map_name,ranked) VALUES('w2','1.59a','Survival Chaos Reborn',1);
    INSERT INTO w3c_imports(w3c_id,match_id,number,started_at,ended_at,imported_at)
      VALUES('00000000000000000000abce','w2',2,'2026-11-01T11:00:00.000Z','2026-11-01T12:00:00.000Z',0);`);
  assert.deepEqual((await day()).sort(), [1, 2]);
  assert.equal(store.size, 2);
});
