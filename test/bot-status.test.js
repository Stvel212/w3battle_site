import test from 'node:test';
import assert from 'node:assert/strict';
import { environment, request } from './helpers.js';
import { fixture, webRequest } from './web-auth-helpers.js';
import { digest } from '../src/http.js';
import { botStatus } from '../src/bot-status.js';
import worker from '../src/worker.js';

const first = { id: 101, host: 'tigercubtw#2620', server: 'eu', name: '[MMR>1000]SurvChaos #1234',
  slotsTaken: 2, slotsTotal: 17, created: 1710000000 };
const second = { ...first, id: 102, host: 'jojoramar58#2534', name: '[MMR>1550]SurvChaos #72', slotsTaken: 5 };
const other = { ...first, id: 103, name: 'Other', host: 'other#0000' };
function feed(rooms, headers = {}) {
  return Response.json({ code: 200, status: 'OK', body: rooms }, { headers: { Date: new Date().toUTCString(), ...headers } });
}
function heartbeat(env, id, fields, seen = Date.now()) {
  const report = { status: 'Lobby open', humans: 2, map_title: 'Survival Chaos Reborn 1.59c Ranked',
    map: 'private-path', build: 'private-build', previous: { title: 'private-old' }, ...fields };
  env.db.prepare("UPDATE host_bots SET seen_at=?,report=?,token_hash=? WHERE id=?")
    .run(seen, JSON.stringify(report), 'private-token-' + id, id);
}

test('the public API uses exactly two trusted EU hosts, counts guests only and never forwards internal fields', async t => {
  const env = await environment(t);
  heartbeat(env, 'bot1', { status: 'private-status' });
  heartbeat(env, 'bot2', { lobby_number: 1000072, status: 'Starting in 5 s' });
  const dir = t.mock.method(globalThis, 'fetch', async () => feed([other, first, second]));
  const response = await worker.fetch(request('/v1/bots?bot_id=bogus'), env);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('Cache-Control'), 'no-store');
  const data = await response.json();
  assert.equal(data.directory, 'ok');
  assert.ok(Number.isFinite(Date.parse(data.updated_at)));
  assert.deepEqual(data.bots.map(b => [b.id, b.nickname, b.mmr, b.region, b.state, b.players, b.lobby_name, b.listed]), [
    ['bot1', 'tigercubtw', 1000, 'EU', 'lobby', 1, first.name, true],
    ['bot2', 'jojoramar58', 1550, 'EU', 'countdown', 4, second.name, true],
  ]);
  assert.ok(data.bots.every(b => b.map_title.includes('1.59c') && Number.isFinite(Date.parse(b.seen_at))));
  assert.doesNotMatch(JSON.stringify(data), /private|#2620|#2534|other#|1000072|token_hash|previous|build|collector|lobby_number|report/);
  const [url, options] = dir.mock.calls[0].arguments;
  assert.equal(url, 'https://api.wc3stats.com/gamelist');
  assert.deepEqual(options.headers, { Accept: 'application/json' });
  assert.equal(options.redirect, 'manual');
  const head = await worker.fetch(request('/v1/bots', 'HEAD'), env);
  assert.equal(head.status, 200);
  assert.equal(await head.text(), '');
  assert.equal((await worker.fetch(request('/v1/bots', 'POST'), env)).status, 405);
  assert.equal(dir.mock.callCount(), 2);
});

test('rejects copied room names, a different tag, cross-region listings and ambiguous or invalid rooms', async t => {
  const env = await environment(t);
  let rows;
  t.mock.method(globalThis, 'fetch', async () => feed([other, ...rows]));
  for (const [cases, expected] of [
    [[{ host: 'tigercubtw#2621' }, { host: 'tigercubtw' }, { server: 'us' }, { name: second.name },
      { name: first.name + ' ' }, { name: first.name + 'x' }, { name: '[MMR>1000]SurvChaos #02' }], false],
    [[{}, { id: 104 }], null], [[{ slotsTaken: 6 }], null], [[{ slotsTotal: 16 }], null],
    [[{ slotsTaken: 0 }], null], [[{ slotsTaken: '2' }], null], [[{ created: 9999999999 }], null],
  ]) {
    rows = cases.map(p => ({ ...first, ...p }));
    const [a, b] = (await botStatus(env.DB)).bots;
    assert.deepEqual([a.listed, a.state, a.players, a.lobby_name], [expected, 'unknown', null, null]);
    assert.equal(b.listed, false);
  }
  env.db.exec("DELETE FROM host_bots WHERE id='bot1'");
  rows = [{ ...first, slotsTaken: 1 }];
  const a = (await botStatus(env.DB)).bots[0];
  assert.deepEqual([a.id, a.listed, a.players, a.seen_at], ['bot1', true, 0, null]);
});

