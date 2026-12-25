import test from 'node:test';
import assert from 'node:assert/strict';
import { environment, request } from './helpers.js';
import { fixture, webRequest } from './web-auth-helpers.js';
import { digest } from '../src/http.js';
import { hostStatusAnswer } from '../src/bot-status.js';
import worker from '../src/worker.js';

const botStatus = async db => JSON.parse(await hostStatusAnswer(db));
const first = { name: '[MMR>1000]SurvChaos #1234' };
const second = { name: '[MMR>1550]SurvChaos #72' };
function heartbeat(env, id, fields, seen = Date.now()) {
  const report = { status: 'Lobby open', humans: 2, map_title: 'Survival Chaos Reborn 1.59c Ranked',
    map: 'private-path', build: 'private-build', previous: { title: 'private-old' }, ...fields };
  env.db.prepare("UPDATE host_bots SET seen_at=?,report=?,token_hash=? WHERE id=?")
    .run(seen, JSON.stringify(report), 'private-token-' + id, id);
}

const names1 = { status: 'Lobby open', humans: 1, public_lobby: first.name, public_names: ['Forest'] };
const names2 = { status: 'Lobby open', humans: 4, lobby_number: 1000072, public_lobby: second.name,
  public_names: ['Север', 'Север', 'W3.水_3', 'Dash-1'] };

test('all status requests use only paired hosts and cannot claim a public listing or a miss', async t => {
  const env = await environment(t), now = Date.now();
  t.mock.timers.enable({ apis: ['Date'], now });
  const dir = t.mock.method(globalThis, 'fetch', () => { throw Error('offline'); });
  heartbeat(env, 'bot1', names1);
  heartbeat(env, 'bot2', names2);
  const read = async path => {
    const response = await worker.fetch(request(path), env);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('Cache-Control'), 'no-store');
    return response.json();
  };
  const data = await read('/v1/bots');
  for (const path of ['/v1/bots?source=host', '/v1/bots?source=other&bot_id=bogus'])
    assert.deepEqual(await read(path), data);
  assert.equal(data.source, 'host');
  assert.equal(data.directory, 'unknown');
  assert.equal(data.updated_at, new Date(now).toISOString());
  assert.deepEqual(data.bots.map(b => [b.id, b.nickname, b.mmr, b.region, b.state, b.players, b.host_lobby, b.nicknames]), [
    ['bot1', 'tigercubtw', 1000, 'EU', 'lobby', 1, first.name, names1.public_names],
    ['bot2', 'jojoramar58', 1550, 'EU', 'lobby', 4, second.name, names2.public_names],
  ]);
  assert.ok(data.bots.every(b => b.listed === null && b.lobby_name === null));
  assert.ok(data.bots.every(b => b.map_title.includes('1.59c') && Number.isFinite(Date.parse(b.seen_at))));
  assert.doesNotMatch(JSON.stringify(data), /private|#2620|#2534|other#|1000072|token_hash|previous|build|collector|lobby_number|report/);
  env.db.exec("UPDATE host_bots SET token_hash=NULL WHERE id='bot1'");
  heartbeat(env, 'bot2', { status: 'Transition' });
  const changed = await read('/v1/bots');
  assert.deepEqual(changed.bots.map(b => [b.state, b.players, b.host_lobby, b.nicknames]),
    [['unknown', null, null, null], ['transition', null, null, null]]);
  const head = await worker.fetch(request('/v1/bots', 'HEAD'), env);
  assert.equal(head.status, 200);
  assert.equal(await head.text(), '');
  assert.equal((await worker.fetch(request('/v1/bots', 'POST'), env)).status, 405);
  assert.equal(dir.mock.callCount(), 0);
});

