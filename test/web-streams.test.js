import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanStreams } from '../src/web-streams.js';
import { call, fixture } from './web-tournament-helpers.js';

test('stream directory is public and empty until configured; only staff edit with origin and revisions', async t => {
  const f = await fixture(t), { env } = f;
  const empty = await call(env, '/streams/list');
  assert.equal(empty.status, 200);
  assert.deepEqual(empty.body.streams, []);
  assert.equal(empty.body.unknown, true); assert.equal(empty.body.twitch, false);
  const body = { list: [{ platform: 'twitch', channel: 'Channel_One', name: 'First streamer' }], revision: 0 };
  for (const [user, status] of [[null, 401], [f.players[0], 403]]) {
    assert.equal((await call(env, '/admin/streamers', user)).status, status);
    assert.equal((await call(env, '/admin/streamers', user, { ...body, role: 'owner' })).status, status);
  }
  assert.equal((await call(env, '/admin/streamers', f.mod, body, { headers: { Origin: '' } })).status, 403);
  assert.equal((await call(env, '/admin/streamers', f.mod, body, { headers: { 'Sec-Fetch-Site': 'cross-site' } })).status, 403);
  assert.equal((await call(env, '/admin/streamers', f.mod, { list: body.list })).status, 428);
  env.db.prepare('UPDATE web_users SET mute_until=? WHERE id=?').run(Number.MAX_SAFE_INTEGER, f.mod.id);
  assert.equal((await call(env, '/admin/streamers', f.mod, body)).status, 403);
  env.db.prepare('UPDATE web_users SET mute_until=0 WHERE id=?').run(f.mod.id);
  assert.equal((await call(env, '/admin/streamers', f.mod, body)).status, 200);
  const publicData = await call(env, '/streams/list');
  assert.equal(publicData.body.streams[0].channel, 'channel_one');
  assert.equal(publicData.body.streams[0].url, 'https://www.twitch.tv/channel_one');
  assert.equal(publicData.body.streams[0].live, false);
  assert.equal(publicData.headers.get('Cache-Control'), 'no-store');
  assert.equal((await call(env, '/admin/streamers', f.mod)).body.revision, 1);
  assert.equal((await call(env, '/streams/list?game=other')).status, 404);
  assert.equal((await call(env, '/admin/streamers?game=global', f.mod, body)).status, 404);
  assert.equal((await call(env, '/streams/list', f.mod, body)).status, 405);
  assert.equal((await call(env, '/admin/streamers', f.mod, body)).status, 409);
});

test('strict platform/channel URLs canonicalize only supported hosts and reject bypasses', () => {
  const valid = cleanStreams([
    { platform: 'twitch', channel: 'https://www.twitch.tv/Alice_01/' },
    { platform: 'kick', channel: 'https://kick.com/bob' },
    { platform: 'youtube', channel: 'https://www.youtube.com/@Example' },
    { platform: 'youtube', url: 'https://youtube.com/channel/UC' + 'a'.repeat(22) },
  ]);
  assert.equal(valid[0].channel, 'alice_01');
  assert.equal(valid[2].channel, '@Example');
  assert.ok(valid.every(s => s.url.startsWith('https://')));
  const bad = [
    { platform: 'other', url: 'https://example.com' },
    { platform: '__proto__', channel: 'alice' },
    { platform: 'twitch', channel: 'https://twitch.tv.evil.test/alice' },
    { platform: 'twitch', channel: 'https://evil.test/twitch.tv/alice' },
    { platform: 'twitch', channel: 'https://user:pass@twitch.tv/alice' },
    { platform: 'twitch', channel: 'https://twitch.tv:444/alice' },
    { platform: 'twitch', channel: 'https://twitch.tv/alice?next=evil' },
    { platform: 'twitch', channel: 'https://twitch.tv/alice#fragment' },
    { platform: 'twitch', channel: 'https://twitch.tv/%61lice' },
    { platform: 'twitch', channel: 'https://twitch.tv/bob/../alice' },
    { platform: 'twitch', channel: 'https://twitch.tv\\@evil.test/alice' },
    { platform: 'twitch', channel: '//twitch.tv/alice' },
    { platform: 'twitch', channel: 'http://twitch.tv/alice' },
    { platform: 'twitch', channel: 'javascript:alert(1)' },
    { platform: 'twitch', channel: 'https://127.0.0.1/alice' },
    { platform: 'twitch', channel: 'alice', url: 'https://example.com/alice' },
    { platform: 'twitch', channel: 'alice', url: 'https://www.twitch.tv/bob' },
    { platform: 'twitch', channel: 'https://kick.com/alice' },
    { platform: 'youtube', channel: 'https://www.youtube.com/watch?v=abc' },
    { platform: 'youtube', channel: 'https://youtube.com/embed/abc' },
    { platform: 'kick', channel: 'abc/def' },
  ];
  for (const item of bad) assert.throws(() => cleanStreams([item]), undefined, JSON.stringify(item));
  assert.throws(() => cleanStreams([{ platform: 'twitch', channel: 'Alice' }, { platform: 'twitch', channel: 'alice' }]), /duplicate_stream/);
  assert.throws(() => cleanStreams('list'), /bad_stream_list/);
  assert.throws(() => cleanStreams(Array(61).fill({ platform: 'twitch', channel: 'alice' })), /bad_stream_list/);
});

test('concurrent initial saves and updates have one winner and only one audit receipt', async t => {
  const f = await fixture(t), { env } = f;
  const write = (revision, channel) => call(env, '/admin/streamers', f.mod,
    { revision, list: [{ platform: 'twitch', channel }] });
  const initial = await Promise.all([write(0, 'alice'), write(0, 'bob')]);
  assert.deepEqual(initial.map(r => r.status).sort(), [200, 409]);
  const updated = await Promise.all([write(1, 'charlie'), write(1, 'delta')]);
  assert.deepEqual(updated.map(r => r.status).sort(), [200, 409]);
  assert.equal((await call(env, '/admin/streamers', f.mod)).body.revision, 2);
  assert.equal(env.db.prepare("SELECT COUNT(*) AS n FROM web_audit WHERE action='streamers'").get().n, 2);
  assert.equal((await write(0, 'stale')).status, 409);
  assert.equal((await call(env, '/admin/streamers', f.mod, { revision: 2, list: [] })).status, 200);
  assert.deepEqual((await call(env, '/streams/list')).body.streams, []);
});

test('stream list replacement is atomic with its audit receipt', async t => {
  const f = await fixture(t);
  f.env.db.exec(`CREATE TRIGGER reject_stream_audit BEFORE INSERT ON web_audit
    WHEN NEW.action='streamers' BEGIN SELECT RAISE(ABORT,'audit_failed'); END`);
  await assert.rejects(call(f.env, '/admin/streamers', f.mod,
    { revision: 0, list: [{ platform: 'twitch', channel: 'alice' }] }), /audit_failed/);
  assert.equal((await call(f.env, '/streams/list')).body.revision, 0);
});

test('contributor editor can change a saved channel without a stale URL override', async t => {
  const f = await fixture(t);
  await call(f.env, '/admin/streamers', f.mod, { revision: 0, list: [{ platform: 'twitch', channel: 'alice' }] });
  const editor = (await call(f.env, '/admin/streamers', f.mod)).body;
  editor.list[0].channel = 'bob';
  const saved = await call(f.env, '/admin/streamers', f.mod, editor);
  assert.equal(saved.status, 200);
  assert.equal(saved.body.list[0].channel, 'bob');
  assert.equal((await call(f.env, '/streams/list')).body.streams[0].url, 'https://www.twitch.tv/bob');
});
