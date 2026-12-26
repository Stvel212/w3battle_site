import test from "node:test";
import assert from "node:assert/strict";
import { gunzipSync } from "node:zlib";
import { Worker } from "node:worker_threads";
import { backupDatabase } from "../src/backups.js";
import worker, { w3cImportCron } from "../src/worker.js";
import { bucket, games, rebuilds } from "./backups-fixture.js";
import { environment } from "./helpers.js";

const HOUR = 3600000, midnight = Date.parse("2026-11-02T00:00:35Z");
const hook = "https://discord.com/api/webhooks/123456/" + "a".repeat(40);
const lines = (copy) => gunzipSync(copy).toString().trim().split("\n").map((line) => JSON.parse(line));
const keys = (store) => [...store.objects.keys()].sort();
const saved = (e) => JSON.parse(e.db.prepare("SELECT value FROM web_settings WHERE key='backup_run'").get().value);

// The site's database with a few people, an empty bucket and the statements asked for.
async function site(t, stored) {
  const e = await environment(t), sql = [], prepare = e.DB.prepare;
  e.db.exec(`INSERT INTO players(id,battletag) VALUES('a','One#1'),('b','Two#2');
    INSERT INTO web_users(id,battletag,created_at,seen_at) VALUES('1','One#1',0,0);
    INSERT INTO web_sessions VALUES('hash','1',9999999999999);`);
  e.REPLAYS = bucket(stored);
  e.DB.prepare = (text) => { sql.push(text); return prepare(text); };
  return Object.assign(e, { sql });
}
// What the log says while `work` runs.
async function logged(t, work) {
  const said = [], error = t.mock.method(console, "error", (...words) => said.push(words.join(" ")));
  try { await work(); } finally { error.mock.restore(); }
  return said;
}

test("the database is copied once a day, without sessions, and three months are kept", async (t) => {
  const e = await site(t, ["backups/d1/2026-08-03.ndjson.gz", "backups/d1/2026-08-05.ndjson.gz", "replays/x/y.w3g"]);
  await backupDatabase(e.DB, e, midnight);
  const rows = lines(e.REPLAYS.objects.get("backups/d1/2026-11-02.ndjson.gz"));
  assert.deepEqual(rows.filter((r) => r.table === "players").map((r) => r.row.battletag), ["One#1", "Two#2"]);
  assert.deepEqual(Object.keys(rows.find((r) => r.table === "players").row), e.db.prepare("PRAGMA table_info(players)").all().map((c) => c.name), "a row's own columns and nothing more");
  assert.equal(rows.some((r) => r.table === "web_sessions" || r.table === "web_oauth_states"), false);
  assert.ok(rows.some((r) => r.table === "web_users"));
  assert.deepEqual(keys(e.REPLAYS), ["backups/d1/2026-08-05.ndjson.gz", "backups/d1/2026-11-02.ndjson.gz", "replays/x/y.w3g"]);

  // The other hours of the day read the record of the copy and nothing more.
  e.sql.length = 0;
  for (let hour = 1; hour < 24; hour++) await backupDatabase(e.DB, { REPLAYS: {} }, midnight + hour * HOUR);
  assert.deepEqual([...new Set(e.sql)], ["SELECT value FROM web_settings WHERE game_id=? AND key=?"]);
  await backupDatabase(e.DB, e, midnight + 24 * HOUR);
  assert.ok(e.REPLAYS.objects.has("backups/d1/2026-11-03.ndjson.gz"), "the next day has its own");
});

