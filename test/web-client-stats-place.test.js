import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { client, modules } from './web-client-helpers.js';

// The statistics keep the places of what the games bring (docs/performance.md, section 1): the blocks above are drawn
// at once at their full size, filled where they stand, and closed when nothing comes.

const HOUR = 3600e3, DAY = 24 * HOUR;
// What the markup has inside the element of this id; null when it names no such element.
function inside(html, id) {
  const [open, tag] = new RegExp(`<(\\w+)[^<>]* id="${id}"[^<>]*>`).exec(html) ?? [];
  if (!open) return null;
  const start = html.indexOf(open) + open.length;
  let deep = 1;
  for (const m of html.slice(start).matchAll(new RegExp(`<(/?)${tag}\\b`, 'g'))) if (!(deep += m[1] ? -1 : 1)) return html.slice(start, start + m.index);
  return '';
}
// The client with a page whose elements are found by id, from the markup that names them until it is replaced.
async function statsClient() {
  const c = await client(), app = c.run('app'), nodes = new Map([['app', app]]);
  const forget = (html) => { for (const [, id] of html.matchAll(/ id="([\w-]+)"/g)) { const el = nodes.get(id); nodes.delete(id); el && forget(el.innerHTML); } };
  const element = (el, html = '') => Object.defineProperty(el, 'innerHTML', { get: () => html, set(v) { forget(html); html = String(v); } });
  element(app);
  const find = (id) => {
    const html = nodes.has(id) ? null : [...nodes.values()].map((el) => inside(el.innerHTML, id)).find((x) => x !== null);
    html == null || nodes.set(id, element({ dataset: {}, style: {}, value: '', querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, setAttribute() {} }, html));
    return nodes.get(id) ?? null;
  };
  c.context.document.querySelector = (s) => /^#[\w-]+$/.test(s) ? find(s.slice(1)) : null;
  // The answers of the history, one for each drawing of the page.
  const answers = [];
  c.context.history = () => new Promise((come, fail) => answers.push({ come, fail }));
  // What the server counted: refused unless a test answers it.
  const asked = [], counted = { answer: null };
  c.context.count = async (path) => { asked.push(path); if (!/^\/v1\/statistics/.test(path) || !counted.answer) throw new Error('not_counted_yet'); const body = await counted.answer(path); return { json: async () => structuredClone(body) }; };
  c.run('getJSON = (path) => count(path); loadMatches = () => history(); loadLadderPool = async () => []; labAspectPack = async () => null; labArchive = async () => []; labColTipWire = () => {}');
  const settle = async () => { for (let i = 0; i < 12; i++) await new Promise((r) => setImmediate(r)); };
  return { c, app, find, asked, counted, settle, histories: () => answers.length, open: (page) => { c.run(page).catch((e) => { throw e; }); },
    come: async (i, games) => { answers[i].come(games); await settle(); }, fail: async (i) => { answers[i].fail(new Error('no answer')); await settle(); } };
}
const game = (src, ago, i) => ({ id: src + i, src, status: 'validated', ver: '1.59c', hasStats: false, t: Date.now() - ago, start: new Date(Date.now() - ago).toISOString(), players: [1, 2, 3, 4].map((n) => ({ tag: `p${n}#${i}`, place: n })) });
const games = ['w3c', 'bot'].flatMap((src) => [HOUR, 3 * DAY, 20 * DAY, 45 * DAY].map((ago, i) => game(src, ago, i)));
// The markup without its words and numbers: what gives a block its size.
const frame = (html) => html.replace(/<i class="tocome".*?<\/i><\/i>/g, '').replace(' chartsoon', '').replace(/<div class="loading">.*?<\/div>/g, '')
  .replace(/(<svg[^>]*>)[\s\S]*?<\/svg>/g, '$1</svg>').replace(/>[^<]+</g, '><');

test('the activity on top of the statistics has its full size before the games come', async () => {
  const { c } = await statsClient(), waiting = c.run('activity()');
  c.context.games = games;
  const filled = c.run('activity(activityOf(games))');
  assert.equal(frame(waiting), frame(filled));
  assert.match(filled, /<svg viewBox="0 0 720 220"[^>]*min-width:480px/, 'the chart is one of thirty days');
  assert.equal(waiting.match(/class="tocome" aria-hidden="true"/g).length, 8, 'two rows of four numbers to come');
  assert.match(waiting, /class="panel chartsoon">[\s\S]*class="loading"/);
  assert.doesNotMatch(filled, /tocome|chartsoon|loading/);
});

