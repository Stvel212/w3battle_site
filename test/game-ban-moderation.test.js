import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/worker.js';
import {digest} from '../src/http.js';
import {activeBans} from '../src/game-bans.js';
import {fixture,webRequest} from './web-auth-helpers.js';
import {send,registration,request} from './helpers.js';

const DAY=86400000;
const call=(env,body,user='moderator',headers={})=>worker.fetch(webRequest('/moderation/game-bans',{user,method:'POST',body,headers}),env);
const command=(action='ban',battletag='alice#1234')=>({id:crypto.randomUUID(),action,battletag,until:Date.now()+DAY,reason:'Verified lobby disruption'});
const list=env=>activeBans(env.DB);

test('moderators ban and unban game access with arbitrary expiries, without changing site mutes',async t=>{
  const env=await fixture(t),now=Date.now();
  env.db.prepare("UPDATE web_users SET mute_until=? WHERE battletag='alice#1234'").run(now+7*DAY);
  for(const duration of [60000,3600000,31*DAY]){
    const body=command();body.until=Date.now()+duration;
    assert.equal((await call(env,body)).status,200);
    assert.equal((await list(env))[0].until,body.until);
    assert.equal((await call(env,command('unban'))).status,200);
    assert.deepEqual(await list(env),[]);
  }
  assert.equal(env.db.prepare("SELECT mute_until FROM web_users WHERE battletag='alice#1234'").get().mute_until,now+7*DAY);
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM web_audit WHERE action LIKE 'game_ban.%'").get().n,6);
});

test('game moderation requires a fresh staff role, same-origin POST and a lower target',async t=>{
  const env=await fixture(t);
  assert.equal((await call(env,command(),'alice')).status,403);
  for(const tag of ['moderator#1234','admin#1234','owner#1234']) assert.equal((await call(env,command('ban',tag))).status,403,tag);
  assert.equal((await call(env,command('ban','moderator#1234'),'admin')).status,200);
  assert.equal((await call(env,command('ban','owner#1234'),'admin')).status,403);
  const req=webRequest('/moderation/game-bans',{user:'moderator',method:'POST',body:command(),originHeader:'https://evil.example'});
  assert.equal((await worker.fetch(req,env)).status,403);
  env.db.prepare("UPDATE web_users SET role=NULL WHERE battletag='moderator#1234'").run();
  assert.equal((await call(env,command())).status,403);
});

test('expiry and idempotent command checks prevent expired bans, duplicate writes and reuse for another player',async t=>{
  const env=await fixture(t);
  for(const until of [null,-1,Date.now()-1000,'tomorrow',Infinity])assert.equal((await call(env,{...command(),until})).status,400);
  const body=command();
  const responses=await Promise.all([call(env,body),call(env,body)]);
  assert.deepEqual(responses.map(r=>r.status),[200,200]);
  assert.equal(env.db.prepare('SELECT COUNT(*) n FROM web_game_ban_events').get().n,1);
  assert.equal((await call(env,{...body,battletag:'bob#1234'})).status,409);
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM web_audit WHERE action='game_ban.ban'").get().n,1);
  env.db.prepare('UPDATE web_game_ban_events SET created_at=?,until=?').run(Date.now()-2*DAY,Date.now()-DAY);
  assert.deepEqual(await list(env),[]);
});

test('a game unban also lifts legacy report-based game denial and preserves its independent site mute',async t=>{
  const env=await fixture(t),now=Date.now();
  env.db.prepare(`INSERT INTO web_mod_punishments(key,game_id,platform,target,step,days,by_id,until,created_at)
    VALUES('old','survival-chaos','bnet','alice#1234',1,7,'103',?,?)`).run(now+7*DAY,now-1000);
  env.db.prepare("UPDATE web_users SET mute_until=? WHERE battletag='alice#1234'").run(now+7*DAY);
  assert.equal((await list(env)).length,1);
  assert.equal((await call(env,command('unban'))).status,200);
  assert.deepEqual(await list(env),[]);
  assert.equal(env.db.prepare("SELECT cancelled_at FROM web_mod_punishments WHERE key='old'").get().cancelled_at,null);
  assert.equal(env.db.prepare("SELECT mute_until FROM web_users WHERE battletag='alice#1234'").get().mute_until,now+7*DAY);
  assert.equal((await call(env,command())).status,200);
  assert.equal((await list(env)).length,1,'a subsequent ban is enforced again');
});

test('lobby commands use the paired agent key, validate native actor role, and always give 24 hours',async t=>{
  const env=await fixture(t),key='a'.repeat(64);
  env.db.prepare("UPDATE host_bots SET token_hash=? WHERE id='bot1'").run(await digest(key));
  const native=(body,token=key)=>worker.fetch(webRequest('/v1/host-bots/bot1/moderation',{method:body?'POST':'GET',body,headers:{Authorization:'Bearer '+token}}),env);
  assert.equal((await native()).status,200);
  assert.equal((await native(undefined,'b'.repeat(64))).status,401);
  assert.ok((await (await native()).json()).moderators.includes('moderator#1234'));
  const body={...command(),actor:'moderator#1234',lobby:'Test #1',until:Date.now()+90*DAY};
  assert.equal((await native({...body,actor:'alice#1234'})).status,403);
  const r=await native(body);assert.equal(r.status,200);
  const b=await r.json();assert.ok(Math.abs(b.until-Date.now()-DAY)<10000);
  assert.equal((await native(body)).status,200,'the same native command is safe to retry');
  assert.equal((await native({...command('unban'),actor:'moderator#1234',lobby:'Next #2'})).status,200);
  assert.deepEqual(await list(env),[]);
});

