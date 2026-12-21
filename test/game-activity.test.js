import test from 'node:test';
import assert from 'node:assert/strict';
import { environment, send, registration, request } from './helpers.js';
import worker from '../src/worker.js';
import {gameActivity,refreshActivity} from '../src/game-activity.js';
import {digest} from '../src/http.js';
import {fixture,webRequest} from './web-auth-helpers.js';

async function started(env, id, prefix='') {
  const input=registration(id);
  if(prefix) input.players.forEach(p=>p.battletag=prefix+p.battletag);
  const response=await send(env,'/v1/ladder/sessions',{...input,map_name:'Survival Chaos Reforged Rank'});
  assert.equal(response.status,201);
  const {ticket}=await response.json();
  return async()=>assert.ok([200,201].includes((await send(env,'/v1/ladder/receipts',{ticket,slot:0,event:'s'})).status));
}
async function count(env) {
  const response=await worker.fetch(request('/v1/activity'),env);
  assert.equal(response.status,200);
  assert.equal(response.headers.get('Cache-Control'),'public, max-age=15');
  const data=await response.json();assert.ok(Number.isFinite(Date.parse(data.updated_at)));
  return [data.players,data.matches];
}
test('activity excludes all non-bot games including started pending matches',async t=>{
  const env=await environment(t);
  assert.deepEqual(await count(env),[0,0]);
  const start=await started(env,'activity-game-0001');
  assert.deepEqual(await count(env),[0,0]);
  await start();assert.deepEqual(await count(env),[0,0]);
  await (await started(env,'activity-game-0002'))();
  assert.deepEqual(await count(env),[0,0]);
  await (await started(env,'activity-game-0003','Other'))();
  assert.deepEqual(await count(env),[0,0]);
  env.db.prepare("UPDATE matches SET status='validated' WHERE id='activity-game-0003'").run();
  env.db.prepare("UPDATE matches SET status='void' WHERE id='activity-game-0001'").run();
  assert.deepEqual(await count(env),[0,0]);
  env.db.prepare("UPDATE matches SET status='disputed' WHERE id='activity-game-0002'").run();
  assert.deepEqual(await count(env),[0,0]);
});

test('activity history counts started bot games by Moscow calendar days, fills gaps and excludes tests and future starts',async t=>{
  const env=await environment(t),now=Date.parse('2026-11-30T12:00:00Z');
  env.db.exec("INSERT INTO bots(id,name,collector_id) VALUES('history-bot','Activity','test')");
  const put=(id,at,test=0,map='Survival Chaos Reforged Rank')=>env.db.prepare(`INSERT INTO bot_games(id,bot_id,game_name,map_name,started_at,payload_hash,is_test)
    VALUES(?,'history-bot','Game',?,?,?,?)`).run(id,map,at,'0'.repeat(64),test);
  put('too-old','2026-11-23T20:59:59Z');put('week-first','2026-11-23T21:00:00Z');
  put('yesterday','2026-11-29T20:59:59Z');put('today-first','2026-11-29T21:00:00Z');
  put('today-second','2026-11-30T11:00:00Z');put('future','2026-11-30T12:00:01Z');
  put('test','2026-11-30T11:00:00Z',1);put('other-map','2026-11-30T11:00:00Z',0,'Another map');
  const d=await gameActivity(env.DB,now);
  assert.deepEqual(d.history,{timezone:'Europe/Moscow',today:2,yesterday:1,week:4,days:[
    {date:'2026-11-24',games:1},{date:'2026-11-25',games:0},{date:'2026-11-26',games:0},
    {date:'2026-11-27',games:0},{date:'2026-11-28',games:0},{date:'2026-11-29',games:1},{date:'2026-11-30',games:2}]});
  assert.equal(d.players,0);assert.equal(d.matches,0);
});

