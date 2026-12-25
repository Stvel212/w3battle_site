// The streamers on the home page: the page brings what is known of them (src/web-page.js) and is drawn with it, and what an
// answer brings later moves nothing that stands below the panel (web/modules/40-streams-02.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { webPage } from '../src/web-page.js';
import { edgeCache } from './helpers.js';
import { call, fixture, now } from './web-tournament-helpers.js';
import { client, plain, settle } from './web-client-helpers.js';
import { smallDocument } from './small-dom.js';

const template = '<!doctype html><html lang="en"><head></head><body><div id="app"></div></body></html>';
const spoken = text => text.replaceAll('&quot;', '"').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&');
const twitch = (...channels) => channels.map(channel => ({ platform: 'twitch', channel }));

// The server with a list of streamers, a Twitch of which `lives` are on, and a clock five seconds after the database's.
async function site(t, lives = []) {
  const f = await fixture(t), asked = [], clock = { ahead: 5000 };
  f.env.ASSETS = { fetch: async () => new Response(template) };
  t.mock.method(Date, 'now', () => now + clock.ahead);
  t.mock.method(globalThis, 'fetch', async input => {
    asked.push(String(input));
    return lives.some(channel => String(input).includes('live_user_' + channel + '-')) ? new Response('jpeg', { headers: { 'Content-Type': 'image/jpeg' } })
      : new Response(null, { status: 302, headers: { Location: 'https://static-cdn.jtvnw.net/ttv-static/404_preview-440x248.jpg' } });
  });
  let revision = 0;
  const save = async list => { assert.equal((await call(f.env, '/admin/streamers', f.mod, { revision: revision++, list })).status, 200); };
  const open = async (path = '/', init, env = f.env) => (await webPage(new Request('https://w3battle.net' + path, init), env)).text();
  const told = async (...page) => { const said = /<html\b[^>]* data-streams="([^"]*)"/.exec(await open(...page)); return said && JSON.parse(spoken(said[1])); };
  return { ...f, asked, clock, save, open, told };
}

test('the home page says who the streamers are and what was last learned of them, and never asks Twitch for it', async t => {
  const s = await site(t, ['bob']);
  assert.deepEqual(await s.told(), { streams: [], unknown: true }, 'there are none yet');
  await s.save(twitch('alice', 'bob'));
  const names = await s.told();
  assert.deepEqual([names.streams.map(one => one.channel), names.unknown, names.age], [['alice', 'bob'], true, undefined], 'who they are is known before their state');
  assert.deepEqual(s.asked, []);
  const answer = (await call(s.env, '/streams/list')).body;
  assert.equal(s.asked.length, 2);
  assert.deepEqual(await s.told(), { streams: answer.streams, unknown: false, age: 5000 });
  assert.deepEqual(answer.streams.map(one => [one.channel, one.live]), [['bob', true], ['alice', false]]);
  // Hours later the page still says it, with how long ago it was: the names are right, and the page asks for the rest.
  s.clock.ahead = 7200000;
  assert.equal((await s.told()).age, 7200000);
  // What was learned of an older list is not said of the new one.
  await s.save(twitch('carol'));
  const next = await s.told();
  assert.deepEqual([next.streams.map(one => [one.channel, one.live]), next.unknown, next.age], [[['carol', false]], true, undefined]);
  assert.equal(s.asked.length, 2, 'the page itself asked nobody');
});

test('a page that cannot know the streamers in time is given without them, and other pages do not carry them', { timeout: 20000 }, async t => {
  const s = await site(t);
  await s.save(twitch('alice'));
  const broken = { ...s.env, DB: { prepare() { throw new Error('down'); } } }, silent = { ...s.env, DB: { prepare: () => ({ bind: () => ({ first: () => new Promise(() => {}) }) }) } };
  for (const env of [broken, silent, { ASSETS: s.env.ASSETS }]) {
    const began = performance.now(), page = await s.open('/', undefined, env);
    assert.match(page, /<html data-design-default="classic"[^>]*>/);
    assert.doesNotMatch(page, /data-streams/);
    assert.ok(performance.now() - began < 1000, 'the page does not wait for a database that says nothing');
  }
  const read = [], counted = { ...s.env, DB: { prepare: sql => { read.push(sql); return s.env.DB.prepare(sql); } } };
  assert.equal(await s.told('/ladder', undefined, counted), null);
  await s.open('/', { method: 'HEAD' }, counted);
  assert.deepEqual(read.filter(sql => /web_stream/.test(sql)), []);
  assert.ok(await s.told('/', undefined, counted));
  assert.equal(read.filter(sql => /web_stream/.test(sql)).length, 1, 'one statement reads the list and the state');
});

