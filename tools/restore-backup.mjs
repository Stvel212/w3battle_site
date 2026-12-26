// Puts a daily copy of the database (src/backups.js) into a new, empty D1 database. When that is
// needed, and what to do before and after it: docs/restore.md.
//   node tools/restore-backup.mjs <day>.ndjson.gz                 makes the database here, in <day>.base/, and says what is in it
//   node tools/restore-backup.mjs <day>.ndjson.gz --into <name>   and fills the D1 database of that name with it, if it is empty
//
// It is made on this computer first, where a mistake costs nothing: the tables by the migrations the
// copy names, then the rows, and the triggers last, for they would count every game once more. Each
// statement D1 is to be given is run here before, under D1's own limits, into base.sqlite.
import { DatabaseSync } from "node:sqlite";
import { execFileSync } from "node:child_process";
import { closeSync, createReadStream, mkdirSync, openSync, readFileSync, readdirSync, rmSync, writeSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createGunzip } from "node:zlib";
import { poolStatus } from "../src/mmr-rebuild.js";

// The live database has this one by the name it was first applied under; the file is 0078_pair_mmr.sql now.
const renamed = ["0065_pair_mmr.sql"];
// As wrangler makes it. With its rows in place the next deploy applies only what is newer than the copy.
const migrationsTable = `CREATE TABLE "d1_migrations"(
		id         INTEGER PRIMARY KEY AUTOINCREMENT,
		name       TEXT UNIQUE,
		applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
)`;
// D1's (developers.cloudflare.com/d1/platform/limits/). `vdbeOp`, the steps of one statement, is its
// runtime's and not in that list: an INSERT of many small rows goes over it and is "out of memory".
export const limits = { sqlLength: 100000, vdbeOp: 25000, compoundSelect: 5, exprDepth: 100 };
const mostBytes = 90000, mostSteps = 12000, pieceLength = 30000;
// The ids given out after the copy was made are known outside the database, in links and in names of
// files, and must not be given out again: the counters of the new one begin so much further on.
const idsAhead = 1000;

const q = (name) => `"${name.replaceAll('"', '""')}"`;
const literal = (value) => value === null ? "NULL" : typeof value === "string" ? `'${value.replaceAll("'", "''")}'` : String(value);
const columnsOf = (db, table) => db.prepare(`PRAGMA table_info(${q(table)})`).all().map((c) => c.name);
// Not SQLite's own and not D1's.
const partsOf = "SELECT type,name,sql FROM sqlite_master WHERE sql IS NOT NULL AND name NOT GLOB 'sqlite_*' AND name NOT GLOB '_cf_*' ORDER BY rowid";

// The copy's lines, cut here: readline takes a U+2028 in somebody's message for the end of a line.
async function* linesOf(copy) {
  const packed = createReadStream(copy), plain = packed.pipe(createGunzip());
  packed.on("error", (error) => plain.destroy(error));
  let begun = [];
  try {
    for await (let chunk of plain) {
      for (let end; (end = chunk.indexOf(10)) >= 0; chunk = chunk.subarray(end + 1)) {
        yield Buffer.concat([...begun, chunk.subarray(0, end)]).toString();
        begun = [];
      }
      if (chunk.length) begun.push(chunk);
    }
  } finally {
    packed.destroy();
  }
  if (begun.length) throw new Error("The copy ends in the middle of a row.");
}

// The database as the copy's own migrations make it. Answers with its parts in the order they were made.
async function makeSchema(db, copy, folder) {
  const applied = [], files = readdirSync(folder);
  for await (const line of linesOf(copy)) {
    if (line.startsWith('{"table":"d1_migrations",')) applied.push(JSON.parse(line).row.name);
    else if (applied.length) break;
  }
  if (!applied.length) throw new Error("There is no list of migrations in the file: it is not a copy of the site's database.");
  const unknown = applied.filter((name) => !files.includes(name) && !renamed.includes(name));
  if (unknown.length) throw new Error(`The copy is newer than the site's code here, which does not have ${unknown.join(", ")}. Take the newest code and begin again.`);
  db.exec(migrationsTable);
  // An older checkout on Windows has some of them with CRLF. On its way to D1 wrangler makes that LF.
  for (const name of applied) if (files.includes(name)) db.exec(readFileSync(new URL(name, folder), "utf8").replaceAll("\r\n", "\n"));
  return db.prepare(partsOf).all();
}

