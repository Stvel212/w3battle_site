import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { DatabaseSync } from "node:sqlite";
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { gunzipSync, gzipSync } from "node:zlib";
import { backupDatabase } from "../src/backups.js";
import { selectable } from "../src/mmr-model.js";
import { rebuildPools } from "../src/mmr-rebuild.js";
import { advanceSeason } from "../src/mmr-season.js";
import { fillD1, limits, makeBase } from "../tools/restore-backup.mjs";
import { bucket } from "./backups-fixture.js";
import { ballot, environment, keptTables, registration, send } from "./helpers.js";

const folder = new URL("../migrations/", import.meta.url), files = readdirSync(folder).filter((f) => f.endsWith(".sql")).sort();
const records = (db) => db.prepare("SELECT battletag,wins,losses,w3c_wins,w3c_losses FROM players ORDER BY rowid").all().map((p) => ({ ...p }));
const parts = (db) => db.prepare("SELECT type,name,sql FROM sqlite_master WHERE name NOT GLOB 'sqlite_*' ORDER BY rowid").all().map((p) => ({ ...p }));
const tables = (db) => parts(db).filter((p) => p.type === "table").map((p) => p.name).sort();
// Before any day these tests run on: what is played in them comes after the copy was begun.
const begun = Date.parse("2026-10-26T00:00:35Z");
const rows = (db, table) => db.prepare(`SELECT * FROM "${table}" ORDER BY rowid`).all().map((row) => ({ ...row }));

