import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gunzipSync, gzipSync } from "node:zlib";
import { backupDatabase } from "../src/backups.js";
import { rebuildPools } from "../src/mmr-rebuild.js";
import { fillD1, limits, makeBase } from "../tools/restore-backup.mjs";
import { bucket } from "./backups-fixture.js";
import { ballot, environment, registration, send } from "./helpers.js";

const folder = new URL("../migrations/", import.meta.url), files = readdirSync(folder).filter((f) => f.endsWith(".sql")).sort();
const parts = (db) => db.prepare("SELECT type,name,sql FROM sqlite_master WHERE name NOT GLOB 'sqlite_*' ORDER BY rowid").all().map((p) => ({ ...p }));
const tables = (db) => parts(db).filter((p) => p.type === "table").map((p) => p.name).sort();
const rows = (db, table) => db.prepare(`SELECT * FROM "${table}" ORDER BY rowid`).all().map((row) => ({ ...row }));

// The site's database as D1 has it, with wrangler's list of its migrations, and a place for the copies.
async function site(t, { through = "9999" } = {}) {
  const e = await environment(t, { through }), place = mkdtempSync(join(tmpdir(), "restore-")), opened = [];
  t.after(() => {
    for (const db of opened) db.close();
    rmSync(place, { recursive: true, force: true });
  });
  e.db.exec(`CREATE TABLE "d1_migrations"(
		id         INTEGER PRIMARY KEY AUTOINCREMENT,
		name       TEXT UNIQUE,
		applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
)`);
  // The live list has one of them under its first name too.
  for (const name of [...files, "0065_pair_mmr.sql"].sort()) if (name <= through) e.db.prepare("INSERT INTO d1_migrations(name) VALUES(?)").run(name);
  let made = 0, day = Date.parse("2026-12-26T00:00:35Z");
  return Object.assign(e, { place,
    // The copy as the site makes it, one a day.
    async copy() {
      e.REPLAYS = bucket();
      await backupDatabase(e.DB, e, day);
      day += 86400000;
      return gunzipSync([...e.REPLAYS.objects.values()][0]).toString().trim().split("\n");
    },
    // The database made of the lines of a copy.
    async restored(lines) {
      const copy = join(place, "copy.ndjson.gz");
      writeFileSync(copy, Array.isArray(lines) ? gzipSync(lines.join("\n") + "\n") : lines);
      const report = await makeBase(copy, join(place, "base-" + ++made)), db = new DatabaseSync(report.base);
      opened.push(db);
      return { report, db };
    } });
}
async function play(e, id, winner = 0) {
  assert.equal((await send(e, "/v1/matches", registration(id))).status, 201);
  for (let slot = 0; slot < 4; slot++) assert.equal((await send(e, "/v1/reports", ballot(slot, id, winner))).status, 201);
}
// Rows that a copy or a statement of D1 may stumble over.
async function oddRows(e) {
  await rebuildPools(e.DB, { now: 0, actor: null, game: "g" });
  // Longer than a statement by far, and two such texts in one row; an emoji at every place where they may be cut.
  const plan = JSON.stringify("it's \"so\"\n" + "a" + "😀".repeat(400000)), changes = JSON.stringify([{ text: "Ж".repeat(60000) }]);
  e.db.exec(`INSERT INTO web_users(id,battletag,created_at,seen_at) VALUES('1','One#1',0,0),('2','Two#2',0,0);
    INSERT INTO web_sessions VALUES('hash','1',9999999999999);
    INSERT INTO launcher_sessions VALUES('l','hash',0,1);
    INSERT INTO launcher_tickets VALUES('t','l','1234',1);
    INSERT INTO web_mod_punishments(id,key,game_id,platform,target,step,days,created_at,with_id) VALUES(7,'a','g','bnet','One#1',1,1,0,NULL),(8,'b','g','bnet','One#1',1,1,0,7);
    INSERT INTO web_tournaments(id,creation_key,game_id,data,updated_at) VALUES(3,'a','g','{}',0),(9,'b','g','{}',0);
    DELETE FROM web_tournaments WHERE id=9;
    -- A row that a migration put in, and somebody has taken out since.
    DELETE FROM web_news;
    -- Very many short rows, and some of a middle length: a statement may have so many steps and so many bytes.
    WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<9000) INSERT INTO web_settings SELECT 'many',i,'1' FROM n;
    WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<60) INSERT INTO web_settings SELECT 'middle',i,'"'||HEX(ZEROBLOB(2500))||'"' FROM n;
    WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<1500) INSERT INTO players(id,battletag) SELECT 'many-'||i,'Many#'||i FROM n;`);
  const put = (sql, ...values) => e.db.prepare(sql).run(...values);
  put("UPDATE ranking_rebuilds SET id=?,plan=?", "r".repeat(120000), plan);
  put("INSERT INTO web_settings VALUES('g','changes',?)", changes);
  put("INSERT INTO web_chat(game_id,user_id,text,created_at) VALUES('g','2',?,0)", "a line\u2028and; -- it's\r\n\"another\"\\u0000 ��");
  // By random keys, so that the order they were written in is another than that of the keys.
  for (const id of ["z", "m", "a"]) put("INSERT INTO web_settings VALUES('g',?,'1')", id);
  for (const [i, x] of [0.1 + 0.2, 1 / 3, 1523.7834291834912, 5e-324, 1.7976931348623157e308, 1e21, -7].entries())
    put("INSERT INTO players(id,battletag,mmr) VALUES(?,?,?)", "odd-" + i, "Odd#100" + i, x);
}