// The rows of the copy in place of those the migrations put in. A row that was replaced while the copy
// was made is there twice, and its later line is the newer one; answers with how many were. The rows
// keep their order: some lists go by rowid, which the copy does not have.
async function fill(db, copy, tables) {
  for (const table of tables) db.exec(`DELETE FROM ${q(table)}`);
  db.exec("DELETE FROM sqlite_sequence");
  const inserts = new Map();
  let lines = 0;
  for await (const line of linesOf(copy)) {
    const { table, row } = JSON.parse(line);
    if (!inserts.has(table)) {
      if (!tables.includes(table)) throw new Error(`The copy has a table that its own migrations do not make here: ${table}.`);
      const names = Object.keys(row);
      inserts.set(table, db.prepare(`INSERT OR REPLACE INTO ${q(table)}(${names.map(q)}) VALUES(${names.map(() => "?")})`));
    }
    // A text is read back only as far as a NUL in it: all that stands after would be lost.
    inserts.get(table).run(...Object.values(row).map((value) => typeof value === "string" ? value.replaceAll("\0", "\uFFFD") : value));
    lines++;
  }
  return tables.reduce((left, table) => left - db.prepare(`SELECT COUNT(*) AS n FROM ${q(table)}`).get().n, lines);
}

// Parents before children: D1 looks at the keys after every statement.
function byParents(db, tables) {
  const order = new Set(), visit = (table, path) => {
    if (order.has(table)) return;
    if (path.includes(table)) throw new Error(`Tables that refer to each other cannot be filled one after another: ${[...path, table].join(", ")}.`);
    for (const { table: parent } of db.prepare(`PRAGMA foreign_key_list(${q(table)})`).all())
      if (parent !== table) visit(parent, [...path, table]);
    order.add(table);
  };
  for (const table of tables) visit(table, []);
  return [...order];
}

// D1 takes no row that names a missing one. The launcher's sessions hang on the site's, which are not
// in the copy; and the site writes while it is copied, so a game's rows may have come without the game,
// or the game without its players: every other has its four, and the site breaks on one that has none.
function dropOrphans(db, order) {
  const dropped = {}, note = (what, n) => { if (n) dropped[what] = (dropped[what] ?? 0) + n; };
  note("matches without match_players", db.prepare("DELETE FROM matches WHERE id NOT IN (SELECT match_id FROM match_players)").run().changes);
  for (const table of order) {
    const remove = db.prepare(`DELETE FROM ${q(table)} WHERE rowid=?`), missing = db.prepare(`PRAGMA foreign_key_check(${q(table)})`);
    for (let found; (found = missing.all()).length;)
      for (const [rowid, parent] of new Map(found.map((row) => [row.rowid, row.parent]))) {
        remove.run(rowid);
        note(`${table} without ${parent}`, 1);
      }
  }
  return dropped;
}

// When the copy was begun: it has the record that src/backups.js makes of itself before it begins.
function begunAt(db) {
  const run = db.prepare("SELECT value FROM web_settings WHERE key='backup_run'").get();
  return run ? new Date(JSON.parse(run.value).at) : null;
}

// The tables go into the copy one after another: the matches, then the players, then the results. So a
// game that ended meanwhile is there with its four results and still waits for them, and nobody would
// decide it any more; and a result may be there that its player's record does not count yet. Only what
// came since the copy was begun is looked at. The triggers are in place: they do all that follows a decision.
function catchUp(db) {
  // A minute more, for the clocks of the site and of its database are two.
  const since = new Date((begunAt(db)?.getTime() ?? 60000) - 60000).toISOString().slice(0, 19).replace("T", " ");
  const decided = db.prepare(`SELECT m.id,MAX(r.received_at) AS at FROM matches m JOIN reports r ON r.match_id=m.id
    WHERE m.status='pending' GROUP BY m.id HAVING COUNT(*)=4 AND SUM(r.result='WIN')=1 AND at>=?`).all(since);
  for (const { id, at } of decided) db.prepare("UPDATE matches SET status='validated',finalized_at=? WHERE id=?").run(at, id);
  const counted = db.prepare(`UPDATE players SET wins=wins+c.w+c.ww,losses=losses+c.l+c.wl,w3c_wins=w3c_wins+c.ww,w3c_losses=w3c_losses+c.wl
    FROM (SELECT p.id,MAX(0,SUM(r.result='WIN' AND m.mmr_pool='ladder')-p.wins+p.w3c_wins) AS w,MAX(0,SUM(r.result='LOSS' AND m.mmr_pool='ladder')-p.losses+p.w3c_losses) AS l,
        MAX(0,SUM(r.result='WIN' AND m.mmr_pool='w3c')-p.w3c_wins) AS ww,MAX(0,SUM(r.result='LOSS' AND m.mmr_pool='w3c')-p.w3c_losses) AS wl
      FROM reports r JOIN matches m ON m.id=r.match_id JOIN players p ON p.id=r.player_id
      WHERE m.ranked=1 AND m.id NOT IN (SELECT match_id FROM match_annulments) GROUP BY p.id HAVING MAX(r.received_at)>=?) c
    WHERE c.id=players.id AND c.w+c.l+c.ww+c.wl>0`).run(since).changes;
  return { decided: decided.map((match) => match.id), counted };
}

