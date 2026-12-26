import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/worker.js";
import { exportRoute } from "../src/daily-exports.js";
import { recentMatches } from "../src/match-history.js";
import { environment, keptTables, registration, request, send } from "./helpers.js";

const map = "Survival Chaos Reborn", day = "2026-11-20";
const read = async (e, path) => { const asked = request(path); return (await exportRoute(asked, e.DB, new URL(asked.url))).json(); };
// The history as visitors get it: the list's games with their number, and the games of each day in the index and in the days.
// (Not through the worker: it would first rate these matches, and most of them have no result to rate.)
async function shown(e) {
  const { matches, pagination } = await recentMatches(e.DB, new URL("https://w3battle.net/v1/matches?limit=100")), { days } = await read(e, "/exports/daily/index.json");
  assert.equal(pagination.total, matches.length);
  assert.equal(days.reduce((n, d) => n + d.matches, 0), matches.length);
  const inDays = [];
  for (const d of days) { const { matches } = await read(e, `/exports/daily/${d.date}.json`); assert.equal(matches.length, d.matches, d.date); inDays.push(...matches.map((m) => m.id)); }
  assert.deepEqual(inDays.sort(), matches.map((m) => m.id).sort());
  return matches.map((m) => m.id);
}
const match = (e, id, at, columns = {}) => { const row = { id, map_version: "1.59a", map_name: map, created_at: at, ...columns };
  e.db.prepare(`INSERT INTO matches(${Object.keys(row)}) VALUES(${Object.keys(row).map(() => "?")})`).run(...Object.values(row)); };
const seat = (e, id) => { for (let slot = 0; slot < 4; slot++) {
  e.db.prepare("INSERT INTO players(id,battletag) VALUES(?,?) ON CONFLICT DO NOTHING").run("p" + slot, `Player${slot}#1234`);
  e.db.prepare("INSERT INTO match_players(match_id,player_id,slot) VALUES(?,?,?)").run(id, "p" + slot, slot); } };
const lobby = (e, id, at, { link = null, on = map, test = 0 } = {}) => {
  e.db.prepare("INSERT INTO bots(id,name,collector_id) VALUES('bot','Bot','test') ON CONFLICT DO NOTHING").run();
  e.db.prepare("INSERT INTO bot_games(id,bot_id,game_name,map_name,started_at,is_test,payload_hash,ladder_match_id) VALUES(?,'bot','Lobby',?,?,?,?,?)")
    .run(id, on, at, test, "a".repeat(64), link); };
const custom = (e, id, at, status = "admitted") => e.db.prepare(`INSERT INTO custom_games(id,collector_id,status,created_at,first_valid_at,fingerprint,source)
  VALUES(?,'test',?,?,?,'f','custom')`).run(id, status, Date.parse(at), Date.parse(at));