test('rosters expire before the heartbeat, and unknown raw states stay private', async t => {
  const env = await environment(t), now = Date.now();
  t.mock.timers.enable({ apis: ['Date'], now });
  heartbeat(env, 'bot1', names1, now - 24999);
  heartbeat(env, 'bot2', names2, now + 6000);
  const [a, b] = (await botStatus(env.DB)).bots;
  assert.deepEqual([a.state, a.players, a.listed, a.host_lobby], ['lobby', 1, null, first.name]);
  assert.deepEqual([b.state, b.players, b.seen_at], ['unknown', null, null]);
  t.mock.timers.tick(1);
  const expired = (await botStatus(env.DB)).bots[0];
  assert.deepEqual([expired.state, expired.players, expired.host_lobby], ['transition', null, null]);
  t.mock.timers.tick(95000);
  const old = (await botStatus(env.DB)).bots[0];
  assert.deepEqual([old.state, old.players, old.map_title, old.seen_at], ['unknown', null, null, null]);
  for (const [status, state] of [['Game in progress', 'game'], ['Transition', 'transition'], ['Stopped', 'stopped'],
    ['Error', 'error'], ['Next lobby in 5 s', 'transition'], ['private-path', 'unknown']]) {
    heartbeat(env, 'bot1', { status });
    const h = (await botStatus(env.DB)).bots[0];
    assert.deepEqual([h.state, h.players, h.lobby_name, h.listed], [state, null, null, null]);
    assert.doesNotMatch(JSON.stringify(h), /private/);
  }
});

test('BOT2 retires a started room immediately, ignoring test matches and other collectors', async t => {
  const env = await environment(t);
  const snapshot = async () => (await botStatus(env.DB)).bots[1];
  heartbeat(env, 'bot2', names2);
  env.db.exec(`INSERT INTO ingestion_keys(id,token_hash) VALUES ('bot2-hsvds',hex(zeroblob(32)));
    INSERT INTO bots(id,name,collector_id) VALUES('host','Host','test');
    INSERT INTO bot_games(id,bot_id,game_name,game_number,map_name,started_at,payload_hash)
      VALUES ('match','host','Game',1000072,'Map',CURRENT_TIMESTAMP,hex(zeroblob(32)))`);
  assert.equal((await snapshot()).host_lobby, second.name);
  env.db.exec("UPDATE bots SET collector_id='bot2-hsvds'; UPDATE bot_games SET is_test=1");
  assert.equal((await snapshot()).host_lobby, second.name);
  env.db.exec('UPDATE bot_games SET is_test=0');
  const retired = await snapshot();
  assert.deepEqual([retired.state, retired.listed, retired.players, retired.host_lobby], ['transition', null, null, null]);
});

async function agents(t) {
  const env = await fixture(t);
  const keys = { bot1: 'a'.repeat(64), bot2: 'b'.repeat(64) };
  for (const [id, key] of Object.entries(keys))
    env.db.prepare('UPDATE host_bots SET token_hash=? WHERE id=?').run(await digest(key), id);
  const post = async (id, body) => {
    const res = await worker.fetch(webRequest('/v1/host-bots/' + id + '/heartbeat', {
      method: 'POST', body, headers: { Authorization: 'Bearer ' + keys[id] },
    }), env);
    assert.deepEqual(await res.json(), { ok: true });
    return JSON.parse(env.db.prepare('SELECT report FROM host_bots WHERE id=?').get(id).report);
  };
  return { env, post };
}

