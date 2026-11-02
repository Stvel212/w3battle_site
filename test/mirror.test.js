import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/worker.js';
import { fixture, sessionCookie } from './web-auth-helpers.js';

const mirror = 'https://ru.w3battle.net';
// What the proxy sends: the request to w3battle.net, its own host named apart.
const proxied = (path, { method = 'GET', host = 'ru.w3battle.net', origin = mirror, headers = {} } = {}) =>
  new Request('https://w3battle.net' + path, { method, headers: { 'X-Forwarded-Host': host,
    ...(method === 'GET' ? {} : { Origin: origin }), ...headers } });

test('a listed mirror signs in through its own Battle.net callback', async (t) => {
  const env = await fixture(t);
  env.MIRROR_HOSTS = 'ru.w3battle.net';
  const login = await worker.fetch(proxied('/auth/login?return=/ladder'), env);
  assert.equal(login.status, 302);
  assert.equal(new URL(login.headers.get('Location')).searchParams.get('redirect_uri'), mirror + '/auth/callback');
  const direct = await worker.fetch(new Request('https://w3battle.net/auth/login'), env);
  assert.equal(new URL(direct.headers.get('Location')).searchParams.get('redirect_uri'), 'https://w3battle.net/auth/callback');
});

test('posts through a mirror pass the same-origin check; an unlisted host is not trusted', async (t) => {
  const env = await fixture(t);
  env.MIRROR_HOSTS = 'ru.w3battle.net';
  const post = (host, origin) => worker.fetch(proxied('/auth/logout', { method: 'POST', host, origin,
    headers: { Cookie: sessionCookie('alice') } }), env);
  assert.notEqual((await post('ru.w3battle.net', mirror)).status, 403);
  assert.equal((await (await post('evil.test', 'https://evil.test')).json()).error, 'bad_origin');
});