test("a match enters the history by whatever shows that it was played, with the day it began", async (t) => {
  const e = await environment(t), at = `${day} 10:00:00`, days = () => e.db.prepare("SELECT id,day FROM history_games ORDER BY id").all().map((r) => r.id + " " + r.day);
  const ids = ["g00000000000000a", "match-import", "match-pending", "match-reported", "match-started", "match-validated"];
  for (const id of ids) { match(e, id, at); seat(e, id); }
  match(e, "match-test", at, { ranked: 0 });
  assert.deepEqual([days(), await shown(e)], [[], []], "a prepared ticket is not a started game");
  e.db.exec(`INSERT INTO ladder_sessions(match_id,ticket,snapshot,expires_at) VALUES('match-started','${"0".repeat(15)}','{}',0)`);
  const receipt = (event, slot, received) => e.db.prepare("INSERT INTO ladder_receipts(ticket,slot,event,received_at) VALUES(?,?,?,?)").run("0".repeat(15), slot, event, received);
  receipt("l", 0, "2026-11-21 00:10:00");
  assert.deepEqual(days(), [], "nor is an end without a start");
  receipt("s", 0, "2026-11-22 00:10:00");
  assert.deepEqual(days(), ["match-started 2026-11-22"]);
  receipt("s", 1, "2026-11-21 23:50:00");
  assert.deepEqual(days(), ["match-started 2026-11-21"], "the first start counts, whichever came first");
  e.db.exec("UPDATE ladder_receipts SET event='v' WHERE event='s'");
  assert.deepEqual(days(), []);
  e.db.exec("UPDATE ladder_receipts SET event='s' WHERE event='v'; DELETE FROM ladder_receipts WHERE slot=1");
  assert.deepEqual(days(), ["match-started 2026-11-22"]);
  e.db.exec("UPDATE ladder_receipts SET received_at='2026-11-21 23:50:00' WHERE event='s'");
  e.db.exec("INSERT INTO reports(match_id,player_id,result) VALUES('match-reported','p1','LOSS')");
  e.db.exec("UPDATE matches SET status='validated' WHERE id IN ('match-validated','match-test')");
  custom(e, ids[0], "2026-11-19T23:59:00Z");
  e.db.prepare("INSERT INTO w3c_imports(w3c_id,match_id,number,started_at,ended_at,imported_at) VALUES(?,'match-import',1,'2026-11-18T12:00:00.000Z','2026-11-18T12:30:00.000Z',0)").run("a".repeat(24));
  assert.deepEqual(days(), ["g00000000000000a 2026-11-19", "match-import 2026-11-18", "match-reported 2026-11-20", "match-started 2026-11-21", "match-validated 2026-11-20"]);
  assert.deepEqual(await shown(e), ["match-started", "match-validated", "match-reported", "g00000000000000a", "match-import"], "the newest first");
  // Its last report taken away, the match shows nothing of itself again.
  e.db.exec("DELETE FROM reports WHERE match_id='match-reported'");
  assert.deepEqual(await shown(e), ["match-started", "match-validated", "g00000000000000a", "match-import"]);
  // A void match stays by its other marks.
  e.db.exec("UPDATE matches SET status='void' WHERE id IN ('match-validated','match-started')");
  assert.deepEqual(await shown(e), ["match-started", "g00000000000000a", "match-import"]);
  e.db.exec("UPDATE w3c_imports SET started_at='2026-11-22T12:00:00.000Z'; UPDATE custom_games SET first_valid_at=first_valid_at-86400000");
  assert.deepEqual(days(), ["g00000000000000a 2026-11-18", "match-import 2026-11-22", "match-started 2026-11-21"]);
  e.db.exec("DELETE FROM w3c_imports; DELETE FROM custom_games; DELETE FROM ladder_receipts");
  assert.deepEqual(await shown(e), []);
});

test("a hosted lobby stands in the history for its match, from its start and whatever becomes of it", async (t) => {
  const e = await environment(t);
  match(e, "g00000000000000a", `${day} 10:00:00`); seat(e, "g00000000000000a"); custom(e, "g00000000000000a", `${day}T09:59:00Z`);
  lobby(e, "lobby-1", "2026-11-19T23:58:00.000Z");
  lobby(e, "lobby-test", `${day}T10:00:00.000Z`, { test: 1 });
  assert.deepEqual(await shown(e), ["g00000000000000a", "lobby-1"]);
  e.db.exec("UPDATE bot_games SET ladder_match_id='g00000000000000a' WHERE id='lobby-1'");
  assert.deepEqual(await shown(e), ["g00000000000000a"]);
  assert.deepEqual({ ...e.db.prepare("SELECT game_id,match_id,day FROM history_games").get() }, { game_id: "lobby-1", match_id: "g00000000000000a", day: "2026-11-19" });
  e.db.exec("UPDATE matches SET status='validated'; INSERT INTO reports(match_id,player_id,result) VALUES('g00000000000000a','p0','WIN')");
  assert.deepEqual(await shown(e), ["g00000000000000a"], "once, by its lobby");
  // None of this happens on the site, and the triggers keep up with it all the same.
  e.db.exec("UPDATE bot_games SET ladder_match_id=NULL WHERE id='lobby-1'");
  assert.deepEqual(await shown(e), ["g00000000000000a", "lobby-1"]);
  e.db.exec("DELETE FROM bot_games WHERE id='lobby-1'");
  assert.deepEqual(await shown(e), ["g00000000000000a"]);
});

test("the list of ranked maps decides at once which lobbies show", async (t) => {
  const e = await environment(t);
  lobby(e, "lobby-1", `${day}T10:00:00.000Z`); lobby(e, "lobby-2", `${day}T11:00:00.000Z`, { on: "Another map" });
  match(e, "match-other-map", `${day} 12:00:00`, { map_name: "Another map" }); e.db.exec("UPDATE matches SET status='validated'");
  assert.deepEqual(await shown(e), ["match-other-map", "lobby-1"], "a match without a lobby shows on any map");
  e.db.exec("INSERT INTO ranked_maps(name) VALUES('Another map')");
  assert.deepEqual(await shown(e), ["match-other-map", "lobby-2", "lobby-1"]);
  e.db.exec("DELETE FROM ranked_maps");
  assert.deepEqual(await shown(e), ["match-other-map"]);
});

