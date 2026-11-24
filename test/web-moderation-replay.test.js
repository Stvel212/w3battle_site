import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiError, json } from '../src/http.js';
import { webRoute } from '../src/web-router.js';
import { fixture, webRequest } from './web-auth-helpers.js';
import { REPLAY_KEEP, sweepReportReplays } from '../src/web-moderation-replay.js';

async function send(env, request) {
  try {
    return await webRoute(request, env, env.DB, new URL(request.url));
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return json({ error: error.message }, error.status);
  }
}
const call = (env, path, options = {}) => send(env, webRequest(path, options));
const post = (env, user, name, body) => call(env, '/moderation/' + name, { method: 'POST', user, body });
const upload = (env, user, query, bytes) => send(env, new Request(webRequest('/moderation/report/replay?' + query,
  { method: 'POST', user, headers: { 'Content-Type': 'application/octet-stream' } }), { body: bytes }));
// The replays' bucket as the runtime gives it, as far as the reports use it.
function bucket() {
  const objects = new Map();
  return { objects, put: async (key, body) => { objects.set(key, new Uint8Array(body)); },
    get: async (key) => objects.has(key) ? { body: objects.get(key) } : null, delete: async (key) => { objects.delete(key); } };
}
const w3g = (extra = 100) => {
  const bytes = new Uint8Array(68 + extra);
  bytes.set(new TextEncoder().encode('Warcraft III recorded game\x1a\0'));
  return bytes;
};
const report = { battletag: 'bob#1234', platform: 'bnet', reason: 'leave', text: 'Left the game in minute five.' };

test('a W3Champions report brings a link to the game on w3champions.com, and no other', async t => {
  const env = await fixture(t);
  for (const replay of ['http://w3champions.com/match/1', 'https://evil.example/w3champions.com', 'https://w3champions.com.evil.example/x', 'not a link'])
    assert.equal((await post(env, 'alice', 'report', { ...report, platform: 'w3c', replay })).status, 400, replay);
  const link = 'https://w3champions.com/match/6745a1b2c3d4e5f6a7b8c9d0';
  const r = (await (await post(env, 'alice', 'report', { ...report, platform: 'w3c', replay: link })).json()).report;
  assert.deepEqual(r.replay, { link, file: null });
  const queued = (await (await call(env, '/moderation/queue', { user: 'moderator' })).json()).reports.find(x => x.id === r.id);
  assert.deepEqual(queued.replay, { link, file: null });
  assert.equal((await (await post(env, 'admin', 'report', { ...report, platform: 'w3c' })).json()).report.replay, null, 'a link is not required');
});

test('a Battle.net report brings its .w3g: uploaded once by its author while it waits, downloaded by the staff and the author', async t => {
  const env = await fixture(t);
  env.REPLAYS = bucket();
  const r = (await (await post(env, 'alice', 'report', report)).json()).report;
  const asBob = await upload(env, 'bob', `id=${r.id}`, w3g());
  assert.equal(asBob.status, 404, await asBob.clone().text());
  assert.equal((await upload(env, 'alice', `id=${r.id}`, new TextEncoder().encode('just some text, not a replay at all, long enough to pass the size check'))).status, 415);
  const big = new Uint8Array(16 * 1024 * 1024 + 1);
  big.set(w3g());
  assert.equal((await upload(env, 'alice', `id=${r.id}`, big)).status, 413);
  const done = await upload(env, 'alice', `id=${r.id}&name=${encodeURIComponent('игра с бобом.w3g')}`, w3g());
  assert.deepEqual(await done.json(), { ok: true, replay: { link: null, file: { name: 'игра с бобом.w3g', size: 168 } } });
  assert.equal((await upload(env, 'alice', `id=${r.id}`, w3g())).status, 409, 'once');
  assert.deepEqual([...env.REPLAYS.objects.keys()].map(k => k.replace(/-[0-9a-f]+\.w3g$/, '')), [`moderation/survival-chaos/${r.id}`]);
  // The moderator downloads it; the reported player and others do not.
  const file = await call(env, `/moderation/replay/${r.id}`, { user: 'moderator' });
  assert.equal(file.status, 200);
  assert.match(file.headers.get('Content-Disposition'), /^attachment; filename="_+ _ _+\.w3g"; filename\*=UTF-8''%D0%B8/);
  assert.equal((await file.arrayBuffer()).byteLength, 168);
  assert.equal((await call(env, `/moderation/replay/${r.id}`, { user: 'alice' })).status, 200);
  assert.equal((await call(env, `/moderation/replay/${r.id}`, { user: 'bob' })).status, 404);
  assert.equal((await call(env, `/moderation/replay/${r.id}`)).status, 401);
  const queued = (await (await call(env, '/moderation/queue', { user: 'admin' })).json()).reports.find(x => x.id === r.id);
  assert.deepEqual(queued.replay, { link: null, file: { name: 'игра с бобом.w3g', size: 168 } });
  // A decided report takes no replay any more.
  const other = (await (await post(env, 'admin', 'report', report)).json()).report;
  await post(env, 'moderator', 'handle', { id: other.id, status: 'rejected' });
  assert.equal((await upload(env, 'admin', `id=${other.id}`, w3g())).status, 409);
});

