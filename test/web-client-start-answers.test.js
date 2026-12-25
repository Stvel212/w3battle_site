// A page opened directly is drawn twice, and its data is asked for once (web/game-context.js, web/modules/99-boot-00.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { createStartAnswers } from '../web/game-context.js';

const ORIGIN = 'https://w3battle.net';
// A server that answers when told to: every request is written down, and its answer says which one it was.
function server() {
  const asked = [], waiting = [];
  let clock = 1000;
  const request = (input, options = {}) => new Promise((come, fail) => {
    const n = asked.push((options.method || 'GET') + ' ' + input);
    waiting.push({ come: (status = 200) => come(new Response(JSON.stringify({ n }), { status })), fail: () => fail(new TypeError('no line')) });
  });
  const start = createStartAnswers(request, ORIGIN, () => clock);
  return { asked, start, waiting, pass: ms => { clock += ms; }, ask: (input, options) => start.fetch(input, options).then(async r => [r.status, (await r.json()).n]) };
}

test('what the first drawing asked for is given to the second one, once', async () => {
  const s = server();
  s.start.keep();
  const first = s.ask('/tournaments/list?lang=ru');
  s.waiting[0].come();
  assert.deepEqual(await first, [200, 1]);
  s.start.give();
  assert.deepEqual(await s.ask('/tournaments/list?lang=ru'), [200, 1], 'the same answer, read a second time');
  assert.equal(s.asked.length, 1);
  const poll = s.ask('/tournaments/list?lang=ru');
  s.waiting[1].come();
  assert.deepEqual(await poll, [200, 2], 'asked for a third time, it is a poll: it goes out');
  const other = s.ask('/tournaments/list?lang=en');
  s.waiting[2].come();
  assert.deepEqual(await other, [200, 3], 'another address is another question');
});

test('an answer still on its way is waited for, not asked for again', async () => {
  const s = server();
  s.start.keep();
  const first = s.ask('/v1/players?battletag=A%231');
  s.start.give();
  const second = s.ask('/v1/players?battletag=A%231');
  // Both drawings may have waited for the same thing and ask for the next one together, after the second has begun.
  const both = [s.ask('/forum/index'), s.ask('/forum/index')];
  assert.deepEqual(s.asked, ['GET /v1/players?battletag=A%231', 'GET /forum/index']);
  s.waiting[0].come(404), s.waiting[1].come();
  assert.deepEqual([await first, await second], [[404, 1], [404, 1]], '"no such player" is an answer too');
  assert.deepEqual(await Promise.all(both), [[200, 2], [200, 2]]);
  const poll = s.ask('/forum/index');
  assert.equal(s.asked.length, 3, 'what the second drawing asked for first is not kept for a poll');
  s.waiting[2].come(), await poll;
});

test('a failure is not handed over: the second drawing tries again', async () => {
  for (const fails of [w => w.fail(), w => w.come(503), w => w.come(429)]) {
    const s = server();
    s.start.keep();
    const first = s.ask('/community/members').catch(() => 'failed');
    s.start.give();
    const second = s.ask('/community/members');
    fails(s.waiting[0]);
    await first;
    await new Promise(setImmediate);
    assert.equal(s.asked.length, 2);
    s.waiting[1].come();
    assert.deepEqual(await second, [200, 2]);
  }
});

test('a page drawn a third time, for its language came late, is given the same answers', async () => {
  for (const [early, late] of [[true, undefined], [undefined, true]]) {
    const s = server(), asks = async (address, n) => { const sent = s.asked.length, answer = s.ask(address); if (s.asked.length > sent) s.waiting.at(-1).come(); assert.deepEqual(await answer, [200, n], address); };
    s.start.keep();
    await asks('/tournaments/list', 1);
    s.start.give(early);
    await asks('/tournaments/list', 1);
    await asks('/forum/index', 2);
    // The list of players may come long after the language: what was answered waits for that drawing.
    s.pass(early ? 5000 : 1000);
    s.start.give(late);
    await asks('/tournaments/list', 1);
    await asks('/forum/index', 2);
    assert.equal(s.asked.length, 2, 'each address is asked for once for three drawings');
    await asks('/tournaments/list', 3);
    await asks('/forum/index', 4);
    s.pass(3001);
    await asks('/streams/list', 5), await asks('/streams/list', 6);
  }
});

test('nothing old is handed over, nor anything after the opening', async () => {
  const s = server(), asks = async n => { const answer = s.ask('/streams/list'); s.waiting[n - 1].come(); assert.deepEqual(await answer, [200, n]); };
  await asks(1), await asks(2);
  s.start.keep(), await asks(3), s.pass(10000), s.start.give(), await asks(4);
  s.start.keep(), await asks(5), s.start.give(), s.pass(3001), await asks(6);
  s.start.keep(), await asks(7), s.start.end(), s.start.give(), await asks(8);
});

test('something sent to the server makes what was answered before it out of date', async () => {
  const s = server(), asks = async (address, options) => { const answer = s.ask(address, options); s.waiting.at(-1).come(); await answer; };
  s.start.keep();
  await asks('/racebuilds/list?page=1');
  await asks('/chat/presence', { method: 'POST' });
  s.start.give();
  await s.ask('/racebuilds/list?page=1');
  assert.deepEqual(s.asked, ['GET /racebuilds/list?page=1', 'POST /chat/presence'], 'the chat\'s own word changes nothing a page shows');
  // A visit to a profile is told by the page as it is drawn: once, though it is drawn twice.
  s.start.keep();
  await asks('/profile-social/visit?tag=A%231', { method: 'POST' });
  s.start.give();
  await s.ask('/profile-social/visit?tag=A%231', { method: 'POST' });
  assert.deepEqual(s.asked.splice(2), ['POST /profile-social/visit?tag=A%231']);
  s.start.keep();
  await asks('/racebuilds/list?page=1');
  await asks('/racebuilds/rate', { method: 'POST' });
  s.start.give();
  await asks('/racebuilds/list?page=1');
  assert.deepEqual(s.asked.slice(2), ['GET /racebuilds/list?page=1', 'POST /racebuilds/rate', 'GET /racebuilds/list?page=1']);
});

test('files are left to the browser\'s own cache, and other sites are not touched', async () => {
  const s = server();
  s.start.keep();
  const addresses = ['/assets/kb/archive.json', '/exports/daily/index.json', 'https://example.org/list'];
  for (const address of addresses) s.start.fetch(address);
  s.start.give();
  for (const address of addresses) s.start.fetch(address);
  assert.equal(s.asked.length, 6);
  // The site's own full address and the short one are the same address.
  s.start.fetch(ORIGIN + '/streams/list'), s.start.fetch('/streams/list');
  assert.equal(s.asked.length, 7);
});
