import test from 'node:test';
import assert from 'node:assert/strict';
import { plain, routed, settle } from './web-client-helpers.js';

// The ladder's column with the races a player picks most. The page read the whole match history for it, 55 days and
// 3.7 MB of 4.8, and the season's table, the one shown first, never got them. The server counts them now
// (src/favourite-races.js): the page asks for that one answer and puts it in the places kept in both tables.

const who = ['Alice#1234', 'Bob#2345', 'Carl#3456', 'Dave#4567'];
const rated = who.map((battletag, i) => ({ rank: i + 1, battletag, wins: 9, losses: 3, games: 12, mmr: 1700 - i, provisional: false, country_code: null, battle_net_region: 'eu', winrate: 75 }));
const season = { players: who.map((tag, i) => ({ tag, pts: 1700 - i, games: 12, wins: 9, losses: 3 })), matches: 40, computedAt: 1, policy: { start: 1500, minGames: 3, tzOffsetHours: 0 } };
// Alice has played three races, Bob one, Carl has no game with statistics; what the staff see of Alice is another.
const counted = { updated_at: '2026-12-25T00:00:00.000Z', visitors: { 'alice#1234': [['A19I', 9, 4], ['A19K', 7, 7], ['A197', 7, 1]], 'bob#2345': [['A197', 120, 60]], 'dave#4567': [['A19I', 2, 0], ['A197', 1, 1]] },
  staff: { 'alice#1234': [['A197', 11, 5], ['A19I', 9, 4], ['A19K', 7, 7]] } };