test('what others have written about their streams stays text in the page', async t => {
  const s = await site(t), title = '"><script>alert(1)</script> $& $1 \' &quot;';
  await s.save(twitch('alice'));
  s.env.db.prepare('INSERT INTO web_stream_status(game_id,list_revision,lease_token,lease_until,data,checked_at) VALUES(?,1,\'\',0,?,?)').run('survival-chaos',
    JSON.stringify({ streams: [{ platform: 'twitch', channel: 'alice', live: true, title }], unknown: false, checkedAt: now }), now);
  assert.doesNotMatch(await s.open(), /<script>alert/);
  assert.equal((await s.told()).streams[0].title, title);
});

test('the visitors of one data centre share a reading of the streamers for half a minute, and a list just saved is read anew', async t => {
  edgeCache(t);
  const s = await site(t), read = [], counted = { ...s.env, DB: { prepare: sql => { /web_stream_lists/.test(sql) && read.push(sql); return s.env.DB.prepare(sql); } } };
  await s.save(twitch('alice'));
  const names = async () => (await s.told('/', undefined, counted)).streams.map(one => one.channel);
  assert.deepEqual([await names(), await names(), read.length], [['alice'], ['alice'], 1]);
  s.clock.ahead += 31000;
  assert.deepEqual([await names(), read.length], [['alice'], 2]);
  await s.save(twitch('alice', 'bob'));
  assert.deepEqual([await names(), read.length], [['alice', 'bob'], 3]);
});

// The home page as its code draws it. `told`: what the page brings; `width`: the window's.
const fits = (query, width) => /-width/.test(query) && [...query.matchAll(/\((min|max)-width: ?([\d.]+)px\)/g)].every(([, side, px]) => side === 'min' ? width >= px : width <= px);
const stream = (channel, live = false, more) => ({ platform: 'twitch', channel, url: 'https://www.twitch.tv/' + channel, name: channel, note: '', live, unknown: false, ...more });
async function home({ told, width = 390 } = {}) {
  const page = smallDocument('<div id="app"></div>'), asked = [], polls = [];
  page.documentElement.dataset.designDefault = 'classic';
  if (told) page.documentElement.dataset.streams = JSON.stringify(told);
  const c = await client({ document: page, performance: { timeOrigin: Date.now() }, matchMedia: query => ({ matches: fits(query, width), addEventListener() {} }),
    getComputedStyle: () => ({ height: '321.5px' }), setInterval: (run, ms) => { ms === 90000 && polls.push(run); return 1; },
    fetcher: async url => /\/streams\/list/.test(url) ? new Promise(done => asked.push(done)) : { ok: false, status: 503, json: async () => ({}) } });
  const one = selector => page.querySelector(selector), all = selector => page.querySelectorAll(selector), draw = async () => {
    c.run('app.innerHTML = d2HomeShell()'), c.get('streamsPanel')(one('#h-streams')), await settle();
  };
  await draw();
  return { c, page, asked, polls, one, all, draw, t: key => c.get('t')('str.' + key), high: () => one('.strstage').classList.contains('strhigh'),
    // What the rows and the card say, without the words that only keep a place.
    rows: () => all('.strrow').map(row => row.querySelector('.strst').textContent.trim()), says: () => { const said = one('.strcov-t').children.at(-1); return (said.classList.contains('strsay') ? said.children.at(-1) : said).textContent; },
    async answer(...streams) { asked.at(-1)({ ok: true, status: 200, json: async () => ({ unknown: false, streams }) }), await settle(); },
    async refuse() { asked.at(-1)({ ok: false, status: 503, json: async () => ({ error: 'unavailable' }) }), await settle(); },
    async poll() { polls.at(-1)(), await settle(); }, async act() { c.get('strWake')(), await settle(); }, async press(selector) { one(selector).press(), await settle(); } };
}

