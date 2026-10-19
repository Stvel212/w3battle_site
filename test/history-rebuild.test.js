import test from "node:test";
import assert from "node:assert/strict";
import { planRebuild } from "../tools/rebuild-history.mjs";
import { environment,send,registration,ballot,request } from "./helpers.js";
import worker from "../src/worker.js";

const map = "Survival Chaos Reforged Rank", cutoff = "2099-01-01 00:00:00";
async function incomplete(e,id="recovery-match-001") {
  const data={...registration(id),map_name:map};
  assert.equal((await send(e,"/v1/ladder/sessions",data)).status,201);
  const start={version:2,event:"game_started",game_id:id,ladder_match_id:id,
    game_number:21,bot_id:"recovery-test",bot_name:"GHost",game_name:"Test game",
    map_name:map,map_version:"1.59",started_at_ms:Date.parse("2026-01-01T12:00:00Z"),
    mode:"live",players:data.players};
  assert.equal((await send(e,"/v1/bot/games",start)).status,201);
  for(let i=1;i<4;i++) assert.equal((await send(e,"/v1/reports",{
    ...ballot(i,id),messages:[`FlagP ${i} loser`]})).status,201);
  return id;
}
const states=e=>e.db.prepare("SELECT id,wins,losses,mmr,mmr_games FROM players ORDER BY id").all();

test("recovery is explicit, preserves real ballots, replays once and exposes provenance",async t=>{
  const e=await environment(t),id=await incomplete(e);
  assert.equal(planRebuild(e.db,{cutoff}).summary.repaired,0);
  const plan=planRebuild(e.db,{cutoff,inferThreeLosses:true});
  assert.equal(plan.summary.repaired,1);
  e.db.exec(plan.sql);
  assert.equal(e.db.prepare("SELECT COUNT(*) n FROM mmd_ballots").get().n,3);
  assert.equal(e.db.prepare("SELECT COUNT(*) n FROM reports").get().n,4);
  assert.deepEqual(states(e).map(p=>p.mmr).sort((a,b)=>b-a),[1524,1492,1492,1492]);
  const before=states(e);
  e.db.exec(plan.sql);
  assert.deepEqual(states(e),before);
  const response=await worker.fetch(request("/v1/matches/"+id),e);
  assert.equal(response.status,200);
  const result=await response.json();
  assert.equal(result.status,"validated");
  assert.equal(result.reports_received,3);
  assert.equal(result.players[0].reported_result,null);
  assert.equal(result.players[0].result,"WIN");
  assert.equal(result.recovery.method,"three_confirmed_losses");
  const exported=await (await worker.fetch(request("/exports/daily/2026-01-01.json"),e)).json();
  assert.equal(exported.matches[0].recovery_method,"three_confirmed_losses");
  assert.equal(exported.matches[0].mmd.reports.length,3);
});

test("chronological full replay counts repaired games without double-counting prior losses",async t=>{
  const e=await environment(t),old=await incomplete(e);
  e.db.prepare("UPDATE mmd_ballots SET received_at='2026-01-01 12:30:00' WHERE match_id=?").run(old);
  const newer="recovery-newer-001";
  await send(e,"/v1/matches",registration(newer));
  for(let i=0;i<4;i++)await send(e,"/v1/reports",ballot(i,newer,1));
  const plan=planRebuild(e.db,{cutoff,inferThreeLosses:true});
  assert.deepEqual(plan.plan.settlements.map(p=>p[0]),[old,newer]);
  e.db.exec(plan.sql);
  for(const p of states(e)) {
    assert.equal(p.mmr_games,2);
    assert.equal(p.wins+p.losses,2);
    assert.ok(Math.abs(p.mmr-plan.states.get(p.id).mmr)<1e-10);
  }
});

