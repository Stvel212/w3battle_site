import test from 'node:test';
import assert from 'node:assert/strict';
import { digest } from '../src/http.js';
import { authRoute, getWebUser, safeReturnPath } from '../src/web-auth.js';
import { isOwner } from '../src/web-forum-store.js';
import { environment } from './helpers.js';
import { begin, call, finish, fixture, origin, provider, sessionCookie, sessionToken, webRequest } from './web-auth-helpers.js';

test('missing OAuth configuration is actionable and does not disable public reads or existing sessions', async t => {
  const env = await fixture(t);
  delete env.BNET_CLIENT_ID; delete env.BNET_CLIENT_SECRET; delete env.BNET_REDIRECT_URI;
  const response = await call(env, '/auth/login'), body = await response.json();
  assert.equal(response.status, 503);
  assert.deepEqual(body.required, ['BNET_CLIENT_ID', 'BNET_CLIENT_SECRET', 'BNET_REDIRECT_URI']);
  assert.match(body.message, /exact HTTPS callback/);
  assert.equal((await call(env, '/auth/me')).status, 401);
  assert.equal((await call(env, '/auth/me', { user: 'alice' })).status, 200);
  assert.equal((await call(env, '/chat/messages')).status, 200);
  assert.equal((await call(env, '/chat/users')).status, 200);
});

test('OAuth requests exact configured callback, PKCE and independent hashed browser/state tokens', async t => {
  const env = await fixture(t), flow = await begin(env, '/#/player/Verified');
  assert.equal(flow.response.status, 302);
  assert.equal(flow.location.origin + flow.location.pathname, 'https://oauth.battle.net/authorize');
  assert.equal(flow.location.searchParams.get('redirect_uri'), env.BNET_REDIRECT_URI);
  assert.equal(flow.location.searchParams.get('scope'), 'openid');
  assert.equal(flow.location.searchParams.get('response_type'), 'code');
  assert.equal(flow.location.searchParams.get('code_challenge_method'), 'S256');
  const state = env.db.prepare('SELECT * FROM web_oauth_states').get();
  assert.equal(state.state_hash, await digest(flow.state));
  assert.equal(state.browser_hash, await digest(flow.cookie.split('=')[1]));
  assert.notEqual(state.state_hash, state.browser_hash);
  const challenge = Buffer.from(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(state.code_verifier))).toString('base64url');
  assert.equal(flow.location.searchParams.get('code_challenge'), challenge);
  assert.equal(state.return_path, '/#/player/Verified');
  assert.ok(state.expires_at > Date.now() && state.expires_at <= Date.now() + 600000);
  assert.match(flow.response.headers.get('Set-Cookie'), /Path=\/; Secure; HttpOnly; SameSite=Lax; Max-Age=600/);
  assert.equal(flow.response.headers.get('Cache-Control'), 'no-store');
});

test('verified callback creates opaque hashed sessions and ignores all client identity and role claims', async t => {
  const env = await fixture(t), calls = provider(t), flow = await begin(env, '/me');
  const verifier = env.db.prepare('SELECT code_verifier FROM web_oauth_states').get().code_verifier;
  const response = await finish(env, flow, '&id=101&battletag=owner%231234&role=owner');
  assert.equal(response.status, 302); assert.equal(response.headers.get('Location'), '/me');
  const cookies = response.headers.getSetCookie(), session = cookies.find(c => c.startsWith('__Host-w3l_session='));
  const raw = session.split(';')[0].split('=')[1];
  assert.match(raw, /^[A-Za-z0-9_-]{43}$/);
  const row = env.db.prepare('SELECT * FROM web_sessions WHERE user_id=?').get('999');
  assert.equal(row.token_hash, await digest(raw)); assert.notEqual(row.token_hash, raw);
  assert.equal(env.db.prepare('SELECT COUNT(*) n FROM web_oauth_states').get().n, 0);
  assert.equal(calls.length, 2);
  assert.equal(calls[0].options.body.get('code_verifier'), verifier);
  assert.equal(calls[0].options.body.get('redirect_uri'), env.BNET_REDIRECT_URI);
  assert.equal(calls[0].options.headers.Authorization, 'Basic ' + btoa('test-client:test-secret'));
  for (const c of calls) assert.equal(c.options.redirect, 'manual');
  assert.equal(calls[1].options.headers.Authorization, 'Bearer provider-token');
  const me = await call({ ...env }, '/auth/me', { cookie: session.split(';')[0] });
  assert.deepEqual(await me.json(), { id: '999', battletag: 'Verified#1234', role: null, balance: null, country: null, discord: null, discordLink: false });
  assert.equal(me.headers.get('Cache-Control'), 'no-store');
  assert.ok(!JSON.stringify(env.db.prepare('SELECT * FROM web_users WHERE id=?').get('999')).includes('provider-token'));
});

