import test from 'node:test';
import assert from 'node:assert/strict';
import { call, fixture, webRequest } from './web-auth-helpers.js';
import { adminRoute } from '../src/web-admin.js';
import { PERMANENT_MUTE } from '../src/web-admin-mutations.js';

const post = (env, path, user, body, extra = {}) => call(env, '/admin/' + path, { method: 'POST', user, body, ...extra });

test('all admin endpoints enforce authentication, staff membership and mutation origin without router assistance', async t => {
  const env = await fixture(t);
  for (const path of ['me', 'overview', 'staff', 'users', 'mutes', 'chat', 'log', 'sections', 'posts']) {
    assert.equal((await call(env, '/admin/' + path)).status, 401);
    assert.equal((await call(env, '/admin/' + path, { user: 'alice' })).status, 403);
    assert.equal((await call(env, '/admin/' + path, { user: 'moderator' })).status, 200);
  }
  for (const path of ['role', 'mute', 'chat/clear', 'sections']) {
    for (const extra of [{ originHeader: null }, { originHeader: 'null' }, { originHeader: 'https://evil.test' },
      { headers: { 'Sec-Fetch-Site': 'cross-site' } }])
      assert.equal((await post(env, path, 'owner', { battletag: 'alice#1234', role: 'admin', minutes: 1 }, extra)).status, 403);
    if (path !== 'sections') assert.equal((await call(env, '/admin/' + path, { user: 'owner' })).status, 405);
    assert.equal((await call(env, '/admin/' + path, { method: 'PUT', user: 'owner' })).status, 405);
  }
  assert.equal(env.db.prepare('SELECT COUNT(*) n FROM web_audit').get().n, 0);
});

test('administrators act with the owner\'s authority; the owner and one\'s own role stay fixed', async t => {
  const env = await fixture(t);
  const role = (actor, target, role) => post(env, 'role', actor, { battletag: target + '#1234', role });
  for (const [actor, target, value] of [
    ['alice', 'bob', 'moderator'], ['moderator', 'alice', 'moderator'], ['moderator', 'admin', null],
    ['admin', 'admin', null], ['admin', 'owner', 'moderator'], ['moderator', 'moderator', 'admin'],
    ['owner', 'owner', null],
  ]) assert.equal((await role(actor, target, value)).status, 403, `${actor}/${target}/${value}`);
  assert.equal((await role('admin', 'alice', 'moderator')).status, 200);
  assert.equal((await (await call(env, '/auth/me', { user: 'alice' })).json()).role, 'moderator');
  assert.equal((await role('admin', 'alice', 'admin')).status, 200, 'an admin appoints admins like the owner');
  assert.equal((await (await call(env, '/auth/me', { user: 'alice' })).json()).role, 'admin');
  assert.equal((await role('admin', 'alice', null)).status, 200, 'and removes them');
  assert.equal((await role('owner', 'alice', 'admin')).status, 200);
  assert.equal((await role('alice', 'admin', 'moderator')).status, 200, 'the new admin manages other admins');
  assert.equal((await role('owner', 'alice', null)).status, 200);
  const logs = env.db.prepare('SELECT action FROM web_audit').all().map(r => r.action);
  assert.deepEqual(logs, ['role.moderator', 'role.admin', 'role.remove', 'role.admin', 'role.moderator', 'role.remove']);
});

test('role assignment cannot create unverified users, grant owner, or accept malformed values', async t => {
  const env = await fixture(t);
  for (const role of ['owner', 'constructor', true, {}, '', 2, undefined])
    assert.equal((await post(env, 'role', 'owner', { battletag: 'alice#1234', role })).status, 400);
  assert.equal((await post(env, 'role', 'owner', { battletag: 'Unknown#1234', role: 'admin' })).status, 404);
  assert.equal((await post(env, 'role', 'owner', { battletag: {}, role: 'admin' })).status, 400);
  assert.equal(env.db.prepare('SELECT COUNT(*) n FROM web_users').get().n, 5);
  assert.equal(env.db.prepare('SELECT COUNT(*) n FROM web_audit').get().n, 0);
});

