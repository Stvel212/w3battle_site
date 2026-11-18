import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { calculate, calculateFor } from "../src/mmr-model.js";
import { planRebuild } from "../tools/rebuild-history.mjs";
import { settleMmr } from "../src/mmr.js";
import worker from "../src/worker.js";
import { environment, send, registration, ballot, request } from "./helpers.js";

const cutoff = "2099-01-01 00:00:00", targetModel = "winner-pool-v2";
const roster = (values) => values.map((mmr, slot) => ({ id: "player-" + slot, mmr, sigma: 40 + slot * 10 }));
const changes = (values, winner) => calculate(roster(values), winner).map(p => p.delta_milli);
const plan = e => planRebuild(e.db, { cutoff, targetModel });
const states = e => e.db.prepare("SELECT id,mmr,mmr_sigma,mmr_games,wins,losses FROM players ORDER BY id").all();
const policy = e => ({ ...e.db.prepare("SELECT model,initial FROM mmr_policy").get() });
const count = (e, table) => e.db.prepare(`SELECT COUNT(*) n FROM ${table}`).get().n;
async function finish(e, id, winner = 0) {
  for (let slot = 0; slot < 4; slot++)
    assert.equal((await send(e, "/v1/reports", ballot(slot, id, winner))).status, 201);
}
async function legacy(t) {
  const e = await environment(t);
  e.db.exec("UPDATE mmr_policy SET model='winner-pl-v1',initial=1000");
  await send(e, "/v1/matches", registration("legacy-complete-0001"));
  await finish(e, "legacy-complete-0001");
  return e;
}

test("common stake depends only on winner versus frozen mean, never loss order or uncertainty", () => {
  assert.deepEqual(changes([1500,1500,1500,1500], 0), [24000,-8000,-8000,-8000]);
  assert.deepEqual(changes([1900,1500,1500,1500], 0), [4365,-1455,-1455,-1455]);
  assert.deepEqual(changes([1100,1500,1500,1500], 0), [43635,-14545,-14545,-14545]);
  assert.deepEqual(changes([1900,1200,1500,1800], 0), changes([1900,1500,1500,1500], 0));
  assert.deepEqual(changes([1400,1000,1000,1000], 0), changes([1900,1500,1500,1500], 0));
  for (const values of [[1500,1800,700,1501.237], [1e9,-1e9,1e9,-1e9], [0,0,0,0]]) {
    for (let winner = 0; winner < 4; winner++) {
      const result = changes(values, winner);
      assert.equal(result.reduce((sum, value) => sum + value, 0), 0);
      assert.ok(result.every(Number.isSafeInteger));
      assert.ok(result[winner] > 0 && result[winner] <= 48000);
      assert.equal(new Set(result.filter((_, i) => i !== winner)).size, 1);
      assert.ok(result.filter((_, i) => i !== winner).every(value => value < 0));
    }
  }
  assert.throws(() => calculate(roster([1,2,3]), 0), /invalid_mmr_roster/);
  for (const value of [NaN, Infinity, -Infinity, 1e10])
    assert.throws(() => calculate(roster([value,0,0,0]), 0), /invalid_mmr_roster/);
  for (const winner of [-1,4,0.5,NaN])
    assert.throws(() => calculate(roster([0,0,0,0]), winner), /invalid_mmr_roster/);
});

test("actual v1 schema upgrade preserves ledger, foreign keys and active legacy policy", async t => {
  const e = await environment(t, { through: "0015_historical_recovery.sql" });
  const rows = roster([1000,1000,1000,1000]);
  e.db.prepare("INSERT INTO matches(id,map_version,status,finalized_at) VALUES(?,'1.59','validated',CURRENT_TIMESTAMP)")
    .run("legacy-schema-0001");
  for (const [slot, p] of rows.entries()) {
    e.db.prepare("INSERT INTO players(id,battletag) VALUES(?,?)").run(p.id, `Old${slot}#1234`);
    e.db.prepare("INSERT INTO match_players(match_id,player_id,slot) VALUES(?,?,?)").run("legacy-schema-0001", p.id, slot);
    e.db.prepare("INSERT INTO reports(match_id,player_id,result) VALUES(?,?,?)")
      .run("legacy-schema-0001", p.id, slot === 0 ? "WIN" : "LOSS");
  }
  e.db.prepare("INSERT INTO mmr_settlements(match_id,model,source,updates) VALUES(?,'winner-pl-v1','pregame',?)")
    .run("legacy-schema-0001", JSON.stringify(calculateFor("winner-pl-v1", rows, 0)));
  const before = states(e), events = e.db.prepare("SELECT * FROM mmr_events ORDER BY player_id").all();
  e.db.exec(readFileSync(new URL("../migrations/0016_pooled_mmr.sql", import.meta.url), "utf8"));
  assert.deepEqual(states(e), before);
  assert.deepEqual(policy(e), { model: "winner-pl-v1", initial: 1000 });
  assert.deepEqual(e.db.prepare("PRAGMA foreign_key_check").all(), []);
  assert.deepEqual(e.db.prepare("SELECT * FROM mmr_v1_events ORDER BY player_id").all(), events);
  assert.ok(e.db.prepare("SELECT initial FROM mmr_rosters").all().every(p => p.initial === 1000));
  e.db.exec(plan(e).sql);
  assert.deepEqual(states(e).map(p => p.mmr), [1524,1492,1492,1492]);
});