test('state replay and simultaneous callbacks can create only one session', async t => {
  const env = await fixture(t), calls = provider(t), flow = await begin(env);
  const results = await Promise.all([finish(env, flow), finish(env, flow)]);
  assert.deepEqual(results.map(r => r.status).sort(), [302, 400]);
  assert.equal(calls.length, 2);
  assert.equal((await finish(env, flow)).status, 400);
  assert.equal(env.db.prepare('SELECT COUNT(*) n FROM web_sessions WHERE user_id=?').get('999').n, 1);
});

test('missing, duplicate and different browser cookies cannot consume another browser state', async t => {
  const env = await fixture(t), calls = provider(t), flow = await begin(env);
  for (const cookie of ['', '__Host-w3l_oauth=' + 'A'.repeat(43), flow.cookie + '; ' + flow.cookie,
    '__Host-w3l_oauth=%invalid']) {
    assert.equal((await call(env, '/auth/callback?code=x&state=' + flow.state, { cookie })).status, 400);
  }
  assert.equal(calls.length, 0);
  assert.equal((await finish(env, flow)).status, 302);
});

test('expired state and superseded login attempts are rejected', async t => {
  const env = await fixture(t); provider(t);
  const expired = await begin(env);
  env.db.prepare('UPDATE web_oauth_states SET expires_at=?').run(Date.now() - 1);
  assert.equal((await finish(env, expired)).status, 400);
  const previous = await begin(env);
  await call(env, '/auth/login', { cookie: previous.cookie });
  assert.equal((await finish(env, previous)).status, 400);
});

test('callback denial, missing code and provider failure consume state without minting sessions', async t => {
  const env = await fixture(t);
  t.mock.method(globalThis, 'fetch', async () => { throw new Error('secret upstream failure'); });
  for (const suffix of ['&error=access_denied', '', '&code=x']) {
    const flow = await begin(env);
    const result = await call(env, '/auth/callback?state=' + flow.state + suffix, { cookie: flow.cookie });
    assert.equal(result.status, suffix === '&code=x' ? 502 : 400);
    assert.doesNotMatch(await result.text(), /secret upstream/);
    assert.match(result.headers.get('Set-Cookie'), /Max-Age=0/);
    assert.equal((await finish(env, flow)).status, 400);
  }
});

test('duplicate callback fields are rejected without accepting query-supplied identities', async t => {
  const env = await fixture(t), calls = provider(t);
  let flow = await begin(env);
  assert.equal((await finish(env, flow, '&state=' + flow.state)).status, 400);
  flow = await begin(env);
  assert.equal((await finish(env, flow, '&code=another')).status, 400);
  assert.equal(calls.length, 0);
});

test('callback and login require the exact configured HTTPS origin and callback configuration', async t => {
  const env = await fixture(t); provider(t);
  for (const value of ['http://w3battle.net/auth/callback', 'https://w3battle.net/wrong',
    'https://user:pass@w3battle.net/auth/callback', 'https://w3battle.net/auth/callback?q=1',
    'https://w3battle.net/auth/callback#x', 'not a url']) {
    assert.equal((await call({ ...env, BNET_REDIRECT_URI: value }, '/auth/login')).status, 503);
  }
  assert.equal((await call(env, 'https://evil.test/auth/login')).status, 400);
  const flow = await begin(env);
  assert.equal((await call(env, 'https://evil.test/auth/callback?state=' + flow.state + '&code=x', { cookie: flow.cookie })).status, 400);
  assert.equal((await finish({ ...env, BNET_REDIRECT_URI: 'https://other.test/auth/callback' }, flow)).status, 400);
  assert.equal((await finish(env, flow)).status, 302);
});