test("a copy becomes the same database again, row for row", async (t) => {
  const e = await site(t);
  for (let i = 0; i < 5; i++) await play(e, "match-test-00000" + i, i % 4);
  await oddRows(e);
  const { report, db } = await e.restored(await e.copy());

  assert.deepEqual(parts(db).sort((a, b) => a.name < b.name ? -1 : 1), parts(e.db).sort((a, b) => a.name < b.name ? -1 : 1), "the tables, indexes, views and triggers");
  const triggers = (db) => parts(db).filter((p) => p.type === "trigger").map((p) => p.name);
  assert.deepEqual(triggers(db), triggers(e.db), "the triggers in their order, which they fire by");
  for (const table of tables(e.db)) {
    const expected = /^(web_sessions|launcher_sessions|launcher_tickets)$/.test(table) ? [] : rows(e.db, table);
    // The copy has its own record as it was while it ran.
    if (table === "web_settings") expected.find((row) => row.key === "backup_run").value = '{"at":1798243235000,"running":true}';
    assert.deepEqual(rows(db, table), expected, table);
  }
  assert.equal(db.prepare("PRAGMA integrity_check").get().integrity_check, "ok");
  assert.deepEqual(db.prepare("PRAGMA foreign_key_check").all(), []);
  // What JSON lines would lose, should a migration ever bring it.
  for (const { sql } of parts(db)) assert.doesNotMatch(sql ?? "", /\bBLOB\b|WITHOUT\s+ROWID|GENERATED\s+ALWAYS|CREATE\s+VIRTUAL/i);
  // Of the ids the copy knows of 3, and 9 had been given out: neither it nor one given out after the copy may go to another.
  assert.equal(db.prepare("INSERT INTO web_tournaments(creation_key,game_id,data,updated_at) VALUES('c','g','{}',0) RETURNING id").get().id, 1004);
  const counted = parts(db).filter((p) => /AUTOINCREMENT/.test(p.sql)).map((p) => p.name).sort();
  assert.deepEqual(db.prepare("SELECT name FROM sqlite_sequence WHERE seq>=1000 ORDER BY name").all().map((c) => c.name), counted, "nor one of a table that is empty now");

  const { games, people, ratings, undecided, dropped, twice, begun } = report;
  assert.deepEqual({ games, people, ratings, undecided, dropped, twice, begun }, { games: 5, people: 2, ratings: true, undecided: [], twice: 0, begun: "2026-12-26T00:00:35.000Z",
    dropped: { "launcher_sessions without web_sessions": 1, "launcher_tickets without launcher_sessions": 1 } });
  assert.equal(report.rows, tables(db).reduce((n, table) => n + rows(db, table).length, 0) - 1);
});