// The tables that triggers keep, so that the site reads less (migrations/0120_rows_read.sql). The copy has them
// as they were at another moment than the games, so they are filled anew, as there: the days by their triggers.
const refill = `DELETE FROM history_games; DELETE FROM history_days; DELETE FROM player_regions; DELETE FROM mmr_queue;
  INSERT INTO history_games SELECT * FROM history_lobbies UNION ALL SELECT * FROM history_matches;
  INSERT INTO player_regions SELECT * FROM player_last_regions; INSERT INTO mmr_queue SELECT * FROM mmr_due`;

// The statements that fill D1: the tables, their rows, the counters of their ids, the indexes.
function* rowStatements(db, parts, order) {
  const made = new Map(parts.filter((p) => p.type === "table").map((p) => [p.name, p.sql]));
  for (const table of order) yield made.get(table);
  yield "CREATE TABLE restore_pieces(n INTEGER PRIMARY KEY,piece TEXT NOT NULL)";
  for (const table of order) {
    const names = columnsOf(db, table), into = `INSERT INTO ${q(table)}(${names.map(q)}) `;
    const most = Math.floor(mostSteps / (names.length + 2)), select = db.prepare(`SELECT * FROM ${q(table)} ORDER BY rowid`);
    select.setReturnArrays(true);
    let rows = [], bytes = 0;
    const together = function* () {
      if (rows.length) yield `${into}VALUES\n${rows.join(",\n")}`;
      rows = [], bytes = 0;
    };
    for (const row of select.iterate()) {
      const values = row.map(literal), text = `(${values})`, size = Buffer.byteLength(text) + 2;
      if (rows.length === most || bytes + size > mostBytes) yield* together();
      if (size > mostBytes) yield* longRow(into, row, values);
      else rows.push(text), bytes += size;
    }
    yield* together();
  }
  yield "DROP TABLE restore_pieces";
  const counters = db.prepare("SELECT name,seq FROM sqlite_sequence ORDER BY name").all();
  yield "DELETE FROM sqlite_sequence";
  yield `INSERT INTO sqlite_sequence(name,seq) VALUES${counters.map((c) => `(${literal(c.name)},${c.seq})`)}`;
  for (const part of parts) if (part.type === "index") yield part.sql;
}

// A row longer than a statement may be: its longest texts go into a table of pieces first and are put
// together inside the INSERT, so the checks of the table see them whole.
function* longRow(into, row, values) {
  let n = 0;
  while (Buffer.byteLength(values.join()) > mostBytes) {
    const at = values.reduce((longest, value, i) => value.length > values[longest].length ? i : longest, 0), from = n + 1;
    for (let begin = 0, end; begin < row[at].length; begin = end) {
      end = Math.min(row[at].length, begin + pieceLength);
      // Not between the two halves of an emoji.
      if (end < row[at].length && /[\uD800-\uDBFF]/.test(row[at][end - 1])) end--;
      yield `INSERT INTO restore_pieces(n,piece) VALUES(${++n},${literal(row[at].slice(begin, end))})`;
    }
    values[at] = `(SELECT group_concat(piece,'') FROM (SELECT piece FROM restore_pieces WHERE n BETWEEN ${from} AND ${n} ORDER BY n))`;
  }
  yield `${into}SELECT ${values}`;
  yield "DELETE FROM restore_pieces";
}