test("a database many times larger than the memory is copied whole", async () => {
  const thread = new Worker(new URL("./backups-fixture.js", import.meta.url), { resourceLimits: { maxOldGenerationSizeMb: 40, maxYoungGenerationSizeMb: 8 } });
  // Over the limit the thread ends with ERR_WORKER_OUT_OF_MEMORY.
  const { copy, buffers, ahead, text, left, counts, run } = await new Promise((done, broke) => thread.once("message", done).once("error", broke).once("exit", (code) => broke(new Error("ended with " + code))));
  assert.ok(text > 100e6, "its text alone is more than twice the limit");
  assert.ok(copy.length > 2 * 5 * 1024 * 1024, "stored in several parts");
  assert.ok(buffers < 16 * 1024 * 1024, `no more than a part and a page or two in buffers: ${buffers}`);
  assert.ok(ahead < 2, `no more than a page is read while a part is on its way: ${ahead}`);
  assert.equal(left, 0);

  const found = {}, plain = gunzipSync(copy), seen = new Uint8Array(games + 1), long = [];
  for (let from = 0, to; (to = plain.indexOf(10, from)) >= 0; from = to + 1) {
    const { table, row } = JSON.parse(plain.toString("utf8", from, to));
    found[table] = (found[table] || 0) + 1;
    if (table === "made_rebuilds") long.push([row.id, row.payload.length]);
    if (table !== "made_games") continue;
    const i = Number(row.id.slice(5));
    seen[i]++;
    if (row.name !== `Игрок "${i}"` || row.rating !== i / 4 || row.note !== null || row.payload.length !== 420 || Number(row.payload.slice(120)) !== i) assert.fail("a row has changed: " + row.id);
  }
  // The copy's own record of its run was written before it and after it.
  assert.deepEqual(Object.entries(found).sort(), counts.filter(([, n]) => n).sort());
  assert.ok(seen.subarray(1).every((n) => n === 1), "every row once");
  assert.deepEqual(long, Array.from({ length: rebuilds }, (_, i) => [i - 4, 1500000]), "long rows, and keys below zero");
  const { at, ...rest } = run;
  assert.deepEqual(rest, { day: "2026-12-26", tables: counts.length - 2, rows: Object.values(found).reduce((a, b) => a + b), bytes: copy.length });
});

test("a page goes on from the last row's key: every row is read once, and none is missed when others go", async (t) => {
  const e = await site(t), prepare = e.DB.prepare;
  e.db.exec(`CREATE TABLE made(id INTEGER PRIMARY KEY, name TEXT);
    WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<3000) INSERT INTO made SELECT i, 'row '||i FROM n;`);
  let read = 0, asked = 0;
  e.DB.prepare = (sql) => {
    const statement = prepare(sql);
    if (!/FROM "made"/.test(sql)) return statement;
    assert.deepEqual(e.db.prepare("EXPLAIN QUERY PLAN " + sql).all(0, 1).map((r) => r.detail), ["SEARCH made USING INTEGER PRIMARY KEY (rowid>?)"]);
    return { bind: (...values) => ({ all: async () => {
      const answer = await statement.bind(...values).all();
      read += answer.results.length;
      // The site goes on meanwhile: rows already copied go, one of them is written anew.
      if (++asked === 3) e.db.exec("DELETE FROM made WHERE id<=10; INSERT INTO made VALUES(3001,'row 1 again')");
      return answer;
    } }) };
  };
  await backupDatabase(e.DB, e, midnight);
  const rows = lines(e.REPLAYS.objects.get("backups/d1/2026-11-02.ndjson.gz")).filter((r) => r.table === "made").map((r) => r.row.id);
  assert.deepEqual(rows, Array.from({ length: 3001 }, (_, i) => i + 1));
  assert.equal(read, 3001, "no row is read twice");
  assert.ok(asked < 10, `pages grow with small rows: ${asked}`);
});