// A game that goes on while the copy is made: the tables before some moment are copied as they were
// before it, the others with it.
test("a game that came in the middle of the copying does not spoil the others", async (t) => {
  const e = await site(t);
  for (let i = 0; i < 3; i++) await play(e, "match-test-00000" + i, i);
  const before = await e.copy(), games = rows(e.db, "matches"), rated = rows(e.db, "mmr_events");
  assert.equal((await send(e, "/v1/matches", registration("match-test-000009"))).status, 201);
  const begun = await e.copy();
  for (let slot = 0; slot < 4; slot++) await send(e, "/v1/reports", ballot(slot, "match-test-000009", 3));
  const after = await e.copy(), of = (line) => JSON.parse(line).table;
  const mixed = (first, second, from) => e.restored([...first.filter((line) => of(line) < from), ...second.filter((line) => of(line) >= from)]);
  const kept = (db) => {
    assert.deepEqual(rows(db, "matches").filter((m) => m.id !== "match-test-000009"), games);
    assert.deepEqual(rows(db, "mmr_events").filter((m) => m.match_id !== "match-test-000009"), rated);
    assert.deepEqual(db.prepare("PRAGMA foreign_key_check").all(), []);
  };

  // The match was not there yet, and all that names it came: its rows are left out.
  let { report, db } = await mixed(before, after, "mmd_ballots");
  kept(db);
  assert.deepEqual(report.dropped, { "reports without match_players": 4, "mmd_ballots without match_players": 4, "mmr_rosters without matches": 4,
    "mmr_settlements without matches": 1, "mmr_events without mmr_settlements": 4 });
  assert.equal(report.rows + Object.values(report.dropped).reduce((a, b) => a + b), new Set([...before.filter((line) => of(line) < "mmd_ballots"), ...after.filter((line) => of(line) >= "mmd_ballots")]).size);
  assert.equal(report.ratings, false, "the players have its rating");

  // The match was waiting for its results, and they came with nobody left to count them.
  ({ report, db } = await mixed(begun, after, "reports"));
  kept(db);
  assert.deepEqual(report.undecided, ["match-test-000009"]);
  assert.equal(report.ratings, true, "it is counted nowhere");

  // The game was rated between the events and the players.
  ({ report, db } = await mixed(begun, after, "mmr_policy"));
  kept(db);
  assert.equal(report.ratings, false);
});

test("a row that came twice is taken as it was later, and stands where it was written", async (t) => {
  const e = await site(t), setting = (key, value) => JSON.stringify({ table: "web_settings", row: { game_id: "g", key, value } });
  e.db.exec("INSERT INTO web_settings VALUES('g','one','1'),('g','two','2')");
  const lines = await e.copy(), { report, db } = await e.restored([...lines, setting("one", "3")]);
  assert.deepEqual(rows(db, "web_settings").filter((row) => row.game_id === "g").map((row) => [row.key, row.value]), [["two", "2"], ["one", "3"]]);
  assert.equal(report.twice, 1);
  assert.equal(report.rows, lines.length);
});

test("a row without its parent takes along the rows of its own table that hang on it", async (t) => {
  const e = await site(t), lines = await e.copy();
  const punishment = (id, with_id) => JSON.stringify({ table: "web_mod_punishments", row: { id, key: "k" + id, game_id: "g", platform: "bnet", target: "One#1", step: 1, days: 1, created_at: 0, with_id } });
  const { report, db } = await e.restored([...lines, punishment(5, null), punishment(7, 6), punishment(8, 7), punishment(9, 5)]);
  assert.deepEqual(report.dropped, { "web_mod_punishments without web_mod_punishments": 2 });
  assert.deepEqual(rows(db, "web_mod_punishments").map((row) => row.id), [5, 9]);
});

test("a copy from before the newest migrations is made by its own, and takes the others after", async (t) => {
  const e = await site(t, { through: "0103" });
  e.db.exec("INSERT INTO players(id,battletag) VALUES('a','One#1')");
  const { report, db } = await e.restored(await e.copy());
  assert.deepEqual(parts(db).map((p) => p.name).sort(), parts(e.db).map((p) => p.name).sort());
  assert.deepEqual(rows(db, "players"), rows(e.db, "players"));
  assert.equal(report.ratings, null, "the seasons that the question of today asks for are not there");
  // What wrangler finds not applied yet.
  const applied = new Set(rows(db, "d1_migrations").map((m) => m.name)), left = files.filter((name) => !applied.has(name));
  assert.deepEqual(left, files.filter((name) => name >= "0103"));
  for (const name of left) db.exec(readFileSync(new URL(name, folder), "utf8"));
  const newest = (await environment(t)).db;
  assert.deepEqual(parts(db).map((p) => p.name).filter((name) => name !== "d1_migrations").sort(), parts(newest).map((p) => p.name).sort());
});