test('a reason is a section of the rules: each one is taken, and the old ones are as they were', async t => {
  const env = await fixture(t);
  const reasons = (await (await call(env, '/moderation/mine', { user: 'alice' })).json()).reasons;
  assert.deepEqual(reasons, ['manipulation', 'teaming', 'remake', 'leave', 'insult', 'smurf', 'pause', 'cheat', 'other']);
  for (const [user, reason] of [['alice', 'manipulation'], ['admin', 'smurf'], ['owner', 'pause'], ['moderator', 'remake']])
    assert.equal((await post(env, user, 'report', { ...report, reason })).status, 200, reason);
  assert.equal((await post(env, 'alice', 'report', { ...report, battletag: 'admin#1234', reason: 'afk' })).status, 400);
  assert.throws(() => env.db.prepare("UPDATE web_mod_reports SET reason='afk'").run(), /CHECK/);
});

test('a decided report\'s file is removed three months after the decision; its name stays, marked gone', async t => {
  const env = await fixture(t);
  env.REPLAYS = bucket();
  const [a, b, c] = [await (await post(env, 'alice', 'report', report)).json(), await (await post(env, 'admin', 'report', report)).json(),
    await (await post(env, 'owner', 'report', report)).json()].map(x => x.report);
  for (const [user, r] of [['alice', a], ['admin', b], ['owner', c]]) await upload(env, user, `id=${r.id}&name=g${r.id}.w3g`, w3g());
  await post(env, 'moderator', 'handle', { id: a.id, status: 'rejected' }), await post(env, 'moderator', 'handle', { id: b.id, status: 'resolved' });
  await post(env, 'bob', 'appeal', { id: b.id, text: 'It was not me, look again.' });
  const later = Date.now() + REPLAY_KEEP + 60000;
  assert.equal(await sweepReportReplays(env.DB, env.REPLAYS, Date.now()), 0, 'not before three months');
  assert.equal(await sweepReportReplays(env.DB, env.REPLAYS, later), 1, 'the rejected one; the appealed one waits, the open one too');
  assert.equal(env.REPLAYS.objects.size, 2);
  const card = (await (await call(env, '/moderation/queue', { user: 'admin' })).json()).reports.find(x => x.id === a.id);
  assert.deepEqual(card.replay.file, { name: `g${a.id}.w3g`, size: 168, gone: true });
  assert.equal((await call(env, `/moderation/replay/${a.id}`, { user: 'moderator' })).status, 404);
  assert.equal((await upload(env, 'alice', `id=${a.id}`, w3g())).status, 409);
});

test('the admin tab counts the reports waiting for the one asking: new ones and appeals, never their own', async t => {
  const env = await fixture(t);
  const count = async (user) => { const r = await call(env, '/moderation/count', { user }); return r.status === 200 ? r.json() : r.status; };
  assert.equal(await count('alice'), 403);
  const a = (await (await post(env, 'alice', 'report', report)).json()).report;
  await post(env, 'owner', 'report', { ...report, battletag: 'moderator#1234' });
  assert.deepEqual(await count('moderator'), { new: 1, appeal: 0 }, 'not the report on themselves');
  assert.deepEqual(await count('admin'), { new: 2, appeal: 0 });
  await post(env, 'moderator', 'handle', { id: a.id, status: 'resolved' });
  await post(env, 'bob', 'appeal', { id: a.id, text: 'It was not me, look again.' });
  assert.deepEqual(await count('admin'), { new: 1, appeal: 1 });
});

test('the staff\'s statistics: decisions, punishments, appeals answered and overturned, by member, over a period', async t => {
  const env = await fixture(t);
  const stats = async (user, q = '') => { const r = await call(env, '/moderation/stats' + q, { user }); return r.status === 200 ? r.json() : r.status; };
  assert.equal(await stats('alice'), 403);
  assert.equal(await stats('admin', '?days=5'), 400);
  const a = (await (await post(env, 'alice', 'report', report)).json()).report;
  const b = (await (await post(env, 'owner', 'report', report)).json()).report;
  (await (await post(env, 'admin', 'report', { ...report, battletag: 'alice#1234' })).json());
  await post(env, 'moderator', 'punish', { id: a.id, days: 1 });
  await post(env, 'moderator', 'handle', { id: b.id, status: 'rejected' });
  await post(env, 'bob', 'appeal', { id: a.id, text: 'It was not me, look again.' });
  await post(env, 'admin', 'appeal/decide', { id: a.id, decision: 'granted', answer: 'Fair.' });
  const d = await stats('moderator');
  assert.equal(d.days, 30);
  assert.deepEqual(d.staff.map(x => [x.who, x.resolved, x.rejected, x.given, x.cancelled, x.judged, x.overturned]),
    [['moderator#1234', 1, 1, 1, 1, 0, 1], ['admin#1234', 0, 0, 0, 0, 1, 0]]);
  assert.ok(d.staff[0].wait >= 0);
  assert.deepEqual([d.totals.filed, d.totals.waiting, d.totals.appeals], [3, 1, 0]);
  assert.deepEqual(d.auto, { given: 0, cancelled: 0 });
  assert.equal((await stats('admin', '?days=0')).days, 0);
});
