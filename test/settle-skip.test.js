import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
import { settleMmr } from "../src/mmr.js";
import { ballot, edgeCache, environment, registration, request, send } from "./helpers.js";
import { declare, gameId, record, T0 } from "./custom-games-fixture.js";

// Counts how often the search for an unrated match (it walks every validated match) is run.
function searches(e) {
  const prepare = e.DB.prepare;
  let n = 0;
  e.DB.prepare = (sql) => { if (/NOT EXISTS\(SELECT 1 FROM mmr_settlements/.test(sql) && !/^\s*INSERT/.test(sql)) n++; return prepare(sql); };
  return { taken: () => { const was = n; n = 0; return was; } };
}

test("reads search for unrated matches once per export revision", async (t) => {
  const e = await environment(t), count = searches(e);
  const read = async () => assert.equal((await worker.fetch(request("/v1/summary"), e)).status, 200);
  await read();
  assert.equal(count.taken(), 1);
  await read(); await read();
  assert.equal(count.taken(), 0, "nothing was written since the search that found nothing");
  // Any write to the tables the ratings are settled from moves the revision: the next read searches again.
  e.db.exec("INSERT INTO matches(id,map_version,ranked) VALUES('later','1.59a',1)");
  await read();
  assert.equal(count.taken(), 1);
  await read();
  assert.equal(count.taken(), 0);
});

test("a game validated by its reports is rated, and the reads after it search once more and then rest", async (t) => {
  const e = await environment(t), count = searches(e);
  const top = async () => (await (await worker.fetch(request("/v1/players?battletag=Alpha%231234"), e)).json()).mmr_games;
  await worker.fetch(request("/v1/summary"), e);
  await send(e, "/v1/matches", registration());
  for (let slot = 0; slot < 4; slot++) await send(e, "/v1/reports", ballot(slot));
  count.taken();
  assert.equal(await top(), 1, "the winner's game is counted in the rating");
  assert.ok(count.taken() <= 1);
  await top();
  assert.equal(count.taken(), 0);
});

test("a match opened from the history searches for unrated matches only after a write", async (t) => {
  const e = await environment(t), count = searches(e), match = registration();
  await send(e, "/v1/matches", match);
  const open = async () => assert.equal((await worker.fetch(request("/v1/matches/" + match.match_id), e)).status, 200);
  await open();
  count.taken();
  await open(); await open();
  assert.equal(count.taken(), 0);
  e.db.exec("INSERT INTO matches(id,map_version,ranked) VALUES('later','1.59a',1)");
  await open();
  assert.equal(count.taken(), 1);
});

test("instances share a search at the edge, and only for its revision", async (t) => {
  edgeCache(t);
  const e = await environment(t), count = searches(e);
  // A binding of its own is an instance of its own: it has no record of the other's searches.
  const another = { ...e, DB: Object.create(e.DB) };
  const read = async (e) => assert.equal((await worker.fetch(request("/v1/summary"), e)).status, 200);
  await read(e);
  assert.equal(count.taken(), 1);
  await read(another);
  assert.equal(count.taken(), 0);
  e.db.exec("INSERT INTO matches(id,map_version,ranked) VALUES('later','1.59a',1)");
  await read(another);
  assert.equal(count.taken(), 1, "a write is not covered by the search made before it");
  await read(e);
  assert.equal(count.taken(), 0);
});

test("who comes during the search waits for its end, and a search that failed is made again", async (t) => {
  edgeCache(t);
  const e = await environment(t), prepare = e.DB.prepare;
  let end, searches = 0;
  const held = new Promise((done) => { end = done; });
  e.DB.prepare = (sql) => {
    const statement = prepare(sql);
    if (!/NOT EXISTS\(SELECT 1 FROM mmr_settlements/.test(sql) || /^\s*INSERT/.test(sql)) return statement;
    const n = ++searches;
    return { first: async () => {
      if (n === 1) throw new Error("D1 DB is overloaded");
      if (n === 2) await held;
      return statement.first();
    } };
  };
  const answers = [], read = async () => answers.push((await worker.fetch(request("/v1/summary"), e)).status);
  await read();
  const both = [read(), read()];
  await new Promise((done) => setTimeout(done, 100));
  assert.deepEqual(answers, [503], "nobody is answered from ratings not settled yet");
  end();
  await Promise.all(both);
  assert.deepEqual(answers, [503, 200, 200]);
  assert.equal(searches, 2);
});

test("the ranking is read after the match nobody has rated yet is rated", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: T0 });
  edgeCache(t);
  const e = await environment(t), { match_id: id } = registration(), at = new Date().toISOString();
  await send(e, "/v1/matches", registration());
  // Players the ranking shows already, and the match with all its reports in.
  e.db.exec("UPDATE players SET mmr_games=20");
  for (const p of e.db.prepare("SELECT player_id,slot FROM match_players WHERE match_id=?").all(id))
    e.db.prepare("INSERT INTO reports(match_id,player_id,result,received_at) VALUES(?,?,?,?)").run(id, p.player_id, p.slot ? "LOSS" : "WIN", at);
  e.db.prepare("UPDATE matches SET status='validated',finalized_at=? WHERE id=?").run(at, id);
  const { players } = await (await worker.fetch(request("/v1/leaderboard"), e)).json();
  assert.deepEqual(players.map((p) => p.mmr_games), [21, 21, 21, 21]);
});

test("a game whose minute is over is in the index of the days and in its day, though nobody has asked since", async (t) => {
  const store = edgeCache(t);
  t.mock.timers.enable({ apis: ["Date"], now: T0 });
  const count = { "index.json": (index) => index.days.reduce((n, day) => n + day.matches, 0),
    "2026-10-24.json?view=site": (day) => day.matches.length };
  for (const [path, games] of Object.entries(count)) {
    t.mock.timers.setTime(T0);
    store.clear();
    const e = await environment(t), id = gameId(1), bytes = record(id);
    const ask = async (path) => (await worker.fetch(request("/exports/daily/" + path), e)).json();
    for (let slot = 0; slot < 4; slot++) await declare(e, id, slot, bytes);
    // The index is kept before that: the game's end is no write yet, and the revision stands where it stood.
    assert.equal(count["index.json"](await ask("index.json")), 0);
    t.mock.timers.setTime(T0 + 61000);
    assert.equal(games(await ask(path)), 1, path);
  }
});

test("a request that writes does not wait for another's search", async (t) => {
  edgeCache(t);
  const e = await environment(t), { match } = caches.default, asked = [];
  caches.default.match = (key) => { asked.push(key.url); return match(key); };
  assert.equal((await send(e, "/v1/matches", registration())).status, 201);
  assert.deepEqual(asked.filter((url) => url.includes("/settled")), []);
  await worker.fetch(request("/v1/summary"), e);
  assert.ok(asked.some((url) => url.includes("/settled")), "one that reads does");
});

test("a caller that keeps no record of the revision searches every time", async (t) => {
  const e = await environment(t), count = searches(e);
  await settleMmr(e.DB);
  await settleMmr(e.DB);
  assert.equal(count.taken(), 2);
  const seen = {};
  await settleMmr(e.DB, seen);
  await settleMmr(e.DB, seen);
  assert.equal(count.taken(), 1);
});
