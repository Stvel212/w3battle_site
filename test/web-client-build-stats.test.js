import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { client, settle } from './web-client-helpers.js';
import { smallDocument } from './small-dom.js';

// A build's numbers are counted over the whole match history, which takes seconds to come. They were put above the guide
// and the stages then and pushed them 300 px down, the card's line grew on every card of the list. The block and the line
// have their places from the first frame now and one height in every case (docs/performance.md, section 1).

const RACE = 'A197', [ONE, TWO] = ['BON1', 'BON2'], HOUR = 3600e3;
// A game in which the first player took the build's bonuses; `arch`: of the archive, without a page of its own.
const game = (i, more = {}) => ({ id: 'g' + i, src: 'bot', status: 'validated', ver: '1.59a fix5', hasStats: true, t: Date.now() - i * HOUR,
  players: [1, 2, 3, 4].map(place => ({ slot: place - 1, tag: `Player${i}${'abcd'[place - 1]}#1`, place: i % 2 ? place : 5 - place, race: RACE, bonus: place === 1 ? [ONE, TWO] : ['OTHER'], aura: null, ult: null })), ...more });
const games = (count, more) => Array.from({ length: count }, (_, i) => game(i, more));
const build = { id: 2, race: RACE, version: '1.59a fix5', title: 'The build', by: 'Alice#1234', updated: 1, bonuses: [ONE, TWO], stages: [{ until: 20, note: 'First', items: [] }], variants: [], matchups: [], note: 'The guide', useful: 0 };

// The site at an address, its data at hand but the history, whose answers wait in `history`, one for each drawing.
async function open(path, { builds = [build], flags = async () => ({ players: [] }) } = {}) {
  const page = smallDocument('<div id="app"></div><div id="nav"></div>'), history = [], asked = [], timers = [];
  page.documentElement.dataset.designDefault = 'classic';
  const place = new URL('https://w3battle.net' + path);
  const c = await client({ document: page, location: place, setTimeout: (done, ms) => (ms ? timers.push([ms, done]) : setImmediate(done), 0), fetcher: async url => {
    const at = new URL(url, place);
    asked.push(at.pathname);
    const body = at.pathname === '/racebuilds/get' ? { build: builds.find(b => b.id === +at.searchParams.get('id')) } : at.pathname === '/racebuilds/list' ? { builds, more: false } : at.pathname === '/community/players' ? await flags(at.searchParams.getAll('tag')) : null;
    return { ok: !!body, status: body ? 200 : 503, headers: new Headers(), json: async () => structuredClone(body) };
  } });
  c.context.nextGames = () => new Promise((come, fail) => history.push({ come, fail })), c.context.archive = [];
  c.run(`route = Object.assign(() => {}, { current: 'builds', generation: 1 }); loadMatches = nextGames; labArchive = async () => archive; tlVersions = async () => ['1.59a fix5'];
    bdCatalog = async () => ({ bonus: code => ({ name: { ${ONE}: 'Gold', ${TWO}: 'Lumber' }[code], tip: '', ico: () => '' }) });`);
  const [, , id] = place.pathname.split('/'), draw = async () => { c.run(`route.generation++; pages.builds(${id ? `'${id}'` : ''})`); await settle(); };
  await draw();
  return { c, page, asked, timers, draw, one: selector => page.querySelector(selector), all: selector => page.querySelectorAll(selector), history,
    come: async (list, i = 0) => { history.splice(i).forEach(({ come }) => come(list)); await settle(); }, fail: async () => { history.splice(0).forEach(({ fail }) => fail(new Error('no answer'))); await settle(); } };
}
// What of the block takes up room: everything but the layer that stands over the room of the games, without the words.
const frame = html => {
  const copy = smallDocument(html);
  copy.querySelector('.bdlast').children.forEach(el => el.classList.contains('bdroom') || el.remove());
  return copy.body.innerHTML.replace(/<i class="tocome".*?<\/i><\/i>/g, '').replace(/ aria-hidden="true"| class="lpe\w\w"| class=""| few/g, '').replace(/>[^<]+</g, '><');
};
const CASES = { 'no games': [], 'three games': games(3), 'nineteen games': games(19), 'many games': games(140), 'games of the archive alone': [[], games(40, { arch: true })], 'a history that did not come': null };