test('bad, expired, oversized and unavailable directory snapshots never turn into a negative room confirmation', async t => {
  const env = await environment(t);
  heartbeat(env, 'bot2', { humans: 3, lobby_number: 1000072 });
  let reply;
  t.mock.method(globalThis, 'fetch', () => reply());
  for (reply of [
    () => feed([]), () => feed([{ ...first, server: 'us' }]), () => feed([second], { Age: '89' }),
    () => feed([second], { Date: new Date(Date.now() - 90000).toUTCString() }),
    () => feed([second], { Date: new Date(Date.now() + 30000).toUTCString() }),
    () => Response.json({ code: 200, status: 'OK', body: [second] }),
    () => feed([second], { 'Content-Length': '1048577' }),
    () => new Response('bad', { status: 503 }), () => { throw Error('private-error'); },
  ]) {
    const data = await botStatus(env.DB);
    assert.equal(data.directory, 'unknown');
    const [a, b] = data.bots;
    assert.deepEqual([a.listed, a.state, a.players, a.seen_at], [null, 'unknown', null, null]);
    assert.deepEqual([b.listed, b.state, b.players, b.lobby_name], [null, 'lobby', 3, null]);
  }
});

test('the agent expires independently of WC3Stats, and unknown raw states stay private', async t => {
  const env = await environment(t), now = Date.now();
  t.mock.timers.enable({ apis: ['Date'], now });
  t.mock.method(globalThis, 'fetch', () => feed([other]));
  heartbeat(env, 'bot1', { humans: 0 }, now - 119999);
  heartbeat(env, 'bot2', { humans: 4 }, now + 6000);
  const [a, b] = (await botStatus(env.DB)).bots;
  assert.deepEqual([a.state, a.players, a.listed, a.lobby_name], ['lobby', 0, false, null]);
  assert.deepEqual([b.state, b.players, b.seen_at], ['unknown', null, null]);
  t.mock.timers.tick(1);
  const old = (await botStatus(env.DB)).bots[0];
  assert.deepEqual([old.state, old.players, old.map_title, old.seen_at], ['unknown', null, null, new Date(now - 119999).toISOString()]);
  for (const [status, state] of [['Game in progress', 'game'], ['Transition', 'transition'], ['Stopped', 'stopped'],
    ['Error', 'error'], ['Next lobby in 5 s', 'transition'], ['private-path', 'unknown']]) {
    heartbeat(env, 'bot1', { status });
    const h = (await botStatus(env.DB)).bots[0];
    assert.deepEqual([h.state, h.players, h.lobby_name, h.listed], [state, null, null, false]);
    assert.doesNotMatch(JSON.stringify(h), /private/);
  }
});

test('a late directory cannot reopen a room after a newer contradictory signal', async t => {
  const env = await environment(t), now = Date.now();
  t.mock.timers.enable({ apis: ['Date'], now });
  let headers;
  t.mock.method(globalThis, 'fetch', () => feed([first, second], headers));
  for (headers of [{ Date: new Date(now - 30000).toUTCString() }, { Age: '30' }]) {
    for (const [status, expected] of [['Game in progress', 'game'], ['Stopped', 'stopped'],
      ['Error', 'error'], ['Next lobby in 5 s', 'transition']]) {
      heartbeat(env, 'bot1', { status }, now - 10000);
      heartbeat(env, 'bot2', { status: 'Transition' }, now - 10000);
      const { directory, bots: [a, b] } = await botStatus(env.DB);
      assert.equal(directory, 'ok');
      assert.deepEqual([a.state, a.listed, a.players, a.lobby_name], [expected, null, null, null]);
      assert.deepEqual([b.state, b.listed, b.players, b.lobby_name], ['transition', null, null, null]);
    }
  }
  // An actually newer public room can supersede an earlier transition.
  headers = {};
  const { bots: [a, b] } = await botStatus(env.DB);
  assert.deepEqual([a.state, a.listed, a.lobby_name], ['lobby', true, first.name]);
  assert.deepEqual([b.state, b.listed, b.lobby_name], ['lobby', true, second.name]);
});