// The site's database as D1 has it, with wrangler's list of its migrations, and a place for the copies.
async function site(t, { through = "9999" } = {}) {
  const e = await environment(t, { through }), place = mkdtempSync(join(tmpdir(), "restore-")), opened = [];
  t.after(async () => {
    for (const db of opened) db.close();
    // Windows may hold a file for a moment after it was closed; rmSync does not wait for it, whatever it is told.
    await rm(place, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 });
  });
  e.db.exec(`CREATE TABLE "d1_migrations"(
		id         INTEGER PRIMARY KEY AUTOINCREMENT,
		name       TEXT UNIQUE,
		applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
)`);
  // The live list has one of them under its first name too.
  for (const name of [...files, "0065_pair_mmr.sql"].sort()) if (name <= through) e.db.prepare("INSERT INTO d1_migrations(name) VALUES(?)").run(name);
  let made = 0, day = begun;
  return Object.assign(e, { place,
    // The copy as the site makes it, one a day.
    async copy() {
      e.REPLAYS = bucket();
      await backupDatabase(e.DB, e, day);
      day += 86400000;
      return gunzipSync([...e.REPLAYS.objects.values()][0]).toString().trim().split("\n");
    },
    // The database made of the lines of a copy.
    async restored(lines, migrations) {
      const copy = join(place, "copy.ndjson.gz");
      writeFileSync(copy, Array.isArray(lines) ? gzipSync(lines.join("\n") + "\n") : lines);
      const report = await makeBase(copy, join(place, "base-" + ++made), migrations), db = new DatabaseSync(report.base);
      opened.push(db);
      keptTables(db);
      return { report, db };
    } });
}
const others = (id) => ({ ...registration(id), players: ["Echo", "Foxtrot", "Golf", "Hotel"].map((name, slot) => ({ slot, battletag: name + "#1234" })) });
async function play(e, id, winner = 0, game = registration(id)) {
  assert.equal((await send(e, "/v1/matches", game)).status, 201);
  for (let slot = 0; slot < 4; slot++) assert.equal((await send(e, "/v1/reports", ballot(slot, id, winner))).status, 201);
}
const recount = (e, how = {}) => rebuildPools(e.DB, { now: 0, actor: null, game: "g", ...how });
const annulled = (match_id) => ({ change: { match_id, action: "annul", reason: "" } });
// Rows that a copy or a statement of D1 may stumble over.
async function oddRows(e) {
  await recount(e);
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
  put("UPDATE ranking_rebuilds SET id=?,plan=? WHERE rowid=1", "r".repeat(120000), plan);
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
  // Results that their players' records do not count: of an annulled game, and of one that is not ranked.
  await recount(e, annulled("match-test-000002"));
  await send(e, "/v1/matches", registration("match-test-000007", "test"));
  e.db.exec("INSERT INTO reports(match_id,player_id,result) SELECT match_id,player_id,'LOSS' FROM match_players WHERE match_id='match-test-000007' AND slot=1");
  // Games that nobody can decide yet, with three results and without a winner.
  for (const id of ["match-test-000005", "match-test-000006"]) await send(e, "/v1/matches", registration(id));
  e.db.exec(`INSERT INTO reports(match_id,player_id,result) SELECT match_id,player_id,IIF(slot=0,'WIN','LOSS') FROM match_players WHERE match_id='match-test-000005' AND slot<3;
    INSERT INTO reports(match_id,player_id,result) SELECT match_id,player_id,'LOSS' FROM match_players WHERE match_id='match-test-000006'`);
  // And what is no trace of the minute of the copying, for it was so before.
  await send(e, "/v1/matches", others("match-test-000008"));
  e.db.exec(`INSERT INTO reports SELECT match_id,player_id,IIF(slot=0,'WIN','LOSS'),'2026-10-25 23:00:00' FROM match_players WHERE match_id='match-test-000008';
    UPDATE players SET losses=losses-1 WHERE battletag='Golf#1234'`);
  // A lobby of a bot: the list of matches and the regions in the ranking are kept from it.
  e.db.exec(`INSERT INTO bots(id,name,collector_id) VALUES('bot','Host','test');
    INSERT INTO bot_games(id,bot_id,game_name,map_name,started_at,payload_hash,ladder_match_id)
      VALUES('lobby','bot','Game','Survival Chaos Reborn','2026-10-20T20:00:00.000Z',printf('%064d',0),'match-test-000001');
    INSERT INTO bot_game_players SELECT 'lobby',player_id,slot,'Name','player','eu' FROM match_players WHERE match_id='match-test-000001'`);
  await oddRows(e);
  const { report, db } = await e.restored(await e.copy());

  assert.deepEqual(parts(db).sort((a, b) => a.name < b.name ? -1 : 1), parts(e.db).sort((a, b) => a.name < b.name ? -1 : 1), "the tables, indexes, views and triggers");
  const triggers = (db) => parts(db).filter((p) => p.type === "trigger").map((p) => p.name);
  assert.deepEqual(triggers(db), triggers(e.db), "the triggers in their order, which they fire by");
  for (const table of tables(e.db)) {
    // These are filled anew, in an order of their own: `restored` has looked at them.
    if (/^(history_games|history_days|player_regions|mmr_queue)$/.test(table)) continue;
    const expected = /^(web_sessions|launcher_sessions|launcher_tickets)$/.test(table) ? [] : rows(e.db, table);
    // The copy has its own record as it was while it ran.
    if (table === "web_settings") expected.find((row) => row.key === "backup_run").value = JSON.stringify({ at: begun, running: true });
    assert.deepEqual(rows(db, table), expected, table);
  }
  assert.equal(db.prepare("PRAGMA integrity_check").get().integrity_check, "ok");
  assert.deepEqual(db.prepare("PRAGMA foreign_key_check").all(), []);
  // What JSON lines would lose, should a migration ever bring it.
  for (const { sql } of parts(db)) assert.doesNotMatch(sql ?? "", /\bBLOB\b|WITHOUT\s+ROWID|GENERATED\s+ALWAYS|CREATE\s+VIRTUAL/i);
  // Of the ids the copy knows of 3, and 9 had been given out: neither it nor one given out after the copy may go to another.
  assert.equal(db.prepare("INSERT INTO web_tournaments(creation_key,game_id,data,updated_at) VALUES('c','g','{}',0) RETURNING id").get().id, 1004);
  const numbered = parts(db).filter((p) => /AUTOINCREMENT/.test(p.sql)).map((p) => p.name).sort();
  assert.deepEqual(db.prepare("SELECT name FROM sqlite_sequence WHERE seq>=1000 ORDER BY name").all().map((c) => c.name), numbered, "nor one of a table that is empty now");

  const { games, people, ratings, decided, counted, dropped, twice } = report;
  assert.equal(report.begun, "2026-10-26T00:00:35.000Z");
  assert.deepEqual({ games, people, ratings, decided, counted, dropped, twice }, { games: 9, people: 2, ratings: true, decided: [], counted: 0, twice: 0,
    dropped: { "launcher_sessions without web_sessions": 1, "launcher_tickets without launcher_sessions": 1 } });
  assert.equal(report.rows, tables(db).reduce((n, table) => n + rows(db, table).length, 0) - 1);
});

// The copy as it is when something is written on the way: what was read before is of the first copy, the
// tables from `from` on are of the second, `rows` of the first of them excepted.
const of = (line) => JSON.parse(line).table;
const torn = (first, second, from, rows = 0) => [...first.filter((line) => of(line) < from), ...first.filter((line) => of(line) === from).slice(0, rows),
  ...second.filter((line) => of(line) === from).slice(rows), ...second.filter((line) => of(line) > from)];

