import test from "node:test";
import assert from "node:assert/strict";
import { gunzipSync } from "node:zlib";
import { backupDatabase } from "../src/backups.js";
import { environment } from "./helpers.js";

function bucket(keys = []) {
  const store = new Map(keys.map((k) => [k, new ArrayBuffer(0)]));
  return { store,
    head: async (key) => store.has(key) ? {} : null,
    put: async (key, body) => { store.set(key, body); },
    list: async ({ prefix }) => ({ objects: [...store.keys()].filter((k) => k.startsWith(prefix)).map((key) => ({ key })) }),
    delete: async (keys) => keys.forEach((k) => store.delete(k)) };
}

test("the database is copied once a day, without sessions, and three months are kept", async (t) => {
  const e = await environment(t), now = Date.parse("2026-11-02T00:00:05Z");
  e.db.exec(`INSERT INTO players(id,battletag) VALUES('a','One#1'),('b','Two#2');
    INSERT INTO web_users(id,battletag,created_at,seen_at) VALUES('1','One#1',0,0);
    INSERT INTO web_sessions VALUES('hash','1',9999999999999);`);
  const b = bucket(["backups/d1/2026-08-03.ndjson.gz", "backups/d1/2026-08-05.ndjson.gz", "replays/x/y.w3g"]);
  await backupDatabase(e.DB, b, now);
  const rows = gunzipSync(Buffer.from(b.store.get("backups/d1/2026-11-02.ndjson.gz"))).toString().trim().split("\n").map((l) => JSON.parse(l));
  assert.deepEqual(rows.filter((r) => r.table === "players").map((r) => r.row.battletag), ["One#1", "Two#2"]);
  assert.equal(rows.some((r) => r.table === "web_sessions"), false);
  assert.ok(rows.some((r) => r.table === "web_users"));
  assert.deepEqual([...b.store.keys()].sort(), ["backups/d1/2026-08-05.ndjson.gz", "backups/d1/2026-11-02.ndjson.gz", "replays/x/y.w3g"]);
  const put = b.put;
  b.put = async () => assert.fail("a second copy the same day");
  await backupDatabase(e.DB, b, now + 3600000);
  b.put = put;
});
