import test from 'node:test';
import assert from 'node:assert/strict';
import { environment, send, registration, request } from './helpers.js';
import worker from '../src/worker.js';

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