// Makes the copy's database in the folder: base.sqlite, the same that D1 will have, and rows.sql, which fills D1.
export async function makeBase(copy, folder, migrations = new URL("../migrations/", import.meta.url)) {
  // SQLite's own temporary database, gone when it is closed.
  const db = new DatabaseSync(""), fast = "PRAGMA synchronous=OFF; PRAGMA cache_size=-200000";
  try {
    db.exec(fast);
    const parts = await makeSchema(db, copy, migrations), tables = parts.filter((p) => p.type === "table").map((p) => p.name);
    const triggers = parts.filter((p) => p.type === "trigger");
    for (const { name } of triggers) db.exec(`DROP TRIGGER ${q(name)}`);
    db.exec("PRAGMA foreign_keys=OFF; BEGIN");
    const twice = await fill(db, copy, tables), order = byParents(db, tables), dropped = dropOrphans(db, order);
    for (const { sql } of triggers) db.exec(sql);
    const caughtUp = catchUp(db);
    if (tables.includes("history_games")) db.exec(refill);
    const count = db.prepare("SELECT seq FROM sqlite_sequence WHERE name=?"), begin = db.prepare("INSERT INTO sqlite_sequence(name,seq) VALUES(?,0)");
    for (const { name, sql } of parts) if (/\bAUTOINCREMENT\b/i.test(sql) && !count.get(name)) begin.run(name);
    db.exec(`UPDATE sqlite_sequence SET seq=seq+${idsAhead}; COMMIT`);

    mkdirSync(folder, { recursive: true });
    const base = join(folder, "base.sqlite"), file = join(folder, "rows.sql");
    rmSync(base, { force: true });
    const same = new DatabaseSync(base, { limits }), out = openSync(file, "w");
    try {
      same.exec(fast + "; BEGIN");
      for (const sql of rowStatements(db, parts, order)) {
        same.exec(sql);
        writeSync(out, sql + ";\n");
      }
      const measures = order.map((table) => measureOf(db, table)), size = measures.map((sql) => db.prepare(sql).get());
      expectSame(size, measures.map((sql) => same.prepare(sql).get()));
      // In the order they were made: of two triggers for one event the last made goes first.
      const rules = parts.filter((p) => p.type === "view" || p.type === "trigger").map((p) => p.sql);
      for (const sql of rules) same.exec(sql);
      same.exec("COMMIT");
      return { base, file, parts, rules, measures, size, rows: size.reduce((sum, table) => sum + table.n, 0), tables: tables.length,
        twice, dropped, ...caughtUp, ...await stateOf(same, caughtUp.decided) };
    } finally {
      closeSync(out);
      same.close();
    }
  } finally {
    db.close();
  }
}

// How many rows a table has and how long all they hold is, to compare two databases by. A number with
// a fraction is measured to three places: how the rest is written depends on SQLite's version.
const measureOf = (db, table) => `SELECT ${literal(table)} AS name,COUNT(*) AS n,SUM(${columnsOf(db, table).map(q)
  .map((c) => `IFNULL(LENGTH(IIF(typeof(${c})='real',CAST(${c}*1000 AS INTEGER),${c})),-1)`).join("+")}) AS size FROM ${q(table)}`;
function expectSame(expected, found) {
  const other = expected.filter((a, i) => a.name !== found[i]?.name || a.n !== found[i].n || a.size !== found[i].size);
  if (other.length) throw new Error(`Other rows than in the copy: ${other.map((a) => a.name).join(", ")}.`);
}

// What is in the database, and whether the ratings in it are those of its games.
async function stateOf(db, decided) {
  return { begun: begunAt(db)?.toISOString() ?? null, ratings: await rated(db, decided),
    ...db.prepare("SELECT (SELECT COUNT(*) FROM matches) AS games,(SELECT MAX(created_at) FROM matches) AS last,(SELECT COUNT(*) FROM web_users) AS people").get() };
}

