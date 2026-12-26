import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/worker.js";
import { refillQueue, settleMmr } from "../src/mmr.js";
import { rebuildPools } from "../src/mmr-rebuild.js";
import { ballot, environment, registration, send } from "./helpers.js";

const queue = (e) => e.db.prepare("SELECT match_id FROM mmr_queue ORDER BY match_id").all().map((r) => r.match_id);
const settled = (e) => e.db.prepare("SELECT match_id FROM mmr_settlements ORDER BY match_id").all().map((r) => r.match_id);
// Four players, their reports and a match that is validated without any of the site's code: nobody has rated it.
function validated(e, id, at = "2026-11-20 10:00:00", { status = "validated", ranked = 1 } = {}) {
  e.db.prepare("INSERT INTO matches(id,map_version,ranked,created_at) VALUES(?,'1.59a',?,?)").run(id, ranked, at);
  for (let slot = 0; slot < 4; slot++) {
    e.db.prepare("INSERT INTO players(id,battletag) VALUES(?,?) ON CONFLICT DO NOTHING").run("p" + slot, `Player${slot}#1234`);
    e.db.prepare("INSERT INTO match_players(match_id,player_id,slot) VALUES(?,?,?)").run(id, "p" + slot, slot);
    e.db.prepare("INSERT INTO reports(match_id,player_id,result,received_at) VALUES(?,?,?,?)").run(id, "p" + slot, slot ? "LOSS" : "WIN", at);
  }
  e.db.prepare("UPDATE matches SET status=?,finalized_at=? WHERE id=?").run(status, at, id);
}
const custom = (e, id, decided = Date.parse("2026-11-20T10:01:00Z")) => e.db.prepare(`INSERT INTO custom_games
  (id,collector_id,status,created_at,first_valid_at,decided_at,fingerprint,source,number) VALUES(?,'test','admitted',?,?,?,'f','custom',1)`)
  .run(id, decided, decided, decided);
const lobby = (e, id, match = null) => {
  e.db.prepare("INSERT INTO bots(id,name,collector_id) VALUES('bot','Bot','test') ON CONFLICT DO NOTHING").run();
  e.db.prepare(`INSERT INTO bot_games(id,bot_id,game_name,map_name,started_at,payload_hash,ladder_match_id)
    VALUES(?,'bot','Lobby','Survival Chaos Reborn','2026-11-20T10:00:00.000Z',?,?)`).run(id, "a".repeat(64), match);
};

test("the search for an unrated match reads the queue, not the matches", async (t) => {
  const e = await environment(t), asked = [], prepare = e.DB.prepare;
  e.DB.prepare = (sql) => { asked.push(sql); return prepare(sql); };
  validated(e, "match-queue-000001");
  await settleMmr(e.DB);
  const search = asked.find((sql) => /^SELECT m\.id,m\.mmr_pool/.test(sql)), write = asked.find((sql) => /^INSERT INTO mmr_settlements/.test(sql));
  for (const sql of [search, write]) {
    const plan = e.db.prepare("EXPLAIN QUERY PLAN " + sql).all().map((r) => r.detail);
    assert.ok(plan.some((step) => /^SCAN q\b/.test(step)), plan.join("; "));
    assert.ok(plan.some((step) => /^SEARCH m USING .*\(id=\?\)/.test(step)), plan.join("; "));
    assert.ok(!plan.some((step) => /^SCAN (m|s|c|g)\b|matches_recent/.test(step)), plan.join("; "));
  }
});

test("a validated match waits in the queue until it is rated, the oldest first", async (t) => {
  const e = await environment(t);
  validated(e, "match-queue-000002", "2026-11-20 11:00:00");
  validated(e, "match-queue-000001", "2026-11-20 12:00:00");
  validated(e, "match-queue-void01", "2026-11-20 10:00:00", { status: "void" });
  validated(e, "match-queue-test01", "2026-11-20 10:00:00", { ranked: 0 });
  e.db.exec("INSERT INTO matches(id,map_version) VALUES('match-queue-pending','1.59a')");
  assert.deepEqual(queue(e), ["match-queue-000001", "match-queue-000002"]);
  await settleMmr(e.DB);
  assert.deepEqual(queue(e), []);
  assert.deepEqual(e.db.prepare("SELECT match_id FROM mmr_settlements ORDER BY rowid").all().map((r) => r.match_id),
    ["match-queue-000002", "match-queue-000001"]);
});

test("a game reported by its four players goes through the queue and leaves it", async (t) => {
  const e = await environment(t), { match_id: id } = registration();
  await send(e, "/v1/matches", registration());
  for (let slot = 0; slot < 4; slot++) assert.deepEqual([(await send(e, "/v1/reports", ballot(slot))).status, queue(e)], [201, []]);
  assert.deepEqual(settled(e), [id]);
});

