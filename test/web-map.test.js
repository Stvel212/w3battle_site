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
const save = (env, user, body) => call(env, '/map/save', { method: 'POST', user, body });
const list = async (env, user) => (await (await call(env, '/map/changelogs', { user })).json());
const day = Date.UTC(2026, 10, 1);
const log = { version: '1.59b', title: 'Venthyr rework', released: day, published: true,
  sections: { buffs: '* **Footman** HP 400 -> 450', fixes: '* Fixed the crash' }, download: 'https://discord.com/channels/1/2/3' };

test('admins publish map changelogs that everyone reads; drafts stay with the admins', async t => {
  const env = await fixture(t);
  assert.equal((await save(env, undefined, log)).status, 401);
  assert.equal((await save(env, 'alice', log)).status, 403);
  assert.equal((await save(env, 'moderator', log)).status, 403);
  const { changelog } = await (await save(env, 'admin', log)).json();
  assert.deepEqual([changelog.version, changelog.title, changelog.released, changelog.published, changelog.by, changelog.download],
    ['1.59b', 'Venthyr rework', day, true, 'admin#1234', 'https://discord.com/channels/1/2/3']);
  assert.deepEqual(changelog.sections, log.sections);
  await save(env, 'admin', { ...log, version: '1.59c', released: day + 86400000, published: false });

  const visitor = await list(env);
  assert.deepEqual([visitor.changelogs.map(c => c.version), visitor.canEdit], [['1.59b'], false]);
  const admin = await list(env, 'admin');
  assert.deepEqual([admin.changelogs.map(c => c.version), admin.canEdit], [['1.59c', '1.59b'], true]);
});

test('an edit applies to the version opened; a version has one changelog; delete hides it', async t => {
  const env = await fixture(t);
  const { changelog } = await (await save(env, 'admin', log)).json();
  assert.equal((await save(env, 'admin', { ...log, title: 'Other' })).status, 409, 'the version is taken');
  const edited = await (await save(env, 'admin', { ...log, id: changelog.id, updated: changelog.updated, title: 'Renamed',
    sections: { nerfs: '* Less' } })).json();
  assert.deepEqual([edited.changelog.title, edited.changelog.sections], ['Renamed', { nerfs: '* Less' }]);
  assert.equal((await save(env, 'admin', { ...log, id: changelog.id, updated: changelog.updated })).status, 409, 'stale edit');
  assert.equal((await call(env, '/map/delete', { method: 'POST', user: 'alice', body: { id: changelog.id } })).status, 403);
  assert.equal((await call(env, '/map/delete', { method: 'POST', user: 'admin', body: { id: changelog.id } })).status, 200);
  assert.deepEqual((await list(env, 'admin')).changelogs, []);
  assert.equal((await save(env, 'admin', log)).status, 200, 'a deleted version can be written again');
  const audit = env.db.prepare("SELECT action,target FROM web_audit WHERE action LIKE 'changelog.%' ORDER BY id").all();
  assert.deepEqual(audit.map(a => a.action), ['changelog.publish', 'changelog.publish', 'changelog.delete', 'changelog.publish']);
});

test('map changelogs reject malformed content', async t => {
  const env = await fixture(t);
  for (const body of [{ ...log, version: '' }, { ...log, version: '<b>' }, { ...log, version: 'x'.repeat(41) },
    { ...log, title: 'a\nb' }, { ...log, released: 5 }, { ...log, released: Date.now() + 400 * 86400000 },
    { ...log, sections: { buffs: 'x'.repeat(20001) } }, { ...log, sections: { secret: 'x' } }, { ...log, sections: [] },
    { ...log, sections: {} }, { ...log, download: 'http://discord.com/x' }, { ...log, download: 'javascript:alert(1)' },
    { ...log, download: 'https://user:pw@discord.com/x' }, { ...log, published: 'yes' }, { ...log, sections: { buffs: 'a\x01b' } }])
    assert.equal((await save(env, 'admin', body)).status, 400, JSON.stringify(body).slice(0, 120));
  const draft = await (await save(env, 'admin', { ...log, sections: {}, published: false, download: '' })).json();
  assert.deepEqual([draft.changelog.sections, draft.changelog.download], [{}, ''], 'an empty draft is kept');
});
