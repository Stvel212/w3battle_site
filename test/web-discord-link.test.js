import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiError, json } from '../src/http.js';
import { webRoute } from '../src/web-router.js';
import { fixture, origin, sessionCookie, webRequest } from './web-auth-helpers.js';

async function call(env, path, options = {}) {
  const request = webRequest(path, options);
  try {
    return await webRoute(request, env, env.DB, new URL(request.url));
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return json({ error: error.message }, error.status);
  }
}
const configure = env => Object.assign(env, { DISCORD_CLIENT_ID: 'dc-client', DISCORD_CLIENT_SECRET: 'dc-secret' });
function discord(t, user = { id: '80351110224678912', username: 'alice_dc', global_name: 'Alice' }) {
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    calls.push({ url: String(url), options });
    if (String(url) === 'https://discord.com/api/oauth2/token') return Response.json({ access_token: 'dc-token', token_type: 'Bearer' });
    if (String(url) === 'https://discord.com/api/v10/users/@me') return Response.json(user);
    throw new Error('Unexpected network request');
  });
  return calls;
}
async function start(env, user, ret = '/player/alice%231234?game=survival-chaos') {
  const r = await call(env, '/auth/discord/link?return=' + encodeURIComponent(ret), { user });
  const location = new URL(r.headers.get('Location'));
  return { r, location, state: location.searchParams.get('state'), browser: r.headers.getSetCookie()[0].split(';')[0] };
}
const finish = (env, user, flow, extra = '&code=dc-code') => call(env, '/auth/discord/callback?state=' + flow.state + extra,
  { cookie: `${sessionCookie(user)}; ${flow.browser}` });
const me = async (env, user) => (await call(env, '/auth/me', { user })).json();
const where = r => { const u = new URL(r.headers.get('Location'), origin); return u.pathname + u.search; };

test('a signed-in user links their Discord account, sees it on /auth/me, and unlinks it', async t => {
  const env = await fixture(t);
  assert.equal((await call(env, '/auth/discord/link', { user: 'alice' })).status, 503, 'not configured');
  assert.deepEqual([(await me(env, 'alice')).discordLink, (await me(env, 'alice')).discord], [false, null]);
  configure(env);
  assert.equal((await me(env, 'alice')).discordLink, true);
  assert.equal((await call(env, '/auth/discord/link')).status, 401);

  const calls = discord(t), flow = await start(env, 'alice');
  assert.equal(flow.location.origin + flow.location.pathname, 'https://discord.com/oauth2/authorize');
  assert.deepEqual(Object.fromEntries(['response_type', 'client_id', 'scope', 'redirect_uri'].map(k => [k, flow.location.searchParams.get(k)])),
    { response_type: 'code', client_id: 'dc-client', scope: 'identify', redirect_uri: origin + '/auth/discord/callback' });
  assert.match(flow.browser, /^__Host-w3l_dlink=/);
  const done = await finish(env, 'alice', flow);
  assert.equal(where(done), '/player/alice%231234?game=survival-chaos&discord=linked');
  assert.equal(calls[0].options.headers.Authorization, 'Basic ' + btoa('dc-client:dc-secret'));
  assert.equal(new URLSearchParams(calls[0].options.body).get('grant_type'), 'authorization_code');
  assert.deepEqual((await me(env, 'alice')).discord, { name: 'Alice' });
  assert.equal((await me(env, 'bob')).discord, null, 'only the owner sees it');
  // The token is never kept.
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM web_users WHERE discord_id IS NOT NULL").get().n, 1);
  // The state is used up.
  assert.equal(where(await finish(env, 'alice', flow)), '/me?discord=failed');

  // The same Discord account cannot go to a second site account.
  const other = await start(env, 'bob', '/me');
  assert.equal(where(await finish(env, 'bob', other)), '/me?discord=taken');
  assert.equal((await me(env, 'bob')).discord, null);

  assert.equal((await call(env, '/auth/discord/unlink', { method: 'POST', user: 'alice', originHeader: 'https://evil.example' })).status, 403);
  assert.equal((await call(env, '/auth/discord/unlink', { method: 'POST', user: 'alice' })).status, 200);
  assert.equal((await me(env, 'alice')).discord, null);
});

test('a Discord link finishes only for the user who began it, in the same browser, and reports a cancel', async t => {
  const env = configure(await fixture(t));
  discord(t);
  let flow = await start(env, 'alice', '/me');
  assert.equal(where(await finish(env, 'bob', flow)), '/me?discord=failed', 'another session in the browser');
  flow = await start(env, 'alice', '/me');
  assert.equal(where(await call(env, '/auth/discord/callback?state=' + flow.state + '&code=x', { user: 'alice' })), '/me?discord=failed', 'no browser cookie');
  flow = await start(env, 'alice', '/me');
  assert.equal(where(await finish(env, 'alice', flow, '&error=access_denied')), '/me?discord=cancelled');
  // A Battle.net state is not a Discord one.
  const bnet = await call(env, '/auth/login?return=/me');
  const state = new URL(bnet.headers.get('Location')).searchParams.get('state'), browser = bnet.headers.getSetCookie()[0].split(';')[0].replace('w3l_oauth', 'w3l_dlink');
  assert.equal(where(await finish(env, 'alice', { state, browser })), '/me?discord=failed');
  // Off the main host (a mirror) the link is not offered.
  assert.equal((await call(env, 'https://ru.w3battle.net/auth/discord/link', { user: 'alice' })).status, 400);
});