// A game rated while the copy was made, or a recount of them all, may have left the ratings half one and half
// the other. They are whole when the players have as many rated games as there are, which is the site's own
// question; when every game but those decided here has its rating (the site rates those itself, on its first
// request); and when each rating goes on from the player's one before, down to the one the player has.
async function rated(db, decided) {
  // The question is today's: a copy from before the seasons has not all it asks for, and there is no answer.
  const all = await poolStatus({ prepare: (sql) => ({ first: async () => db.prepare(sql).get() }) }).catch(() => null);
  if (!all) return null;
  const settled = db.prepare("SELECT 1 FROM mmr_settlements WHERE match_id=?"), waiting = decided.filter((id) => !settled.get(id)).length;
  return all.separated && all.ladder_matches + all.w3c_matches === all.ladder_settled + all.w3c_settled + waiting && !db.prepare(`SELECT 1
    FROM (SELECT e.player_id,m.mmr_pool AS pool,e.games_before AS games,e.mmr_before AS mmr,e.mmr_after AS after,LAG(e.mmr_after) OVER own AS last,LEAD(1) OVER own AS more
      FROM mmr_events e JOIN matches m ON m.id=e.match_id WINDOW own AS (PARTITION BY e.player_id,m.mmr_pool ORDER BY e.rowid)) e JOIN players p ON p.id=e.player_id
    WHERE (e.games>0 AND e.mmr IS NOT e.last) OR (e.more IS NULL AND e.after<>CASE WHEN e.pool='w3c' THEN IIF(p.w3c_mmr_games>0,p.w3c_mmr,e.after) ELSE IIF(p.mmr_games>0,p.mmr,e.after) END) LIMIT 1`).get();
}

// Fills the D1 database with what makeBase made. `d1` is { ask(sql), load(file) }, wrangler by default.
export async function fillD1(name, made, d1 = wrangler(name)) {
  const [there] = await d1.ask(partsOf);
  if (there.length) throw new Error(`The database ${name} is not empty: it has ${there[0].name} and ${there.length - 1} more. A copy goes only into a new one.`);
  await d1.load(made.file);
  const found = [];
  for (const sql of calls(made.measures)) found.push(...(await d1.ask(sql)).map(([row]) => row));
  expectSame(made.size, found);
  // Views and triggers go the way the migrations do, which is known to take them.
  for (const sql of calls(made.rules)) await d1.ask(sql);
  const plain = (parts) => parts.map((p) => [p.type, p.name, p.sql].join(" ")).sort().join("\n");
  if (plain((await d1.ask(partsOf))[0]) !== plain(made.parts)) throw new Error(`The database ${name} has all the rows, but not all the indexes, views and triggers.`);
}

// Several statements a call, and no more than the command line of Windows takes, which is 32 thousand characters.
function* calls(statements) {
  let call = "";
  for (const sql of statements) {
    if (call.length + sql.length > 12000 && call) yield call, call = "";
    call += sql + ";\n";
  }
  if (call) yield call;
}

function wrangler(name) {
  const program = join(dirname(createRequire(import.meta.url).resolve("wrangler/package.json")), "bin/wrangler.js");
  const run = (args, out) => {
    try {
      return execFileSync(process.execPath, [program, "d1", "execute", name, "--remote", "--yes", ...args],
        { cwd: fileURLToPath(new URL("..", import.meta.url)), encoding: "utf8", maxBuffer: 1 << 28, stdio: ["ignore", out, "inherit"] });
    } catch (error) {
      throw new Error(`wrangler could not do its part for ${name}: ${error.stdout || "see above"}`);
    }
  };
  return { ask: async (sql) => JSON.parse(run(["--json", "--command", sql], "pipe")).map((answer) => answer.results),
    load: async (file) => { run(["--file", file], "inherit"); } };
}

if (import.meta.main) {
  const [copy, flag, name] = process.argv.slice(2);
  if (!copy || (flag && (flag !== "--into" || !name))) throw new Error("Usage: node tools/restore-backup.mjs <day>.ndjson.gz [--into <new D1 database>]");
  const made = await makeBase(copy, resolve(copy.replace(/(\.ndjson)?(\.gz)?$/, "") + ".base"));
  console.log(`The copy was begun at ${made.begun ?? "a time it does not tell"}. It has ${made.rows} rows of ${made.tables} tables: ${made.games} games, the last of ${made.last}, and ${made.people} people.
Left out, for what they belong to is not in the copy: ${Object.entries(made.dropped).map(([what, n]) => `${what} ${n}`).join(", ") || "nothing"}.
Written twice while the copy was made, the later row taken: ${made.twice}.
Ended while the copy was made, and decided here by their results: ${made.decided.join(", ") || "none"}. Players whose record lacked a result: ${made.counted}.
The ratings are ${made.ratings === null ? "not looked at, the copy is too old for that" : made.ratings ? "those of the games" : "NOT those of the games: count them anew after the switch"}.
The database is in ${made.base}`);
  if (name) {
    await fillD1(name, made);
    console.log(`The D1 database ${name} has all of it. The switch of the site to it is the next step of docs/restore.md.`);
  }
}