test('BOT2 moderation shares enforcement with BOT1, but isolates keys, retry sources, presence and audit',async t=>{
  const env=await fixture(t),one='a'.repeat(64),two='b'.repeat(64);
  for(const [id,key] of [['bot1',one],['bot2',two]]){
    env.db.prepare("UPDATE host_bots SET token_hash=? WHERE id=?").run(await digest(key),id);
  }
  const agent=(id,key,body)=>worker.fetch(webRequest('/v1/host-bots/'+id+'/moderation',
    {method:body?'POST':'GET',body,headers:{Authorization:'Bearer '+key}}),env);
  const report=async()=>(await worker.fetch(webRequest('/moderation/game-bans',{user:'moderator'}),env)).json();
  const ban={...command(),actor:'moderator#1234',lobby:'Ranked #1'};
  assert.equal((await agent('bot2',one,ban)).status,401);
  assert.equal((await agent('bot2',two,{...ban,actor:'bob#1234'})).status,403);
  assert.equal((await agent('bot2',two,{...ban,bot_id:'bot1'})).status,400);
  assert.ok((await (await agent('bot2',two)).json()).moderators.includes(ban.actor));
  const before=await report();
  assert.deepEqual(before.bot,{online:false,seen:null});
  assert.deepEqual(before.bots.map(b=>[b.id,b.online]),[['bot1',false],['bot2',true]]);
  assert.equal((await agent('bot2',two,ban)).status,200);
  assert.equal((await agent('bot2',two,ban)).status,200);
  assert.equal((await agent('bot1',one,ban)).status,409);
  assert.equal((await (await agent('bot1',one)).json()).bans[0].battletag,ban.battletag);
  const registrationDenied=await worker.fetch(request('/v1/bans','GET',undefined,true),env);
  assert.equal((await registrationDenied.json()).bans[0].battletag,ban.battletag);
  assert.equal((await agent('bot1',one,{...ban,id:crypto.randomUUID(),action:'unban'})).status,200);
  assert.deepEqual((await (await agent('bot2',two)).json()).bans,[]);
  assert.equal((await call(env,{...command(),bot_id:'bot2'})).status,200);
  const after=await report();
  assert.equal(after.bot.online,true);
  assert.deepEqual(after.history.map(e=>[e.source,e.bot_id]),[['site',null],['lobby','bot1'],['lobby','bot2']]);
  assert.doesNotMatch(JSON.stringify(after),/token_hash|request_hash|paired_code_hash/);
  const audit=env.db.prepare("SELECT details FROM web_audit WHERE action LIKE 'game_ban.%' ORDER BY rowid").all();
  assert.match(audit[0].details,/^lobby bot2:/);assert.match(audit[1].details,/^lobby bot1:/);
});

test('role demotion or target promotion during a write cannot bypass game ban permissions',async t=>{
  for(const scenario of ['actor','target']){
    const env=await fixture(t),original=env.DB.batch;
    env.DB.batch=async statements=>{
      if(scenario==='actor')env.db.prepare("UPDATE web_users SET role='moderator' WHERE id='102'").run();
      else env.db.prepare("UPDATE web_users SET role='admin' WHERE id='104'").run();
      return original(statements);
    };
    const target=scenario==='actor'?'moderator#1234':'alice#1234';
    assert.equal((await call(env,command('ban',target),scenario==='actor'?'admin':'moderator')).status,403);
    assert.deepEqual(await list(env),[]);
  }
});

test('only an admin can lift a legacy permanent game ban',async t=>{
  const env=await fixture(t);
  env.db.prepare(`INSERT INTO web_mod_punishments(key,game_id,platform,target,step,days,by_id,until,created_at)
    VALUES('permanent','survival-chaos','bnet','alice#1234',1,-1,'102',0,?)`).run(Date.now()-1000);
  assert.equal((await call(env,command('unban'))).status,403);
  assert.equal((await call(env,command('unban'),'admin')).status,200);
  assert.deepEqual(await list(env),[]);
});

test('direct game bans deny ranked registration until the same player is unbanned',async t=>{
  const env=await fixture(t),match=registration('game-direct-ban-00001');
  const target=match.players[0].battletag;
  assert.equal((await call(env,command('ban',target))).status,200);
  const denied=await send(env,'/v1/matches',match);assert.equal(denied.status,403);
  assert.equal((await denied.json()).error,'player_banned');
  assert.equal((await call(env,command('unban',target))).status,200);
  assert.equal((await send(env,'/v1/matches',match)).status,201);
});

test('a running game ban is lifted or set again only by its giver\'s rank or higher',async t=>{
  const env=await fixture(t);
  assert.equal((await call(env,command('ban','bob#1234'),'admin')).status,200);
  const refused=await call(env,command('unban','bob#1234'));
  assert.equal(refused.status,403);
  assert.equal((await refused.json()).error,'higher_rank');
  assert.equal((await call(env,command('ban','bob#1234'))).status,403,'not set again either');
  assert.equal((await list(env)).length,1);
  assert.equal((await call(env,command('unban','bob#1234'),'admin')).status,200);
  assert.equal((await call(env,command('ban','bob#1234'))).status,200,'a moderator\'s ban');
  assert.equal((await call(env,command('unban','bob#1234'),'admin')).status,200,'lifted by the admin');
});
