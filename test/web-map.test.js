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

test('a published changelog goes to Discord through the webhook, once unless asked again', async t => {
  const env = await fixture(t), calls = [], real = globalThis.fetch;
  t.after(() => { globalThis.fetch = real; });
  globalThis.fetch = async (url, init = {}) => {
    calls.push({ url: String(url), method: init.method || 'GET', body: init.body ? JSON.parse(init.body) : null });
    return new Response(JSON.stringify(init.method === 'POST' ? { id: '900' + calls.length, channel_id: '77' } : { guild_id: '55' }), { status: 200 });
  };
  const post = body => call(env, '/map/discord', { method: 'POST', user: 'admin', body });
  const big = Array.from({ length: 400 }, (_, i) => `* **Unit ${i}**: HP ${i} -> ${i + 1}`).join('\n');
  const { changelog } = await (await save(env, 'admin', { ...log, sections: { buffs: '### Dwarf\n' + big, fixes: '* Fixed @everyone' } })).json();
  assert.equal((await post({ id: changelog.id })).status, 503, 'no webhook yet');
  env.DISCORD_CHANGELOG_WEBHOOK = 'https://discord.com/api/webhooks/123456789/abcdefghijklmnopqrstuvwxyz';
  assert.equal((await call(env, '/map/discord', { method: 'POST', user: 'moderator', body: { id: changelog.id } })).status, 403);
  const r = await (await post({ id: changelog.id, lang: 'en', format: 'embeds' })).json();
  assert.equal(r.link, 'https://discord.com/channels/55/77/9001');
  const sent = calls.filter(c => c.method === 'POST');
  assert.ok(sent.length >= 2 && sent.every(c => c.url.endsWith('?wait=true') && c.body.allowed_mentions.parse.length === 0));
  assert.match(sent[0].body.content, /^# Survival Chaos Reborn 1\.59b — Venthyr rework\n-# 2026-11-01\n📥 \*\*Download the map:\*\* <https:\/\/discord\.com\/channels\/1\/2\/3>$/);
  const embeds = sent.flatMap(c => c.body.embeds);
  assert.ok(embeds.every(e => e.description.length <= 4096) && sent.every(c => c.body.embeds.length <= 10));
  // What belongs to no race first, then the older sections.
  assert.deepEqual([embeds[0].title, embeds[1].title, embeds[2].title], ['🛠️ Bug fixes', '⬆️ Buffs', '⬆️ Buffs (continued)']);
  assert.ok(embeds[1].description.startsWith('**Dwarf**'));
  assert.equal((await post({ id: changelog.id })).status, 409, 'already posted');
  assert.equal((await post({ id: changelog.id, again: true })).status, 200);
  await save(env, 'admin', { ...log, version: '1.59c', published: false });
  const draft = (await list(env, 'admin')).changelogs.find(c => c.version === '1.59c');
  assert.equal((await post({ id: draft.id })).status, 200, 'a draft can be posted before it is published');
});

test('a draft goes to the testers\' channel by a webhook of its own, counted apart from the main one', async t => {
  const env = await fixture(t), sent = [], real = globalThis.fetch, hook = n => `https://discord.com/api/webhooks/12345678${n}/abcdefghijklmnopqrstuvwxyz`;
  t.after(() => { globalThis.fetch = real; });
  globalThis.fetch = async (url, init = {}) => (init.method === 'POST' && sent.push([String(url).split('?')[0], JSON.parse(init.body).content]),
    new Response(JSON.stringify({ id: '1', channel_id: '2', guild_id: '3' })));
  const { changelog } = await (await save(env, 'admin', { ...log, version: '1.6 test1', download: '', published: false })).json();
  env.db.prepare(`INSERT INTO web_map_files(changelog_id,platform,name,size,r2_key,upload_id,user_id,created_at,done_at) VALUES(?,'w3c','a.w3x',5,'k','u','102',1,1)`).run(changelog.id);
  const post = body => call(env, '/map/discord', { method: 'POST', user: 'admin', body: { id: changelog.id, ...body } });
  env.DISCORD_CHANGELOG_WEBHOOK = hook(1);
  assert.equal((await post({ channel: 'test' })).status, 503, 'never the main channel in its place');
  assert.equal((await post({ channel: 'other' })).status, 400);
  assert.deepEqual([(await list(env, 'admin')).canPostTest, sent.length], [false, 0]);
  env.DISCORD_CHANGELOG_TEST_WEBHOOK = hook(2);
  assert.equal((await post({ channel: 'test' })).status, 200);
  assert.equal((await post({ channel: 'test' })).status, 409);
  assert.equal((await post({})).status, 200, 'the main channel has not had it yet');
  assert.deepEqual(sent.map(s => s[0]), [hook(2), hook(1)]);
  assert.ok(sent.every(s => !s[1].includes('/map/file/')), 'a draft\'s files open for admins alone');
  const { canPostTest, changelogs } = await list(env, 'admin'), seen = await list(env);
  assert.deepEqual([canPostTest, changelogs[0].published, seen.changelogs.length, 'canPostTest' in seen], [true, false, 0, false]);
  assert.deepEqual(env.db.prepare("SELECT action FROM web_audit WHERE action LIKE 'changelog.discord%' ORDER BY id").all().map(a => a.action), ['changelog.discord_test', 'changelog.discord']);
  await save(env, 'admin', { ...log, version: '1.6 test1', id: changelog.id, download: '' });
  await post({ channel: 'test', again: true });
  assert.match(sent.at(-1)[1], /\/map\/file\//, 'published, its files are named');
});

test('the usual Discord layout goes by race, with the race emoji and the role pinged', async t => {
  const env = await fixture(t), sent = [], real = globalThis.fetch;
  t.after(() => { globalThis.fetch = real; });
  globalThis.fetch = async (url, init = {}) => (init.method === 'POST' && sent.push(JSON.parse(init.body)),
    new Response(JSON.stringify({ id: '1', channel_id: '2', guild_id: '3' })));
  env.DISCORD_CHANGELOG_WEBHOOK = 'https://discord.com/api/webhooks/123456789/abcdefghijklmnopqrstuvwxyz';
  const { changelog } = await (await save(env, 'admin', { ...log, title: '', sections: {
    buffs: '### Dwarf\n* Barbarian 10 -> 25', fixes: '* Fixed the bag\n\n### Dwarf\n* Fixed Grenadier' } })).json();
  const post = body => call(env, '/map/discord', { method: 'POST', user: 'admin', body: { id: changelog.id, lang: 'en', ...body } });
  assert.equal((await post({ role: '@everyone' })).status, 400);
  assert.equal((await post({ role: '987654321', emojis: { Dwarf: '<:dwarf:1234567890>', Orc: '<img>' } })).status, 200);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].content, ['# Survival Chaos Reborn 1.59b', '<@&987654321>', '📥 **Download the map:** <https://discord.com/channels/1/2/3>', '',
    '## **Bug Fixes**', '* Fixed the bag', '', '## <:dwarf:1234567890> **Dwarf**', '### Buffs', '* Barbarian 10 -> 25', '', '### Bug Fixes', '* Fixed Grenadier'].join('\n'));
  assert.deepEqual(sent[0].allowed_mentions, { parse: [], roles: ['987654321'] });
  assert.equal(sent[0].embeds, undefined);
});
