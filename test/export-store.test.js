import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
import { refreshExports } from "../src/daily-exports.js";
import { environment, request } from "./helpers.js";

// The bucket as the runtime gives it, as far as the store uses it.
function bucket() {
  const objects = new Map();
  return { objects,
    get: async (key) => objects.has(key) ? { text: async () => objects.get(key).body, customMetadata: objects.get(key).customMetadata } : null,
    head: async (key) => objects.has(key) ? { customMetadata: objects.get(key).customMetadata } : null,
    put: async (key, body, options = {}) => { objects.set(key, { body, customMetadata: options.customMetadata }); },
    // Two objects a page, as a listing with records may be cut short.
    list: async ({ prefix, cursor = 0 }) => {
      const all = [...objects].filter(([key]) => key.startsWith(prefix)).map(([key, value]) => ({ key, customMetadata: value.customMetadata }));
      return { objects: all.slice(cursor, cursor + 2), truncated: cursor + 2 < all.length, cursor: cursor + 2 };
    },
    delete: async (keys) => { for (const key of [keys].flat()) objects.delete(key); } };
}
// An environment with the bucket, a clock the test moves and a count of the statements the database runs.
async function kept(t) {
  const e = await environment(t), clock = Date.now, prepare = e.DB.prepare;
  let now = Date.parse("2026-11-20T12:00:00Z"), statements = 0;
  Date.now = () => now;
  t.after(() => { Date.now = clock; });
  e.REPLAYS = bucket();
  e.DB.prepare = (sql) => { statements++; return prepare(sql); };
  const read = async (path, headers = {}) => {
    const before = statements, response = await worker.fetch(new Request("https://w3battle.net" + path, { headers }), e);
    const body = response.status === 200 ? await response.json() : null;
    return { response, body, numbers: body?.matches.map((m) => m.game_number).sort(), statements: statements - before };
  };
  return { e, read, advance: (ms) => { now += ms; }, stored: () => [...e.REPLAYS.objects.keys()].filter((key) => key.startsWith("exports/")).sort() };
}
// A W3Champions game of the given day, by its number.
const game = (e, day, number) => e.db.exec(`INSERT INTO matches(id,map_version,map_name,ranked) VALUES('w${number}','1.59a','Survival Chaos Reborn',1);
  INSERT INTO w3c_imports(w3c_id,match_id,number,started_at,ended_at,imported_at)
    VALUES('00000000000000000000abc${number}','w${number}',${number},'${day}T09:00:00.000Z','${day}T10:00:00.000Z',0);`);
const path = (day) => `/exports/daily/${day}.json`;

test("an older day's document is stored on its first read and then served with no database read", async (t) => {
  const { e, read, advance, stored } = await kept(t);
  game(e, "2026-11-01", 1);
  const first = await read(path("2026-11-01"));
  assert.deepEqual(first.numbers, [1]);
  assert.ok(first.statements > 0);
  assert.deepEqual(stored(), ["exports/daily/2026-11-01.json"]);
  game(e, "2026-11-01", 2);
  advance(3600000);
  const again = await read(path("2026-11-01"));
  assert.deepEqual(again.numbers, [1], "the stored document, whatever was written since");
  assert.equal(again.statements, 0, "not even to settle ratings");
  assert.equal(again.response.headers.get("ETag"), first.response.headers.get("ETag"));
  const unchanged = await read(path("2026-11-01"), { "If-None-Match": first.response.headers.get("ETag") });
  assert.equal(unchanged.response.status, 304);
  assert.equal(unchanged.statements, 0);
});

test("today's and yesterday's documents are never stored and follow every write", async (t) => {
  const { e, read, stored } = await kept(t);
  for (const [day, number] of [["2026-11-20", 1], ["2026-11-19", 3]]) {
    game(e, day, number);
    assert.deepEqual((await read(path(day))).numbers, [number]);
    game(e, day, number + 1);
    assert.deepEqual((await read(path(day))).numbers, [number, number + 1]);
  }
  assert.deepEqual(stored(), []);
});