test('the home page is drawn with the streamers it brings, and asks for none while they are new', async () => {
  const p = await home({ told: { unknown: false, age: 4000, streams: [stream('one', true, { viewers: 7 }), stream('two')] } });
  assert.equal(p.all('#h-streams .loading').length, 0);
  assert.deepEqual([p.high(), p.all('.strstage .strwait').length, p.says()], [true, 1, p.t('liveLead') + ' · ' + p.c.get('t')('str.viewers', { n: 7 })]);
  assert.deepEqual(p.all('.strrow .strn').map(name => name.textContent), ['one', 'two']);
  assert.deepEqual(p.rows(), [p.c.get('t')('str.viewers', { n: 7 }), p.t('offline')]);
  assert.deepEqual([p.asked.length, p.polls.length], [0, 1], 'the next question is the one after 90 seconds');
  // Drawn once more for the rest of the start's answers, it is the same page.
  const before = p.one('#h-streams').innerHTML;
  await p.draw();
  assert.deepEqual([p.one('#h-streams').innerHTML === before, p.asked.length], [true, 0]);
  await p.press('[data-strsel="twitch:two"]');
  assert.deepEqual([p.high(), p.says(), p.asked.length], [false, p.t('offlineLead'), 0]);
  // A channel that has no player here has the low card with its link.
  const kick = await home({ told: { unknown: false, age: 4000, streams: [stream('one', true, { platform: 'kick', url: 'https://kick.com/one' })] } });
  assert.deepEqual([kick.high(), kick.says(), kick.all('[data-strplay]').length, kick.one('.strtw').getAttribute('href')], [false, kick.t('liveLead'), 0, 'https://kick.com/one']);
});

test('what the page brings from long ago keeps the places only, and what it brings from minutes ago is asked for anew', async () => {
  const streams = [stream('one', true), stream('two')], minutes = await home({ told: { unknown: false, age: 95000, streams } });
  assert.deepEqual([minutes.rows(), minutes.asked.length], [[minutes.t('live'), minutes.t('offline')], 1]);
  const old = await home({ told: { unknown: false, age: 601000, streams } }), names = await home({ told: { unknown: true, streams: streams.map(one => ({ ...one, live: false, unknown: true })) } });
  for (const p of [old, names]) {
    assert.deepEqual([p.all('.strrow .tocome').length, p.all('.strcov-t .tocome').length, p.all('.strrow.on').length, p.all('.strcover.on').length, p.asked.length], [2, 1, 0, 0, 1]);
    assert.deepEqual(p.all('.strrow .strn').map(name => name.textContent), ['one', 'two']);
  }
  assert.deepEqual([old.high(), names.high()], [true, false], 'the place is the one that the last known state takes');
  // Nothing plays before it is known that there is something to play: not at the visitor's first action, nor when the page is
  // drawn after it.
  await old.act();
  assert.equal(old.all('iframe').length, 0);
  await old.draw();
  assert.deepEqual([old.all('iframe').length, old.asked.length], [0, 1]);
  await old.answer(stream('one', true), stream('two'));
  assert.deepEqual([old.all('iframe').length, old.rows()], [1, [old.t('live'), old.t('offline')]]);
});

test('a page that was told nothing keeps the place of the card and of the rows until the answer is there', async () => {
  const p = await home(), blank = p.all('.strrow').length;
  assert.deepEqual([blank, p.high(), p.all('.strrow .strsel').length, p.all('#h-streams button').length, p.one('.strjoin').textContent], [6, false, 6, 0, p.t('join')]);
  const names = ['a1', 'b2', 'c3', 'd4', 'e5', 'f6'].map(name => stream(name));
  await p.answer(...names);
  assert.deepEqual([p.rows().length, p.all('#h-streams .tocome').length, p.one('.strlist').style.height], [6, 0, undefined]);
  // Another number of them than there was place for: in the box that is shown, the rest by scrolling.
  await p.poll();
  await p.answer(...names, stream('g7'));
  assert.deepEqual([p.rows().length, p.one('.strlist').style], [7, { height: '321.5px', overflowY: 'auto' }]);
  // The page may be drawn once more after that answer, and has the same box then. Opened anew, it is as high as its list.
  p.c.run('app.classList.add("drawn-again")');
  await p.draw();
  assert.deepEqual([p.rows().length, p.one('.strlist').getAttribute('style')], [7, 'height:321.5px;overflow-y:auto']);
  p.c.run('app.classList.remove("drawn-again")');
  await p.draw();
  assert.deepEqual([p.rows().length, p.one('.strlist').getAttribute('style')], [7, null]);
});

