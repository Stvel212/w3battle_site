import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiError, json } from '../src/http.js';
import { webRoute } from '../src/web-router.js';
import { fixture, webRequest } from './web-auth-helpers.js';

async function send(env, request) {
  try {
    return await webRoute(request, env, env.DB, new URL(request.url));
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return json({ error: error.message }, error.status);
  }
}
const call = (env, path, options = {}) => send(env, webRequest(path, options));
const post = (env, user, path, body) => call(env, path, { method: 'POST', user, body });
const report = { battletag: 'bob#1234', reason: 'leave', text: 'Left the game in minute five.' };

test('a moderator of one platform: the owner and the admins set it; its reports only, its tools only', async t => {
  const env = await fixture(t);
  const setOn = (user, battletag, platform) => post(env, user, '/admin/mod-platform', { battletag, platform });
  assert.equal((await setOn('moderator', 'admin#1234', 'w3c')).status, 403, 'a moderator sets no one');
  assert.equal((await setOn('owner', 'moderator#1234', 'all')).status, 400);
  assert.equal((await setOn('owner', 'alice#1234', 'w3c')).status, 400, 'not of the staff');
  const set = await setOn('owner', 'moderator#1234', 'w3c');
  assert.equal(set.status, 200);
  assert.equal((await set.json()).staff.find(x => x.bt === 'moderator#1234').modPlatform, 'w3c');

  const w3c = (await (await post(env, 'alice', '/moderation/report', { ...report, platform: 'w3c' })).json()).report;
  const bnet = (await (await post(env, 'owner', '/moderation/report', { ...report, platform: 'bnet' })).json()).report;
  const queue = async (user, q = '') => (await call(env, '/moderation/queue' + q, { user })).json();
  const mine = await queue('moderator');
  assert.equal(mine.scope, 'w3c');
  assert.deepEqual(mine.reports.map(r => r.id), [w3c.id]);
  assert.deepEqual((await queue('moderator', '?platform=bnet')).reports, [], 'not by asking for the other one');
  assert.deepEqual(await (await call(env, '/moderation/count', { user: 'moderator' })).json(), { new: 1, appeal: 0 });
  assert.equal((await queue('admin')).scope, null);
  assert.equal((await queue('admin')).reports.length, 2);
  // The other platform's report is out of reach: not decided, not punished.
  assert.notEqual((await post(env, 'moderator', '/moderation/handle', { id: bnet.id, status: 'rejected' })).status, 200);
  assert.notEqual((await post(env, 'moderator', '/moderation/punish', { id: bnet.id, days: 1 })).status, 200);
  assert.equal((await post(env, 'moderator', '/moderation/handle', { id: w3c.id, status: 'rejected' })).status, 200);
  // The bot's game bans are Battle.net's; the punishments' history is each platform's own.
  assert.equal((await call(env, '/moderation/game-bans', { user: 'moderator' })).status, 403);
  assert.equal((await call(env, '/moderation/history', { user: 'moderator' })).status, 200);
  assert.equal((await call(env, '/moderation/history?platform=bnet', { user: 'moderator' })).status, 403);
  await setOn('owner', 'moderator#1234', 'bnet');
  assert.equal((await call(env, '/moderation/history?platform=w3c', { user: 'moderator' })).status, 403);
  assert.equal((await (await call(env, '/moderation/history', { user: 'moderator' })).json()).platform, 'bnet', 'their own platform');
  assert.deepEqual((await queue('moderator')).reports.map(r => r.id), [bnet.id]);
  // Both again; and a role taken away takes the platform with it.
  await setOn('owner', 'moderator#1234', null);
  assert.equal((await queue('moderator')).scope, null);
  await setOn('owner', 'moderator#1234', 'w3c');
  assert.equal((await post(env, 'owner', '/admin/role', { battletag: 'moderator#1234', role: null })).status, 200);
  assert.equal(env.db.prepare("SELECT mod_platform FROM web_users WHERE battletag='moderator#1234'").get().mod_platform, null);
  const log = env.db.prepare("SELECT action FROM web_audit WHERE action LIKE 'modplat.%' ORDER BY id").all().map(r => r.action);
  assert.deepEqual(log, ['modplat.w3c', 'modplat.bnet', 'modplat.all', 'modplat.w3c']);
});