test('return locations reject protocol-relative, encoded slash, backslash and control-character redirects', async t => {
  for (const path of ['https://evil.test', '//evil.test', '/\\evil.test', '/%2f%2fevil.test',
    '/%5cevil.test', '/%252f%252fevil.test', '/%0d%0aLocation:evil', '/\t/evil.test', '/%E0%A4%A', 'x', ''])
    assert.equal(safeReturnPath(path), '/me', path);
  assert.equal(safeReturnPath('/#/forum/t/123'), '/#/forum/t/123');
  const env = await fixture(t); provider(t);
  const flow = await begin(env, '//evil.test');
  assert.equal((await finish(env, flow)).headers.get('Location'), '/me');
});

test('invalid or conflicting provider identity fields never produce an account', async t => {
  const env = await fixture(t);
  const profiles = [null, {}, { id: 1 }, { id: 0, battletag: 'Bad#1234' },
    { id: 9007199254740992, battletag: 'Bad#1234' }, { id: {}, battletag: 'Bad#1234' },
    { id: 999, sub: '101', battletag: 'Bad#1234' }, { id: 999, battletag: 'missing-tag' },
    { id: 999, battletag: 'Bad\nTag#1234' }, { id: 999, battle_tag: 'Unverified#1234' }];
  for (const profile of profiles) {
    provider(t, profile);
    assert.equal((await finish(env, await begin(env))).status, 502);
    t.mock.restoreAll();
  }
  assert.equal(env.db.prepare('SELECT COUNT(*) n FROM web_users').get().n, 5);
});

test('invalid access tokens and failed upstream responses are rejected', async t => {
  const env = await fixture(t);
  for (const token of [{}, { access_token: 'x' }, { access_token: 'x', token_type: 'mac' },
    { access_token: 'a\nb', token_type: 'bearer' }]) {
    const calls = provider(t, { id: 999, battletag: 'Bad#1234' }, token);
    assert.equal((await finish(env, await begin(env))).status, 502); assert.equal(calls.length, 1);
    t.mock.restoreAll();
  }
  t.mock.method(globalThis, 'fetch', async () => new Response('upstream internals', { status: 401 }));
  assert.deepEqual(await (await finish(env, await begin(env))).json(), {
    error: 'bnet_unavailable', stage: 'token', status: 401,
    provider: { stage: 'token', reason: 'http_error', status: 401 },
  });
  t.mock.restoreAll();
  // Battle.net's standard OAuth code is passed through so a wrong secret is visible; other body text never is.
  t.mock.method(globalThis, 'fetch', async () => Response.json({ error: 'invalid_client', error_description: 'secret internals' }, { status: 401 }));
  const body = await (await finish(env, await begin(env))).json();
  assert.deepEqual(body, { error: 'bnet_unavailable', stage: 'token', status: 401, code: 'invalid_client',
    provider: { stage: 'token', reason: 'http_error', status: 401 } });
  assert.ok(!JSON.stringify(body).includes('internals'));
  t.mock.restoreAll();
  t.mock.method(globalThis, 'fetch', async () => { throw new TypeError('fetch failed'); });
  assert.deepEqual(await (await finish(env, await begin(env))).json(), {
    error: 'bnet_unavailable', stage: 'token', status: 0, code: 'network',
    provider: { stage: 'token', reason: 'network_error', status: null } });
  t.mock.restoreAll();
  t.mock.method(globalThis, 'fetch', async url => url.endsWith('/token')
    ? Response.json({ access_token: 'provider-token', token_type: 'bearer' }) : new Response('nope', { status: 403 }));
  assert.deepEqual(await (await finish(env, await begin(env))).json(), {
    error: 'bnet_unavailable', stage: 'userinfo', status: 403,
    provider: { stage: 'userinfo', reason: 'http_error', status: 403 } });
});