test('an answer that comes by itself leaves the stage its box where the chat stands below, and a press gives it the one it needs', async () => {
  const p = await home({ told: { unknown: false, age: 100000, streams: [stream('one'), stream('two')] } });
  assert.equal(p.high(), false);
  // A stream that began is told of in the low card. It does not play by itself there: the player needs the high box.
  await p.answer(stream('two', true), stream('one'));
  assert.deepEqual([p.high(), p.one('.strcov-t b').textContent, p.says(), p.all('.strwait').length], [false, 'two', p.t('liveLead'), 0]);
  await p.act();
  await p.poll();
  await p.answer(stream('two', true), stream('one'));
  assert.deepEqual([p.high(), p.all('iframe').length], [false, 0]);
  // Drawn once more as it stands, it is no higher either. Opened anew, it is.
  p.c.run('app.classList.add("drawn-again")');
  await p.draw();
  assert.deepEqual([p.high(), p.says()], [false, p.t('liveLead')]);
  // The row of the chosen one and its button both play it.
  await p.press('[data-strsel="twitch:two"]');
  assert.deepEqual([p.high(), p.all('iframe').length], [true, 1]);
  p.c.run('app.classList.remove("drawn-again"); STR.awake = !1');
  await p.draw();
  assert.deepEqual([p.high(), p.all('.strwait').length], [true, 1]);
  // A stream that ended is told of in the high box.
  await p.poll();
  await p.answer(stream('one'), stream('two'));
  assert.deepEqual([p.high(), p.one('.strcov-t b').textContent, p.says(), p.all('.strwait').length], [true, 'two', p.t('offlineLead'), 0]);
  await p.press('[data-strsel="twitch:one"]');
  assert.equal(p.high(), false);
});

test('beside the title, in a wide window of the old design, the stage has the player\'s box whatever it shows', async () => {
  const told = { unknown: false, age: 100000, streams: [stream('one'), stream('two')] }, wide = await home({ told, width: 1366 });
  assert.deepEqual([wide.high(), wide.says()], [true, wide.t('offlineLead')]);
  await wide.press('[data-strsel="twitch:two"]');
  assert.equal(wide.high(), true);
  // So a stream that begins has the place to play in by itself.
  await wide.answer(stream('two', true), stream('one'));
  assert.deepEqual([wide.high(), wide.all('.strwait').length], [true, 1]);
  await wide.act();
  assert.deepEqual([wide.high(), wide.all('iframe').length], [true, 1]);
  for (const [width, high] of [[1000, false], [1001, true], [1920, true], [2560, false]])
    assert.equal((await home({ width })).high(), high, 'told nothing at ' + width + ' px: in the widest window the list would not fit under that box');
  // The new design shows the list alone until a streamer is pressed, and then the stage above it, as wide as the page.
  const modern = await home({ width: 1366 });
  modern.c.run('window.W3_NEW_DESIGN = true');
  await modern.draw();
  assert.equal(modern.high(), false);
  await modern.answer(stream('one'));
  await modern.poll();
  await modern.answer(stream('one', true));
  assert.equal(modern.high(), false);
});

test('the picture of a stream is asked for where it is seen', async () => {
  const thumb = 'https://static-cdn.jtvnw.net/previews-ttv/live_user_one-440x248.jpg', p = await home({ told: { unknown: false, age: 1000, streams: [stream('one', true, { thumb })] } });
  const pictures = () => p.one('#h-streams').innerHTML.split(thumb).length - 1;
  assert.equal(pictures(), 1);
  p.c.run('window.W3_NEW_DESIGN = true');
  await p.draw();
  assert.equal(pictures(), 0, 'the new design keeps the stage hidden until it plays');
  await p.press('[data-strsel="twitch:one"]');
  await p.act();
  assert.deepEqual([p.all('iframe').length, pictures()], [1, 0]);
});

