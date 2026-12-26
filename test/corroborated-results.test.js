import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {environment,send,request} from './helpers.js';
import worker from '../src/worker.js';
import {recoverCorroboratedResults,sweepCorroboratedResults} from '../src/corroborated-results.js';
import {decodeCardC02} from '../src/card-c02.js';
import {calculatePair} from '../src/mmr-model.js';
import {closeStaleBotGames,staleAfter} from '../src/stale-bot-games.js';

const restoredId='2f5d9fe701400f96046d79ad6f1c9918';
const tags=['Azgel#2651','PijanyŁotr#24354','Sanpol#21570','Krestor#2294'];
const restore=readFileSync(new URL('../migrations/0102_restore_match_4585.sql',import.meta.url),'utf8');
// Minimal independent wire encoder: absent picks, places 3/4/1/2, no rerolls.
function packet(seconds=5548){
  let bits=0n,width=0n;
  const put=(n,w)=>{bits|=BigInt(n)<<width;width+=BigInt(w);};
  for(const place of [3,4,1,2]){put(0,31);put(place-1,2);put(seconds-(place-1)*100,17);put(0,2);}
  return Array.from({length:Number((width+4n)/5n)},(_,i)=>'0123456789abcdefghijklmnopqrstuv'[Number(bits>>BigInt(5*i)&31n)]).join('');
}
const stats=()=>JSON.stringify({...decodeCardC02(packet()),wire_version:8});
const state=e=>e.db.prepare('SELECT battletag,wins,losses,mmr,mmr_games FROM players ORDER BY battletag').all().map(p=>({...p}));
const row=(e,id)=>e.db.prepare('SELECT status FROM matches WHERE id=?').get(id).status;
const view=async(e,id)=>{const r=await worker.fetch(request('/v1/matches/'+id),e);assert.equal(r.status,200,await r.clone().text());return r.json();};

async function fixture(t,{id='corroborated-bot-0001',withCards=true}={}){
  const e=await environment(t);
  e.db.exec("UPDATE mmr_policy SET model='winner-pair-v3' WHERE id=1");
  e.db.exec("INSERT OR REPLACE INTO ranked_maps(name,versions,session) VALUES('Survival Chaos Reforged 1.59a Ranked','1.59a','mmr')");
  const mmrs=[1550,1300,1700,1600],games=[20,20,20,20];
  for(let slot=0;slot<4;slot++)e.db.prepare('INSERT INTO players(id,battletag,mmr,mmr_games) VALUES(?,?,?,?)').run('p'+slot,tags[slot],mmrs[slot],games[slot]);
  const r=await send(e,'/v1/ladder/sessions',{match_id:id,map_name:'Survival Chaos Reforged 1.59a Ranked',map_version:'1.59a',packet_version:4,players:tags.map((battletag,slot)=>({slot,battletag}))});
  assert.equal(r.status,201,await r.clone().text());const {ticket}=await r.json();
  e.db.exec("INSERT INTO bots(id,name,collector_id) VALUES('bot1','Host','test')");
  e.db.prepare(`INSERT INTO bot_games(id,bot_id,game_name,game_number,map_name,started_at,payload_hash,ladder_match_id)
    VALUES(?,'bot1','SurvChaos #4585',4585,'Survival Chaos Reforged 1.59a Ranked',?,printf('%064d',0),?)`).run(id,new Date().toISOString(),id);
  const receipt=async(slot,event,version)=>{const r=await send(e,'/v1/ladder/receipts',{ticket,slot,event,version});assert.ok([200,201].includes(r.status),await r.clone().text());return r;};
  for(const slot of [1,2,3])await receipt(slot,'s');
  await receipt(2,'w2');await receipt(3,'l');await receipt(2,'l1',2);
  const addCards=()=>{for(const slot of [2,3])e.db.prepare('INSERT INTO match_statistics(match_id,sender_slot,payload) VALUES(?,?,?)').run(id,slot,stats());};
  if(withCards)addCards();
  return {e,id,ticket,receipt,mmrs,games,addCards};
}