test("cutover replays validated history once, archives v1 and retains incomplete games", async t => {
  const e = await legacy(t);
  await send(e, "/v1/matches", registration("legacy-incomplete-001"));
  for (let i = 1; i < 4; i++) await send(e, "/v1/reports", {
    ...ballot(i, "legacy-incomplete-001"), messages: [`FlagP ${i} loser`]
  });
  const before = states(e), frozen = e.db.prepare("SELECT * FROM mmr_rosters ORDER BY match_id,player_id").all();
  const change = plan(e);
  assert.equal(change.summary.repaired, 0);
  assert.equal(change.summary.validated_after, 1);
  e.db.exec(change.sql);
  assert.deepEqual(policy(e), { model: targetModel, initial: 1500 });
  assert.deepEqual(states(e).map(p => [p.id,p.wins,p.losses]), before.map(p => [p.id,p.wins,p.losses]));
  assert.deepEqual(e.db.prepare("SELECT * FROM mmr_rosters ORDER BY match_id,player_id").all(), frozen);
  assert.equal(e.db.prepare("SELECT status FROM matches WHERE id='legacy-incomplete-001'").get().status, "pending");
  assert.equal(count(e, "mmr_v1_events"), 4);
  assert.equal(count(e, "historical_result_recoveries"), 0);
  const after = states(e);
  e.db.exec(change.sql);
  assert.deepEqual(states(e), after);
  assert.equal(count(e, "mmr_model_changes"), 1);
  assert.throws(() => planRebuild(e.db, { cutoff, targetModel: "winner-pl-v1" }), /invalid_model_rebuild/);
});

test("late old-session results retain pregame differences and cached tickets after cutover", async t => {
  const e = await legacy(t);
  e.db.exec("UPDATE players SET mmr=mmr+CASE WHEN battletag LIKE 'Alpha%' THEN 300 ELSE 0 END");
  const data = { ...registration("legacy-late-session-01"), packet_version: 4,
    map_name: "Survival Chaos Reforged 1.59a Ranked", map_version: "1.59a" };
  const opened = await (await send(e, "/v1/ladder/sessions", data)).json();
  const frozen = e.db.prepare(`SELECT r.mmr FROM mmr_rosters r JOIN match_players mp
    ON mp.match_id=r.match_id AND mp.player_id=r.player_id WHERE r.match_id=? ORDER BY mp.slot`).all(data.match_id);
  e.db.exec(plan(e).sql);
  const repeated = await (await send(e, "/v1/ladder/sessions", data)).json();
  assert.equal(repeated.ticket, opened.ticket);
  assert.deepEqual(repeated.players, opened.players);
  await finish(e, data.match_id);
  const detail = await (await worker.fetch(request("/v1/matches/" + data.match_id), e)).json();
  assert.deepEqual(detail.players.map(p => p.mmr_change * 1000), changes(frozen.map(p => p.mmr), 0));
  const next = await (await send(e, "/v1/ladder/sessions", { ...data, match_id: "pooled-new-session-001" })).json();
  assert.ok(next.players.every(p => p.mmr > 1400));
  const profiles = await (await worker.fetch(request("/v1/profiles?rating=mmr&" +
    [0,1,2,3].map(i => "battletag=" + encodeURIComponent(`Fresh${i}#1234`)).join("&")), e)).json();
  assert.ok(profiles.players.every(p => p.mmr === 1500 && p.mmr_games === 0));
});

test("stale or failing cutover changes neither ratings, policy nor archive", async t => {
  const e = await legacy(t), stale = plan(e);
  e.db.exec("UPDATE export_revision SET revision=revision+1");
  assert.throws(() => e.db.exec(stale.sql), /stale_ranking_rebuild/);
  const change = plan(e), before = states(e);
  e.db.exec(`CREATE TRIGGER fail_cutover BEFORE INSERT ON mmr_events
    WHEN NEW.delta_milli IS NOT NULL AND (SELECT COUNT(*) FROM mmr_events)=2
    BEGIN SELECT RAISE(ABORT,'cutover_fault'); END`);
  assert.throws(() => e.db.exec(change.sql), /cutover_fault/);
  assert.deepEqual(states(e), before);
  assert.deepEqual(policy(e), { model: "winner-pl-v1", initial: 1000 });
  assert.equal(count(e, "mmr_model_changes"), 0);
  assert.equal(count(e, "mmr_v1_events"), 0);
  e.db.exec("DROP TRIGGER fail_cutover");
  e.db.exec(change.sql);
  assert.equal(policy(e).model, targetModel);
});