test("stale inputs and mid-replay storage failure roll back every recovery and rating",async t=>{
  const e=await environment(t);await incomplete(e);
  const plan=planRebuild(e.db,{cutoff,inferThreeLosses:true});
  e.db.exec("UPDATE export_revision SET revision=revision+1");
  assert.throws(()=>e.db.exec(plan.sql),/stale_ranking_rebuild/);
  const fresh=planRebuild(e.db,{cutoff,inferThreeLosses:true}),before=states(e);
  e.db.exec(`CREATE TRIGGER fail_rebuild BEFORE INSERT ON mmr_events
    WHEN (SELECT COUNT(*) FROM mmr_events)=2 BEGIN SELECT RAISE(ABORT,'fault'); END`);
  assert.throws(()=>e.db.exec(fresh.sql),/fault/);
  assert.deepEqual(states(e),before);
  assert.equal(e.db.prepare("SELECT COUNT(*) n FROM historical_result_recoveries").get().n,0);
  assert.equal(e.db.prepare("SELECT COUNT(*) n FROM ranking_rebuilds").get().n,0);
});

for(const reason of ["two_losses","conflict","unstarted","recent","void","wrong_map","winner_loss_observed"])
test("historical recovery rejects "+reason,async t=>{
  const e=await environment(t),id=await incomplete(e);
  if(reason==="two_losses")e.db.prepare("DELETE FROM mmd_ballots WHERE match_id=? AND sender_slot=3").run(id);
  if(reason==="conflict")e.db.prepare("INSERT INTO report_conflicts(match_id,sender_slot,payload_hash) VALUES(?,1,?)").run(id,"f".repeat(64));
  if(reason==="unstarted")e.db.exec("DELETE FROM bot_game_players; DELETE FROM bot_games");
  if(reason==="void")e.db.prepare("UPDATE matches SET status='void' WHERE id=?").run(id);
  if(reason==="wrong_map")e.db.prepare("UPDATE matches SET map_name='Other' WHERE id=?").run(id);
  if(reason==="winner_loss_observed")e.db.prepare(`UPDATE mmd_ballots SET observations='{"0":"LOSS","1":"LOSS"}' WHERE match_id=? AND sender_slot=1`).run(id);
  const plan=planRebuild(e.db,{cutoff:reason==="recent"?"2020-01-01 00:00:00":cutoff,inferThreeLosses:true});
  assert.equal(plan.summary.repaired,0);
});

for(const reason of ["winner_loss_receipt","contrary_statistics","missing_statistics_winner","departure_without_start"])
test("planner and database guard reject durable "+reason,async t=>{
  const e=await environment(t),id=await incomplete(e);
  // Build a candidate first, then add contrary evidence without a new ballot.
  // This also exercises the database guard independently of the planner.
  const candidate=planRebuild(e.db,{cutoff,inferThreeLosses:true});
  if(reason==="winner_loss_receipt") {
    e.db.prepare(`INSERT INTO ladder_receipts(ticket,slot,event)
      SELECT ticket,0,'l' FROM ladder_sessions WHERE match_id=?`).run(id);
  } else if(reason==="departure_without_start") {
    e.db.prepare(`INSERT INTO ladder_departures(ticket,sender_slot,leaver_slot)
      SELECT ticket,1,0 FROM ladder_sessions WHERE match_id=?`).run(id);
  } else {
    e.db.prepare(`INSERT INTO match_statistics(match_id,sender_slot,payload) VALUES(?,1,?)`)
      .run(id,JSON.stringify(reason==="contrary_statistics"?{winner_slot:2}:{}));
  }
  assert.equal(planRebuild(e.db,{cutoff,inferThreeLosses:true}).summary.repaired,0);
  // Bypass only the unrelated stale-snapshot check, so the evidence guard must reject it.
  const revision=e.db.prepare("SELECT revision FROM export_revision WHERE id=1").get().revision;
  assert.throws(()=>e.db.prepare(`INSERT INTO ranking_rebuilds(id,baseline_revision,plan) VALUES(?,?,?)`)
    .run(candidate.id,revision,JSON.stringify(candidate.plan)),/historical_recovery_not_proven/);
  assert.equal(e.db.prepare("SELECT COUNT(*) n FROM historical_result_recoveries").get().n,0);
});