test("a copy that fails leaves nothing behind and says why; Discord hears after eight in a row, and when one is made again", async (t) => {
  const e = await site(t, ["backups/d1/2026-08-03.ndjson.gz"]), prepare = e.DB.prepare, sent = [];
  const env = Object.assign(e, { DISCORD_ALERT_WEBHOOK: hook }), deps = { send: async (url, text) => sent.push(text) };
  await backupDatabase(e.DB, env, midnight - 24 * HOUR, deps);
  const before = ["backups/d1/2026-08-03.ndjson.gz", "backups/d1/2026-11-01.ndjson.gz"];
  assert.deepEqual(keys(e.REPLAYS), before);

  e.DB.prepare = (sql) => /FROM "players"/.test(sql) ? { bind: () => ({ all: async () => { throw new Error("D1_ERROR: D1 DB is overloaded."); } }) } : prepare(sql);
  const run = (hour) => logged(t, () => backupDatabase(e.DB, env, midnight + hour * HOUR, deps));
  assert.deepEqual(await run(0), ["w3ladder_backup_failed D1_ERROR: D1 DB is overloaded."]);
  assert.deepEqual([keys(e.REPLAYS), e.REPLAYS.uploads.size], [before, 0], "no half of a copy, no upload left open, no older copy gone");
  assert.deepEqual(saved(e), { at: midnight, day: "2026-11-01", since: midnight, failures: 1, why: "D1_ERROR: D1 DB is overloaded." });

  e.sql.length = 0;
  assert.deepEqual(await run(0.5), [], "one try an hour");
  assert.equal(e.sql.some((sql) => /sqlite_master/.test(sql)), false);
  for (let hour = 1; hour < 6; hour++) await run(hour);
  // An hour whose record cannot be read is let go: the count and the newest copy's day stay.
  const known = saved(e), failing = e.DB.prepare;
  e.DB.prepare = (sql) => { if (/^SELECT value FROM web_settings/.test(sql)) throw new Error("D1_ERROR: D1 DB is overloaded."); return failing(sql); };
  assert.deepEqual(await run(5.9), ["w3ladder_backup_failed D1_ERROR: D1 DB is overloaded."]);
  e.DB.prepare = failing;
  assert.deepEqual(saved(e), known);
  await run(6);
  assert.deepEqual(sent, []);
  await run(7);
  assert.equal(sent.length, 1);
  assert.match(sent[0], /is not being made: 8 tries in a row have failed since 2026-11-02 00:00 UTC, the last with "D1_ERROR: D1 DB is overloaded\."\. The newest copy: 2026-11-01\. /);
  for (let hour = 8; hour < 31; hour++) await run(hour);
  assert.equal(sent.length, 1, "once a day while it goes on");
  await run(31);
  assert.match(sent[1], /32 tries in a row/);

  // The message itself may fail: that is the message's trouble, not the copy's.
  env.DISCORD_BOT_TOKEN = "x".repeat(40);
  e.DB.prepare = (sql) => { const statement = prepare(sql); return { bind: (...values) => values.includes("alert_people") ? { first: async () => { throw new Error("no people"); } } : statement.bind(...values), all: statement.all }; };
  assert.deepEqual(await run(32), ["w3ladder_alert_failed"]);
  assert.match(sent[2], /^✅ .* made again: 2026-11-03, 0\.0 MB\.$/);
  assert.equal(sent.length, 3);
  assert.equal(saved(e).failures, undefined);
  await run(48);
  assert.equal(sent.length, 3, "a day later nothing is said of it");
});