test("a custom game that moves no rating is not in the queue until it is found to be a hosted lobby's", async (t) => {
  const e = await environment(t);
  for (const id of ["g00000000000000a", "g00000000000000b"]) { custom(e, id); e.db.exec("UPDATE custom_games SET number=NULL"); validated(e, id); }
  // One decided before the moment they stopped to count is rated as it was.
  custom(e, "g00000000000000c", Date.parse("2026-11-10T10:00:00Z")); validated(e, "g00000000000000c", "2026-11-10 10:00:00");
  assert.deepEqual(queue(e), ["g00000000000000c"]);
  await settleMmr(e.DB);
  assert.deepEqual(settled(e), ["g00000000000000c"]);
  lobby(e, "lobby-1", "g00000000000000a");
  assert.deepEqual(queue(e), ["g00000000000000a"]);
  lobby(e, "lobby-2");
  e.db.exec("UPDATE bot_games SET ladder_match_id='g00000000000000b' WHERE id='lobby-2'");
  assert.deepEqual(queue(e), ["g00000000000000a", "g00000000000000b"]);
  await settleMmr(e.DB);
  assert.deepEqual([queue(e), settled(e).length], [[], 3]);
});

test("a declaration taken back makes its match an ordinary one", async (t) => {
  const e = await environment(t);
  for (const id of ["g00000000000000a", "g00000000000000b"]) { custom(e, id); e.db.exec("UPDATE custom_games SET number=NULL"); validated(e, id); }
  assert.deepEqual(queue(e), []);
  e.db.exec("UPDATE custom_games SET status='refused' WHERE id='g00000000000000a'");
  assert.deepEqual(queue(e), ["g00000000000000a"]);
  e.db.exec("DELETE FROM custom_games WHERE id='g00000000000000b'");
  assert.deepEqual(queue(e), ["g00000000000000a", "g00000000000000b"]);
});

test("a match no longer validated leaves the queue, and one validated again comes back", async (t) => {
  const e = await environment(t);
  validated(e, "match-queue-000001");
  e.db.exec("UPDATE matches SET status='void'");
  assert.deepEqual(queue(e), []);
  e.db.exec("UPDATE matches SET status='validated'");
  assert.deepEqual(queue(e), ["match-queue-000001"]);
  await settleMmr(e.DB);
  // Voided and validated again with its settlement in place, it is rated already.
  e.db.exec("UPDATE matches SET status='void'; UPDATE matches SET status='validated'");
  assert.deepEqual(queue(e), []);
  e.db.exec("DELETE FROM mmr_events; DELETE FROM mmr_settlements");
  assert.deepEqual(queue(e), ["match-queue-000001"]);
});

test("a rebuild of the ranking leaves the queue empty, and an annulled game out of it", async (t) => {
  const e = await environment(t);
  for (const n of [1, 2, 3]) validated(e, "match-queue-00000" + n, `2026-11-20 1${n}:00:00`);
  await rebuildPools(e.DB, { now: Date.now(), actor: null, game: "survival-chaos" });
  assert.deepEqual([queue(e), settled(e).length], [[], 3]);
  await rebuildPools(e.DB, { now: Date.now(), actor: null, game: "survival-chaos", change: { match_id: "match-queue-000002", action: "annul", reason: "test" } });
  assert.deepEqual([queue(e), settled(e)], [[], ["match-queue-000001", "match-queue-000003"]]);
  await rebuildPools(e.DB, { now: Date.now(), actor: null, game: "survival-chaos", change: { match_id: "match-queue-000002", action: "restore" } });
  assert.deepEqual([queue(e), settled(e).length], [[], 3]);
});

test("the migration puts the matches that wait already into the queue", async (t) => {
  const e = await environment(t, { through: "0119" });
  validated(e, "match-queue-000001");
  custom(e, "g00000000000000a"); validated(e, "g00000000000000a");
  e.db.exec(readFileSync(new URL("../migrations/0120_rows_read.sql", import.meta.url), "utf8"));
  assert.deepEqual(queue(e), ["match-queue-000001"]);
  await settleMmr(e.DB);
  assert.deepEqual([queue(e), settled(e)], [[], ["match-queue-000001"]]);
});

test("once an hour the whole history is searched, and a match missing from the queue is rated", async (t) => {
  const e = await environment(t), said = t.mock.method(console, "error", () => {});
  const minute = (at) => worker.scheduled({ cron: "* * * * *", scheduledTime: Date.parse(at) }, e);
  validated(e, "match-queue-000001");
  await refillQueue(e.DB);
  assert.equal(said.mock.callCount(), 0, "a match that stands in the queue is not a missing one");
  e.db.exec("DELETE FROM mmr_queue");
  await minute("2026-11-20T10:29:00Z");
  assert.deepEqual(settled(e), []);
  await minute("2026-11-20T10:30:00Z");
  assert.deepEqual([settled(e), queue(e)], [["match-queue-000001"], []]);
  assert.deepEqual(said.mock.calls.map((c) => c.arguments).filter(([name]) => /mmr_queue/.test(name)), [["w3ladder_mmr_queue_missed", 1, "match-queue-000001"]]);
});