test("a request that names a revision reads the day as it is and leaves that as the stored document", async (t) => {
  const { e, read } = await kept(t);
  game(e, "2026-11-01", 1);
  await read(path("2026-11-01"));
  game(e, "2026-11-01", 2);
  assert.deepEqual((await read(path("2026-11-01"))).numbers, [1]);
  assert.deepEqual((await read(path("2026-11-01") + "?revision=7")).numbers, [1, 2]);
  const after = await read(path("2026-11-01"));
  assert.deepEqual(after.numbers, [1, 2], "a moderator's correction shows to everyone at once");
  assert.equal(after.statements, 0);
});

test("no document is stored for a day without games, whoever asks", async (t) => {
  const { read, stored } = await kept(t);
  assert.deepEqual((await read(path("2026-10-05"))).numbers, []);
  assert.deepEqual((await read(path("1999-01-01") + "?revision=1")).numbers, []);
  assert.deepEqual(stored(), []);
});

test("the background refresh reads one day a call: the missing, then the miscounted, then those unread for half an hour", async (t) => {
  const { e, read, advance, stored } = await kept(t);
  const refresh = () => refreshExports(e.DB, e.REPLAYS);
  game(e, "2026-11-01", 1); game(e, "2026-11-02", 2); game(e, "2026-11-03", 3); game(e, "2026-11-19", 9);
  // Days nobody asked for are stored one a call; the two newest days are left alone.
  assert.deepEqual([await refresh(), await refresh(), await refresh()].sort(), ["2026-11-01", "2026-11-02", "2026-11-03"]);
  assert.equal(stored().length, 3);
  assert.equal(await refresh(), null, "every copy is at the current revision");
  const idle = await (async () => { let n = 0; const prepare = e.DB.prepare; e.DB.prepare = (sql) => { n++; return prepare(sql); }; await refresh(); e.DB.prepare = prepare; return n; })();
  assert.equal(idle, 1, "with nothing to do a pass asks for the revision alone");
  // A game is added to one older day: its copy goes first, though it was not read the longest ago.
  advance(60000);
  game(e, "2026-11-03", 4);
  assert.equal(await refresh(), "2026-11-03");
  assert.deepEqual((await read(path("2026-11-03"))).numbers, [3, 4]);
  // The others are behind the revision with the counts they had: they wait until half an hour after
  // they were read, then go one a call.
  assert.equal(await refresh(), null);
  advance(28 * 60000);
  assert.equal(await refresh(), null);
  advance(60000);
  assert.deepEqual([await refresh(), await refresh()].sort(), ["2026-11-01", "2026-11-02"]);
  assert.equal(await refresh(), null);
  // A day whose games are gone loses its copy.
  e.db.exec("DELETE FROM w3c_imports WHERE match_id='w1'; DELETE FROM matches WHERE id='w1'");
  assert.equal(await refresh(), "2026-11-01");
  assert.ok(!stored().includes("exports/daily/2026-11-01.json"));
});

test("a copy the refresh has not reached for six hours is read again by the request", async (t) => {
  const { e, read, advance } = await kept(t);
  game(e, "2026-11-01", 1);
  await read(path("2026-11-01"));
  game(e, "2026-11-01", 2);
  advance(6 * 3600000 - 1000);
  assert.deepEqual((await read(path("2026-11-01"))).numbers, [1]);
  advance(1000);
  assert.deepEqual((await read(path("2026-11-01"))).numbers, [1, 2]);
});

test("the minute's sweep refreshes one older day", async (t) => {
  const { e, stored } = await kept(t), documents = () => stored().filter((key) => key.startsWith("exports/daily/")).length;
  game(e, "2026-11-01", 1); game(e, "2026-11-02", 2);
  await worker.scheduled({}, e);
  assert.equal(documents(), 1);
  // The builds are counted in the same sweep, from the site's view of the day, which is kept beside the document from then on.
  assert.equal(stored().filter((key) => key.startsWith("exports/site/")).length, 1);
  await worker.scheduled({}, e);
  assert.equal(documents(), 2);
});