test('roles and staff attribution persist, track current configuration, and immediately revoke old sessions', async t => {
  const env = await fixture(t);
  await post(env, 'role', 'owner', { battletag: 'ALICE#1234', role: 'moderator' });
  const result = await (await call({ ...env }, '/admin/staff', { user: 'alice' })).json();
  const alice = result.staff.find(u => u.bt === 'alice#1234');
  assert.equal(alice.by, 'owner#1234'); assert.equal(alice.role, 'moderator'); assert.equal(alice.registered, true);
  assert.equal(result.staff.find(u => u.bt === 'owner#1234').fixed, true);
  assert.deepEqual(result.perms, { role: 'moderator', panel: true, staff: false, sections: false,
    ban: false, grantAdmin: false, grantMod: false });
  await post(env, 'role', 'owner', { battletag: 'alice#1234', role: null });
  assert.equal((await call(env, '/admin/overview', { user: 'alice' })).status, 403);
  assert.equal((await call({ ...env, WEB_OWNER_BNET_IDS: '' }, '/admin/overview', { user: 'owner' })).status, 403);
});

test('mutes, permanent bans and unbans enforce actor/target hierarchy and persist audit reasons', async t => {
  const env = await fixture(t), now = Date.now();
  const mute = (actor, target, minutes) => post(env, 'mute', actor,
    { battletag: target + '#1234', minutes, reason: 'spam' }, { now });
  for (const [actor, target, minutes] of [['moderator', 'admin', 1], ['admin', 'owner', 1],
    ['moderator', 'moderator', 0], ['moderator', 'alice', -1], ['owner', 'owner', 1]])
    assert.equal((await mute(actor, target, minutes)).status, 403);
  assert.equal((await mute('moderator', 'alice', 60)).status, 200);
  const list = await (await call({ ...env }, '/admin/users?filter=muted', { user: 'moderator', now })).json();
  assert.equal(list.total, 1); assert.equal(list.users[0].mute.by, 'moderator#1234');
  assert.equal(list.users[0].mute.until, now + 3600000); assert.equal(list.users[0].mute.reason, 'spam');
  assert.equal((await mute('moderator', 'alice', 0)).status, 200);
  assert.equal((await mute('admin', 'alice', -1)).status, 200);
  assert.equal(env.db.prepare('SELECT mute_until FROM web_users WHERE id=?').get('104').mute_until, PERMANENT_MUTE);
  for (const duration of [0, 1, 60]) assert.equal((await mute('moderator', 'alice', duration)).status, 403);
  assert.equal((await mute('admin', 'alice', 0)).status, 200);
  assert.deepEqual(env.db.prepare('SELECT action FROM web_audit').all().map(r => r.action), ['mute', 'unmute', 'ban', 'unmute']);
});

test('invalid mute input is rejected and muted staff cannot moderate through any sibling write route', async t => {
  const env = await fixture(t), now = Date.now();
  for (const minutes of [-2, '1', null, 1.5, 43201])
    assert.equal((await post(env, 'mute', 'owner', { battletag: 'alice#1234', minutes })).status, 400);
  assert.equal((await post(env, 'mute', 'owner', { battletag: 'alice#1234', minutes: 1, reason: 'x'.repeat(201) })).status, 400);
  assert.equal((await post(env, 'mute', 'owner', { battletag: 'unknown#1234', minutes: 1 })).status, 404);
  await post(env, 'mute', 'owner', { battletag: 'admin#1234', minutes: 60 }, { now });
  for (const [path, body] of [['/admin/role', { battletag: 'alice#1234', role: 'moderator' }],
    ['/admin/mute', { battletag: 'alice#1234', minutes: 1 }], ['/chat/mute', { battletag: 'alice#1234', minutes: 1 }],
    ['/chat/delete', { id: 1 }], ['/admin/chat/clear', { battletag: 'alice#1234' }]])
    assert.equal((await call(env, path, { method: 'POST', user: 'admin', body, now })).status, 403);
});

test('bulk chat clearing is restricted to administrators and its selected room', async t => {
  const env = await fixture(t), insert = env.db.prepare('INSERT INTO web_chat(game_id,user_id,text,created_at) VALUES(?,?,?,?)');
  insert.run('survival-chaos', '104', 'a', Date.now()); insert.run('survival-chaos', '104', 'b', Date.now());
  insert.run('global', '104', 'global', Date.now()); insert.run('survival-chaos', '105', 'bob', Date.now());
  assert.equal((await post(env, 'chat/clear', 'moderator', { battletag: 'alice#1234' })).status, 403);
  assert.equal((await post(env, 'chat/clear', 'admin', { battletag: 'owner#1234' })).status, 403);
  const result = await post(env, 'chat/clear', 'admin', { battletag: 'alice#1234' });
  assert.deepEqual(await result.json(), { ok: true, deleted: 2 });
  assert.deepEqual((await (await call({ ...env }, '/chat/messages')).json()).messages.map(m => m.bt), ['bob#1234']);
  assert.equal((await (await call(env, '/chat/messages?game=global')).json()).messages.length, 1);
  assert.equal((await (await post(env, 'chat/clear', 'admin', { battletag: 'alice#1234' })).json()).deleted, 0);
  assert.equal(env.db.prepare('SELECT COUNT(*) n FROM web_audit').get().n, 1);
});