test('all that the low card may come to say lies in its place, so it is as high for one as for the other', async () => {
  const card = async (told, ...answer) => { const p = await home({ told }); if (answer.length) await p.answer(...answer); return p; };
  const known = streams => ({ unknown: false, age: 1000, streams }), asked = streams => ({ unknown: false, age: 100000, streams });
  const cards = [await card(known([stream('one')])), await card(known([stream('one', false, { unknown: true })])), await card(asked([stream('one')]), stream('one', true)), await card({ unknown: true, streams: [stream('one')] }), await card()];
  for (const p of cards) {
    const places = p.all('.strsay [aria-hidden=true]').filter(place => place.classList.contains('strtitle')).map(place => place.textContent);
    assert.deepEqual(places, [p.t('offlineLead'), p.t('unknownLead')]);
  }
  assert.deepEqual(cards.slice(0, 3).map(p => p.says()), [cards[0].t('offlineLead'), cards[1].t('unknownLead'), cards[2].t('liveLead')]);
  const note = await card(known([stream('one', false, { note: 'Every Friday' })]));
  assert.deepEqual([note.says(), note.all('.strsay [aria-hidden=true]').map(place => place.textContent)], ['Every Friday', ['Every Friday', 'Every Friday']]);
});

test('the styles give the two boxes their heights and lay the words over each other', async () => {
  const styles = await fs.readFile(new URL('../web/styles/integration.css', import.meta.url), 'utf8');
  for (const rule of ['.strhigh > .strcover { aspect-ratio: 16 / 9; }', '.strsay { display: grid; }', '.strsay > * { grid-area: 1 / 1; }', '.strsay > [aria-hidden] { visibility: hidden; }',
    '.strbtns { min-height: 40px; }']) assert.ok(styles.includes('\n' + rule + '\n'), rule);
});

test('a refusal says what is not known, in the height that is shown, and the next question is asked all the same', async () => {
  const nothing = await home();
  await nothing.refuse();
  assert.deepEqual([nothing.all('#h-streams .err').length, nothing.one('#h-streams').style.minHeight, nothing.polls.length], [1, '321.5px', 1]);
  await nothing.poll();
  await nothing.answer(stream('one', true));
  assert.deepEqual([nothing.all('#h-streams .err').length, nothing.rows(), nothing.high()], [0, [nothing.t('live')], false]);
  // What was learned a moment ago is still said.
  const known = await home({ told: { unknown: false, age: 1000, streams: [stream('one', true)] } }), before = known.page.changes;
  await known.poll();
  await known.refuse();
  assert.deepEqual([known.asked.length, known.page.changes, known.rows()], [1, before, [known.t('live')]]);
  // What waited for the answer is not known.
  const old = await home({ told: { unknown: false, age: 700000, streams: [stream('one', true)] } });
  await old.refuse();
  assert.deepEqual([old.rows(), old.says(), old.high(), old.all('#h-streams .tocome').length], [[old.t('unknown')], old.t('unknownLead'), true, 0]);
  // There are no streamers: the page that was told so says it at once.
  const empty = await home({ told: { unknown: true, streams: [] } });
  assert.equal(empty.one('#h-streams').textContent, empty.t('empty'));
  const held = await home();
  await held.answer();
  assert.deepEqual([held.one('#h-streams').textContent, held.one('#h-streams').style.minHeight], [held.t('empty'), '321.5px']);
  held.c.run('app.classList.add("drawn-again")');
  await held.draw();
  assert.deepEqual([held.one('#h-streams').textContent, held.one('#h-streams').style.minHeight], [held.t('empty'), '321.5px'], 'the page drawn once more after that answer');
  held.c.run('app.classList.remove("drawn-again")');
  await held.draw();
  assert.deepEqual([held.one('#h-streams').textContent, held.one('#h-streams').style.minHeight], [held.t('empty'), undefined], 'and opened anew');
});

test('the streamer that the page chose itself gives way to one whose stream is on, and the visitor\'s choice does not', async () => {
  const told = { unknown: false, age: 100000, streams: [stream('one'), stream('two')] }, card = p => p.one('.strcov-t b').textContent;
  const own = await home({ told });
  await own.answer(stream('one'), stream('two', true));
  assert.equal(card(own), 'two');
  const chosen = await home({ told });
  await chosen.press('[data-strsel="twitch:two"]');
  assert.deepEqual([card(chosen), plain(chosen.rows())], ['two', [chosen.t('offline'), chosen.t('offline')]], 'a row can be pressed before the answer');
  await chosen.answer(stream('one', true), stream('two'));
  assert.equal(card(chosen), 'two');
});
