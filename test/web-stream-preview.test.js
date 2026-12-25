import test from 'node:test';
import assert from 'node:assert/strict';
import { call, fixture, now } from './web-tournament-helpers.js';

const preview = channel => `https://static-cdn.jtvnw.net/previews-ttv/live_user_${channel}-440x248.jpg`;
async function streamers(t, list) {
  const f = await fixture(t);
  assert.equal((await call(f.env, '/admin/streamers', f.mod, { revision: 0, list })).status, 200);
  return f;
}
// Twitch's CDN: a live channel's preview is an image, an offline one redirects to the placeholder.
// `options` may be changed between requests: `fail`, and `held`, a promise every answer waits for.
function cdn(t, liveChannels, options = {}) {
  const requests = [];
  t.mock.method(globalThis, 'fetch', async (input, init) => {
    const url = new URL(input);
    requests.push(url.href);
    assert.equal(init.redirect, 'manual');
    assert.equal(url.hostname, 'static-cdn.jtvnw.net');
    await options.held;
    if (options.fail) throw new Error('network');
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

// The site at a moment: `later` milliseconds after the first answer.
const at = (f, later) => call(f.env, '/streams/list', null, undefined, { now: now + later }).then(r => r.body);
const list = [{ platform: 'twitch', channel: 'kolman_74' }, { platform: 'twitch', channel: 'quiet' }];

test('while one visitor\'s request asks Twitch anew, the others get the last answer and not "unknown"', async t => {
  const f = await streamers(t, list), twitch = {}, requests = cdn(t, ['kolman_74'], twitch);
  const first = await at(f, 0);
  assert.deepEqual(first.streams.map(s => [s.channel, s.live]), [['kolman_74', true], ['quiet', false]]);
  for (const [later, known] of [[90001, true], [90001 + 599999, true], [90001 + 599999 + 600000, false]]) {
    let release;
    twitch.held = new Promise(resolve => { release = resolve; });
    const count = requests.length, last = f.env.db.prepare('SELECT data FROM web_stream_status').get().data;
    const asking = at(f, later);
    while (requests.length < count + 2) await new Promise(setImmediate);
    const meanwhile = await at(f, later);
    if (known) assert.deepEqual(meanwhile, { ...JSON.parse(last), revision: 1 }, 'the last answer, ' + later);
    // Ten minutes old it is no longer shown as the state of now.
    else assert.deepEqual([meanwhile.source, meanwhile.unknown, meanwhile.streams.map(s => [s.live, s.unknown])],
      ['directory', true, [[false, true], [false, true]]]);
    assert.equal(requests.length, count + 2, 'Twitch is asked by the first one alone');
    release();
    assert.equal((await asking).checkedAt, now + later);
  }
});

test('the last answer is not given for a list of streamers saved after it', async t => {
  const f = await streamers(t, list), twitch = {}, requests = cdn(t, ['kolman_74', 'snupild'], twitch);
  await at(f, 0);
  assert.equal((await call(f.env, '/admin/streamers', f.mod,
    { revision: 1, list: [{ platform: 'twitch', channel: 'snupild' }] })).status, 200);
  let release;
  twitch.held = new Promise(resolve => { release = resolve; });
  const asking = at(f, 1000);
  while (requests.length < 3) await new Promise(setImmediate);
  const meanwhile = await at(f, 1000);
  assert.deepEqual([meanwhile.revision, meanwhile.unknown, meanwhile.streams.map(s => s.channel)], [2, true, ['snupild']]);
  release();
  assert.deepEqual((await asking).streams.map(s => [s.channel, s.live]), [['snupild', true]]);
});

test('a question Twitch does not answer leaves the last answer in place for ten minutes, asked again every 90 seconds', async t => {
  const f = await streamers(t, list), twitch = {}, requests = cdn(t, ['kolman_74'], twitch);
  const first = await at(f, 0);
  twitch.fail = true;
  for (const later of [90001, 180002, 599999]) {
    const count = requests.length, body = await at(f, later);
    assert.equal(requests.length, count + 2);
    assert.deepEqual(body, { ...first, error: 'twitch_unavailable' }, 'known since ' + later);
    // The failure is held like an answer: the next visitor's request does not ask again.
    assert.deepEqual(await at(f, later + 1), body);
    assert.equal(requests.length, count + 2);
  }
  const lost = await at(f, 700000);
  assert.deepEqual([lost.source, lost.unknown, lost.error, lost.streams.map(s => [s.live, s.unknown])],
    ['directory', true, 'twitch_unavailable', [[false, true], [false, true]]]);
  // An answer that knows nothing is not kept in the place of a known one.
  twitch.fail = false;
  const back = await at(f, 800000);
  assert.deepEqual([back.unknown, back.error, back.checkedAt, back.streams[0].live], [false, undefined, now + 800000, true]);
});