test('BOT2 never offers the prior room after the agent has advanced its counter', async t => {
  const env = await environment(t), now = Date.now();
  t.mock.timers.enable({ apis: ['Date'], now });
  t.mock.method(globalThis, 'fetch', () => feed([second]));
  heartbeat(env, 'bot2', { lobby_number: 1000073, humans: 1 }, now - 5000);
  const current = (await botStatus(env.DB)).bots[1];
  assert.deepEqual([current.state, current.listed, current.players, current.lobby_name], ['lobby', null, 1, null]);
  heartbeat(env, 'bot2', { lobby_number: 1000072, humans: 2 }, now - 5000);
  const same = (await botStatus(env.DB)).bots[1];
  assert.deepEqual([same.state, same.listed, same.players, same.lobby_name], ['lobby', true, 4, second.name]);
});

test('BOT2 retires a started room in both sources without hiding the next room or using a test or foreign match', async t => {
  const env = await environment(t);
  let room = second;
  t.mock.method(globalThis, 'fetch', () => feed([other, room]));
  const snapshot = async () => (await botStatus(env.DB)).bots[1];
  heartbeat(env, 'bot2', { lobby_number: 1000072, status: 'Starting in 5 s' });
  env.db.exec(`INSERT INTO ingestion_keys(id,token_hash) VALUES ('bot2-hsvds',hex(zeroblob(32)));
    INSERT INTO bots(id,name,collector_id) VALUES('host','Host','test');
    INSERT INTO bot_games(id,bot_id,game_name,game_number,map_name,started_at,payload_hash)
      VALUES ('match','host','Game',1000072,'Map',CURRENT_TIMESTAMP,hex(zeroblob(32)))`);
  assert.equal((await snapshot()).listed, true);
  env.db.exec("UPDATE bots SET collector_id='bot2-hsvds'; UPDATE bot_games SET is_test=1");
  assert.equal((await snapshot()).listed, true);
  env.db.exec('UPDATE bot_games SET is_test=0');
  const retired = await snapshot();
  assert.deepEqual([retired.state, retired.listed, retired.players, retired.lobby_name], ['transition', false, null, null]);
  room = { ...second, name: '[MMR>1550]SurvChaos #73', slotsTaken: 2 };
  const next = await snapshot();
  assert.deepEqual([next.state, next.listed, next.players, next.lobby_name], ['lobby', true, 1, room.name]);
  heartbeat(env, 'bot2', { lobby_number: 1000073, humans: 1 });
  room = second;
  const late = await snapshot();
  assert.deepEqual([late.state, late.listed, late.players, late.lobby_name], ['lobby', false, 1, null]);
});

test('a hanging directory times out without holding the agent response', async t => {
  const env = await environment(t);
  t.mock.timers.enable({ apis: ['setTimeout'] });
  heartbeat(env, 'bot1', { status: 'Stopped' });
  let signal;
  t.mock.method(globalThis, 'fetch', (_, options) => { signal = options.signal; return new Promise(() => {}); });
  const result = botStatus(env.DB);
  t.mock.timers.tick(2500);
  assert.equal(signal.aborted, true);
  const data = await result;
  assert.equal(data.directory, 'unknown');
  assert.equal(data.bots[0].state, 'stopped');
});

test('cached bot status is shared across visitors and queries for only 20 seconds', async t => {
  const env = await environment(t), cache = new Map();
  const original = globalThis.caches;
  t.after(() => { if (original) globalThis.caches = original; else delete globalThis.caches; });
  globalThis.caches = { default: {
    match: async req => cache.get(req.url)?.clone(),
    put: async (req, res) => cache.set(req.url, res),
  } };
  t.mock.timers.enable({ apis: ['Date'], now: Date.now() });
  const dir = t.mock.method(globalThis, 'fetch', () => feed([first]));
  const run = async path => (await worker.fetch(request(path), env)).json();
  const originalData = await run('/v1/bots');
  t.mock.timers.tick(19999);
  assert.deepEqual(await run('/v1/bots?x=1'), originalData);
  assert.equal(dir.mock.callCount(), 1);
  t.mock.timers.tick(1);
  assert.notEqual((await run('/v1/bots')).updated_at, originalData.updated_at);
  assert.equal(dir.mock.callCount(), 2);
});

const names1 = { status: 'Lobby open', humans: 1, public_lobby: first.name, public_names: ['Forest'] };
const names2 = { status: 'Lobby open', humans: 4, lobby_number: 1000072, public_lobby: second.name,
  public_names: ['Север', 'Север', 'W3.水_3', 'Dash-1'] };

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
  t.mock.method(globalThis, 'fetch', () => feed([first, second]));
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