test('agents can supply short display names, including identical nicknames, only in the public bot status', async t => {
  const { env, post } = await agents(t);
  await post('bot1', names1);
  await post('bot2', names2);
  const data = await (await worker.fetch(request('/v1/bots'), env)).json();
  assert.deepEqual(data.bots.map(row => row.nicknames), [names1.public_names, names2.public_names]);
  assert.doesNotMatch(JSON.stringify(data), /public_names|public_lobby|lobby_number|1000072|#2620|#2534/);
  const activity = await worker.fetch(request('/v1/activity'), env);
  assert.equal(activity.status, 200);
  assert.doesNotMatch(await activity.text(), /Forest|Север|public_lobby|public_names|nicknames/);
  for (const path of ['/admin/host-bot', '/admin/host-bot/bot2']) {
    const admin = await worker.fetch(webRequest(path, { user: 'admin' }), env);
    assert.equal(admin.status, 200);
    assert.doesNotMatch(await admin.text(), /Forest|Север|public_lobby|public_names|nicknames/);
  }
  await post('bot1', { status: 'Lobby open', humans: 1 });
  await post('bot2', { ...names2, status: 'Starting in 5 s' });
  assert.deepEqual((await botStatus(env.DB)).bots.map(b => b.nicknames), [null, null]);
});

test('bad optional rosters are discarded as a pair, without rejecting the agent heartbeat', async t => {
  const { post } = await agents(t);
  for (const public_names of [null, 'Forest', [], [null], [12], [{}], ['one', 'two'], [''], ['Full#1234'],
    ['<script>'], ['A B'], ['a/b'], ['a\nb'], ['x'.repeat(25)], ['\u202eabc']]) {
    const stored = await post('bot1', { ...names1, public_names });
    assert.deepEqual(stored, { status: 'Lobby open', humans: 1 });
  }
  for (const patch of [
    { public_lobby: first.name }, { public_lobby: second.name + ' ' }, { lobby_number: 1000071 },
    { lobby_number: undefined }, { public_lobby: null }, { humans: 5, public_names: ['a','b','c','d','e'] },
    { status: 'Starting in 5 s' }, { status: 'Stopped' },
  ]) {
    const report = await post('bot2', { ...names2, ...patch });
    assert.equal(report.status, patch.status ?? 'Lobby open');
    assert.equal(report.public_names, undefined);
    assert.equal(report.public_lobby, undefined);
  }
  const exact = ['x'.repeat(24)];
  assert.deepEqual((await post('bot1', { ...names1, public_names: exact })).public_names, exact);
});

test('do not publish invalid, mismatched or withdrawn nicknames from storage', async t => {
  const env = await environment(t);
  // Data already in storage is validated again, even if an old agent wrote it.
  heartbeat(env, 'bot1', { ...names1, public_names: ['Full#1234'] });
  heartbeat(env, 'bot2', { ...names2, lobby_number: 1000071 });
  assert.deepEqual((await botStatus(env.DB)).bots.map(b => b.nicknames), [null, null]);
  heartbeat(env, 'bot1', { ...names1, public_names: '["NotAnArray"]' });
  heartbeat(env, 'bot2', { ...names2, status: 'Transition' }, Date.now() - 15000);
  assert.deepEqual((await botStatus(env.DB)).bots.map(b => b.nicknames), [null, null]);
});

test('host view reads both authenticated rosters without any public feed or cross-host mixing', async t => {
  const {env,post}=await agents(t), now=Date.now();
  t.mock.timers.enable({apis:['Date'],now});
  const dir=t.mock.method(globalThis,'fetch',()=>{throw Error('offline');});
  const read=async()=>{
    const r=await worker.fetch(request('/v1/bots?source=host'),env);
    assert.equal(r.status,200);
    assert.equal(r.headers.get('Cache-Control'),'no-store');
    const data=await r.json();
    assert.equal(data.source,'host');
    assert.equal(data.directory,'unknown');
    assert.equal(data.updated_at,new Date(Date.now()).toISOString());
    assert.doesNotMatch(JSON.stringify(data),/1000072|private|#2620|#2534|public_names|public_lobby|lobby_number|report/);
    assert.ok(data.bots.every(b=>b.listed===null&&b.lobby_name===null));
    return data.bots;
  };
  await post('bot1',{status:'Lobby open',humans:0});
  await post('bot2',{status:'Transition',lobby_number:1000071});
  t.mock.timers.tick(1000);
  for(const [id,body] of [['bot1',names1],['bot2',names2]])
    assert.equal((await sendRoster(env,id,body)).status,200);
  const rows=await read();
  assert.deepEqual(rows.map(b=>[b.host_lobby,b.players,b.nicknames,b.state]),
    [[first.name,1,names1.public_names,'lobby'],[second.name,4,names2.public_names,'lobby']]);
  assert.ok(rows.every(b=>Date.parse(b.roster_until)===now+26000));
  t.mock.timers.tick(1000);
  await sendRoster(env,'bot2',{...names2,humans:0,public_names:[]});
  const empty=(await read())[1];
  assert.deepEqual([empty.host_lobby,empty.players,empty.nicknames],[second.name,0,null]);
  assert.equal(Date.parse(empty.roster_until),now+27000);
  await sendRoster(env,'bot1',{status:'Transition'});
  const gone=(await read())[0];
  assert.deepEqual([gone.host_lobby,gone.players,gone.nicknames],[null,null,null]);
  t.mock.timers.tick(25000);
  assert.ok((await read()).every(r=>!r.nicknames&&!r.host_lobby&&r.players===null));
  assert.equal(dir.mock.callCount(),0);
});

test('host view retires both started rooms even ahead of a heartbeat or without a listing', async t => {
  const {env,post}=await agents(t), now=Date.now();
  t.mock.timers.enable({apis:['Date'],now});
  const rows=async()=> (await (await worker.fetch(request('/v1/bots?source=host'),env)).json()).bots;
  await post('bot1',names1);
  await post('bot2',{...names2,lobby_number:1000071});
  t.mock.timers.tick(1);
  await sendRoster(env,'bot1',names1);
  await sendRoster(env,'bot2',{...names2,status:'Starting in 5 s'});
  const countdown=(await rows())[1];
  assert.equal(countdown.state,'countdown');
  assert.equal(Date.parse(countdown.roster_until),now+3501);
  env.db.exec("INSERT INTO ingestion_keys(id,token_hash) VALUES ('bot2-hsvds',hex(zeroblob(32))); INSERT INTO bots(id,name,collector_id) VALUES('a','First','test'),('b','Second','bot2-hsvds')");
  for(const [id,room,n] of [['a',first,1234],['b',second,1000072]])
    env.db.prepare("INSERT INTO bot_games(id,bot_id,game_name,game_number,map_name,started_at,payload_hash) VALUES (?,?,?,?,'Map',?,hex(zeroblob(32)))").run(id,id,room.name,n,new Date(now).toISOString());
  assert.deepEqual((await rows()).map(b=>[b.state,b.players,b.host_lobby,b.nicknames]),Array(2).fill(['transition',null,null,null]));
  t.mock.timers.tick(100);
  await sendRoster(env,'bot2',{...names2,lobby_number:1000073,public_lobby:'[MMR>1550]SurvChaos #73'});
  assert.equal((await rows())[1].host_lobby,'[MMR>1550]SurvChaos #73');
  t.mock.timers.tick(100);
  await post('bot2',{status:'Game in progress'});
  assert.deepEqual((await rows()).map(b=>b.nicknames),[null,null]);
});

test('host-only view respects newer heartbeats, clears and invalid or expired input', async t=>{
  const env=await environment(t),now=Date.now();
  t.mock.timers.enable({apis:['Date'],now});
  const read=async()=> (await (await worker.fetch(request('/v1/bots?source=host'),env)).json()).bots[1];
  heartbeat(env,'bot2',names2);
  assert.deepEqual((await read()).nicknames,names2.public_names);
  for(const roster of [{...names2,at:now,public_names:['bad#0000']},{...names2,at:now,lobby_number:1000083},
    {...names2,at:now+3000},{...names2,at:now,status:'Starting in 1 s'},{status:'Transition',at:now}]){
    heartbeat(env,'bot2',{...names2,roster});
    const b=await read();
    assert.deepEqual([b.host_lobby,b.nicknames,b.players],[null,null,null]);
  }
  heartbeat(env,'bot2',{...names2,roster:{...names2,at:now-1200,public_names:['A','B','C','D']}});
  assert.deepEqual((await read()).nicknames,names2.public_names);
  t.mock.timers.tick(25000);
  assert.equal((await read()).nicknames,null);
  heartbeat(env,'bot2',{status:'Lobby open',humans:0});
  assert.equal((await read()).players,0);
});

// A roster writer must never impersonate a map heartbeat or leak an old room.
async function sendRoster(env, id, body, key = id === 'bot1' ? 'a' : 'b') {
  return worker.fetch(webRequest('/v1/host-bots/' + id + '/roster', {
    method:'POST', body, headers:{Authorization:'Bearer ' + key.repeat(64)}
  }),env);
}

test('live snapshots own only the roster, respect the selected host and merge with independent heartbeats', async t => {
  const {env,post}=await agents(t), now=Date.now();
  t.mock.timers.enable({apis:['Date'],now});
  await post('bot1',{status:'Lobby open',humans:1,map_title:'Map 1.59c',build:'old'});
  await post('bot2',names2);
  t.mock.timers.tick(1000);
  assert.equal((await sendRoster(env,'bot1',names1,'b')).status,401);
  for(const body of [{...names1,public_names:['Test#123']},{...names1,public_names:['A','B']},
    {...names1,public_lobby:second.name},{...names1,status:'Starting in 99 s'}]){
    assert.equal((await sendRoster(env,'bot1',body)).status,400);
  }
  assert.equal((await sendRoster(env,'bot2',{...names2,lobby_number:1000012})).status,400);
  const two={...names1,humans:2,public_names:['Лис','North']};
  const reply=await sendRoster(env,'bot1',{...two,at:1,chat:'private',map_title:'bad'});
  assert.deepEqual(await reply.json(),{ok:true});
  const get=()=>env.db.prepare("select report, seen_at from host_bots where id='bot1'").get();
  const report=JSON.parse(get().report);
  assert.equal(get().seen_at,now);
  assert.equal(report.map_title,'Map 1.59c');
  assert.equal(report.humans,1);
  assert.deepEqual(report.roster,{...two,at:now+1000});
  const visible=async()=> (await botStatus(env.DB)).bots[0];
  const a=await visible();
  assert.equal(a.players,2);
  assert.deepEqual(a.nicknames,two.public_names);
  assert.equal(Date.parse(a.roster_until),now+26000);
  t.mock.timers.tick(1000);
  const heartbeat=await post('bot1',{...two,build:'new'});
  assert.deepEqual(heartbeat.roster,report.roster);
  assert.deepEqual((await visible()).nicknames,two.public_names);
  const admin=await worker.fetch(webRequest('/admin/host-bot',{user:'admin'}),env);
  assert.doesNotMatch(await admin.text(),/roster|North|Лис|public_names/);
  const activity=await worker.fetch(request('/v1/activity'),env);
  assert.doesNotMatch(await activity.text(),/roster|North|Лис|public_names/);
  await post('bot1',{status:'Game in progress'});
  assert.equal((await visible()).nicknames,null);
});

test('rosters follow the exact live room, clear on departure, timeout and start, never resurrect from stale map reports',async t=>{
  const {env,post}=await agents(t),now=Date.now();
  t.mock.timers.enable({apis:['Date'],now});
  await post('bot1',names1);
  await post('bot2',names2);
  t.mock.timers.tick(10);
  const names=async()=> (await botStatus(env.DB)).bots.map(r=>r.nicknames);
  const one={...names2,humans:1,public_names:['Frost']};
  const emit=async (id,body)=>assert.equal((await sendRoster(env,id,body)).status,200);
  await emit('bot2',one);
  await emit('bot1',{...names1,humans:0,public_names:[]});
  assert.deepEqual(await names(),[null,['Frost']]);
  assert.equal((await botStatus(env.DB)).bots[0].players,0);
  t.mock.timers.tick(24999);
  assert.deepEqual(await names(),[null,['Frost']]);
  t.mock.timers.tick(1);
  assert.deepEqual(await names(),[null,null]);
  await emit('bot2',{...names2,status:'Starting in 5 s'});
  const start=(await botStatus(env.DB)).bots[1];
  assert.equal(start.state,'countdown');
  assert.equal(Date.parse(start.roster_until),Date.now()+3500);
  assert.deepEqual(start.nicknames,names2.public_names);
  t.mock.timers.tick(3500);
  assert.deepEqual(await names(),[null,null]);
  await emit('bot1',names1);
  await emit('bot2',one);
  await emit('bot2',{status:'Transition'});
  assert.deepEqual(await names(),[names1.public_names,null]);
  // The main agent never saw this roster. A registered start still disarms it.
  await post('bot1',{status:'Lobby open',humans:0});
  t.mock.timers.tick(100);
  await emit('bot1',names1);
  assert.deepEqual(await names(),[names1.public_names,null]);
  env.db.exec("INSERT INTO bots(id,name,collector_id) VALUES('a','First','test')");
  env.db.prepare("INSERT INTO bot_games(id,bot_id,game_name,game_number,map_name,started_at,payload_hash) VALUES('g','a',?,1234,'Map',?,hex(zeroblob(32)))").run(first.name,new Date().toISOString());
  assert.deepEqual(await names(),[null,null]);
  assert.equal((await botStatus(env.DB)).bots[0].listed,null);
});
