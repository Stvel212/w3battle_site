import test from 'node:test';
import assert from 'node:assert/strict';
import { call, fixture, webRequest } from './web-auth-helpers.js';
import { chatRoute } from '../src/web-chat.js';

test('public chat and registered-user responses preserve client contracts and stored country provenance', async t => {
  const env = await fixture(t);
  env.db.prepare('INSERT INTO players(id,battletag) VALUES(?,?)').run('ladder-alice', 'alice#1234');
  env.db.prepare('INSERT INTO player_countries VALUES(?,?,?,?)').run('ladder-alice', 'PL', 'dns_ecs', 123);
  const response = await call(env, '/chat/messages');
  assert.deepEqual(await response.json(), { messages: [], me: null, maxLen: 300,
    online: { users: ['admin#1234', 'alice#1234', 'bob#1234', 'moderator#1234', 'owner#1234'], guests: 0 },
    features: { images: false, gifs: false }, styles: {},
    roles: { 'admin#1234': 'admin', 'moderator#1234': 'moderator', 'owner#1234': 'owner' } });
  assert.equal(response.headers.get('Cache-Control'), 'no-store');
  const { users } = await (await call(env, '/chat/users')).json();
  const alice = users.find(u => u.bt === 'alice#1234');
  assert.deepEqual(Object.keys(alice).sort(), ['bt', 'country_code', 'country_observed_at', 'country_source', 'since', 'streamer']);
  assert.equal(alice.country_code, 'PL'); assert.equal(alice.country_source, 'dns_ecs');
  assert.equal(users.find(u => u.bt === 'bob#1234').country_code, null);
  assert.doesNotMatch(JSON.stringify(users), /token|mute_reason|client_secret|ip_address/);
});

test('posting uses only authenticated identity, persists messages and isolates game rooms', async t => {
  const env = await fixture(t), now = Date.now();
  const response = await call(env, '/chat/send', { method: 'POST', user: 'alice', now,
    body: { text: ' hello <script>test</script> ', battletag: 'owner#1234', user_id: '101', game: 'global' } });
  assert.equal(response.status, 200);
  const { message } = await response.json();
  assert.deepEqual(message, { id: 1, text: 'hello <script>test</script>', at: now, bt: 'alice#1234' });
  assert.equal(env.db.prepare('SELECT user_id FROM web_chat').get().user_id, '104');
  const saved = await (await call({ ...env }, '/chat/messages', { user: 'alice' })).json();
  assert.deepEqual(saved.messages, [message]);
  assert.deepEqual(saved.me, { battletag: 'alice#1234', admin: false, role: null });
  assert.deepEqual((await (await call(env, '/chat/messages?game=global')).json()).messages, []);
  assert.equal((await call(env, '/chat/send?game=global', { method: 'POST', user: 'bob', body: { text: 'global' } })).status, 200);
  assert.equal((await (await call(env, '/chat/messages?game=global')).json()).messages.length, 1);
});

test('chat writes enforce Origin and Sec-Fetch-Site, and only presence accepts anonymous callers', async t => {
  const env = await fixture(t);
  const paths = ['/chat/send', '/chat/delete', '/chat/mute', '/chat/presence'];
  for (const path of paths) {
    for (const options of [{ originHeader: null }, { originHeader: 'https://evil.test' },
      { headers: { 'Sec-Fetch-Site': 'cross-site' } }])
      assert.equal((await call(env, path, { method: 'POST', user: 'owner', body: { text: 'x' }, ...options })).status, 403, path);
    assert.equal((await call(env, path, { method: 'POST', body: { text: 'x' } })).status,
      path === '/chat/presence' ? 200 : 401, path);
    assert.equal((await call(env, path, { user: 'owner' })).status, 405, path);
    assert.equal((await call(env, path, { method: 'DELETE', user: 'owner' })).status, 405, path);
  }
  assert.equal(env.db.prepare('SELECT COUNT(*) n FROM web_chat').get().n, 0);
});