test('a real r8 fragment flow completes a 3/4 bot game and uses the ordinary rating formula exactly once',async t=>{
  const {e,id,ticket,receipt,mmrs,games}=await fixture(t,{withCards:false});
  const before=state(e),parts=packet().match(/.{1,25}/g);
  for(const slot of [2,3])for(let part=0;part<parts.length;part++){
    const r=await send(e,'/v1/ladder/receipts',{ticket,slot,version:8,event:'card',part,parts:parts.length,payload:parts[part]});
    assert.equal(r.status,201,await r.clone().text());
  }
  const m=await view(e,id),expected=calculatePair(mmrs.map((mmr,slot)=>({mmr,games:games[slot]})),2);
  assert.equal(m.status,'validated');assert.equal(m.reports_received,3);
  assert.equal(m.recovery.method,'matching_final_cards');assert.equal(m.statistics.status,'corroborated');
  assert.deepEqual(m.players.map(p=>p.result),['LOSS','LOSS','WIN','LOSS']);
  assert.deepEqual(m.players.map(p=>p.mmr_change),expected.map(p=>p.delta));
  assert.equal(e.db.prepare('SELECT COUNT(*) n FROM mmd_ballots WHERE match_id=?').get(id).n,3);
  assert.equal(e.db.prepare('SELECT COUNT(*) n FROM ladder_receipts WHERE ticket=? AND slot=0').get(ticket).n,0);
  assert.equal(e.db.prepare('SELECT COUNT(*) n FROM mmr_events WHERE match_id=?').get(id).n,4);
  const after=state(e);
  for(let i=0;i<4;i++){
    assert.equal(after[i].mmr_games,before[i].mmr_games+1);
    assert.equal(after[i].wins,before[i].wins+(after[i].battletag===tags[2]?1:0));
    // The earlier peer-derived loss already counted before finalization.
    assert.equal(after[i].losses,before[i].losses+([tags[0],tags[3]].includes(after[i].battletag)?1:0));
  }
  await Promise.all(Array.from({length:6},()=>recoverCorroboratedResults(e.DB,id)));
  await receipt(2,'w2');await receipt(0,'s');
  // The normal closed-match contract retains the raw late receipt but does not
  // manufacture another ballot or rescore the already recovered result.
  assert.equal((await send(e,'/v1/ladder/receipts',{ticket,slot:0,event:'l'})).status,409);
  await view(e,id);
  assert.deepEqual(state(e),after);
  assert.equal(e.db.prepare('SELECT COUNT(*) n FROM corroborated_result_recoveries').get().n,1);
  assert.equal(e.db.prepare("SELECT COUNT(*) n FROM web_audit WHERE action='match.corroborated_result'").get().n,1);
  const day=new Date().toISOString().slice(0,10),daily=await worker.fetch(request('/exports/daily/'+day+'.json'),e);
  const exported=(await daily.json()).matches.find(m=>m.match_id===id);
  assert.equal(exported.recovery_method,'matching_final_cards');assert.equal(exported.status,'validated');
});

test('missing/contradictory evidence, tests, standalone games, draws and annulments cannot use the fallback',async t=>{
  const changes=[
    "DELETE FROM match_statistics WHERE sender_slot=3",
    "UPDATE match_statistics SET payload=json_set(payload,'$.duration_ms',9999) WHERE sender_slot=3",
    "DELETE FROM ladder_receipts WHERE slot=3 AND event='s'",
    "UPDATE mmd_ballots SET source='derived_result' WHERE sender_slot=3",
    "DELETE FROM mmd_ballots WHERE sender_slot=1",
    "UPDATE bot_games SET is_test=1",
    'DELETE FROM bot_games',
    "UPDATE matches SET mmr_pool='w3c'",
    "UPDATE matches SET status='disputed'",
    "UPDATE matches SET status='void'",
    "INSERT INTO report_conflicts(match_id,sender_slot,payload_hash) SELECT match_id,2,printf('%064d',1) FROM mmd_ballots LIMIT 1",
    "INSERT INTO ladder_receipts(ticket,slot,event) SELECT ticket,3,'v' FROM ladder_sessions",
    "INSERT INTO ladder_departures(ticket,sender_slot,leaver_slot) SELECT ticket,3,2 FROM ladder_sessions",
    "INSERT INTO match_annulments(match_id,previous_status,created_at) SELECT id,status,0 FROM matches",
    "UPDATE mmd_ballots SET observations='{\"0\":\"WIN\"}' WHERE sender_slot=3",
    "INSERT INTO reports(match_id,player_id,result) SELECT match_id,player_id,'WIN' FROM match_players WHERE slot=0",
  ];
  for(const change of changes){
    const {e,id}=await fixture(t);e.db.exec(change);const before=state(e),status=row(e,id);
    assert.equal(await recoverCorroboratedResults(e.DB,id),0,change);
    assert.deepEqual(state(e),before,change);assert.equal(row(e,id),status,change);
    assert.equal(e.db.prepare('SELECT COUNT(*) n FROM corroborated_result_recoveries').get().n,0,change);
  }
});

test('an eligible game is recovered before the six-hour cleanup; old void games need explicit restoration',async t=>{
  const {e,id}=await fixture(t);
  e.db.prepare('UPDATE bot_games SET started_at=?').run(new Date(Date.now()-staleAfter-3600000).toISOString());
  await closeStaleBotGames(e.DB);assert.equal(row(e,id),'validated');
  assert.equal(e.db.prepare('SELECT COUNT(*) n FROM stale_match_closures').get().n,0);
  const second=await fixture(t,{id:'old-void-corroborated'});
  second.e.db.exec("UPDATE matches SET status='void'; INSERT INTO stale_match_closures(match_id,reason,detail) SELECT id,'missing_ballots','{}' FROM matches");
  assert.equal(await sweepCorroboratedResults(second.e.DB),0);
  assert.equal(await recoverCorroboratedResults(second.e.DB,second.id),0);
  assert.equal(row(second.e,second.id),'void');
});

