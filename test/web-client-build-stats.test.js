import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { countBuild } from '../web/build-numbers.js';
import { client, settle } from './web-client-helpers.js';
import { smallDocument } from './small-dom.js';

// A build's numbers come with the build, counted by the server (src/build-numbers.js, test/build-numbers.test.js). The page
// counted them itself over the whole match history and put them above the guide seconds later, which pushed it 300 px down.
// The block and the line of a card have one height in every case, and the places of what still comes later: the names with
// their flags, and the numbers of a map version whose games are in the archive alone (docs/performance.md, section 1).

const RACE = 'A197', [ONE, TWO] = ['BON1', 'BON2'], HOUR = 3600e3;
// A game in which the first player took the build's bonuses; `arch`: of the archive, without a page of its own.
const game = (i, more = {}) => ({ id: 'g' + i, src: 'bot', status: 'validated', ver: '1.59a fix5', hasStats: true, t: Date.now() - i * HOUR,
  players: [1, 2, 3, 4].map(place => ({ slot: place - 1, tag: `Player${i}${'abcd'[place - 1]}#1`, place: i % 2 ? place : 5 - place, race: RACE, bonus: place === 1 ? [ONE, TWO] : ['OTHER'], aura: null, ult: null })), ...more });
const games = (count, more) => Array.from({ length: count }, (_, i) => game(i, more));
// The server's answer for so many games.
const numbers = count => { const { took, race, rows } = countBuild(games(count), build); return { took, race, latest: rows.slice(0, 6).map(({ m, p }) => [m.id, new Date(m.t).toISOString(), '1.59a', p.place, p.tag]) }; };
const build = { id: 2, race: RACE, version: '1.59a fix5', title: 'The build', by: 'Alice#1234', updated: 1, bonuses: [ONE, TWO], stages: [{ until: 20, note: 'First', items: [] }], variants: [], matchups: [], note: 'The guide', useful: 0 };

// The site at an address with builds of these numbers. `catalogue`: when the names of the bonuses are there, `archive`:
// the games of the W3Champions archive.
async function open(path, given, { flags = async () => ({ players: [] }), catalogue = async () => {}, archive = async () => [] } = {}) {
  const page = smallDocument('<div id="app"></div><div id="nav"></div>'), asked = [], timers = [];
  const builds = [given].flat().map((x, i) => x && 'id' in x ? x : { ...build, id: 2 + i, numbers: x });
  page.documentElement.dataset.designDefault = 'classic';
  const place = new URL('https://w3battle.net' + path);
  const c = await client({ document: page, location: place, setTimeout: (done, ms) => (ms ? timers.push([ms, done]) : setImmediate(done), 0), fetcher: async url => {
    const at = new URL(url, place);
    asked.push(at.pathname);
    const body = at.pathname === '/racebuilds/get' ? { build: builds.find(b => b.id === +at.searchParams.get('id')) } : at.pathname === '/racebuilds/list' ? { builds, more: false } : at.pathname === '/community/players' ? await flags(at.searchParams.getAll('tag')) : null;
    return { ok: !!body, status: body ? 200 : 503, headers: new Headers(), json: async () => structuredClone(body) };
  } });
  Object.assign(c.context, { catalogue, archive });
  c.run(`route = Object.assign(() => {}, { current: 'builds', generation: 1 }); labArchive = archive; tlVersions = async () => ['1.59a fix5'];
    bdCatalog = async () => { await catalogue(); return { bonus: code => ({ name: { ${ONE}: 'Gold', ${TWO}: 'Lumber' }[code], tip: '', ico: () => '' }) }; };`);
  const [, , id] = place.pathname.split('/'), draw = async () => { c.run(`route.generation++; pages.builds(${id ? `'${id}'` : ''})`); await settle(); };
  await draw();
  return { c, page, asked, timers, draw, one: selector => page.querySelector(selector), all: selector => page.querySelectorAll(selector) };
}
// Something that comes when it is told to.
const later = () => { const x = {}; x.promise = new Promise((come, fail) => Object.assign(x, { come: async value => { come(value), await settle(); }, fail: async () => { fail(new Error('no answer')), await settle(); } })); return x; };
// What of the block takes up room: everything but the layer that stands over the room of the games, without the words.
const frame = html => {
  const copy = smallDocument(html);
  copy.querySelector('.bdlast').children.forEach(el => el.classList.contains('bdroom') || el.remove());
  return copy.body.innerHTML.replace(/<i class="tocome".*?<\/i><\/i>/g, '').replace(/ aria-hidden="true"| class="lpe\w\w"| class=""| few/g, '').replace(/>[^<]+</g, '><');
};
const OLD = { archive: true }, CASES = { 'no games': numbers(0), 'three games': numbers(3), 'nineteen games': numbers(19), 'many games': numbers(140), 'a build not counted yet': null,
  'games of the archive alone': OLD, 'an archive that did not come': OLD };