// The ladder as a visitor opens it. The answer about the races waits in `races` until the test sends it, and with `late`
// so do the tables' own data in `rows`.
async function ladder({ user = null, late = false } = {}) {
  const asked = [], races = [], rows = {}, reply = (status, body) => ({ ok: status === 200, status, json: async () => structuredClone(body) });
  const site = await routed(async url => {
    const { pathname } = new URL(url, 'https://w3battle.net');
    asked.push(pathname);
    if (pathname === '/v1/favourite-races') return new Promise(ok => races.push((status, body) => (ok(reply(status, body)), settle())));
    if (late && ['/v1/leaderboard', '/season/standings'].includes(pathname)) await new Promise(ok => (rows[pathname] ||= []).push(ok));
    if (pathname === '/v1/leaderboard') return reply(200, { players: rated, pagination: { total_pages: 1 } });
    if (pathname === '/season/standings') return reply(200, season);
    return reply(503, { error: 'unavailable' });
  });
  const { c, app, dom } = site;
  c.run(`var histories = 0; loadMatches = () => { histories++; return new Promise(() => {}); };`), c.context.signIn = as => c.run(`AUTH.user = ${JSON.stringify(as)};`), c.context.signIn(user);
  for (const name of ['#lq', '#lr', '#ll']) dom.one(name).value = '';
  // The cells of the tables as they stand in what the page has written; one is replaced where it stands, as a browser does it.
  const tables = { season: dom.one('.sbody-ladder'), all: dom.one('#lt') }, CELL = /<span class="fav" data-fav="([^"]*)">.*?(?=<\/td>)/gs;
  c.context.document.querySelectorAll = selector => selector !== '.fav[data-fav]' ? dom.all(selector) : Object.values(tables).flatMap(table =>
    [...table.innerHTML.matchAll(CELL)].map(([text, tag]) => ({ dataset: { fav: tag }, set outerHTML(html) { table.innerHTML = table.innerHTML.replace(text, () => html); } })));
  const shown = table => Object.fromEntries([...tables[table].innerHTML.matchAll(CELL)].map(([text, tag]) => [tag, {
    races: [...text.matchAll(/class="fv" title="([^"]*)">.*?<b class="num">(\d+)<\/b>/gs)].map(m => [m[1], +m[2]]), waiting: text.split('<i></i>').length - 1, dash: text.includes('>—<') }]));
  return { ...site, tables, races, shown, rowsCome: path => (rows[path].splice(0).forEach(ok => ok()), settle()), asked: path => asked.filter(x => x === path).length, histories: () => c.run('histories'), days: () => asked.filter(x => x.startsWith('/exports/')).length };
}
const numbers = cells => Object.fromEntries(Object.entries(cells).map(([tag, cell]) => [tag, cell.races.map(race => race[1])]));

test('the ladder shows the races from the server\'s count in both tables and never reads the match history', async () => {
  const page = await ladder();
  page.open('/ladder'), await settle();
  for (const table of ['season', 'all']) assert.deepEqual(Object.values(page.shown(table)).map(cell => [cell.waiting, cell.races.length, cell.dash]), who.map(() => [3, 0, false]), `${table}: three places are kept for each player`);
  // Whatever stands around the cells stays the very same text: nothing else is drawn when the answer comes.
  const around = () => Object.values(page.tables).map(table => table.innerHTML.replace(/<span class="fav".*?(?=<\/td>)/gs, '')), before = around();
  await page.races[0](200, counted);
  for (const table of ['season', 'all']) {
    const cells = page.shown(table);
    assert.deepEqual(numbers(cells), { [who[0]]: [9, 7, 7], [who[1]]: [120], [who[2]]: [], [who[3]]: [2, 1] }, table);
    assert.deepEqual(who.map(tag => cells[tag].waiting), [0, 0, 0, 0]);
    assert.deepEqual(who.map(tag => cells[tag].dash), [false, false, true, false], 'a dash for whoever has no game with statistics');
    assert.match(cells[who[1]].races[0][0], /^Orc: 120 .*60/, 'the title says the race, the games and the wins');
    const sheets = [...page.tables[table].innerHTML.matchAll(/class="ic[^>]*style="([^"]*)"/g)].map(icon => icon[1].match(/url\(([^)]*)\)/)?.[1]);
    assert.deepEqual(sheets, Array(6).fill('/assets/races/icons-v1.webp'), 'no icon out of the sheet of them all, which weighs more than the rest of the page');
  }
  assert.deepEqual(around(), before);
  assert.equal(page.histories() + page.days(), 0, 'the history is not asked for');
});

test('the count is asked for after the rows of the table shown first, and not on a page left before that', async () => {
  const open = async tab => { const page = await ladder({ late: true }); page.c.run(`LTAB = '${tab}'`), page.open('/ladder'), await settle(); return page; };
  const season = await open('season');
  await season.rowsCome('/v1/leaderboard');
  assert.equal(season.asked('/v1/favourite-races'), 0, 'the season\'s own data goes before it');
  await season.rowsCome('/season/standings');
  assert.equal(season.asked('/v1/favourite-races'), 1);
  for (const table of ['season', 'all']) assert.deepEqual(who.map(tag => season.shown(table)[tag].waiting), [3, 3, 3, 3], table);
  const all = await open('all');
  assert.equal(all.asked('/v1/favourite-races'), 0);
  await all.rowsCome('/v1/leaderboard');
  assert.equal(all.asked('/v1/favourite-races'), 1);
  const left = await open('season');
  left.c.run('route.current = "home"'), await left.rowsCome('/v1/leaderboard'), await left.rowsCome('/season/standings');
  assert.equal(left.asked('/v1/favourite-races'), 0);
});

test('a table drawn after the answer has the races at once, and the two drawings of an opening site share one request', async () => {
  const page = await ladder();
  page.open('/ladder'), page.open('/ladder'), await settle();
  assert.equal(page.asked('/v1/favourite-races'), 1);
  await page.races[0](200, counted);
  page.tables.season.innerHTML = page.tables.all.innerHTML = '';
  page.open('/ladder'), await settle();
  for (const table of ['season', 'all']) assert.deepEqual(numbers(page.shown(table))[who[0]], [9, 7, 7], table);
  assert.equal(page.asked('/v1/favourite-races'), 1, 'the answer is kept for a minute');
});

test('the staff see their own three races as soon as the site knows them', async () => {
  const page = await ladder(), moderator = { role: 'moderator', battletag: 'Mod#1111' };
  page.open('/ladder'), await settle(), await page.races[0](200, counted);
  assert.deepEqual(numbers(page.shown('season'))[who[0]], [9, 7, 7]);
  page.c.context.signIn(moderator), page.open('/ladder'), await settle();
  for (const table of ['season', 'all']) assert.deepEqual(numbers(page.shown(table)), { [who[0]]: [11, 9, 7], [who[1]]: [120], [who[2]]: [], [who[3]]: [2, 1] }, table);
});

test('where the count does not come, the cells say so and the next opening asks again', async () => {
  const page = await ladder();
  page.open('/ladder'), await settle();
  await page.races[0](503, { error: 'not_counted_yet' });
  for (const table of ['season', 'all']) assert.deepEqual(Object.values(page.shown(table)).map(cell => [cell.waiting, cell.races.length, cell.dash]), who.map(() => [0, 0, true]), table);
  page.open('/ladder'), await settle();
  assert.deepEqual(who.map(tag => page.shown('season')[tag].waiting), [3, 3, 3, 3]);
  await page.races[1](200, counted);
  assert.deepEqual(numbers(page.shown('season'))[who[1]], [120]);
  assert.equal(page.histories(), 0);
});

test('a count under ten minutes old is shown at once and a newer one put in its place', async () => {
  const page = await ladder();
  page.open('/ladder'), await settle(), await page.races[0](200, counted);
  page.c.run('RACES.at = Date.now() - 5 * 60000;'), page.open('/ladder'), await settle();
  assert.deepEqual(numbers(page.shown('season'))[who[1]], [120], 'the one held');
  const later = structuredClone(counted);
  later.visitors['bob#2345'] = [['A197', 121, 61]];
  await page.races[1](200, later);
  for (const table of ['season', 'all']) assert.deepEqual(numbers(page.shown(table))[who[1]], [121], table);
  assert.deepEqual(plain(page.c.get('RACES.held')), later);
});