test("in-flight old calculations retry against the newly active policy", async t => {
  const e = await legacy(t), id = "cutover-inflight-0001";
  await send(e, "/v1/matches", registration(id));
  for (let i = 0; i < 3; i++) await send(e, "/v1/reports", ballot(i, id));
  // Commit validation directly to leave one durable settlement queued.
  e.db.prepare("INSERT INTO mmd_ballots(match_id,sender_slot,outcome,observations,payload_hash) VALUES(?,3,'LOSS',?,?)")
    .run(id, '{"0":"WIN","1":"LOSS","2":"LOSS","3":"LOSS"}', "a".repeat(64));
  let switched = false;
  const wrapped = { prepare: sql => e.DB.prepare(sql), batch: async statements => {
    if (!switched) { switched = true; e.db.exec(plan(e).sql); }
    return e.DB.batch(statements);
  }};
  await settleMmr(wrapped);
  assert.ok(switched);
  assert.equal(count(e, "mmr_settlements"), 2);
  assert.ok(e.db.prepare("SELECT model FROM mmr_settlements").all().every(p => p.model === targetModel));
  assert.ok(states(e).every(p => p.mmr_games === 2));
});

test("the ledger rejects unequal losses and non-zero-sum pooled settlements atomically", async t => {
  const e = await legacy(t);
  e.db.exec(plan(e).sql);
  const rows = e.db.prepare("SELECT player_id AS id FROM match_players ORDER BY slot").all();
  const before = states(e);
  for (const deltas of [[24000,-7000,-8000,-9000], [24001,-8000,-8000,-8000], [-24000,8000,8000,8000]]) {
    const updates = rows.map((p,i) => ({ ...p, delta_milli:deltas[i], factor:1, probability:null }));
    e.db.exec("BEGIN");
    e.db.exec("DELETE FROM mmr_events; DELETE FROM mmr_settlements");
    assert.throws(() => e.db.prepare("INSERT INTO mmr_settlements(match_id,model,source,updates) VALUES(?,?,'pregame',?)")
      .run("legacy-complete-0001", targetModel, JSON.stringify(updates)), /invalid_common_mmr_stake/);
    e.db.exec("ROLLBACK");
    assert.deepEqual(states(e), before);
  }
});

test("API contract and health advertise the active policy while the shell loads dynamic data", async t => {
  const e = await legacy(t);
  for (const initial of [1000,1500]) {
    const health = await (await worker.fetch(request("/health"), e)).json();
    const contract = await (await worker.fetch(request("/v1/reporting"), e)).json();
    const response = await worker.fetch(request("/"), e);
    const html = await response.text();
    assert.equal(health.initial_mmr, initial);
    assert.equal(contract.policy.mmr.id, health.mmr_model);
    assert.equal(contract.policy.mmr.initial, initial);
    assert.ok(contract.policy.ranking.includes(initial === 1000 ? "Plackett-Luce" : "pooled"));
    assert.match(html, /id="app"/);
    assert.doesNotMatch(html, /1,000 MMR|1,500 MMR/);
    assert.equal(response.headers.get("Cache-Control"), "private, no-store");
    if (initial === 1000) e.db.exec(plan(e).sql);
  }
});

test("large replay plans use bounded uploads followed by one atomic settlement", async t => {
  const e = await legacy(t);
  const rows = e.db.prepare("SELECT slot,player_id FROM match_players ORDER BY slot").all();
  for (let i = 0; i < 400; i++) {
    const id = "large-cutover-" + String(i).padStart(4, "0");
    e.db.prepare("INSERT INTO matches(id,map_version,status,finalized_at) VALUES(?,'1.59','validated','2026-01-01 00:00:00')").run(id);
    for (const p of rows) {
      e.db.prepare("INSERT INTO match_players(match_id,player_id,slot) VALUES(?,?,?)").run(id,p.player_id,p.slot);
      e.db.prepare("INSERT INTO reports(match_id,player_id,result) VALUES(?,?,?)").run(id,p.player_id,p.slot === i%4 ? "WIN" : "LOSS");
    }
  }
  const change = plan(e), before = states(e);
  assert.ok(change.summary.statement_bytes > 100_000);
  assert.ok(change.sql.split(";\n").every(s => Buffer.byteLength(s)+2 < 100_000));
  const cutoverIndex = change.sql.indexOf("INSERT INTO mmr_model_changes");
  e.db.exec(change.sql.slice(0,cutoverIndex));
  assert.deepEqual(states(e), before);
  assert.equal(policy(e).model,"winner-pl-v1");
  e.db.exec(`CREATE TRIGGER fail_chunked BEFORE INSERT ON mmr_events
    WHEN NEW.delta_milli IS NOT NULL AND (SELECT COUNT(*) FROM mmr_events)=7
    BEGIN SELECT RAISE(ABORT,'chunked_fault'); END`);
  assert.throws(() => e.db.exec(change.sql.slice(cutoverIndex)), /chunked_fault/);
  assert.deepEqual(states(e), before);
  assert.equal(policy(e).model,"winner-pl-v1");
  e.db.exec("DROP TRIGGER fail_chunked");
  e.db.exec(change.sql);
  assert.equal(count(e,"mmr_settlements"),401);
  assert.equal(count(e,"ranking_rebuild_chunks"),0);
  for (const p of states(e)) assert.equal(p.mmr,change.states.get(p.id).mmr);
  const after = states(e);
  e.db.exec(change.sql);
  assert.deepEqual(states(e), after);
});
