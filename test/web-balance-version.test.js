import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiError, json } from '../src/http.js';
import { webRoute } from '../src/web-router.js';
import { fixture, webRequest } from './web-auth-helpers.js';

async function call(env, path, options = {}) {
  const request = webRequest(path, options);
  try {
    return await webRoute(request, env, env.DB, new URL(request.url));
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return json({ error: error.message }, error.status);
  }
}
const set = (env, user, version) => call(env, '/balancevotes/version', { method: 'POST', user, body: { version } });
const get = async (env, user) => (await (await call(env, '/balancevotes/version', { user })).json()).version;

test('the map version of Balance: everyone with access reads it, only the site owner sets it', async t => {
  const env = await fixture(t);
  assert.equal(await get(env, 'admin'), null, 'unset: the pages take the newest');
  assert.equal((await set(env, 'admin', '1.59b')).status, 403, 'an admin may not');
  assert.equal((await call(env, '/balancevotes/version', { user: 'alice' })).status, 403, 'no balance access, nothing to read');
  assert.equal((await set(env, 'owner', '1.58d fix7')).status, 200);
  assert.equal(await get(env, 'admin'), '1.58d fix7');
  assert.equal((await set(env, 'owner', '../x')).status, 400);
  assert.equal((await set(env, 'owner', '')).status, 200, 'the base pack');
  assert.equal(await get(env, 'admin'), '');
  assert.equal((await set(env, 'owner', null)).status, 200);
  assert.equal(await get(env, 'admin'), null);
});
