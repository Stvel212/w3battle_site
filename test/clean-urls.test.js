import test from 'node:test';
import assert from 'node:assert/strict';
import { environment } from './helpers.js';
import worker, { isPageRequest } from '../src/worker.js';

const nav = { 'Sec-Fetch-Dest': 'document', 'Sec-Fetch-Mode': 'navigate', Accept: 'text/html' };
const get = (env, path, headers = {}) => worker.fetch(new Request('https://w3ladder.net' + path, { headers }), env, { waitUntil() {} });

test('browser navigations to site pages get the page at a clean address', async t => {
  const env = await environment(t);
  for (const path of ['/', '/ladder', '/player/Alice%231234', '/match/abc', '/forum/t/12/p3', '/admin/users/2', '/tournaments', '/tournament/4/bracket', '/me']) {
    const response = await get(env, path, nav);
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get('Content-Type'), /text\/html/, path);
    assert.match(response.headers.get('Content-Security-Policy'), /script-src 'self'/, path);
  }
});

test('API calls and data files under the same names keep their JSON answers', async t => {
  const env = await environment(t);
  const forum = await get(env, '/forum/index', { Accept: 'application/json', 'Sec-Fetch-Dest': 'empty', 'Sec-Fetch-Mode': 'cors' });
  assert.match(forum.headers.get('Content-Type'), /application\/json/);
  for (const path of ['/v1/leaderboard', '/exports/daily/index.json'])
    assert.match((await get(env, path, nav)).headers.get('Content-Type'), /json/, path);
  const req = (path, headers) => isPageRequest(new Request('https://w3ladder.net' + path, { headers }), new URL('https://w3ladder.net' + path));
  assert.equal(req('/forum/index', {}), false);
  assert.equal(req('/forum/index', { Accept: 'text/html,application/xhtml+xml' }), true);
  assert.equal(req('/admin/overview', { 'Sec-Fetch-Dest': 'empty', 'Sec-Fetch-Mode': 'cors', Accept: 'text/html' }), false);
  assert.equal(req('/unknown', nav), false);
});