test('the filters of the statistics stand from the start and the games fill them in place', async () => {
  const p = await statsClient();
  p.open('pages.stats()');
  assert.match(p.app.innerHTML, /<section id="sact"><div class="sec-h">/);
  const filters = p.find('sper').innerHTML;
  assert.equal(filters.match(/data-p="/g).length, 4);
  assert.match(filters, /<select id="sver" aria-label="[^"]+" disabled>/);
  // What was typed or chosen while waiting lives in these very elements: they are not drawn again.
  const from = p.find('smmin');
  await p.settle();
  await p.come(0, games);
  assert.equal(p.find('sper').innerHTML, filters);
  assert.equal(p.find('smmin'), from);
  assert.match(p.find('sver').innerHTML, /<option value="1\.59c">/);
  assert.equal(p.find('sver').disabled, false);
  assert.doesNotMatch(p.find('sact').innerHTML, /tocome|loading/);
  assert.match(p.find('sb').innerHTML, /id="rt"/);
});

test('statistics that did not load leave no empty place, and a later answer fills the page', async () => {
  const p = await statsClient();
  // The site draws its page twice as it opens: the first drawing's answer meets the second one's page.
  p.open('pages.stats()'), p.open('pages.stats()'), await p.settle();
  assert.match(p.find('sact').innerHTML, /tocome/);
  await p.fail(0);
  assert.equal(p.find('sact').innerHTML, '');
  assert.equal(p.find('sper').innerHTML, '');
  assert.match(p.find('sb').innerHTML, /empty err/);
  await p.come(1, games);
  assert.match(p.find('sact').innerHTML, /class="rtable"/);
  assert.match(p.find('sper').innerHTML, /id="sver"/);
  assert.match(p.find('sver').innerHTML, /<option value="1\.59c">/);
  assert.match(p.find('sb').innerHTML, /id="rt"/);
});

// The history is some megabytes: the page reads it for what the server does not count alone.
test('the statistics come from the server, and the history only for a period or a rating', async () => {
  const p = await statsClient();
  p.c.context.games = games;
  const stats = (n) => ({ ...p.c.run('sumStats([countStats(games.filter(inPool))])'), games: n }), activity = p.c.run('activityOf(games)');
  p.counted.answer = async (path) => ({ version: /all$/.test(path) ? '' : '1.59c', versions: ['1.59c', '1.59b'], activity, stats: JSON.parse(JSON.stringify(stats(/version=all$/.test(path) ? 4321 : 1234))) });
  p.open('pages.stats()'), p.open('pages.stats()'), await p.settle();
  assert.deepEqual([p.asked, p.histories()], [['/v1/statistics?pool=ladder'], 0], 'drawn twice, asked once');
  assert.doesNotMatch(p.find('sact').innerHTML, /tocome|loading/);
  const number = () => p.find('sb').innerHTML.match(/<b>(.*?)<\/b>/)[1].replace(/\D/g, '');
  assert.equal(number(), '1234');
  assert.deepEqual(p.find('sver').innerHTML.match(/value="[^"]*"/g), ['value=""', 'value="1.59c"', 'value="1.59b"']);
  p.find('sver').onchange({ target: { value: '' } }), await p.settle();
  assert.deepEqual([p.asked.at(-1), number(), p.histories()], ['/v1/statistics?pool=ladder&version=all', '4321', 0]);
  // A rating: the page waits for the history. The visitor thinks better of it before that is there.
  const rating = (value) => { p.find('smmin').onchange({ target: { value } }); };
  rating('100');
  assert.match(p.find('sb').innerHTML, /class="loading"/);
  await p.settle();
  assert.equal(p.histories(), 1);
  rating(''), await p.settle();
  assert.equal(number(), '4321');
  await p.come(0, games);
  assert.equal(number(), '4321', 'the late history writes nothing over it');
  p.c.run('lobbyMmr = (m) => m.id === "bot1" ? 1500 : 900'), rating('1000'), await p.settle();
  assert.deepEqual([number(), p.histories()], ['1', 1], 'and is there for the next choice');
  // Staff are given the games that only they see as well.
  p.c.run("AUTH.user = { role: 'moderator', battletag: 'M#1' }"), p.open('pages.stats()'), await p.settle();
  assert.equal(p.asked.at(-1), '/v1/statistics?pool=ladder&games=all');
});

test('after its own correction the page counts the games themselves', async () => {
  const p = await statsClient();
  p.c.run('SF.mmin = ""; MS.exact = true'), p.open('pages.stats()'), await p.settle();
  assert.deepEqual([p.asked, p.histories()], [[], 1]);
  await p.come(0, games);
  assert.match(p.find('sb').innerHTML, /id="rt"/);
});

test('the top card of the lab statistics keeps its places too', async () => {
  const p = await statsClient();
  p.open('labStats()'), p.open('labStats()');
  const top = p.app.innerHTML;
  assert.equal(top.match(/class="tocome"/g).length, 5, 'a place for each of the five numbers');
  assert.match(top, /id="labpc0"[^>]* disabled>/);
  assert.match(top, /<div id="labmmr"><div class="chartsoon"><div class="chart"><svg viewBox="0 0 720 130"/);
  assert.match(p.find('labf').innerHTML, /data-src="w3c"[\s\S]*<select id="labver"[^>]* disabled>/);
  // The slider with its bounds is the same markup, switched on.
  const off = p.c.run('labRange()'), on = p.c.run('labRange([1000, 1900])');
  assert.equal(frame(off).replace(/ disabled/g, ''), frame(on).replace(/ · MMR 1000–1900/, '').replace(/value="1[09]00"/g, 'value=""'));
  const places = ['labf', 'labkpi', 'labpc', 'labmmr'];
  for (const id of places) assert.notEqual(p.find(id).innerHTML, '', id);
  await p.fail(0);
  for (const id of places) assert.equal(p.find(id).innerHTML, '', id);
  assert.match(p.find('labsb').innerHTML, /empty err/);
  await p.come(1, games.map((g) => ({ ...g, hasStats: true, dur: 3e6, players: g.players.map((x) => ({ ...x, race: 'hfoo', rerolls: 0, w3c: [1500, 5] })) })));
  assert.match(p.find('labver').innerHTML, /<option value="1\.59c">/);
  assert.equal(p.find('labver').disabled, false);
  assert.equal(p.find('labkpi').innerHTML.match(/<div><b>[^<]+<\/b><span>/g).length, 5);
  assert.doesNotMatch(p.find('labkpi').innerHTML, /tocome/);
});

// A change of language draws the page anew and puts back what the visitor has typed. While the games are on their way the
// version is switched off and says "…": put back over the filled list, it left the field empty.
test('a change of language puts back what was typed, and nothing of a field that is switched off', async () => {
  const field = (id, value, disabled = false) => ({ id, name: '', value, disabled, type: id === 'sver' ? 'select-one' : 'number', told: 0, dispatchEvent() { this.told++; } });
  const waiting = [field('sver', '…', true), field('smmin', '1400'), field('smmax', '')], filled = [field('sver', '1.59c'), field('smmin', ''), field('smmax', '')];
  let shown = waiting;
  const page = await modules(['00-core-01.js', '39-design2-02.js'], {
    window: { I18N: { en: {}, ru: {}, de: {} }, matchMedia: () => ({ addEventListener() {} }), scrollTo() {} }, navigator: { languages: ['de-DE'] },
    localStorage: { getItem: () => null, setItem() {} }, Event: class { },
    app: { style: {}, offsetHeight: 10, querySelectorAll: (q) => q === 'form' ? [] : shown, querySelector: () => null, contains: (el) => shown.includes(el) },
    document: { documentElement: { classList: { add() {}, remove() {} } }, getElementById: (id) => shown.find((el) => el.id === id) ?? null },
    location: { pathname: '/stats' }, scrollX: 0, scrollY: 0, startAnswers: { give() {} }, holdPage() {}, shell() {}, route: Object.assign(async () => { shown = filled; }, {}) });
  await page.run("langSet('de', true)");
  assert.deepEqual(filled.map((el) => el.value), ['1.59c', '1400', '']);
  assert.deepEqual(filled.map((el) => el.told), [0, 1, 0], 'and the page is told of what was put back alone');
});

test('an emptied place closes', async () => {
  const css = await fs.readFile(new URL('../web/styles/integration.css', import.meta.url), 'utf8');
  assert.match(css, /:is\(#sact, #sper\):empty \{ display: none; \}/);
  assert.match(css, /\.labtop > :is\(#labkpi, #labpc, #labmmr\):empty, \.labtop:has\(> #labmmr:empty\) > \.labmmh \{ display: none; \}/);
});