test("a copy its run could not write down is no failure: the next hour finds it in the bucket", async (t) => {
  const e = await site(t), { head } = e.REPLAYS, { batch } = e.DB, sent = [], deps = { send: async (url, text) => sent.push(text) };
  const key = "backups/d1/2026-11-02.ndjson.gz", run = (hour) => logged(t, () => backupDatabase(e.DB, e, midnight + hour * HOUR, deps));
  e.DISCORD_ALERT_WEBHOOK = hook;
  e.REPLAYS.head = async () => { throw new Error("head: We encountered an internal error. (10001)"); };
  for (let hour = 0; hour < 8; hour++) await run(hour);
  assert.equal(sent.length, 1);
  e.REPLAYS.head = head;

  // The mark goes in, the copy is stored, and the word of it is refused.
  let writes = 0;
  e.DB.batch = async (list) => { if (++writes === 2) throw new Error("D1_ERROR: Network connection lost."); return batch(list); };
  assert.deepEqual(await run(8), ["w3ladder_backup_failed D1_ERROR: Network connection lost."]);
  assert.deepEqual([keys(e.REPLAYS), saved(e).failures, sent.length], [[key], 8, 1]);
  e.sql.length = 0;
  assert.deepEqual(await run(9), []);
  assert.equal(e.sql.some((sql) => /sqlite_master/.test(sql)), false, "not made a second time");
  assert.deepEqual(saved(e), { at: midnight + 9 * HOUR, day: "2026-11-02", bytes: e.REPLAYS.objects.get(key).length });
  assert.match(sent[1], /^✅ .* made again: 2026-11-02, /);
});

test("a part the bucket refuses fails the copy with the bucket's words", async (t) => {
  const e = await site(t), create = e.REPLAYS.createMultipartUpload;
  e.REPLAYS.createMultipartUpload = async (key) => Object.assign(await create(key), { uploadPart: async () => { throw new Error("uploadPart: We encountered an internal error. (10001)"); } });
  assert.deepEqual(await logged(t, () => backupDatabase(e.DB, e, midnight)), ["w3ladder_backup_failed uploadPart: We encountered an internal error. (10001)"]);
  assert.deepEqual([keys(e.REPLAYS), e.REPLAYS.uploads.size], [[], 0]);
  e.REPLAYS.createMultipartUpload = create;
  await backupDatabase(e.DB, e, midnight + HOUR);
  assert.deepEqual(keys(e.REPLAYS), ["backups/d1/2026-11-02.ndjson.gz"]);
});

test("a run that was cut off is found by its mark and counts as failed", async (t) => {
  const e = await site(t), sent = [], deps = { send: async (url, text) => sent.push(text) }, create = e.REPLAYS.createMultipartUpload;
  e.DISCORD_ALERT_WEBHOOK = hook;
  // The runtime ends a run over its limits on the spot: nothing after that line is run.
  e.REPLAYS.createMultipartUpload = () => new Promise(() => {});
  const cut = (hour) => logged(t, () => Promise.race([backupDatabase(e.DB, e, midnight + hour * HOUR, deps), new Promise((done) => setTimeout(done, 20))]));
  assert.deepEqual(await cut(0), []);
  assert.deepEqual(saved(e), { at: midnight, running: true });
  assert.deepEqual(await cut(1), ["w3ladder_backup_failed the run was cut off before its end"]);
  for (let hour = 2; hour < 8; hour++) await cut(hour);
  assert.deepEqual(sent, []);
  await cut(8);
  assert.match(sent[0], /8 tries in a row have failed since 2026-11-02 00:00 UTC, the last with "the run was cut off before its end"\. The newest copy: none\./);
  e.REPLAYS.createMultipartUpload = create;
  await logged(t, () => backupDatabase(e.DB, e, midnight + 9 * HOUR, deps));
  assert.match(sent[1], /^✅/);
  assert.deepEqual(keys(e.REPLAYS), ["backups/d1/2026-11-02.ndjson.gz"]);
});

test("the hourly run makes the copy, the minute's does not", async (t) => {
  const e = await site(t);
  t.mock.method(globalThis, "fetch", async () => new Response("[]"));
  t.mock.method(console, "error", () => {});
  t.mock.timers.enable({ apis: ["Date"], now: midnight });
  await worker.scheduled({ cron: "* * * * *" }, e);
  assert.deepEqual(keys(e.REPLAYS), []);
  await worker.scheduled({ cron: w3cImportCron }, e);
  assert.deepEqual(keys(e.REPLAYS), ["backups/d1/2026-11-02.ndjson.gz"]);
});