test("the site's view of a day carries the fields the pages read and nothing else", async (t) => {
  const { e, read } = await kept(t);
  game(e, "2026-11-20", 1);
  const whole = await read(path("2026-11-20")), view = await read(path("2026-11-20") + "?view=site");
  assert.equal(view.body.view, "site");
  assert.equal(view.body.total_matches, 1);
  assert.deepEqual(Object.keys(view.body.matches[0]).sort(), ["created_at", "finalized_at", "game_name", "game_number", "id", "map_version",
    "players", "replay_url", "source", "started_at", "statistics", "status", "timeline"]);
  for (const name of ["id", "game_number", "source", "status", "started_at", "replay_url"])
    assert.deepEqual(view.body.matches[0][name], whole.body.matches[0][name]);
  assert.notEqual(view.response.headers.get("ETag"), whole.response.headers.get("ETag"));
  assert.ok(JSON.stringify(view.body).length < JSON.stringify(whole.body).length);
  assert.equal((await read(path("2026-11-20") + "?view=card")).response.status, 400);
  const unchanged = await read(path("2026-11-20") + "?view=site", { "If-None-Match": view.response.headers.get("ETag") });
  assert.equal(unchanged.response.status, 304);
});

test("an older day's view is stored beside the document and made again when the document is replaced", async (t) => {
  const { e, read, stored } = await kept(t);
  game(e, "2026-11-01", 1);
  const first = await read(path("2026-11-01") + "?view=site");
  assert.deepEqual(first.numbers, [1]);
  assert.deepEqual(stored(), ["exports/daily/2026-11-01.json", "exports/site/2026-11-01.json"]);
  game(e, "2026-11-01", 2);
  const again = await read(path("2026-11-01") + "?view=site");
  assert.deepEqual(again.numbers, [1]);
  assert.equal(again.statements, 0);
  assert.equal(again.response.headers.get("ETag"), first.response.headers.get("ETag"));
  // The background refresh replaces the document (its count of games changed); the view follows with no database read.
  assert.equal(await refreshExports(e.DB, e.REPLAYS), "2026-11-01");
  const after = await read(path("2026-11-01") + "?view=site");
  assert.deepEqual(after.numbers, [1, 2]);
  assert.equal(after.statements, 0);
  // A moderator's page names the revision: the day as it is now, and both stored forms with it.
  game(e, "2026-11-01", 3);
  assert.deepEqual((await read(path("2026-11-01") + "?view=site&revision=9")).numbers, [1, 2, 3]);
  assert.deepEqual((await read(path("2026-11-01") + "?view=site")).numbers, [1, 2, 3]);
  assert.deepEqual((await read(path("2026-11-01"))).numbers, [1, 2, 3]);
});

test("the view of a day stored before views were kept is made from the stored document", async (t) => {
  const { e, read, stored } = await kept(t);
  game(e, "2026-11-01", 1);
  await read(path("2026-11-01"));
  assert.deepEqual(stored(), ["exports/daily/2026-11-01.json"]);
  const view = await read(path("2026-11-01") + "?view=site");
  assert.deepEqual(view.numbers, [1]);
  assert.equal(view.statements, 0);
  assert.equal(view.body.view, "site");
  assert.equal(stored().length, 2);
});

test("no view is stored for a day without games, and a day that lost its games loses both stored forms", async (t) => {
  const { e, read, stored } = await kept(t);
  assert.deepEqual((await read(path("2026-10-05") + "?view=site")).numbers, []);
  assert.deepEqual(stored(), []);
  game(e, "2026-11-01", 1);
  await read(path("2026-11-01") + "?view=site");
  e.db.exec("DELETE FROM w3c_imports WHERE match_id='w1'; DELETE FROM matches WHERE id='w1'");
  assert.equal(await refreshExports(e.DB, e.REPLAYS), "2026-11-01");
  assert.deepEqual(stored(), []);
});

// The page of one game asks for that game alone (loadGame, web/modules/10-data-03.js).
const alone = (id) => `/exports/daily/match/${id}.json?view=site`;