test('chat input and query validation reject invalid payloads without mutation', async t => {
  const env = await fixture(t);
  for (const text of [null, 4, [], {}, '', '  ', 'a'.repeat(301), 'x\u0000y', 'x\u001fy'])
    assert.equal((await call(env, '/chat/send', { method: 'POST', user: 'alice', body: { text } })).status, 400);
  assert.equal((await call(env, '/chat/send', { method: 'POST', user: 'alice', body: [] })).status, 400);
  assert.equal((await call(env, '/chat/send', { method: 'POST', user: 'alice' })).status, 415);
  assert.equal((await call(env, '/chat/send', { method: 'POST', user: 'alice', body: { text: 'x'.repeat(17000) } })).status, 413);
  for (const after of ['-1', 'NaN', '1.5', '1e2', '9007199254740992', "1%20OR%201=1"])
    assert.equal((await call(env, '/chat/messages?after=' + after)).status, 400);
  for (const path of ['/chat/messages', '/chat/users', '/chat/send'])
    assert.equal((await call(env, path + '?game=unknown')).status, 404);
  assert.equal((await call(env, '/chat/users', { method: 'POST', user: 'alice' })).status, 405);
  assert.equal(env.db.prepare('SELECT COUNT(*) n FROM web_chat').get().n, 0);
});

test('cooldown is persistent, concurrent-safe and cannot be bypassed by switching rooms or deleting a message', async t => {
  const env = await fixture(t), now = Date.now();
  const send = (extra = '') => call(env, '/chat/send' + extra, { method: 'POST', user: 'alice', now, body: { text: 'x' } });
  const responses = await Promise.all([send(), send(), send('?game=global')]);
  assert.deepEqual(responses.map(r => r.status).sort(), [200, 429, 429]);
  assert.equal(env.db.prepare('SELECT COUNT(*) n FROM web_chat').get().n, 1);
  await call(env, '/chat/delete', { method: 'POST', user: 'moderator', body: { id: 1 } });
  assert.equal((await send()).status, 429);
  assert.equal((await call({ ...env }, '/chat/send', { method: 'POST', user: 'alice', now: now + 3000, body: { text: 'next' } })).status, 200);
});

test('initial and incremental chat polling use bounded chronological pages without omissions', async t => {
  const env = await fixture(t), now = Date.now();
  const insert = env.db.prepare('INSERT INTO web_chat(game_id,user_id,text,created_at) VALUES(?,?,?,?)');
  for (let i = 1; i <= 230; i++) insert.run('survival-chaos', '104', String(i), now);
  const initial = (await (await call(env, '/chat/messages')).json()).messages;
  assert.equal(initial.length, 60); assert.equal(initial[0].id, 171); assert.equal(initial.at(-1).id, 230);
  const first = (await (await call(env, '/chat/messages?after=1')).json()).messages;
  assert.equal(first.length, 150); assert.equal(first[0].id, 2); assert.equal(first.at(-1).id, 151);
  const second = (await (await call(env, '/chat/messages?after=151')).json()).messages;
  assert.equal(second.length, 79); assert.equal(second[0].id, 152);
});

test('persistent deletion is staff-only, scoped to a room, and logged exactly once', async t => {
  const env = await fixture(t);
  await call(env, '/chat/send', { method: 'POST', user: 'alice', body: { text: 'remove' } });
  const remove = (user, path = '/chat/delete') => call(env, path, { method: 'POST', user, body: { id: 1 } });
  assert.equal((await remove('alice')).status, 403);
  assert.equal((await remove('moderator', '/chat/delete?game=global')).status, 404);
  assert.equal((await remove('moderator')).status, 200);
  assert.equal((await remove('moderator')).status, 404);
  assert.deepEqual((await (await call({ ...env }, '/chat/messages')).json()).messages, []);
  assert.deepEqual((await (await call(env, '/admin/chat', { user: 'moderator' })).json()).messages, []);
  const audit = env.db.prepare('SELECT * FROM web_audit').all();
  assert.equal(audit.length, 1); assert.equal(audit[0].action, 'chat.delete'); assert.equal(audit[0].actor_id, '103');
  assert.equal(audit[0].target, 'alice#1234');
});