test("a registered game is one row of the pointer, and writes that change nothing leave it alone", async (t) => {
  const e = await environment(t), { match_id: id } = registration();
  await send(e, "/v1/matches", registration());
  e.db.exec("UPDATE matches SET status='validated'");
  const row = () => ({ ...e.db.prepare("SELECT rowid,* FROM history_games").get() }), was = row();
  assert.equal(was.match_id, id);
  // A row written after it: were the match's own made anew, it would get a later number.
  lobby(e, "lobby-1", `${day}T10:00:00.000Z`);
  e.db.exec("INSERT INTO reports(match_id,player_id,result) SELECT match_id,player_id,'LOSS' FROM match_players WHERE slot>0");
  e.db.exec("UPDATE matches SET status='void'");
  assert.deepEqual(row(), was);
});

test("the migration writes down the games there are, and skips those the triggers have written", async (t) => {
  const e = await environment(t, { through: "0119" }), sql = readFileSync(new URL("../migrations/0120_rows_read.sql", import.meta.url), "utf8");
  match(e, "match-1", `${day} 10:00:00`); seat(e, "match-1"); match(e, "match-2", `${day} 11:00:00`); match(e, "match-3", `${day} 12:00:00`);
  e.db.exec("UPDATE matches SET status='validated' WHERE id<>'match-3'");
  lobby(e, "lobby-1", `${day}T10:00:00.000Z`, { link: "match-1" }); lobby(e, "lobby-2", `${day}T11:00:00.000Z`);
  // A game between the triggers and the filling.
  const filling = sql.indexOf("INSERT INTO history_games(id,game_id,match_id,map_name,at,day)\n  SELECT id,game_id,match_id,map_name,at,day FROM history_lobbies l");
  assert.ok(filling > 0);
  e.db.exec(sql.slice(0, filling));
  lobby(e, "lobby-3", `${day}T12:00:00.000Z`); match(e, "match-4", `${day} 13:00:00`, { status: "validated" });
  e.db.exec("UPDATE bot_games SET ladder_match_id='match-2' WHERE id='lobby-2'");
  e.db.exec(sql.slice(filling));
  keptTables(e.db);
  assert.deepEqual(await shown(e), ["match-4", "lobby-3", "match-2", "match-1"]);
});

test("once a day the kept tables are compared with the history, and one that differs is filled anew", async (t) => {
  const e = await environment(t), said = [], at = (clock) => worker.scheduled({ scheduledTime: Date.parse(`2026-12-26T${clock}:00Z`) }, e);
  for (const id of ["match-1", "match-2"]) { match(e, id, `${day} 10:00:00`); seat(e, id); }
  lobby(e, "lobby-1", `${day}T10:00:00.000Z`, { link: "match-1" }); lobby(e, "lobby-2", `${day}T11:00:00.000Z`);
  e.db.exec("UPDATE matches SET status='void'; INSERT INTO reports(match_id,player_id,result) VALUES('match-2','p0','LOSS')");
  e.db.exec("INSERT INTO bot_game_players(game_id,player_id,slot,display_name,role,battle_net_region) VALUES('lobby-1','p0',0,'P','player','eu')");
  const rows = () => JSON.stringify(e.db.prepare("SELECT rowid,* FROM history_games ORDER BY rowid").all()), whole = rows(), log = console.error;
  const revision = () => e.db.prepare("SELECT revision FROM export_revision WHERE id=1").get().revision;
  assert.equal(JSON.parse(whole).length, 3);
  console.error = (...words) => said.push(words.join(" "));
  t.after(() => { console.error = log; });
  await at("03:45");
  assert.deepEqual([said, rows()], [[], whole], "tables that agree are left alone");
  for (const [harm, named] of [
    ["DELETE FROM history_games WHERE match_id='match-2'", "history_games,history_days"],
    ["INSERT INTO history_games(id,game_id,match_id,map_name,at,day) SELECT id,game_id,match_id,map_name,at,day FROM history_games WHERE game_id='lobby-2'", "history_games,history_days"],
    ["UPDATE history_games SET at=at+1 WHERE game_id='lobby-1'", "history_games"],
    ["UPDATE history_days SET games=games+1", "history_days"],
    ["UPDATE player_regions SET battle_net_region='kr'", "player_regions"],
    ["DELETE FROM player_regions; DELETE FROM history_days", "history_days,player_regions"],
  ]) {
    e.db.exec(harm);
    const was = revision();
    await at("03:44");
    assert.throws(() => keptTables(e.db), harm);
    assert.deepEqual(said, []);
    await at("03:45");
    assert.deepEqual(said.splice(0), ["w3ladder_kept_tables_differ " + named], harm);
    assert.equal(revision() - was, /history/.test(named) ? 1 : 0, "the kept index and days are asked for anew: " + harm);
    keptTables(e.db);
  }
});