test('lobby counts require a fresh host heartbeat and the public activity response exposes no agent internals',async t=>{
  const env=await environment(t),now=Date.parse('2026-11-30T12:00:00Z');
  const report={status:'Lobby open',humans:3,map_title:'Survival Chaos Reborn 1.59c Ranked',build:'private-build',previous:{name:'private-path'}};
  env.db.prepare("UPDATE host_bots SET seen_at=?,token_hash='private-key-hash',report=? WHERE id='bot1'").run(now,JSON.stringify(report));
  const d=await gameActivity(env.DB,now);
  assert.deepEqual([d.lobby_players,d.online,d.map_title],[3,3,report.map_title]);
  assert.equal(d.lobby_updated_at,new Date(now).toISOString());
  assert.doesNotMatch(JSON.stringify(d),/private-|token_hash|previous|build/);
  const stale=await gameActivity(env.DB,now+120000);
  assert.deepEqual([stale.lobby_players,stale.online,stale.map_title,stale.lobby_updated_at],[null,null,null,null]);
  report.status='Starting in 5 s';env.db.prepare("UPDATE host_bots SET report=? WHERE id='bot1'").run(JSON.stringify(report));
  assert.equal((await gameActivity(env.DB,now)).lobby_players,3);
  report.status='Stopped';env.db.prepare("UPDATE host_bots SET report=? WHERE id='bot1'").run(JSON.stringify(report));
  assert.equal((await gameActivity(env.DB,now)).lobby_players,0);
});

test('the background activity cache uses the supplied clock and stores the complete popover statistics',async t=>{
  const env=await environment(t),now=Date.parse('2026-11-30T12:00:00Z');let stored;
  await refreshActivity(env.DB,{put:async(key,value,metadata)=>{stored={key,data:JSON.parse(value),metadata};}},now);
  assert.equal(stored.data.updated_at,new Date(now).toISOString());
  assert.equal(stored.data.history.days[6].date,'2026-11-30');
  assert.equal(stored.metadata.customMetadata.readAt,String(now));
  assert.equal(stored.data.history.days.length,7);
});
test('bot roster excludes observers, test games and duplicate linked match rosters',async t=>{
  const env=await environment(t), id='activity-bot-00001';
  await (await started(env,id))();
  env.db.prepare("INSERT INTO bots(id,name,collector_id) VALUES('activity-bot','Activity','test')").run();
  env.db.prepare(`INSERT INTO bot_games(id,bot_id,game_name,map_name,started_at,payload_hash,ladder_match_id)
    VALUES('activity-hosted-1','activity-bot','Game','Survival Chaos Reforged Rank',?,?,?)`).run(new Date().toISOString(),'0'.repeat(64),id);
  env.db.prepare(`INSERT INTO bot_game_players(game_id,player_id,slot,display_name,role)
    SELECT 'activity-hosted-1',player_id,slot,'Player',CASE WHEN slot=3 THEN 'observer' ELSE 'player' END
    FROM match_players WHERE match_id=?`).run(id);
  assert.deepEqual(await count(env),[3,1]);
  env.db.prepare('UPDATE bot_games SET started_at=?').run(new Date(Date.now()-2*3600000).toISOString());
  assert.deepEqual(await count(env),[3,1]);
  const old=new Date(Date.now()-3*3600000).toISOString();
  env.db.prepare('UPDATE bot_games SET started_at=?').run(old);
  assert.deepEqual(await count(env),[0,0]);
  env.db.prepare('UPDATE bot_games SET started_at=?').run(new Date().toISOString());
  assert.deepEqual(await count(env),[3,1]);
  env.db.prepare("UPDATE bot_games SET is_test=1").run();
  assert.deepEqual(await count(env),[0,0]);
});