test("what is not a whole copy of this site's database is refused", async (t) => {
  const e = await site(t), lines = await e.copy(), whole = gzipSync(lines.join("\n") + "\n");
  const list = (name) => JSON.stringify({ table: "d1_migrations", row: { id: 999, name, applied_at: "" } }), at = lines.findIndex((line) => line.startsWith('{"table":"d1_migrations"'));
  await assert.rejects(e.restored(whole.subarray(0, whole.length - 200)), /unexpected end of file/);
  await assert.rejects(e.restored(Buffer.from("not a gzip at all")), /incorrect header check/);
  await assert.rejects(e.restored(gzipSync(lines.join("\n").slice(0, -9))), /ends in the middle of a row/);
  await assert.rejects(e.restored(lines.filter((line) => !line.startsWith('{"table":"d1_migrations"'))), /no list of migrations/);
  await assert.rejects(e.restored([...lines.slice(0, at), list("9998_to_come.sql"), ...lines.slice(at)]), /newer than the site's code here, which does not have 9998_to_come\.sql/);
  await assert.rejects(e.restored([...lines, '{"table":"elsewhere","row":{"id":1}}']), /migrations do not make here: elsewhere/);
  await assert.rejects(e.restored([...lines, '{"table":"players","row":{"id":"a","shoe_size":44}}']), /shoe_size/);
});

// D1 as wrangler reaches it: with its limits, the keys looked at after each statement, a file that goes in whole or not at all.
function d1(t, sql = "") {
  const db = new DatabaseSync(":memory:", { limits }), asked = [];
  t.after(() => db.close());
  db.exec(sql);
  return { db, asked,
    ask: async (sql) => {
      asked.push(sql);
      return /^SELECT/.test(sql) ? sql.split(";\n").filter(Boolean).map((one) => db.prepare(one).all()) : (db.exec(sql), []);
    },
    load: async (file) => {
      asked.push("the file");
      db.exec("BEGIN;" + readFileSync(file, "utf8") + "COMMIT");
    } };
}

test("only an empty D1 database is filled, within its limits, and what did not arrive is noticed", async (t) => {
  const e = await site(t);
  await play(e, "match-test-000001");
  await oddRows(e);
  const { report, db } = await e.restored(await e.copy()), to = d1(t), loads = (d1) => d1.asked.filter((sql) => sql === "the file").length;
  await fillD1("new", report, to);
  assert.deepEqual(parts(to.db), parts(db));
  for (const table of tables(db)) assert.deepEqual(rows(to.db, table), rows(db, table), table);
  assert.ok(to.asked.every((sql) => sql.length < 30000), "each call goes into a command line of Windows");
  assert.ok(to.asked.length < 40, "and there are not very many: " + to.asked.length);

  await assert.rejects(fillD1("new", report, to), /The database new is not empty: it has d1_migrations and \d+ more/);
  assert.equal(loads(to), 1);
  const live = d1(t, "CREATE TABLE players(id)");
  await assert.rejects(fillD1("w3rank-production", report, live), /w3rank-production is not empty: it has players and 0 more/);
  assert.equal(loads(live), 0);
  // D1 has a table of its own in every database.
  await fillD1("new", report, d1(t, "CREATE TABLE _cf_KV(key TEXT PRIMARY KEY,value BLOB) WITHOUT ROWID"));

  const lossy = d1(t), { load } = lossy;
  lossy.load = async (file) => (await load(file), lossy.db.exec("DELETE FROM mmr_events WHERE rowid=1"));
  await assert.rejects(fillD1("new", report, lossy), /Other rows than in the copy: mmr_events\./);
  const deaf = d1(t), { ask } = deaf;
  deaf.ask = async (sql) => ask(sql.replace(/CREATE TRIGGER apply_record [^]*?END;\n/, ""));
  await assert.rejects(fillD1("new", report, deaf), /all the rows, but not all the indexes, views and triggers/);
});