test("one game is answered out of its day's document, without the day being read again", async (t) => {
  const { e, read, stored } = await kept(t);
  game(e, "2026-11-01", 1); game(e, "2026-11-01", 2); game(e, "2026-11-20", 3);
  // The first to ask for an older day has it stored, as with the day itself.
  const first = await read(alone("w1"));
  assert.deepEqual(first.numbers, [1]);
  assert.equal(first.body.date, "2026-11-01");
  assert.equal(first.body.total_matches, 1);
  assert.deepEqual(stored(), ["exports/daily/2026-11-01.json", "exports/site/2026-11-01.json"]);
  const second = await read(alone("w2"));
  assert.deepEqual(second.numbers, [2]);
  assert.equal(second.statements, 1, "one look for the day the game is of");
  const day = await read(path("2026-11-01") + "?view=site");
  assert.deepEqual([first.body.matches[0], second.body.matches[0]], day.body.matches, "the game as its day gives it");
  // Without the site's view the game comes whole, from the whole document.
  const whole = await read(alone("w1").replace("?view=site", ""));
  assert.deepEqual(whole.body.matches[0], (await read(path("2026-11-01"))).body.matches.find((m) => m.id === "w1"));
  assert.ok("mmd" in whole.body.matches[0]);
  // The answer has a name of its own, by which it is not sent again.
  const again = await read(alone("w2"), { "If-None-Match": second.response.headers.get("ETag") });
  assert.equal(again.response.status, 304);
  assert.notEqual(second.response.headers.get("ETag"), first.response.headers.get("ETag"));
});

test("one game follows its day: today's every write, an older day's the stored document, or the day as it is now", async (t) => {
  const { e, read } = await kept(t), status = async (address) => (await read(address)).body.matches[0].status;
  game(e, "2026-11-01", 1); game(e, "2026-11-20", 3);
  const annul = (id) => e.db.exec(`UPDATE matches SET status='void' WHERE id='${id}'`);
  assert.deepEqual([await status(alone("w1")), await status(alone("w3"))], ["pending", "pending"]);
  annul("w1"), annul("w3");
  assert.equal(await status(alone("w3")), "void");
  assert.equal(await status(alone("w1")), "pending");
  // The page of the moderator who has just corrected the game names the revision, and the correction is stored for everyone.
  assert.equal(await status(alone("w1") + "&revision=9"), "void");
  assert.equal(await status(alone("w1")), "void");
});

test("a bot's game without a match is found by its own id, and an id of no game by none", async (t) => {
  const { e, read } = await kept(t);
  e.db.exec(`INSERT INTO bots(id,name,collector_id) VALUES('b','Bot','test');
    INSERT INTO bot_games(id,bot_id,game_name,game_number,map_name,map_version,started_at,payload_hash)
      VALUES('fell-apart','b','Survival Chaos #7',7,'Survival Chaos Reborn','1.59a','2026-11-20T09:00:00.000Z',hex(zeroblob(32)))`);
  const found = await read(alone("fell-apart"));
  assert.equal(found.body.matches[0].status, "untracked");
  assert.deepEqual(found.numbers, [7]);
  for (const id of ["none", "2026-11-20", "a%20b", "x".repeat(81)]) {
    const { response } = await read(alone(id));
    assert.equal(response.status, 404, id);
    assert.equal(response.headers.get("Cache-Control"), "no-store");
    assert.equal(response.headers.get("Access-Control-Allow-Origin"), "*");
  }
  assert.equal((await read(alone("fell-apart").replace("site", "card"))).response.status, 400);
});

test("no table is read through to find the day of a game", async (t) => {
  const { e, read } = await kept(t), prepare = e.DB.prepare, asked = [];
  e.DB.prepare = (sql) => { asked.push(sql); return prepare(sql); };
  await read(alone("none"));
  e.DB.prepare = prepare;
  assert.equal(asked.length, 2);
  for (const sql of asked) {
    const { results } = await prepare("EXPLAIN QUERY PLAN " + sql).bind("none").all();
    // "SCAN h" goes through what was found by the id: one game at most.
    assert.deepEqual(results.map((r) => r.detail).filter((step) => step.startsWith("SCAN")), ["SCAN h"]);
  }
});

test("the count of games in progress is left in the bucket by the minute's sweep and read from there", async (t) => {
  const { e, advance } = await kept(t);
  let statements = 0;
  const prepare = e.DB.prepare;
  e.DB.prepare = (sql) => { statements++; return prepare(sql); };
  const activity = async () => { const before = statements, body = await (await worker.fetch(request("/v1/activity"), e)).json(); return { body, statements: statements - before }; };
  assert.equal((await activity()).statements, 1, "nothing kept yet: the request counts");
  await worker.scheduled({}, e);
  const kept1 = await activity();
  assert.equal(kept1.statements, 0);
  assert.deepEqual([kept1.body.players, kept1.body.matches], [0, 0]);
  advance(3 * 60000);
  assert.equal((await activity()).statements, 1, "the sweep left nothing for three minutes: the request counts again");
});