test('admin overview, filters, bounded pages, mute list and audit search retain client response shapes', async t => {
  const env = await fixture(t), now = Date.now();
  for (let i = 0; i < 35; i++) env.db.prepare('INSERT INTO web_users(id,battletag,created_at,seen_at) VALUES(?,?,?,?)')
    .run(String(1000 + i), `Player${i}#1234`, now - 200000000, now - 200000000);
  await call(env, '/chat/send', { method: 'POST', user: 'alice', body: { text: 'hello' }, now });
  await post(env, 'mute', 'admin', { battletag: 'bob#1234', minutes: -1, reason: 'spam' }, { now });
  const overview = await (await call(env, '/admin/overview', { user: 'admin', now })).json();
  assert.equal(overview.users.total, 40); assert.equal(overview.users.today, 5); assert.equal(overview.users.newToday, 5);
  assert.deepEqual(overview.chat, { messages: 1, today: 1 });
  assert.deepEqual(overview.forum, { topics: 0, posts: 0, authors: 0 });
  assert.equal(overview.mutes, 1); assert.equal(overview.staff.length, 3); assert.equal(overview.log[0].action, 'ban');
  const page = await (await call(env, '/admin/users?page=999', { user: 'admin', now })).json();
  assert.equal(page.page, 2); assert.equal(page.pages, 2); assert.equal(page.users.length, 10);
  for (const [query, total] of [['filter=staff', 3], ['filter=online', 5], ['filter=muted', 1], ['q=PLAYER&sort=name', 35], ['q=%25', 0]])
    assert.equal((await (await call(env, '/admin/users?' + query, { user: 'admin', now })).json()).total, total);
  const mutes = await (await call(env, '/admin/mutes', { user: 'moderator', now })).json();
  assert.equal(mutes.mutes[0].forever, true); assert.equal(mutes.mutes[0].bt, 'bob#1234');
  const log = await (await call(env, '/admin/log?q=SPAM', { user: 'admin' })).json();
  assert.equal(log.total, 1); assert.equal(log.log[0].by, 'admin#1234');
  assert.equal((await (await call(env, '/admin/log?game=global', { user: 'admin' })).json()).total, 0);
  const kind = async (k) => (await (await call(env, '/admin/log?kind=' + k, { user: 'admin' })).json()).log.map((e) => e.action);
  assert.deepEqual(await kind('moderation'), ['ban']);
  assert.ok((await kind('team')).every((a) => /^(role|streamer|lobby_admin)\./.test(a)));
  assert.equal((await call(env, '/admin/log?kind=nope', { user: 'admin' })).status, 400);
  for (const query of ['filter=invalid', 'sort=invalid', 'page=-1', 'page=1e2', 'q=' + 'x'.repeat(201)])
    assert.equal((await call(env, '/admin/users?' + query, { user: 'admin' })).status, 400);
  assert.equal((await call(env, '/admin/overview?game=invalid', { user: 'admin' })).status, 404);
  const request = webRequest('/admin/streamers');
  assert.equal(await adminRoute({ request, url: new URL(request.url) }), null);
});

test('a forged or stale context role cannot bypass authority read from persistent identity', async t => {
  const env = await fixture(t), request = webRequest('/admin/role', { method: 'POST',
    body: { battletag: 'bob#1234', role: 'admin' } });
  await assert.rejects(adminRoute({ request, url: new URL(request.url), env, db: env.DB, now: Date.now(),
    user: { id: '104', bt: 'owner#1234', role: 'owner' } }), { status: 403 });
});