test('chat mute follows staff hierarchy, persists across sessions and expires exactly at its deadline', async t => {
  const env = await fixture(t), now = Date.now();
  const mute = (target, user = 'moderator') => call(env, '/chat/mute', { method: 'POST', user, now,
    body: { battletag: target + '#1234', minutes: 1, reason: 'flood' } });
  for (const target of ['owner', 'admin', 'moderator']) assert.equal((await mute(target)).status, 403);
  assert.equal((await mute('alice', 'bob')).status, 403);
  assert.equal((await mute('alice')).status, 200);
  for (const game of ['', '?game=global']) assert.equal((await call({ ...env }, '/chat/send' + game,
    { method: 'POST', user: 'alice', now: now + 59999, body: { text: 'blocked' } })).status, 403);
  assert.equal((await call(env, '/chat/send', { method: 'POST', user: 'alice', now: now + 60000, body: { text: 'allowed' } })).status, 200);
  assert.equal(env.db.prepare('SELECT mute_reason FROM web_users WHERE id=?').get('104').mute_reason, 'flood');
});

test('read paths do not mutate presence and presence updates require protected POST', async t => {
  const env = await fixture(t), now = Date.now();
  env.db.prepare('UPDATE web_users SET seen_at=?').run(now - 120001);
  assert.deepEqual((await (await call(env, '/chat/messages', { user: 'alice', now })).json()).online, { users: [], guests: 0 });
  assert.equal((await call(env, '/chat/presence', { method: 'POST', user: 'alice', now })).status, 200);
  assert.deepEqual((await (await call(env, '/chat/messages', { now })).json()).online.users, ['alice#1234']);
  const request = webRequest('/chat/not-owned');
  assert.equal(await chatRoute({ request, url: new URL(request.url) }), null);
});

test('a mute committed after identity loading still prevents the chat insertion', async t => {
  const env = await fixture(t), originalPrepare = env.DB.prepare;
  env.DB.prepare = sql => {
    if (sql.startsWith('INSERT INTO web_chat')) env.db.prepare('UPDATE web_users SET mute_until=? WHERE id=?').run(Date.now() + 60000, '104');
    return originalPrepare(sql);
  };
  assert.equal((await call(env, '/chat/send', { method: 'POST', user: 'alice', body: { text: 'race' } })).status, 403);
  assert.equal(env.db.prepare('SELECT COUNT(*) n FROM web_chat').get().n, 0);
});

test('anonymous presence is persistent, deduplicated, expires and never stores the raw visitor cookie or IP', async t => {
  const env = await fixture(t), now = Date.now();
  const response = await call(env, '/chat/presence', { method: 'POST', now,
    headers: { 'CF-Connecting-IP': '192.0.2.1' } });
  const cookie = response.headers.getSetCookie()[0].split(';')[0];
  assert.match(cookie, /^__Host-w3l_guest=[A-Za-z0-9_-]{43}$/);
  assert.equal((await (await call({ ...env }, '/chat/messages', { now })).json()).online.guests, 1);
  await call(env, '/chat/presence', { method: 'POST', now: now + 1000, cookie });
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM web_limits WHERE key LIKE 'chat-guest:%'").get().n, 1);
  const rows = JSON.stringify(env.db.prepare('SELECT * FROM web_limits').all());
  assert.ok(!rows.includes(cookie.split('=')[1])); assert.ok(!rows.includes('192.0.2.1'));
  assert.equal((await (await call(env, '/chat/messages', { now: now + 121000 })).json()).online.guests, 0);
  await call(env, '/chat/presence', { method: 'POST', now: now + 121000 });
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM web_limits WHERE key LIKE 'chat-guest:%'").get().n, 1);
});

test('signed-in presence removes the browser guest counter and does not evict unrelated rate counters', async t => {
  const env = await fixture(t), now = Date.now();
  env.db.prepare('INSERT INTO web_limits VALUES(?,?,?)').run('forum:survival-chaos:104', 0, 10);
  const response = await call(env, '/chat/presence', { method: 'POST', now });
  const cookie = response.headers.getSetCookie()[0].split(';')[0];
  const signedIn = await call(env, '/chat/presence', { method: 'POST', now,
    cookie: cookie + '; __Host-w3l_session=' + 'alice'.padEnd(43, '_') });
  assert.match(signedIn.headers.get('Set-Cookie'), /Max-Age=0/);
  assert.equal((await (await call(env, '/chat/messages', { now })).json()).online.guests, 0);
  assert.equal(env.db.prepare('SELECT count FROM web_limits WHERE key=?').get('forum:survival-chaos:104').count, 10);
});
