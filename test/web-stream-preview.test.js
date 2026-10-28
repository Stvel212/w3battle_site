import test from 'node:test';
import assert from 'node:assert/strict';
import { call, fixture } from './web-tournament-helpers.js';

const preview = channel => `https://static-cdn.jtvnw.net/previews-ttv/live_user_${channel}-440x248.jpg`;
async function streamers(t, list) {
  const f = await fixture(t);
  assert.equal((await call(f.env, '/admin/streamers', f.mod, { revision: 0, list })).status, 200);
  return f;
}
// Twitch's CDN: a live channel's preview is an image, an offline one redirects to the placeholder.
function cdn(t, liveChannels, { fail = false } = {}) {
  const requests = [];
  t.mock.method(globalThis, 'fetch', async (input, init) => {
    const url = new URL(input);
    requests.push(url.href);
    assert.equal(init.redirect, 'manual');
    assert.equal(url.hostname, 'static-cdn.jtvnw.net');
    if (fail) throw new Error('network');
    const channel = /live_user_(\w+)-440x248\.jpg$/.exec(url.pathname)[1];
    return liveChannels.includes(channel)
      ? new Response('jpeg', { status: 200, headers: { 'Content-Type': 'image/jpeg' } })
      : new Response(null, { status: 302, headers: { Location: 'https://static-cdn.jtvnw.net/ttv-static/404_preview-440x248.jpg' } });
  });
  return requests;
}

test('without API keys the preview image tells who is live; live channels come first', async t => {
  const f = await streamers(t, [{ platform: 'twitch', channel: 'snupild', name: 'Снупи' },
    { platform: 'twitch', channel: 'kolman_74', name: 'Колясик' }, { platform: 'twitch', channel: 'quiet' }]);
  const requests = cdn(t, ['kolman_74']);
  const first = (await call(f.env, '/streams/list')).body;
  assert.deepEqual([first.source, first.twitch, first.unknown], ['preview', false, false]);
  assert.deepEqual(first.streams.map(s => [s.channel, s.live, s.unknown]),
    [['kolman_74', true, false], ['snupild', false, false], ['quiet', false, false]]);
  assert.match(first.streams[0].thumb, new RegExp('^' + preview('kolman_74').replace(/[.?]/g, '\\$&') + '\\?t=\\d+$'));
  assert.equal(first.streams[1].thumb, undefined);
  assert.deepEqual(requests.sort(), ['kolman_74', 'quiet', 'snupild'].map(preview));
  // Cached like the API status: the next visitor triggers no request.
  assert.deepEqual((await call(f.env, '/streams/list')).body, first);
  assert.equal(requests.length, 3);
});

test('an unreachable CDN leaves the status unknown instead of claiming everyone is offline', async t => {
  const f = await streamers(t, [{ platform: 'twitch', channel: 'snupild' }]);
  cdn(t, [], { fail: true });
  const body = (await call(f.env, '/streams/list')).body;
  assert.equal(body.unknown, true);
  assert.deepEqual(body.streams.map(s => [s.live, s.unknown]), [[false, true]]);
});