for (const [name, given] of Object.entries(CASES)) test(`the build's block has one height from the first frame on: ${name}`, async () => {
  const archive = later(), site = await open('/builds/2', given, { archive: () => archive.promise }), box = site.one('#bdstats'), below = site.one('.bdnotep'), stages = site.one('#bdline').innerHTML;
  // The block of a build whose numbers are still on their way: the others are held to its height.
  const waiting = (given === OLD ? site : await open('/builds/2', OLD, { archive: () => new Promise(() => {}) })).one('#bdstats').innerHTML;
  assert.match(waiting, /tocome/);
  assert.match(waiting, /Gold \+ Lumber/, 'what is known at once is told at once');
  // The archive's games have no page of their own and no names.
  const old = games(40, { arch: true });
  if (given === OLD) name.includes('alone') ? await archive.come([...old, ...games(9, { arch: true, ver: '1.58a' })]) : await archive.fail();
  const filled = box.innerHTML, count = given === OLD ? 40 : given?.took[0];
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
  assert.ok(site.one('#bdstats') === box && site.one('.bdnotep') === below);
  assert.equal(site.one('#bdline').innerHTML, stages);
  // What was found stands over the room kept for it, and that room is seen no more.
  const [room, found] = site.one('.bdlast').children, few = count > 0 && count < 20;
  assert.equal(room.getAttribute('aria-hidden'), 'true');
  assert.equal(room.querySelectorAll('li').length, 6);
  assert.equal(found.querySelectorAll('.bdstg li').length, given === OLD || !count ? 0 : few ? Math.min(count, 4) : 6);
  const words = key => site.c.get('t')(key, { n: 20 }), shows = site.all('.bdkv b').map(el => el.textContent), says = key => found.textContent.includes(words(key));
  assert.equal(says('bd.st.few'), few);
  assert.equal(says('bd.st.soon'), given === null);
  assert.equal(says('common.error'), name.includes('did not come'));
  assert.equal(says('bd.st.none'), count === 0);
  assert.equal(says('lab.archiveNote'), name.includes('alone'));
  if (says('bd.st.soon') || says('common.error')) assert.ok(shows.every(text => text === '—'));
  else assert.equal(shows[0], String(count));
  // The match history is not read for it.
  assert.ok(!site.asked.some(path => path.startsWith('/exports/')), site.asked.join());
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

test('the numbers are shown with the build, and the latest games with their flags, or without them when those are late', async () => {
  const flags = later(), catalogue = later(), players = tags => ({ players: tags.map(battletag => ({ battletag, country_code: 'PL' })) });
  let tags;
  const options = { flags: list => { tags = list; return flags.promise; } }, site = await open('/builds/2', numbers(30), options);
  assert.equal(site.one('.bdkv b').textContent, '30');
  assert.equal(site.all('.bdstg .player-label').length, 0);
  assert.equal(site.one('.bdlast').children.length, 1, 'the room of the games alone');
  assert.match(site.one('.bdroom').innerHTML, /tocome/);
  await flags.come(players(tags));
  assert.equal(site.all('.bdstg .cflag').length, 6);
  // Asked for as soon as the build is there: when they come before the names of the bonuses do, all is drawn at once.
  const both = await open('/builds/2', numbers(30), { flags: async list => players(list), catalogue: () => catalogue.promise });
  assert.equal(both.asked.filter(path => path === '/community/players').length, 1);
  assert.equal(both.one('#bdstats'), null);
  let drawn = 0;
  both.c.context.look = () => { drawn++; };
  both.c.run('{ const draw = bdStatsHtml; bdStatsHtml = (...of) => (look(), draw(...of)); }');
  await catalogue.come();
  assert.deepEqual([both.all('.bdstg .cflag').length, drawn], [6, 1]);
  // The page drawn a second time knows them.
  await both.draw();
  assert.deepEqual([both.all('.bdstg .cflag').length, drawn, both.asked.filter(path => path === '/community/players').length], [6, 2, 1]);
  const late = await open('/builds/2', numbers(30), { flags: () => new Promise(() => {}) }), [, enough] = late.timers.find(([ms]) => ms === 800);
  enough(), await settle();
  assert.equal(late.all('.bdstg .player-label').length, 6);
});

test('what comes later goes into the drawing that stands, not into the one before it', async () => {
  const archive = [later(), later()], site = await open('/builds/2', OLD, { archive: () => archive.find(x => !x.asked && (x.asked = true)).promise }), first = site.one('#bdstats');
  await site.draw();
  const second = site.one('#bdstats'), waiting = first.innerHTML;
  assert.ok(second !== first);
  await archive[0].come(games(30, { arch: true }));
  assert.equal(first.innerHTML, waiting);
  assert.equal(second.innerHTML, waiting);
  await archive[1].come(games(30, { arch: true }));
  assert.equal(second.querySelector('.bdkv b').textContent, '30');
});

test('a build without bonuses has no block, and no line on its card', async () => {
  const none = { ...build, id: 3, bonuses: [] };
  assert.equal((await open('/builds/3', none)).one('#bdstats'), null);
  const list = await open('/builds', [numbers(30), none]);
  assert.ok(list.one('[data-bid="2"] .bdcst') && !list.one('[data-bid="3"] .bdcst'));
});

test('a card is drawn with its line of numbers, which keeps its place when there are none', async () => {
  const card = ({ latest, ...rest }) => rest, archive = [later(), later()];
  const site = await open('/builds', [card(numbers(30)), card(numbers(3)), card(numbers(0)), null, OLD, OLD], { archive: () => archive.find(x => !x.asked && (x.asked = true)).promise });
  const cards = site.all('.bdcard'), line = i => cards[i].querySelector('.bdcst'), rest = i => cards[i].children.filter(el => el !== line(i)).map(el => el.outerHTML).join('');
  assert.deepEqual([3, 4, 5, 6, 7, 2].map(String).sort(), cards.map(el => el.getAttribute('data-bid')).sort());
  [/^50% won in 30 games [+−]?[\d.]+$/, /^33.3% won in 3 games/, /^$/, /^$/].forEach((words, i) => assert.match(line(i).textContent, words));
  assert.deepEqual([0, 1, 2, 3].map(i => line(i).classList.contains('few')), [false, true, false, false]);
  assert.ok(line(0).getAttribute('title') && !line(2).getAttribute('title'));
  // Those of an older version: when the archive is there.
  assert.ok([4, 5].every(i => /tocome/.test(line(i).innerHTML)));
  const before = [4, 5].map(rest);
  site.timers.filter(([ms]) => !ms).forEach(([, done]) => done());
  await settle(), await archive[0].come(games(30, { arch: true })), await archive[1].fail();
  assert.match(line(4).textContent, /^50% won in 30 games/);
  assert.equal(line(5).textContent, '');
  assert.deepEqual([4, 5].map(rest), before);
  assert.ok(cards.every((el, i) => el.children.at(-1) === line(i)));
  assert.ok(!site.asked.some(path => path.startsWith('/exports/')), site.asked.join());
});