test('matching an existing BattleTag with a different verified ID cannot take over that account', async t => {
  const env = await fixture(t); provider(t, { id: 999, sub: '999', battletag: 'OWNER#1234' });
  const flow = await begin(env);
  flow.cookie += '; ' + sessionCookie('alice');
  const response = await finish(env, flow);
  assert.equal(response.status, 409);
  assert.equal(env.db.prepare('SELECT COUNT(*) n FROM web_sessions WHERE user_id=?').get('999').n, 0);
  assert.equal(env.db.prepare('SELECT id FROM web_users WHERE battletag=?').get('owner#1234').id, '101');
  assert.equal((await call(env, '/auth/me', { user: 'alice' })).status, 200);
});

test('provider role claims are ignored and string subject IDs retain their full precision', async t => {
  const env = await fixture(t);
  provider(t, { sub: '99999999999999999999', battletag: 'Verified#1234', role: 'owner', admin: true });
  const response = await finish(env, await begin(env));
  assert.equal(response.status, 302);
  const cookie = response.headers.getSetCookie().find(c => c.startsWith('__Host-w3l_session=')).split(';')[0];
  assert.deepEqual(await (await call(env, '/auth/me', { cookie })).json(),
    { id: '99999999999999999999', battletag: 'Verified#1234', role: null, balance: null, country: null, discord: null, discordLink: false });
});

test('an account is told together with the country the site knows for its player', async t => {
  const env = await fixture(t), country = async user => (await (await call(env, '/auth/me', { user })).json()).country;
  // The tag of a player may be written in other letters than the account's.
  env.db.prepare('INSERT INTO players(id,battletag) VALUES(?,?),(?,?)').run('p1', 'ALICE#1234', 'p2', 'bob#1234');
  env.db.prepare('INSERT INTO player_countries VALUES(?,?,?,?)').run('p1', 'DE', 'w3champions', 1);
  assert.equal(await country('alice'), 'DE');
  assert.equal(await country('bob'), null, 'a player whose country is not known');
  assert.equal(await country('admin'), null, 'an account that has not played');
});

test('session storage failure rolls back verified identity changes without reusing the consumed state', async t => {
  const env = await fixture(t); provider(t, { id: 102, battletag: 'Changed#1234' });
  env.db.exec("CREATE TRIGGER reject_session BEFORE INSERT ON web_sessions BEGIN SELECT RAISE(ABORT,'storage failed'); END");
  const flow = await begin(env);
  await assert.rejects(finish(env, flow));
  assert.equal(env.db.prepare('SELECT battletag FROM web_users WHERE id=?').get('102').battletag, 'admin#1234');
  assert.equal((await finish(env, flow)).status, 400);
});

test('verified account renames preserve account roles, moderation and session ownership', async t => {
  const env = await fixture(t);
  env.db.prepare('UPDATE web_users SET mute_until=?,mute_reason=? WHERE id=?').run(Date.now() + 60000, 'reason', '102');
  provider(t, { id: 102, sub: '102', battletag: 'NewName#1234' });
  assert.equal((await finish(env, await begin(env))).status, 302);
  const user = await getWebUser(webRequest('/auth/me', { user: 'admin' }), env, env.DB);
  assert.equal(user.bt, 'NewName#1234'); assert.equal(user.role, 'admin'); assert.equal(user.mute_reason, 'reason');
});

test('only configured verified IDs are owners, never tags, first signup or alternate legacy configuration', async t => {
  const env = await environment(t);
  Object.assign(env, { BNET_CLIENT_ID: 'id', BNET_CLIENT_SECRET: 'secret', BNET_REDIRECT_URI: origin + '/auth/callback',
    ADMINS: 'Verified#1234', WEB_OWNER_BNET_IDS: 'Verified#1234,0999,bad' });
  provider(t);
  const response = await finish(env, await begin(env));
  const cookie = response.headers.getSetCookie().find(c => c.startsWith('__Host-w3l_session=')).split(';')[0];
  assert.equal((await (await call(env, '/auth/me', { cookie })).json()).role, null);
  env.WEB_OWNER_BNET_IDS = '101, 999';
  assert.equal((await (await call(env, '/auth/me', { cookie })).json()).role, 'owner');
  env.WEB_OWNER_BNET_IDS = '';
  assert.equal((await (await call(env, '/auth/me', { cookie })).json()).role, null);
});