test('concurrent actor revocation and target promotion cannot slip through role or mute updates', async t => {
  for (const scenario of ['actor', 'target', 'ban']) {
    const env = await fixture(t), originalBatch = env.DB.batch;
    let armed = true;
    env.DB.batch = async statements => {
      if (armed) {
        armed = false;
        if (scenario === 'actor') env.db.prepare('UPDATE web_users SET role=NULL WHERE id=?').run('102');
        if (scenario === 'target') env.db.prepare('UPDATE web_users SET role=? WHERE id=?').run('admin', '104');
        if (scenario === 'ban') env.db.prepare('UPDATE web_users SET mute_until=? WHERE id=?').run(PERMANENT_MUTE, '104');
      }
      return originalBatch(statements);
    };
    const response = scenario === 'ban'
      ? await post(env, 'mute', 'moderator', { battletag: 'alice#1234', minutes: 0 })
      : await post(env, 'role', 'admin', { battletag: 'alice#1234', role: 'moderator' });
    assert.equal(response.status, 409, scenario);
    assert.equal(env.db.prepare('SELECT COUNT(*) n FROM web_audit').get().n, 0);
    if (scenario === 'target') assert.equal(env.db.prepare('SELECT role FROM web_users WHERE id=?').get('104').role, 'admin');
    if (scenario === 'ban') assert.equal(env.db.prepare('SELECT mute_until FROM web_users WHERE id=?').get('104').mute_until, PERMANENT_MUTE);
  }
});

test('demotion cannot authorize a timed mute or unmute against a new peer', async t => {
  for (const path of ['/admin/mute', '/chat/mute']) for (const minutes of [0, 60, 43200]) {
    const env = await fixture(t), originalBatch = env.DB.batch;
    const before = env.db.prepare("SELECT mute_until FROM web_users WHERE battletag='moderator#1234'").get();
    env.DB.batch = async statements => {
      env.db.prepare("UPDATE web_users SET role='moderator' WHERE battletag='admin#1234'").run();
      return originalBatch(statements);
    };
    const response = await call(env, path, {method:'POST', user:'admin', body:{battletag:'moderator#1234', minutes}});
    assert.equal(response.status,409,`${path}: ${minutes}`);
    assert.deepEqual(env.db.prepare("SELECT mute_until FROM web_users WHERE battletag='moderator#1234'").get(),before);
    assert.equal(env.db.prepare('SELECT COUNT(*) n FROM web_audit').get().n,0);
  }
});

test('audit failure rolls back the associated moderation mutation', async t => {
  const env = await fixture(t);
  await call(env, '/chat/send', { method: 'POST', user: 'alice', body: { text: 'retain on rollback' } });
  env.db.exec("CREATE TRIGGER reject_audit BEFORE INSERT ON web_audit BEGIN SELECT RAISE(ABORT,'audit unavailable'); END");
  await assert.rejects(post(env, 'role', 'owner', { battletag: 'alice#1234', role: 'admin' }));
  assert.equal(env.db.prepare('SELECT role FROM web_users WHERE id=?').get('104').role, null);
  await assert.rejects(post(env, 'mute', 'owner', { battletag: 'alice#1234', minutes: 60 }));
  assert.equal(env.db.prepare('SELECT mute_until FROM web_users WHERE id=?').get('104').mute_until, 0);
  await assert.rejects(call(env, '/chat/delete', { method: 'POST', user: 'owner', body: { id: 1 } }));
  await assert.rejects(post(env, 'chat/clear', 'owner', { battletag: 'alice#1234' }));
  assert.equal(env.db.prepare('SELECT deleted_at FROM web_chat').get().deleted_at, null);
});

test('admin sections delegate persistent forum configuration with staff and origin boundaries intact', async t => {
  const env = await fixture(t);
  const current = await (await call(env, '/admin/sections', { user: 'moderator' })).json();
  assert.ok(current.cats.length > 0); assert.equal(current.perms.sections, false);
  const cats = structuredClone(current.cats);
  cats[0].ru = 'Updated category'; cats[0].en = 'Updated category';
  assert.equal((await post(env, 'sections', 'moderator', { cats })).status, 403);
  assert.equal((await post(env, 'sections', 'admin', { cats }, { originHeader: null })).status, 403);
  const saved = await post(env, 'sections', 'admin', { cats });
  assert.equal(saved.status, 200);
  assert.equal((await saved.json()).cats[0].en, 'Updated category');
  assert.equal((await (await call({ ...env }, '/admin/sections', { user: 'admin' })).json()).cats[0].en, 'Updated category');
  assert.notEqual((await (await call(env, '/admin/sections?game=global', { user: 'admin' })).json()).cats[0].en, 'Updated category');
  assert.equal(env.db.prepare('SELECT action FROM web_audit').get().action, 'forum.sections');
  assert.deepEqual(await (await call(env, '/admin/posts', { user: 'moderator' })).json(), { posts: [], page: 1, pages: 1, total: 0 });
});

