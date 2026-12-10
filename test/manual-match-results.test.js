import test from 'node:test';
import assert from 'node:assert/strict';
import {fixture,call} from './web-auth-helpers.js';
import {send} from './helpers.js';
const id='manual-result-test-0001';
async function setup(t){
  const e=await fixture(t);
  const r=await send(e,'/v1/ladder/sessions',{match_id:id,map_name:'Survival Chaos Reforged 1.59a Ranked',map_version:'1.59a',packet_version:4,players:['A#1234','B#1234','C#1234','D#1234'].map((battletag,slot)=>({slot,battletag}))});
  assert.equal(r.status,201,await r.clone().text());
  e.db.exec("INSERT INTO bots(id,name,collector_id) VALUES('bot1','Host','test')");
  e.db.prepare("INSERT INTO bot_games(id,bot_id,game_name,game_number,map_name,started_at,payload_hash,ladder_match_id) VALUES(?,'bot1','SurvChaos #1234',1234,'Survival Chaos Reforged 1.59a Ranked',CURRENT_TIMESTAMP,printf('%064d',0),?)").run(id,id);
  e.db.prepare("INSERT INTO reports(match_id,player_id,result) SELECT match_id,player_id,'LOSS' FROM match_players WHERE match_id=? AND slot IN(1,2)").run(id);
  e.db.prepare("UPDATE matches SET status='void' WHERE id=?").run(id);
  return e;
}
const act=(e,body={},user='admin')=>call(e,'/admin/matches/manual',{method:'POST',user,body:{match_id:id,winner_slot:0,reason:'Owner reviewed final statistics',confirm:true,...body}});
test('manual recovery replaces partial records atomically, audits and settles exactly once',async t=>{
  const e=await setup(t);
  const preview=await (await call(e,'/admin/matches/manual?q=%231234',{user:'admin'})).json();
  assert.equal(preview.id,id);assert.equal(preview.eligible,true);assert.equal(preview.players.length,4);
  const r=await act(e,{winner_slot:1});assert.equal(r.status,200,await r.clone().text());
  const players=e.db.prepare("SELECT p.slot,r.result,u.wins,u.losses,x.delta_milli FROM match_players p JOIN players u ON u.id=p.player_id JOIN reports r USING(match_id,player_id) JOIN mmr_events x USING(match_id,player_id) WHERE p.match_id=? ORDER BY p.slot").all(id);
  assert.deepEqual(players.map(p=>[p.result,p.wins,p.losses]),[['LOSS',0,1],['WIN',1,0],['LOSS',0,1],['LOSS',0,1]]);
  assert.ok(players.every(p=>p.slot===1?p.delta_milli>0:p.delta_milli<0));
  const audit=e.db.prepare("SELECT details FROM web_audit WHERE action='match.manual_result'").get();
  assert.equal(JSON.parse(audit.details).previous_state.players[1].result,'LOSS');
  assert.equal((await act(e)).status,409);
  assert.equal(e.db.prepare('SELECT COUNT(*) n FROM mmr_events').get().n,4);
  assert.equal(e.db.prepare('SELECT COUNT(*) n FROM mmd_ballots').get().n,0,'no forged ballots');
});
test('manual recovery requires administrator, confirmation, valid winner and reason',async t=>{
  const e=await setup(t);
  for(const user of ['alice','moderator']) assert.equal((await act(e,{},user)).status,403);
  for(const body of [{winner_slot:4},{winner_slot:'0'},{reason:''},{confirm:false}]) assert.equal((await act(e,body)).status,400);
  assert.equal((await call(e,'/admin/matches/manual',{method:'POST',user:'admin',originHeader:'https://evil.test',body:{}})).status,403);
  assert.equal(e.db.prepare('SELECT status FROM matches WHERE id=?').get(id).status,'void');
});
test('ongoing, already counted, unranked, test and W3C matches cannot be manually recovered',async t=>{
  for(const change of ["UPDATE matches SET status='pending'","UPDATE matches SET status='validated'","UPDATE matches SET ranked=0","UPDATE matches SET mmr_pool='w3c'","UPDATE bot_games SET is_test=1"]){
    const e=await setup(t);e.db.exec(change);assert.equal((await act(e)).status,409,change);
    assert.equal(e.db.prepare('SELECT COUNT(*) n FROM manual_match_results').get().n,0);
  }
});