test('the minute sweep recovers and rates a pending game nobody asks for, and asks for the evidence of no other',async t=>{
  const {e,id}=await fixture(t),{prepare}=e.DB,asked=[];
  // The cards came by themselves, with no request after them. Beside it a hosted game without evidence.
  assert.equal((await send(e,'/v1/ladder/sessions',{match_id:'still-played-0001',map_name:'Survival Chaos Reforged 1.59a Ranked',map_version:'1.59a',packet_version:4,players:tags.map((battletag,slot)=>({slot,battletag}))})).status,201);
  e.db.prepare(`INSERT INTO bot_games(id,bot_id,game_name,map_name,started_at,payload_hash,ladder_match_id)
    VALUES('still-played','bot1','SurvChaos','Survival Chaos Reforged 1.59a Ranked',?,printf('%064d',1),'still-played-0001')`).run(new Date().toISOString());
  assert.equal(row(e,id),'pending');
  e.DB.prepare=sql=>{asked.push(sql);return prepare(sql);};
  await worker.scheduled({},e);
  assert.deepEqual([row(e,id),row(e,'still-played-0001')],['validated','pending']);
  assert.equal(e.db.prepare('SELECT COUNT(*) n FROM mmr_settlements WHERE match_id=?').get(id).n,1);
  assert.equal(asked.filter(sql=>/INSERT INTO corroborated_result_recoveries/.test(sql)).length,1);
  assert.equal(await sweepCorroboratedResults(e.DB),0);
  const plan=e.db.prepare('EXPLAIN QUERY PLAN '+asked.find(sql=>/FROM bot_games g CROSS JOIN matches/.test(sql))).all().map(r=>r.detail);
  assert.match(plan[0],/SEARCH g USING INDEX bot_games_recent \(is_test=\? AND started_at>\?\)/);
});

test('the #4585 one-off restoration preserves evidence, records and normal settlement without duplicates',async t=>{
  const {e,id,mmrs,games}=await fixture(t,{id:restoredId});
  e.db.exec("UPDATE matches SET status='void'; INSERT INTO stale_match_closures(match_id,reason,detail) SELECT id,'missing_ballots','{\"missing\":[0]}' FROM matches");
  const before=state(e),ballots=e.db.prepare('SELECT * FROM mmd_ballots ORDER BY sender_slot').all();
  e.db.exec(restore);const m=await view(e,id);
  assert.equal(m.status,'validated');assert.equal(m.reports_received,3);
  assert.deepEqual(m.players.map(p=>p.mmr_change),calculatePair(mmrs.map((mmr,slot)=>({mmr,games:games[slot]})),2).map(p=>p.delta));
  assert.deepEqual(e.db.prepare('SELECT * FROM mmd_ballots ORDER BY sender_slot').all(),ballots);
  assert.equal(e.db.prepare('SELECT COUNT(*) n FROM stale_match_closures').get().n,1,'retain the original closure audit');
  assert.equal(state(e).find(p=>p.battletag===tags[2]).wins,before.find(p=>p.battletag===tags[2]).wins+1);
  const after=state(e);e.db.exec(restore);await view(e,id);assert.deepEqual(state(e),after);
  assert.equal(e.db.prepare("SELECT COUNT(*) n FROM web_audit WHERE action='match.owner_restore'").get().n,1);
  assert.deepEqual(e.db.prepare('PRAGMA foreign_key_check').all(),[]);
});

test('#4585 correction refuses a different roster, number, missing proof, annulment or different formula',async t=>{
  for(const change of ["UPDATE players SET battletag='Other#1234' WHERE id='p0'",'UPDATE bot_games SET game_number=4586',
    'DELETE FROM match_statistics',"UPDATE mmr_policy SET model='winner-pool-v2' WHERE id=1"]){
    const {e,id}=await fixture(t,{id:restoredId});e.db.exec(change);const before=state(e);
    e.db.exec(restore);assert.equal(row(e,id),'pending');assert.deepEqual(state(e),before);
    assert.equal(e.db.prepare('SELECT COUNT(*) n FROM corroborated_result_recoveries').get().n,0);
  }
});

test('a mismatched evidence insert is rejected atomically by the database trigger',async t=>{
  const {e,id}=await fixture(t),before=state(e);
  assert.throws(()=>e.db.prepare(`INSERT INTO corroborated_result_recoveries
    (match_id,winner_slot,missing_slot,witness_slot,statistics_payload) VALUES(?,2,1,3,?)`).run(id,stats()),/corroborated_result_not_proven/);
  assert.deepEqual(state(e),before);assert.equal(row(e,id),'pending');
  assert.equal(e.db.prepare('SELECT COUNT(*) n FROM corroborated_result_recoveries').get().n,0);
});
