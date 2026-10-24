import test from 'node:test';
import assert from 'node:assert/strict';
import { call, fixture, now, readBarrier } from './web-tournament-helpers.js';
import { streamStatus } from '../src/web-stream-status.js';

async function configured(t) {
  const f = await fixture(t);
  Object.assign(f.env, { TWITCH_CLIENT_ID: 'test-client-id', TWITCH_CLIENT_SECRET: 'test-private-secret' });
  assert.equal((await call(f.env, '/admin/streamers', f.mod,
    { revision: 0, list: [{ platform: 'twitch', channel: 'alice' }] })).status, 200);
  return f;
}
const live = (channel, extra = {}) => ({ user_login: channel, user_name: channel.toUpperCase(), game_id: '12924',
  title: 'Survival Chaos', type: 'live', viewer_count: 10, started_at: new Date(now - 60000).toISOString(), language: 'en', ...extra });
function upstream(t, options = {}) {
  const requests = [];
  t.mock.method(globalThis, 'fetch', async (input, init) => {
    const url = new URL(input);
    requests.push({ url, init });
    assert.equal(init.redirect, 'manual');
    if (url.hostname === 'id.twitch.tv') {
      assert.equal(url.pathname, '/oauth2/token');
      assert.equal(init.body.get('grant_type'), 'client_credentials');
      if (options.token) return options.token(requests);
      return Response.json({ access_token: 'test-provider-token', token_type: 'bearer' });
    }
    assert.equal(url.hostname, 'api.twitch.tv');
    assert.equal(init.headers.Authorization, 'Bearer test-provider-token');
    if (url.pathname === '/helix/streams') {
      if (url.searchParams.has('game_id')) return Response.json({ data: options.discovered || [] });
      return Response.json({ data: options.streams || url.searchParams.getAll('user_login').map(channel => live(channel)) });
    }
    assert.equal(url.pathname, '/helix/users');
    return Response.json({ data: options.users || [] });
  });
  return requests;
}

test('Twitch status and matching Warcraft III discovery use fixed endpoints and public-only D1 cache', async t => {
  const f = await configured(t);
  const requests = upstream(t, { discovered: [live('discovered', { viewer_count: 50 }),
    live('unrelated', { title: 'Other game' }), live('wrong_game', { game_id: '123' })],
  users: [{ login: 'alice', profile_image_url: 'https://static-cdn.jtvnw.net/avatar/alice.png' }] });
  const first = await call(f.env, '/streams/list');
  assert.equal(first.body.twitch, true); assert.equal(first.body.unknown, false);
  assert.deepEqual(first.body.streams.map(s => s.channel), ['discovered', 'alice']);
  assert.equal(first.body.streams[0].auto, true);
  assert.equal(first.body.streams[1].avatar, 'https://static-cdn.jtvnw.net/avatar/alice.png');
  assert.equal(first.body.streams[0].thumb, 'https://static-cdn.jtvnw.net/previews-ttv/live_user_discovered-440x248.jpg');
  const count = requests.length;
  assert.equal(count, 4);
  assert.deepEqual((await call(f.env, '/streams/list')).body, first.body);
  assert.equal(requests.length, count);
  const cache = f.env.db.prepare('SELECT * FROM web_stream_status').get();
  assert.equal(cache.game_id, 'survival-chaos');
  assert.ok(!JSON.stringify(cache).includes('test-provider-token'));
  assert.ok(!JSON.stringify(cache).includes('test-private-secret'));
  assert.equal((await call(f.env, '/admin/streamers', f.mod)).body.list.length, 1);
});

test('provider URLs, unrelated channel results and invalid metadata cannot enter public streams', async t => {
  const f = await configured(t);
  upstream(t, { streams: [live('alice', { thumbnail_url: 'https://evil.test/image', viewer_count: -1, language: 'bad<script>' }), live('outsider')],
    discovered: [live('bad/channel'), live('malicious', { user_name: '<b>name</b>', title: 'Survival Chaos <script>x</script>' })],
    users: [{ login: 'alice', profile_image_url: 'https://static-cdn.jtvnw.net.evil.test/avatar' },
      { login: 'malicious', profile_image_url: 'javascript:alert(1)' }] });
  const r = await call(f.env, '/streams/list');
  assert.equal(r.body.twitch, true);
  assert.deepEqual(r.body.streams.map(s => s.channel).sort(), ['alice', 'malicious']);
  assert.ok(r.body.streams.every(s => !s.avatar && s.url.startsWith('https://www.twitch.tv/')));
  assert.ok(r.body.streams.every(s => s.thumb.startsWith('https://static-cdn.jtvnw.net/')));
  const alice = r.body.streams.find(s => s.channel === 'alice');
  assert.equal(alice.viewers, null); assert.equal(alice.lang, '');
});