test('activity sums distinct match players and fresh lobbies from both bots and retires a started BOT2 lobby',async t=>{
  const env=await fixture(t),db=env.db;
  const keys={bot1:'a'.repeat(64),bot2:'b'.repeat(64)};
  for(const [id,key] of Object.entries(keys)) db.prepare('UPDATE host_bots SET token_hash=? WHERE id=?').run(await digest(key),id);
  db.prepare("INSERT INTO ingestion_keys(id,token_hash) VALUES('bot2-hsvds',?)").run(await digest('test-only'));
  db.exec(`INSERT INTO bots(id,name,collector_id) VALUES('ghost-a','BOT1','test'),('ghost-b','BOT2','bot2-hsvds')`);
  const heartbeat=async (id,extra={})=>{
    const body={status:'Lobby open',humans:id==='bot1'?2:3,map_title:'Survival Chaos Reborn 1.59c Ranked',...extra};
    const reply=await worker.fetch(webRequest('/v1/host-bots/'+id+'/heartbeat',
      {method:'POST',body,headers:{Authorization:'Bearer '+keys[id]}}),env);
    return reply.json();
  };
  const activity=async()=>(await worker.fetch(request('/v1/activity'),env)).json();
  async function game(id,bot,number,prefix){
    await (await started(env,id,prefix))();
    db.prepare(`INSERT INTO bot_games(id,bot_id,game_name,map_name,started_at,payload_hash,ladder_match_id,game_number)
      VALUES(?,?,'Lobby #1','Survival Chaos Reforged 1.59a Ranked',?,?,?,?)`).run(id,bot,new Date().toISOString(),'0'.repeat(64),id,number);
    db.prepare(`INSERT INTO bot_game_players(game_id,player_id,slot,display_name,role)
      SELECT ?,player_id,slot,'Player','player' FROM match_players WHERE match_id=?`).run(id,id);
  }
  await game('activity-group-001','ghost-a',101,'');
  await game('activity-group-002','ghost-b',1000001,'Other');
  assert.deepEqual(await heartbeat('bot1'),{ok:true});
  assert.equal((await heartbeat('bot2',{lobby_number:999999})).error,'bad_agent_report');
  assert.equal((await heartbeat('bot2',{verify_from:0})).error,'bad_agent_report');
  const next={lobby_number:1000002,status:'Starting in 5 s'};
  assert.deepEqual(await heartbeat('bot2',{...next,verify_from:1000002}),{ok:true,registered:false});
  let d=await activity();
  assert.deepEqual([d.players,d.matches,d.lobby_players,d.online,d.history.week],[8,2,5,13,2]);
  assert.deepEqual(d.bots.map(bot=>[bot.id,bot.online,bot.lobby_players]),[['bot1',true,2],['bot2',true,3]]);
  assert.doesNotMatch(JSON.stringify(d),/verify_from|lobby_number|ghost-b|bot2-hsvds/);
  const adminPanel=await worker.fetch(webRequest('/admin/host-bot/bot2',{user:'admin'}),env);
  assert.equal(adminPanel.status,200);
  assert.doesNotMatch(await adminPanel.text(),/verify_from|lobby_number/);
  assert.doesNotMatch(db.prepare("SELECT report FROM host_bots WHERE id='bot2'").get().report,/verify_from/);
  // The number alone is insufficient without matching collector, live flag and a ranked registration.
  db.exec("UPDATE bot_games SET game_number=1000002 WHERE bot_id='ghost-a'");
  assert.equal((await heartbeat('bot2',{...next,verify_from:1000002})).registered,false);
  assert.equal((await activity()).online,13);
  await game('activity-group-003','ghost-b',1000002,'Other');
  db.exec("UPDATE bot_games SET is_test=1 WHERE id='activity-group-003'");
  assert.equal((await heartbeat('bot2',{...next,verify_from:1000002})).registered,false);
  assert.equal((await activity()).online,13);
  db.exec("UPDATE bot_games SET is_test=0 WHERE id='activity-group-003'");
  assert.equal((await heartbeat('bot2',{...next,verify_from:1000002})).registered,true);
  d=await activity();
  // Same four players appear in two pending matches. The old lobby must not add another three.
  assert.deepEqual([d.players,d.matches,d.lobby_players,d.online,d.history.week],[8,3,2,10,3]);
  assert.deepEqual(d.bots.map(bot=>bot.lobby_players),[2,0]);
  db.exec("UPDATE host_bots SET seen_at=1 WHERE id='bot1'");
  assert.deepEqual(await heartbeat('bot2',{lobby_number:1000003}),{ok:true});
  d=await activity();
  assert.deepEqual(d.bots.map(bot=>bot.lobby_players),[null,3]);
  assert.deepEqual([d.players,d.matches,d.lobby_players,d.online],[8,3,3,11]);
});