test("a game that went on while the copy was made is as the site would have it, and spoils no other", async (t) => {
  const e = await site(t), id = "match-test-000009", revision = (db) => db.prepare("SELECT revision FROM export_revision").get().revision;
  for (let i = 0; i < 3; i++) await play(e, "match-test-00000" + i, i);
  // Some have more games of W3Champions in their record than the site has the results of; and one has a win too many.
  e.db.exec("UPDATE players SET wins=wins+2,w3c_wins=w3c_wins+2 WHERE rowid=1; UPDATE players SET wins=wins+1 WHERE rowid=2");
  const before = await e.copy(), games = rows(e.db, "matches"), rated = rows(e.db, "mmr_events");
  assert.equal((await send(e, "/v1/matches", registration(id))).status, 201);
  const registered = await e.copy(), last = revision(e.db);
  e.db.exec(`INSERT INTO reports(match_id,player_id,result) SELECT match_id,player_id,'LOSS' FROM match_players WHERE match_id='${id}' AND slot=1`);
  const oneLeft = await e.copy(), withOneLeft = records(e.db);
  for (let slot = 0; slot < 4; slot++) await send(e, "/v1/reports", ballot(slot, id, 3));
  const after = await e.copy();
  const restored = async (...how) => {
    const { report, db } = await e.restored(torn(...how));
    assert.deepEqual(rows(db, "matches").filter((m) => m.id !== id), games);
    assert.deepEqual(rows(db, "mmr_events").filter((m) => m.match_id !== id), rated);
    assert.deepEqual(db.prepare("PRAGMA foreign_key_check").all(), []);
    return { ...report, db };
  };
  const asLive = (db, ...tables) => { for (const table of tables) assert.deepEqual(rows(db, table), rows(e.db, table), table); };

  // It was registered after its players had been read, or after all of it had: there is no such game.
  let made = await restored(before, registered, "matches");
  assert.deepEqual(made.dropped, { "matches without match_players": 1, "mmr_rosters without matches": 4 });
  assert.deepEqual([made.ratings, made.decided, made.counted], [true, [], 0]);
  made = await restored(before, after, "mmd_ballots");
  assert.deepEqual(made.dropped, { "reports without match_players": 4, "mmd_ballots without match_players": 4, "mmr_rosters without matches": 4,
    "mmr_settlements without matches": 1, "mmr_events without mmr_settlements": 4 });
  assert.equal(made.rows + Object.values(made.dropped).reduce((a, b) => a + b), new Set(torn(before, after, "mmd_ballots")).size);
  assert.equal(made.ratings, false, "the players have its rating");

  // Only the days of the list of matches had been read before it.
  made = await restored(before, after, "history_games");
  assert.deepEqual([made.decided, made.counted, made.ratings, made.dropped], [[], 0, true, {}]);

  // It was decided after the matches had been read. Nobody would decide it any more, so it is decided here.
  made = await restored(registered, after, "mmd_ballots");
  assert.deepEqual([made.decided, made.counted, made.ratings, made.dropped], [[id], 0, true, {}]);
  asLive(made.db, "matches", "reports", "players", "mmr_events", "mmr_settlements");
  assert.equal(revision(made.db), last + 1, "the exports are told of it");
  made = await restored(registered, after, "mmr_policy");
  assert.deepEqual([made.decided, made.counted, made.ratings], [[id], 0, false], "the players have its rating, and the events have not");
  asLive(made.db, "matches", "reports", "players");
  made = await restored(registered, after, "players", 2);
  assert.deepEqual([made.decided, made.counted, made.ratings], [[id], 2, false], "two players are of before it, and two of after");
  assert.deepEqual(records(made.db), records(e.db));
  made = await restored(registered, after, "reports");
  assert.deepEqual([made.decided, made.counted, made.ratings], [[id], 4, true], "rated nowhere yet: the site does that on its first request");
  assert.deepEqual(records(made.db), records(e.db));
  asLive(made.db, "matches", "reports");
  // One result of a game that goes on, after the players had been read.
  made = await restored(registered, oneLeft, "reports");
  assert.deepEqual([made.decided, made.counted, made.ratings], [[], 1, true]);
  assert.deepEqual(records(made.db), withOneLeft);
});