test('moderators and admins manage streamer badges without granting staff access', async t => {
  const env = await fixture(t);
  const grant = (user, enabled) => post(env, 'streamer', user, { battletag: 'alice#1234', enabled });
  assert.equal((await grant('alice', true)).status, 403);
  assert.equal((await grant('moderator', true)).status, 200);
  assert.equal((await call(env, '/admin/users', {user:'alice'})).status, 403);
  const users = async () => (await (await call(env, '/chat/users')).json()).users;
  assert.equal((await users()).find(u => u.bt === 'alice#1234').streamer, 1);
  assert.equal((await grant('admin', false)).status, 200);
  assert.equal((await users()).find(u => u.bt === 'alice#1234').streamer, 0);
});

test('the log marks what the site wrote itself, filters it, and the overview keeps to the team\'s actions', async t => {
  const env = await fixture(t), id = user => env.db.prepare('SELECT id FROM web_users WHERE battletag=?').get(user + '#1234').id;
  const add = env.db.prepare('INSERT INTO web_audit(actor_id,game_id,action,target,details,created_at) VALUES(?,?,?,?,?,?)');
  const put = (actor, action, target = '', details = '') => add.run(actor, 'survival-chaos', action, target, details, 1);
  env.db.prepare(`INSERT INTO web_tournaments(id,creation_key,game_id,data,updated_at) VALUES(7,'key-7','survival-chaos',?,1)`).run(JSON.stringify({ title: 'Cup' }));
  put(id('admin'), 'tour.create', 'key-7');
  put(id('moderator'), 'report.resolved', 'bob#1234', '#1 ok');
  put(null, 'balance.done', 'bob#1234', '22: trello dev');
  put(null, 'season.started', '1');
  put(id('alice'), 'tour.org.result', '7');
  for (let i = 0; i < 12; i++) put(null, 'match.corroborated_result', 'f'.repeat(31) + i.toString(16), '{"winner_slot":1}'), put(id('alice'), 'tour.join', '7');
  const get = async path => (await call(env, '/admin/' + path, { user: 'moderator' })).json();
  assert.deepEqual((await get('overview')).log.map(e => e.action), ['balance.done', 'report.resolved', 'tour.create']);
  const all = await get('log');
  assert.equal(all.total, 29);
  assert.deepEqual([...new Set(all.log.filter(e => e.auto).map(e => e.action))], ['match.corroborated_result', 'season.started']);
  assert.deepEqual(all.log.find(e => e.action === 'tour.create').tour, { id: 7, title: 'Cup' });
  assert.equal(all.log.find(e => e.action === 'tour.join').tour.title, 'Cup');
  assert.equal(all.log.find(e => e.action.startsWith('match.')).match, undefined, 'a game not found is no error');
  assert.equal((await get('log?by=auto')).total, 13);
  assert.equal((await get('log?by=people')).total, 16);
  assert.equal((await get('log?by=people&kind=games')).total, 0);
  assert.equal((await get('log?by=auto&kind=games')).total, 13);
  assert.equal((await call(env, '/admin/log?by=nope', { user: 'moderator' })).status, 400);
});

test('a game\'s record in the log comes with its number and its players by slot', async t => {
  const env = await fixture(t), match = 'a'.repeat(32);
  env.db.exec('PRAGMA foreign_keys=OFF');
  const row = (table, values) => {
    // Every column the table insists on, so the record stands whatever else the table holds.
    const columns = env.db.prepare(`PRAGMA table_info(${table})`).all().filter(c => c.name in values || (c.notnull && c.dflt_value === null && !(c.pk && c.type === 'INTEGER')));
    env.db.prepare(`INSERT INTO ${table}(${columns.map(c => c.name)}) VALUES(${columns.map(() => '?')})`)
      .run(...columns.map(c => values[c.name] ?? (c.type === 'INTEGER' ? 0 : 'f'.repeat(64))));
  };
  row('bot_games', { id: 'g1', ladder_match_id: match, game_number: 4585 });
  for (const slot of [0, 1]) {
    row('players', { id: 'p' + slot, battletag: `P${slot}#1234` });
    row('match_players', { match_id: match, player_id: 'p' + slot, slot });
  }
  env.db.prepare(`INSERT INTO web_audit(action,target,details,created_at) VALUES('match.corroborated_result',?,'{}',1)`).run(match);
  const { log } = await (await call(env, '/admin/log', { user: 'admin' })).json();
  assert.deepEqual(log[0].match, { number: 4585, players: { 0: 'P0#1234', 1: 'P1#1234' } });
});