test('expired, malformed, duplicate, forged and HTTP session cookies do not authenticate', async t => {
  const env = await fixture(t);
  for (const cookie of ['w3l_session=' + sessionToken('owner'), '__Host-w3l_session=' + 'x'.repeat(43),
    '__Host-w3l_session=%foo', '__Host-w3l_session=' + btoa('{"id":"101","role":"owner"}'),
    sessionCookie('alice') + '; ' + sessionCookie('owner')])
    assert.equal((await call(env, '/auth/me', { cookie })).status, 401);
  assert.equal((await call(env, 'http://w3battle.net/auth/me', { user: 'owner' })).status, 401);
  env.db.prepare('UPDATE web_sessions SET expires_at=?').run(Date.now() - 1);
  assert.equal((await call(env, '/auth/me', { user: 'owner' })).status, 401);
});

test('additional verified owners keep existing owners, survive renames and cannot be demoted', async t => {
  const env=await fixture(t);
  env.WEB_ADDITIONAL_OWNER_BNET_IDS='102,102,admin#1234,0104';
  for(const user of ['owner','admin'])assert.equal((await(await call(env,'/auth/me',{user})).json()).role,'owner');
  assert.equal((await(await call(env,'/auth/me',{user:'alice'})).json()).role,null);
  assert.equal(isOwner(env,'102'),true);assert.equal(isOwner(env,'101'),true);assert.equal(isOwner(env,'104'),false);
  const denied=await call(env,'/admin/role',{user:'owner',method:'POST',body:{battletag:'admin#1234',role:null}});
  assert.equal(denied.status,403);
  env.db.prepare("UPDATE web_users SET battletag='Renamed#1234' WHERE id='102'").run();
  assert.equal((await(await call(env,'/auth/me',{user:'admin'})).json()).role,'owner');
  env.WEB_ADDITIONAL_OWNER_BNET_IDS='';
  assert.equal((await(await call(env,'/auth/me',{user:'admin'})).json()).role,'admin');
});

test('logout requires same-origin POST, revokes only its session and cancels outstanding login', async t => {
  const env = await fixture(t), flow = await begin(env);
  for (const options of [{}, { method: 'POST', originHeader: null },
    { method: 'POST', originHeader: 'https://evil.test' }, { method: 'POST', headers: { 'Sec-Fetch-Site': 'cross-site' } }]) {
    assert.ok([403, 405].includes((await call(env, '/auth/logout', { user: 'alice', ...options })).status));
    assert.equal((await call(env, '/auth/me', { user: 'alice' })).status, 200);
  }
  const result = await call(env, '/auth/logout', { method: 'POST', cookie: sessionCookie('alice') + '; ' + flow.cookie });
  assert.equal(result.status, 200); assert.equal(result.headers.getSetCookie().length, 2);
  assert.equal((await call(env, '/auth/me', { user: 'alice' })).status, 401);
  assert.equal((await call(env, '/auth/me', { user: 'bob' })).status, 200);
  assert.equal((await finish(env, flow)).status, 400);
  assert.equal((await call(env, '/auth/logout', { method: 'POST' })).status, 200);
});

test('successful login rotates the browser session and auth routes reject unsupported methods', async t => {
  const env = await fixture(t); provider(t);
  const flow = await begin(env);
  flow.cookie += '; ' + sessionCookie('alice');
  assert.equal((await finish(env, flow)).status, 302);
  assert.equal((await call(env, '/auth/me', { user: 'alice' })).status, 401);
  for (const path of ['/auth/login', '/auth/callback', '/auth/me'])
    assert.equal((await call(env, path, { method: 'POST' })).status, 405);
  const req = webRequest('/auth/claim', { method: 'POST', body: { id: '101' } });
  assert.equal(await authRoute(req, env, env.DB, new URL(req.url)), null);
});