test('never associate names with an unconfirmed room, a different lobby or an inconsistent headcount', async t => {
  const env = await environment(t);
  let rows;
  t.mock.method(globalThis, 'fetch', () => feed(rows));
  heartbeat(env, 'bot1', names1);
  heartbeat(env, 'bot2', names2);
  for (rows of [[], [other], [first, first, second, second],
    [{ ...first, name: '[MMR>1000]SurvChaos #1235' }, { ...second, name: '[MMR>1550]SurvChaos #73' }],
    [{ ...first, slotsTaken: 1 }, { ...second, slotsTaken: 4 }]]) {
    assert.deepEqual((await botStatus(env.DB)).bots.map(b => b.nicknames), [null, null]);
  }
  rows = [first, second];
  // Data already in storage is validated again, even if an old agent wrote it.
  heartbeat(env, 'bot1', { ...names1, public_names: ['Full#1234'] });
  heartbeat(env, 'bot2', { ...names2, lobby_number: 1000071 });
  assert.deepEqual((await botStatus(env.DB)).bots.map(b => b.nicknames), [null, null]);
  heartbeat(env, 'bot1', { ...names1, public_names: '["NotAnArray"]' });
  heartbeat(env, 'bot2', { ...names2, status: 'Transition' }, Date.now() - 15000);
  assert.deepEqual((await botStatus(env.DB)).bots.map(b => b.nicknames), [null, null]);
});

test('the directory cache retains no player data and does not outlive either roster or a game start', async t => {
  const env = await environment(t), now = Date.now(), cache = new Map(), original = globalThis.caches;
  t.after(() => { if (original) globalThis.caches = original; else delete globalThis.caches; });
  globalThis.caches = { default: {
    match: async req => cache.get(req.url)?.clone(),
    put: async (req, res) => cache.set(req.url, res),
    delete: async req => cache.delete(req.url),
  } };
  t.mock.timers.enable({ apis: ['Date'], now });
  const dir = t.mock.method(globalThis, 'fetch', () => feed([first, second, other]));
  const names = async () => (await (await worker.fetch(request('/v1/bots'), env)).json()).bots.map(b => b.nicknames);
  heartbeat(env, 'bot1', names1, now - 69999);
  heartbeat(env, 'bot2', names2, now - 44999);
  assert.deepEqual(await names(), [names1.public_names, names2.public_names]);
  const kept = await Promise.all([...cache.values()].map(res => res.clone().text()));
  assert.equal(kept.filter(Boolean).length, 1, 'the directory, beside the empty mark of its read');
  assert.doesNotMatch(kept.join(), /Forest|Север|#2620|#2534|other#|nicknames|public_names/);
  t.mock.timers.tick(1);
  assert.deepEqual(await names(), [null, null]);
  heartbeat(env, 'bot2', { status: 'Lobby open', humans: 0 });
  assert.deepEqual(await names(), [null, null]);
  heartbeat(env, 'bot1', { ...names1, public_names: ['Oak'] });
  heartbeat(env, 'bot2', names2);
  assert.deepEqual(await names(), [['Oak'], names2.public_names]);
  env.db.exec(`INSERT INTO ingestion_keys(id,token_hash) VALUES ('bot2-hsvds',hex(zeroblob(32)));
    INSERT INTO bots(id,name,collector_id) VALUES('a','First','test'),('b','Second','bot2-hsvds')`);
  for (const [id, room, n] of [['a', first, 1234], ['b', second, 1000072]])
    env.db.prepare(`INSERT INTO bot_games(id,bot_id,game_name,game_number,map_name,started_at,payload_hash)
      VALUES (?,?,?,?,'Map',?,hex(zeroblob(32)))`).run(id, id, room.name, n, new Date(now).toISOString());
  assert.deepEqual(await names(), [null, null]);
  assert.equal(dir.mock.callCount(), 1);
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
  t.mock.method(globalThis,'fetch',()=>feed([first,second]));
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
  let rooms=[first,second];
  t.mock.method(globalThis,'fetch',()=>feed(rooms));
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
  rooms=[first,{...second,name:'[MMR>1550]SurvChaos #73'}];
  assert.deepEqual(await names(),[null,null]);
  rooms=[first,other];
  assert.deepEqual(await names(),[null,null]);
  rooms=[first,second];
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
  assert.equal((await botStatus(env.DB)).bots[0].listed,false);
});