for (const [name, given] of Object.entries(CASES)) test(`the build's block has one height from the first frame on: ${name}`, async () => {
  const site = await open('/builds/2'), box = site.one('#bdstats'), waiting = box.innerHTML, below = site.one('.bdnotep'), stages = site.one('#bdline').innerHTML;
  assert.match(waiting, /tocome/);
  assert.match(waiting, /Gold \+ Lumber/, 'what is known at once is told at once');
  const [own, archive = []] = given?.length === 2 && Array.isArray(given[0]) ? given : [given];
  site.c.context.archive = archive;
  given ? await site.come(own) : await site.fail();
  const filled = site.one('#bdstats').innerHTML;
  assert.notEqual(filled, waiting);
  assert.equal(frame(filled), frame(waiting));
  assert.doesNotMatch(frame(filled), /tocome/);
  // The one label with numbers in it stands over the same words with the widest numbers, or it would take one line for some and two for others.
  const label = html => smallDocument(html).querySelector('.bdvs').children, [widest, shown] = label(filled);
  assert.equal(widest.outerHTML, label(waiting)[0].outerHTML);
  assert.match(widest.textContent, /88.8% in 88,888 games/);
  assert.equal(widest.getAttribute('aria-hidden'), 'true');
  assert.doesNotMatch(shown.textContent, /88,888/);
  // The guide and the stages are the same elements, and nothing was put between.
  assert.ok(site.one('.bdnotep') === below);
  assert.equal(site.one('#bdline').innerHTML, stages);
  // What was found stands over the room kept for it, and that room is seen no more.
  const [room, found] = site.one('.bdlast').children, few = own?.length > 0 && own.length < 20, rows = found.querySelectorAll('.bdstg li').length;
  assert.equal(room.getAttribute('aria-hidden'), 'true');
  assert.equal(room.querySelectorAll('li').length, 6);
  assert.equal(rows, !own || !own.length ? 0 : few ? Math.min(own.length, 4) : 6);
  const words = key => site.c.get('t')(key, { n: 20 }), numbers = site.all('.bdkv b').map(el => el.textContent);
  assert.equal(found.textContent.includes(words('bd.st.few')), few);
  if (!own) assert.ok(found.textContent.includes(words('common.error')) && numbers.every(text => text === '—'));
  else if (archive.length) assert.ok(found.textContent.includes(words('lab.archiveNote')) && numbers[0] === '40');
  else assert.ok(found.textContent.includes(words('bd.st.none')) === !own.length && numbers[0] === String(own.length));
});

test('the layer over the room cannot make the block taller, nor can a long name', async () => {
  const css = (await fs.readFile(new URL('../web/styles/style-14.css', import.meta.url), 'utf8')).replace(/\/\*.*?\*\//g, '');
  const rule = selector => css.split('}').map(part => part.split('{')).find(([name]) => name.trim() === selector)?.[1] ?? '';
  assert.match(rule('.bdlast'), /position: relative/);
  assert.match(rule('.bdroom + div'), /position: absolute; inset: 0/);
  assert.match(rule('.bdroom:not(:only-child)'), /visibility: hidden/);
  assert.match(rule('.bdvs > *'), /grid-area: 1 \/ 1/);
  assert.match(rule('.bdvs > [aria-hidden]'), /visibility: hidden/);
  assert.match(rule('.bdstg li'), /white-space: nowrap/);
  assert.match(rule('.bdstg li > .player-label'), /min-width: 0/);
  assert.match(rule('.bdcst'), /white-space:nowrap/);
  assert.match(rule('.bdcst:empty::before'), /content:/, 'an empty line is as high as a full one');
});

test('the names come with their flags, or without them when those are late', async () => {
  let answer;
  const site = await open('/builds/2', { flags: tags => new Promise(ok => { answer = () => ok({ players: tags.map(battletag => ({ battletag, country_code: 'PL' })) }); }) });
  await site.come(games(30));
  assert.match(site.one('#bdstats').innerHTML, /tocome/, 'the flags are waited for');
  answer(), await settle();
  assert.equal(site.all('.bdstg .cflag').length, 6);
  assert.equal(site.asked.filter(path => path === '/community/players').length, 1);
  const late = await open('/builds/2', { flags: () => new Promise(() => {}) });
  await late.come(games(30));
  const [, enough] = late.timers.find(([ms]) => ms === 800);
  enough(), await settle();
  assert.equal(late.all('.bdstg .player-label').length, 6);
});

test('the numbers go into the drawing that stands, not into the one before it', async () => {
  const site = await open('/builds/2'), first = site.one('#bdstats');
  await site.draw();
  const second = site.one('#bdstats');
  assert.ok(second !== first);
  site.history[0].come(games(30)), await settle();
  assert.match(second.innerHTML, /tocome/);
  site.history[1].come(games(30)), await settle();
  assert.doesNotMatch(site.one('#bdstats').innerHTML.replace(/<div class="bdroom".*?<\/ul><\/div>/s, ''), /tocome/);
});

test('a build without bonuses has no block, and no line on its card', async () => {
  const none = { ...build, id: 3, bonuses: [] };
  assert.equal((await open('/builds/3', { builds: [none] })).one('#bdstats'), null);
  const list = await open('/builds', { builds: [build, none] });
  assert.ok(list.one('[data-bid="2"] .bdcst') && !list.one('[data-bid="3"] .bdcst'));
});

test('a card has its line of numbers from the start, and keeps it when there are none', async () => {
  for (const [given, words] of [[games(30), /^50% won in 30 games [+−]?[\d.]+$/], [games(3), /^33.3% won in 3 games/], [[], /^$/], [null, /^$/]]) {
    const site = await open('/builds'), card = site.one('.bdcard'), line = site.one('.bdcst'), rest = () => card.children.filter(el => el !== line).map(el => el.outerHTML).join('');
    assert.match(line.innerHTML, /tocome/);
    const before = rest();
    given ? await site.come(given) : await site.fail();
    assert.ok(site.one('.bdcst') === line && card.children.at(-1) === line);
    assert.equal(rest(), before);
    assert.match(line.textContent, words);
    assert.equal(line.classList.contains('few'), given?.length === 3);
  }
});
