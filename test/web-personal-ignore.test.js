import test from 'node:test';
import assert from 'node:assert/strict';
import {fixture,webRequest} from './web-auth-helpers.js';
import {webRoute} from '../src/web-router.js';
import {ApiError,json} from '../src/http.js';
async function call(env,user,body,extra={}){
  const r=webRequest('/profile-social/ignore'+(extra.query??''),{user,...(body===undefined?{}:{method:'POST',body}),...extra});
  try{return await webRoute(r,env,env.DB,new URL(r.url));}catch(e){if(e instanceof ApiError)return json({error:e.message},e.status);throw e;}
}
test('Warcraft command lists are private, persistent and work for players who never registered on the site',async t=>{
  const env=await fixture(t);
  assert.equal((await call(env)).status,401);
  const added=await call(env,'alice',{action:'add',battletag:'Alex#269554',user_id:'105'});
  assert.equal(added.status,200);assert.equal(added.headers.get('Cache-Control'),'no-store');
  const data=await added.json();assert.equal(data.items[0].battletag,'Alex#269554');
  assert.equal((await(await call(env,'alice')).json()).items.length,1);
  assert.deepEqual((await(await call(env,'bob',undefined,{query:'?user_id=104&tag=alice%231234'})).json()).items,[]);
  assert.equal((await call(env,'bob',{action:'remove',battletag:'Alex#269554',user_id:'104'})).status,200);
  assert.equal((await(await call(env,'alice')).json()).items.length,1);
  assert.equal((await call(env,'alice',{action:'add',battletag:'alex#269554'})).status,200);
  assert.equal((await(await call(env,'alice')).json()).items.length,1);
  await call(env,'alice',{action:'remove',battletag:'ALEX#269554'});
  assert.deepEqual((await(await call(env,'alice')).json()).items,[]);
});
test('private ignore settings reject invalid targets and cross-site changes without affecting chat mutes or bans',async t=>{
  const env=await fixture(t);
  for(const tag of ['Alex','Alex#1','Alex#1234\n!kick 2','<script> x#1234'])
    assert.equal((await call(env,'alice',{action:'add',battletag:tag})).status,400,tag);
  assert.equal((await call(env,'alice',{action:'add',battletag:'ALICE#1234'})).status,400);
  assert.equal((await call(env,'alice',{action:'add',battletag:'Alex#1234'},{originHeader:'https://other.example'})).status,403);
  assert.equal((await call(env,'alice',{action:'mute',battletag:'Alex#1234'})).status,400);
  env.db.prepare("UPDATE web_users SET mute_until=? WHERE id='104'").run(Date.now()+60000);
  assert.equal((await call(env,'alice',{action:'add',battletag:'Игрок#1234'})).status,200);
  assert.equal(env.db.prepare("SELECT mute_until FROM web_users WHERE id='105'").get().mute_until,0);
  assert.equal(env.db.prepare('SELECT COUNT(*) n FROM web_game_ban_events').get().n,0);
});
test('the per-account ignore limit is atomic while duplicates and removals stay idempotent',async t=>{
  const env=await fixture(t),put=env.db.prepare("INSERT INTO web_personal_warcraft_ignore VALUES('104',?,?,1)");
  for(let i=0;i<199;i++)put.run('player'+i+'#1234','Player'+i+'#1234');
  const results=await Promise.all(['One#1234','Two#1234'].map(battletag=>call(env,'alice',{action:'add',battletag})));
  assert.deepEqual(results.map(r=>r.status).sort(),[200,409]);
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM web_personal_warcraft_ignore WHERE user_id='104'").get().n,200);
  assert.equal((await call(env,'alice',{action:'add',battletag:'PLAYER0#1234'})).status,200);
  for(let i=0;i<2;i++)assert.equal((await call(env,'alice',{action:'remove',battletag:'Player0#1234'})).status,200);
});

test('staff use their own lists and cannot edit another account through moderator privileges',async t=>{
  const env=await fixture(t);
  await call(env,'alice',{action:'add',battletag:'Player#1234'});
  for(const user of ['moderator','admin','owner']){
    assert.deepEqual((await(await call(env,user)).json()).items,[]);
    await call(env,user,{action:'remove',battletag:'Player#1234',user_id:'104'});
    await call(env,user,{action:'add',battletag:'Other#1234',user_id:'104'});
    const items=(await(await call(env,user)).json()).items;
    assert.deepEqual(items.map(x=>x.battletag),['Other#1234']);
  }
  assert.deepEqual((await(await call(env,'alice')).json()).items.map(x=>x.battletag),['Player#1234']);
});