test('unavailable providers return unknown status without secrets and back off in D1', async t => {
  const f = await configured(t);
  const requests = upstream(t, { token: () => new Response('test-private-secret', { status: 503 }) });
  const failed = await call(f.env, '/streams/list');
  assert.equal(failed.status, 200); assert.equal(failed.body.unknown, true);
  assert.equal(failed.body.error, 'twitch_unavailable');
  assert.equal(failed.body.streams[0].live, false);
  assert.ok(!JSON.stringify(failed.body).includes('test-private-secret'));
  await call(f.env, '/streams/list'); assert.equal(requests.length, 1);
  await call(f.env, '/streams/list', null, undefined, { now: now + 90001 });
  assert.equal(requests.length, 2);
  delete f.env.TWITCH_CLIENT_SECRET;
  assert.equal((await call(f.env, '/streams/list')).body.source, 'directory');
  assert.equal(requests.length, 2);
});

for (const stage of ['token', 'streams']) {
  test(`Twitch ${stage} redirects are rejected without sending credentials to another host`, async t => {
    const f = await configured(t), requests = [];
    t.mock.method(globalThis, 'fetch', async (input, init) => {
      const url = new URL(input);
      requests.push(url);
      assert.equal(init.redirect, 'manual');
      assert.ok(['id.twitch.tv', 'api.twitch.tv'].includes(url.hostname));
      if (stage === 'streams' && url.hostname === 'id.twitch.tv')
        return Response.json({ access_token: 'test-provider-token' });
      return new Response(null, { status: 302, headers: { Location: 'https://untrusted.test/' } });
    });
    const failed = await call(f.env, '/streams/list');
    assert.equal(failed.status, 200);
    assert.equal(failed.body.error, 'twitch_unavailable');
    assert.equal(failed.body.unknown, true);
    assert.equal(requests.length, stage === 'token' ? 1 : 3);
    await call(f.env, '/streams/list');
    assert.equal(requests.length, stage === 'token' ? 1 : 3);
  });
}

test('D1 lease coalesces concurrent status requests and expires after an interrupted refresh', async t => {
  const f = await configured(t), requests = upstream(t);
  const db = readBarrier(f.env.DB, 'SELECT * FROM web_stream_status');
  const result = await Promise.all([0, 1].map(() => call(f.env, '/streams/list', null, undefined, { db })));
  assert.ok(result.every(r => r.status === 200));
  assert.equal(result.filter(r => r.body.twitch).length, 1);
  assert.equal(requests.filter(r => r.url.hostname === 'id.twitch.tv').length, 1);
  f.env.db.prepare('UPDATE web_stream_status SET data=NULL,checked_at=0,lease_until=?').run(now + 15000);
  assert.equal((await call(f.env, '/streams/list')).body.unknown, true);
  assert.equal(requests.filter(r => r.url.hostname === 'id.twitch.tv').length, 1);
  assert.equal((await call(f.env, '/streams/list', null, undefined, { now: now + 15001 })).body.twitch, true);
  assert.equal(requests.filter(r => r.url.hostname === 'id.twitch.tv').length, 2);
});

test('a late refresh cannot overwrite status for a newer saved channel list', async t => {
  const f = await configured(t);
  let release, started;
  const pending = new Promise(resolve => { release = resolve; });
  const begun = new Promise(resolve => { started = resolve; });
  let tokens = 0;
  upstream(t, { token: async () => {
    if (++tokens === 1) { started(); await pending; }
    return Response.json({ access_token: 'test-provider-token' });
  } });
  const first = call(f.env, '/streams/list');
  await begun;
  assert.equal((await call(f.env, '/admin/streamers', f.mod,
    { revision: 1, list: [{ platform: 'twitch', channel: 'bob' }] })).status, 200);
  const second = await call(f.env, '/streams/list');
  assert.equal(second.body.streams[0].channel, 'bob');
  release(); await first;
  const last = await call(f.env, '/streams/list');
  assert.equal(last.body.revision, 2);
  assert.equal(last.body.streams[0].channel, 'bob');
  assert.equal(tokens, 2);
});

test('an old list snapshot cannot evict a newer cached revision or acquire its refresh lease', async t => {
  const f = await configured(t), requests = upstream(t);
  await call(f.env, '/streams/list');
  const older = { revision: 1, data: [{ platform: 'twitch', channel: 'alice', url: 'https://www.twitch.tv/alice', name: 'Alice', note: '' }] };
  await call(f.env, '/admin/streamers', f.mod, { revision: 1, list: [{ platform: 'twitch', channel: 'bob' }] });
  await call(f.env, '/streams/list');
  const before = f.env.db.prepare('SELECT * FROM web_stream_status').get(), count = requests.length;
  await streamStatus({ env: f.env, db: f.env.DB, game: 'survival-chaos', now }, older);
  assert.deepEqual(f.env.db.prepare('SELECT * FROM web_stream_status').get(), before);
  assert.equal(requests.length, count);
});