test("a game of W3Champions that its map told of counts in both records of its players", async (t) => {
  const e = await site(t), id = "match-test-000009";
  await play(e, "match-test-000001", 2);
  await send(e, "/v1/matches", registration(id));
  e.db.exec(`UPDATE matches SET mmr_pool='w3c' WHERE id='${id}'`);
  const registered = await e.copy();
  for (let slot = 0; slot < 4; slot++) await send(e, "/v1/reports", ballot(slot, id, 3));
  // By the clock of the database, which is half a minute behind the site's, it was before the copy was begun.
  e.db.exec(`UPDATE reports SET received_at='2026-10-27 00:00:05' WHERE match_id='${id}'`);
  const { report, db } = await e.restored(torn(registered, await e.copy(), "reports"));
  assert.deepEqual([report.decided, report.counted, report.ratings], [[id], 4, true]);
  assert.deepEqual(records(db), records(e.db));
  assert.deepEqual(records(db).map((p) => [p.wins, p.losses, p.w3c_wins, p.w3c_losses]), [[0, 2, 0, 1], [0, 2, 0, 1], [1, 1, 0, 1], [1, 1, 1, 0]]);
  await play(e, "match-test-000002");
  assert.equal((await e.restored(await e.copy())).report.ratings, true, "the ladder's rating goes on past the game of the other one");
});

test("ratings that are half of one recount and half of another are noticed", async (t) => {
  const e = await site(t);
  for (let i = 0; i < 3; i++) await play(e, "match-test-00000" + i, i);
  const before = await e.copy(), { model } = e.db.prepare("SELECT model FROM mmr_policy").get(), ratings = async (lines) => (await e.restored(lines)).report.ratings;
  await recount(e, { model: selectable.find((other) => other !== model) });
  const after = await e.copy();
  assert.equal(await ratings(after), true);
  assert.equal(await ratings(before), true);
  assert.equal(await ratings(torn(before, after, "players")), false, "as many games, and other numbers");
  assert.equal(await ratings(torn(before, after, "mmr_events", 6)), false, "the players' last ones are right, and those before them are not");
  await recount(e, annulled("match-test-000001"));
  assert.equal(await ratings(torn(after, await e.copy(), "mmd_ballots")), false, "a game that is rated nowhere");
  const quiet = await e.copy();
  await play(e, "match-test-000004", 2, others("match-test-000004"));
  assert.equal(await ratings(torn(quiet, await e.copy(), "players")), false, "players with a rating and no game");
  e.db.exec("UPDATE matches SET finalized_at=datetime(finalized_at,'-1 day'); INSERT INTO mmr_seasons(id,starts_at) VALUES(1,datetime('now','-1 hour'))");
  assert.equal(await advanceSeason(e.DB, Date.now()), true);
  assert.equal(await ratings(await e.copy()), true, "everybody begins the new season anew");
  await play(e, "match-test-000005", 1);
  assert.equal(await ratings(await e.copy()), true, "and goes on from its beginning");
});

test("a row that came twice is taken as it was later, and stands where it was written", async (t) => {
  const e = await site(t), setting = (key, value) => JSON.stringify({ table: "web_settings", row: { game_id: "g", key, value } });
  e.db.exec("INSERT INTO web_settings VALUES('g','one','1'),('g','two','2')");
  const lines = await e.copy(), { report, db } = await e.restored([...lines, setting("one", "3"), setting("a\0b", "4")]);
  // Of a text with a NUL in it SQLite's functions see the beginning only: it is written with another sign.
  assert.deepEqual(rows(db, "web_settings").filter((row) => row.game_id === "g").map((row) => [row.key, row.value]), [["two", "2"], ["one", "3"], ["a\uFFFDb", "4"]]);
  assert.equal(report.twice, 1);
  assert.equal(report.rows, lines.length + 1);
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

test("it makes the same database of migrations with the line ends of Windows, from any folder, and tells what is in it", async (t) => {
  const e = await site(t), windows = join(e.place, "migrations");
  await play(e, "match-test-000001");
  mkdirSync(windows);
  for (const name of files) writeFileSync(join(windows, name), readFileSync(new URL(name, folder), "utf8").replace(/\r?\n/g, "\r\n"));
  const { report } = await e.restored(await e.copy()), { parts } = await makeBase(join(e.place, "copy.ndjson.gz"), join(e.place, "windows"), pathToFileURL(windows + "/"));
  assert.deepEqual(parts, report.parts);
  const said = execFileSync(process.execPath, [fileURLToPath(new URL("../tools/restore-backup.mjs", import.meta.url)), "copy.ndjson.gz"], { cwd: e.place, encoding: "utf8" });
  assert.equal(said.trim(), `The copy was begun at 2026-10-26T00:00:35.000Z. It has ${report.rows} rows of ${report.tables} tables: 1 games, the last of ${report.last}, and 0 people.
Left out, for what they belong to is not in the copy: nothing.
Written twice while the copy was made, the later row taken: 0.
Ended while the copy was made, and decided here by their results: none. Players whose record lacked a result: 0.
The ratings are those of the games.
The database is in ${join(e.place, "copy.base", "base.sqlite")}`);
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
