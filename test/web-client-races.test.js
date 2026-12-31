import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { client, plain, settle } from './web-client-helpers.js';
import { smallDocument } from './small-dom.js';

// How often each race was taken and how its games ended, on the cards of /races and at the top of a race's page. The pages
// read the whole match history for it, 3.7 MB, and the numbers moved every row of cards down when they came. The server
// counts them now (src/race-numbers.js, test/race-numbers.test.js), and a card's line is as high before them as with them.

const RACES = ['A192', 'A190'], sums = { visitors: { A192: [4876, 1251, 1200, 1200, 1225, 4876000, 4876] }, staff: { A192: [4902, 1260, 1210, 1207, 1225, 4902000, 4902], A190: [1, 0, 1, 0, 0, 0, 0] } };

async function open(page = 'races', ...args) {
  const site = smallDocument('<div id="app"></div>'), asked = [], waiting = [], kept = {};
  site.documentElement.dataset.designDefault = 'classic';
  const c = await client({ document: site, history: { state: null, replaceState() {} }, localStorage: { getItem: key => kept[key] ?? null, setItem(key, value) { kept[key] = value; }, removeItem() {} }, fetcher: async url => {
    asked.push(new URL(url, 'https://w3battle.net').pathname);
    return /race-numbers/.test(url) ? new Promise(done => waiting.push(done)) : { ok: false, status: 503, json: async () => ({}) };
  } });
  c.run(`var histories = 0; loadMatches = () => { histories++; return new Promise(() => {}); }; kbRace = () => new Promise(() => {}); lang = 'en';`);
  const draw = async () => { c.run(`route = Object.assign(() => {}, { current: '${page}', generation: (route.generation || 0) + 1 })`), c.get('pages')[page](...args), await settle(); };
  await draw();
  const one = selector => site.querySelector(selector), all = selector => site.querySelectorAll(selector), card = code => one(`[data-race="${code}"]`);
  return { c, site, asked, draw, one, all, card, words: code => card(code).children.map(part => part.textContent), widest: () => all('.race .stat').map(line => line.children[0]), histories: () => c.run('histories'),
    async answer(body = sums) { waiting.splice(0).forEach(done => done({ ok: true, status: 200, json: async () => structuredClone(body) })), await settle(); },
    async refuse() { waiting.splice(0).forEach(done => done({ ok: false, status: 503, json: async () => ({ error: 'not_counted_yet' }) })), await settle(); } };
}

test('the cards get their numbers from the server\'s count, in the places kept for them, and the history is not read', async () => {
  const p = await open(), cards = p.all('.race'), widest = p.widest();
  assert.deepEqual([cards.length, p.all('.race .tocome').length], [p.c.run('Object.keys(G.races).length'), cards.length * 2]);
  assert.ok(widest.every(place => place.textContent === '88888 picks88.8% win rate' && place.getAttribute('aria-hidden') === 'true'));
  assert.deepEqual(p.words('A192'), ['4000 picks', '25.5% win rate'], 'the words are there at once');
  const others = () => [...p.all('#rf button, .race, .race h3, .race .sub'), ...p.widest()], before = others();
  await p.answer();
  assert.deepEqual([p.words('A192'), p.words('A190')], [['4876 picks', '25.7% win rate'], ['0 picks', '']], 'a race that is not in the answer was not taken');
  assert.equal(p.all('.race .tocome').length, 0);
  assert.ok(others().length === before.length && others().every((part, i) => part === before[i]), 'the numbers are written and nothing else');
  assert.deepEqual([p.histories(), p.asked.filter(path => path === '/v1/race-numbers').length], [0, 1]);
  // Opened again within a minute, the page has them at once and asks for nothing.
  await p.draw();
  assert.deepEqual([p.words('A192'), p.asked.filter(path => path === '/v1/race-numbers').length], [['4876 picks', '25.7% win rate'], 1]);
});

test('a page drawn twice asks once, and one that was left is not written to', async () => {
  const p = await open(), first = p.card('A192');
  await p.draw();
  await p.answer();
  assert.equal(p.asked.filter(path => path === '/v1/race-numbers').length, 1);
  assert.deepEqual([first.textContent, p.words('A192')[0]], ['4000 picks25.5% win rate', '4876 picks']);
  const left = await open();
  left.c.run(`route = Object.assign(() => {}, { current: 'stats', generation: 9 })`);
  await left.answer();
  assert.equal(left.words('A192')[0], '4000 picks');
});

test('a faction chosen before the answer stays chosen, and its cards get their numbers', async () => {
  const p = await open(), faction = p.c.run('G.races.A192.f'), button = p.all('#rf button').find(b => b.getAttribute('data-f') === faction);
  button.press();
  const cards = p.all('.race').length;
  assert.ok(cards < p.c.run('Object.keys(G.races).length'));
  await p.answer();
  assert.deepEqual([p.all('.race').length, p.words('A192')[0], p.c.run('store.get("raceFaction")')], [cards, '4876 picks', faction]);
  assert.equal(p.one('#rf [aria-pressed=true]').getAttribute('data-f'), faction);
  p.all('#rf button')[0].press();
  assert.deepEqual([p.words('A192')[0], p.words('A190')[0], p.asked.filter(path => path === '/v1/race-numbers').length], ['4876 picks', '0 picks', 1], 'and those of the others are not asked for again');
});

test('moderators and admins are given the numbers of the games they are shown', async () => {
  const p = await open();
  p.c.run(`AUTH.user = { role: 'moderator', battletag: 'M#1' }`);
  await p.answer();
  assert.deepEqual([p.words('A192'), p.words('A190')], [['4902 picks', '25.7% win rate'], ['1 picks', '0% win rate']]);
});

test('where no numbers come nothing is said, and the line keeps its height', async () => {
  const p = await open();
  await p.refuse();
  assert.deepEqual([p.card('A192').innerHTML, p.all('.tocome').length], ['', 0]);
  assert.ok(p.widest().every(place => place.textContent === '88888 picks88.8% win rate'));
  const race = await open('race', 'A192');
  await race.refuse();
  assert.deepEqual(race.all('#rk b').map(b => b.textContent), ['—', '—', '—', '—']);
});

test('the top of a race\'s page has its numbers from the same count, and none of its parts reads the history', async () => {
  for (const tab of ['overview', 'units', 'stats']) {
    const p = await open('race', 'A192', tab);
    assert.equal(p.histories(), 0, tab);
    assert.equal(p.asked.filter(path => /^\/v1\/race-statistics/.test(path)).length, tab === 'stats' ? 1 : 0, tab);
    await p.answer();
    assert.deepEqual(p.all('#rk b').map(b => b.textContent), ['4876', '25.7%', '2.49', '0:01'], tab);
  }
  const none = await open('race', 'A190');
  await none.answer();
  assert.deepEqual(none.all('#rk b').map(b => b.textContent), ['0', '—', '—', '—']);
});

test('the widest numbers lie under the numbers unseen', async () => {
  const styles = (await fs.readFile(new URL('../web/styles/style-1.css', import.meta.url), 'utf8')).replace(/\s+/g, ' ');
  assert.match(styles, /\.race \.stat \{ display: grid;/);
  assert.match(styles, /\.race \.stat > div \{ display: flex; gap: 10px; grid-area: 1 \/ 1; \}/);
  assert.match(styles, /\.race \.stat > \[aria-hidden\] \{ visibility: hidden; \}/);
});
