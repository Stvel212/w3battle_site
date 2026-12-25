import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { routed, settle } from './web-client-helpers.js';

// The page of one game. It looked for its game in the match history, which is read from the newest day back, and an older
// game was shown after up to four seconds of days the page has nothing of. The game is asked for alone now, by its id
// (loadGame, web/modules/10-data-03.js), and its rating comes later, into the place kept for it.

const who = ['Alice#1234', 'Bob#2345', 'Carl#3456', 'Dave#4567'];
const game = (id, more = {}) => ({ id, game_number: 7, source: 'bot', game_name: 'Survival Chaos #7', map_version: '1.59c', status: 'validated', started_at: '2026-11-20T09:00:00.000Z',
  created_at: '2026-11-20T09:00:00.000Z', finalized_at: '2026-11-20T09:40:00.000Z', replay_url: null, timeline: null, statistics: { status: 'missing' },
  players: who.map((battletag, slot) => ({ slot, battletag, battle_net_region: 'eu', result: slot ? 'LOSS' : 'WIN' })), ...more });
const rated = { status: 'validated', players: who.map((battletag, slot) => ({ slot, battletag, mmr_before: 1500 + slot, mmr_change: slot ? -4 : 12 })) };
const ladder = { players: who.map((battletag, i) => ({ rank: i + 1, battletag, wins: 9, losses: 3, games: 12, mmr: 1700 - 100 * i, provisional: false, country_code: null, battle_net_region: 'eu', winrate: 75 })), pagination: { total_pages: 1 } };
const DAYS = ['2026-12-25', '2026-12-24', '2026-11-20'];

// A page opened by its address. `answers`: what the server has at an address (a function is called; an address without one
// is not found). `hold(address)`: its answer waits until `come(address)`.
async function visit({ answers = {}, hold = () => false, as = null, history = {} } = {}) {
  const asked = [], waiting = new Map(), all = { '/v1/leaderboard': ladder, '/v1/matches/g1': rated, '/exports/daily/match/g1.json': { matches: [game('g1')] },
    '/exports/daily/index.json': { revision: 9, days: DAYS.map(date => ({ date, matches: (history[date] || []).length, url: `https://w3battle.net/exports/daily/${date}.json` })) },
    ...Object.fromEntries(DAYS.map(date => [`/exports/daily/${date}.json`, { date, matches: history[date] || [] }])), ...answers };
  const site = await routed(async url => {
    const { pathname, searchParams } = new URL(url, 'https://w3battle.net');
    asked.push(pathname + (searchParams.has('revision') ? '?revision=' + searchParams.get('revision') : ''));
    if (hold(pathname)) await new Promise(ok => waiting.set(pathname, [...waiting.get(pathname) || [], ok]));
    const body = typeof all[pathname] === 'function' ? all[pathname]() : all[pathname];
    return body ? { ok: true, status: 200, headers: new Headers({ ETag: '"' + pathname + '"' }), json: async () => structuredClone(body) } : { ok: false, status: 404, headers: new Headers(), json: async () => ({ error: 'not_found' }) };
  });
  const { c, app, dom } = site;
  c.run(`AUTH.user = ${JSON.stringify(as)}; idb.get = async () => undefined; idb.set = async () => {};`);
  // The page's own element, found as a browser finds it: by the mark of the game it shows. Its places are four, by player.
  const page = dom.one('.page'), places = {};
  page.querySelectorAll = selector => (places[selector] ||= who.map(() => dom.make()));
  app.querySelector = selector => selector === '.page' ? (page.dataset = { matchPage: / data-match-page="([^"]*)"/.exec(app.innerHTML)?.[1] }, page) : dom.one(selector);
  return { ...site, asked, page, late: name => places[`[data-late="${name}"]`]?.map(el => el.innerHTML), asks: part => asked.filter(x => x.includes(part)),
    come: address => (waiting.get(address)?.splice(0).forEach(ok => ok()), settle()) };
}
const RATING = '/v1/matches/g1', ALONE = '/exports/daily/match/', shows = app => who.every(tag => app.innerHTML.includes(tag.split('#')[0]));
// What is seen of a rating's change: what stands over the widest numbers, which keep its place.
const shown = (v, html) => { const [room, end] = [`<span class="mmrcell"><span aria-hidden="true">${v.c.get('changeText')([8000, 888])}</span><span>`, '</span></span>']; assert.ok(html.startsWith(room) && html.endsWith(end), html); return html.slice(room.length, -end.length); };
// What stands in the places of the late numbers, by player.
const cells = (html, name) => [...html.matchAll(new RegExp(`<span data-late="${name}">(.*?)</span>(?=</div>|<span class="w3cmmr")`, 'g'))].map(m => m[1]);

test('a game is shown as soon as it has come: neither the history nor its rating is waited for', async () => {
  const v = await visit({ hold: path => path === RATING });
  v.open('/match/g1'), await settle();
  assert.ok(shows(v.app));
  assert.deepEqual(v.asks('/exports/'), [ALONE + 'g1.json'], 'that game alone, and no day of the history');
  // Everything but the rating is right at once: the MMR of the four and of their lobby come from the ladder.
  assert.deepEqual(cells(v.app.innerHTML, 'mmr'), [1700, 1600, 1500, 1400].map(mmr => ` · MMR ${mmr}`));
  assert.match(v.app.innerHTML, /id="mlobby">1550</);
  const kept = cells(v.app.innerHTML, 'change');
  assert.equal(kept.length, 4);
  for (const place of kept) assert.match(shown(v, place), /^<span class="num muted"><i class="tocome"/);
  // The numbers are written into those places, and the page around them is not drawn again.
  const before = v.app.innerHTML;
  await v.come(RATING);
  assert.equal(v.app.innerHTML, before);
  assert.deepEqual(v.late('change').map(x => shown(v, x).replace(/<[^>]*>/g, '')), ['1500 → 1512+12', '1501 → 1497−4', '1502 → 1498−4', '1503 → 1499−4']);
  // Drawn once more, as the site does when it opens, the page has them from the start, in the same markup, and asks for nothing.
  v.asked.length = 0;
  v.open('/match/g1'), await settle();
  assert.deepEqual(cells(v.app.innerHTML, 'change'), v.late('change'));
  assert.deepEqual(v.asked, []);
});

test('the place of a rating is as wide as its numbers, whatever they are', async () => {
  const v = await visit(), css = await fs.readFile(new URL('../web/styles/style-3.css', import.meta.url), 'utf8');
  // The bar, the change and the dash of a game that has none stand over the same widest numbers, which nobody sees.
  const change = v.c.get('ratingChange'), player = { slot: 0 }, texts = [undefined, { 0: [1500, 12] }, {}].map(rc => shown(v, change({ status: 'validated' }, player, rc)));
  assert.deepEqual(texts.map(html => html.replace(/<[^>]*>/g, '')), ['1500 → 1520 +20', '1500 → 1512+12', '—']);
  assert.match(css, /\.mmrcell > span \{\s*grid-area: 1 \/ 1;/);
  // The width is what the main font needs for them: the stand-in's numbers are narrower, and the columns moved when it left.
  assert.match(css, /\.mmrcell > \[aria-hidden\] \{\s*visibility: hidden;\s*min-width: 8\.75em;/);
  assert.match(css, /\.rescell > \[data-late\] \{\s*display: contents;/);
  // A game that is not confirmed says so at once: there is no rating to come.
  assert.doesNotMatch(change({ status: 'pending' }, player, null), /tocome|mmrcell/);
});

test('a ladder that is late leaves places for its numbers and does not hold the game', async () => {
  const v = await visit({ hold: path => path === '/v1/leaderboard' });
  let enough;
  v.c.context.setTimeout = (done, ms) => { ms === 800 && (enough = done); return 0; };
  v.open('/match/g1'), await settle();
  assert.match(v.app.innerHTML, /class="loading"/, 'it is waited for a little: with it come the flags of the players');
  enough(), await settle();
  assert.ok(shows(v.app));
  for (const place of cells(v.app.innerHTML, 'mmr')) assert.match(place, /^ · MMR <i class="tocome"/);
  assert.match(v.app.innerHTML, /id="mlobby"><i class="tocome"/);
  await v.come('/v1/leaderboard');
  assert.deepEqual(v.late('mmr'), [1700, 1600, 1500, 1400].map(mmr => ` · MMR ${mmr}`));
  assert.equal(v.dom.one('#mlobby').innerHTML, 1550);
  // A player who is not in the ladder: the place of the number is seen no more, but the column stays as wide as it was.
  const less = await visit({ hold: path => path === '/v1/leaderboard', answers: { '/v1/leaderboard': { ...ladder, players: ladder.players.slice(0, 3) } } });
  less.c.context.setTimeout = (done, ms) => { ms === 800 && (enough = done); return 0; };
  less.open('/match/g1'), await settle(), enough(), await settle();
  const kept = cells(less.app.innerHTML, 'mmr')[3];
  await less.come('/v1/leaderboard');
  assert.equal(less.late('mmr')[3], `<span style="visibility:hidden">${kept}</span>`);
});

test('the flags of players the ladder does not have are there before their names', async () => {
  const flag = code => `/assets/flags-v1/${code}.svg`, less = { ...ladder, players: ladder.players.slice(0, 3) };
  const slow = async () => {
    const v = await visit({ hold: path => path === '/community/players', answers: { '/v1/leaderboard': less, '/community/players': { players: [{ battletag: who[3], country_code: 'PL' }] } } });
    v.c.context.setTimeout = (done, ms) => { v.limits = [...v.limits || [], [ms, done]]; return 0; };
    v.open('/match/g1'), await settle();
    assert.match(v.app.innerHTML, /class="loading"/);
    assert.equal(v.asks('/community/players').length, 1);
    return v;
  };
  const v = await slow();
  await v.come('/community/players');
  assert.ok(shows(v.app) && v.app.innerHTML.includes(flag('pl')));
  // The page drawn once more knows them all.
  v.asked.length = 0, v.open('/match/g1'), await settle();
  assert.ok(shows(v.app) && v.app.innerHTML.includes(flag('pl')));
  assert.deepEqual(v.asked, []);
  // They do not hold the game for long.
  const late = await slow();
  late.limits.find(([ms]) => ms === 500)[1](), await settle();
  assert.ok(shows(late.app) && !late.app.innerHTML.includes(flag('pl')));
  // The ladder comes after the game and has all four: the answer about them alone, asked for meanwhile, is not waited for.
  const known = { ...ladder, players: ladder.players.map(p => ({ ...p, country_code: 'FR' })) };
  const after = await visit({ hold: path => path === '/community/players' || path === '/v1/leaderboard', answers: { '/v1/leaderboard': known } });
  after.c.context.setTimeout = () => 0;
  after.open('/match/g1'), await settle();
  assert.match(after.app.innerHTML, /class="loading"/);
  assert.equal(after.asks('/community/players').length, 1);
  await after.come('/v1/leaderboard');
  assert.ok(shows(after.app) && after.app.innerHTML.split(flag('fr')).length > 4);
});

test('a game that is in memory is shown with nothing asked of the history', async () => {
  const v = await visit({ hold: path => path.startsWith('/exports/') || path === RATING });
  await v.c.get('loadLadder')();
  v.c.context.raw = game('g1'), v.c.run('MS.list = [normFull(raw)]; MS.done = true;');
  v.open('/match/g1');
  // Before the browser draws a frame: no timer, no answer, only what is already here.
  for (let i = 0; i < 40; i++) await null;
  assert.ok(shows(v.app));
  assert.deepEqual(v.asks('/exports/'), []);
});

test('that there is no such game is told only after every day of the history', async () => {
  // The server does not know the game, or is still the one from before it was taught to answer about one.
  const v = await visit({ hold: path => path.endsWith('2026-11-20.json'), history: { '2026-12-25': [game('g2')], '2026-11-20': [game('g3')] } });
  v.open('/match/none'), await settle();
  assert.match(v.app.innerHTML, /class="loading"/, 'one day is still on its way');
  await v.come('/exports/daily/2026-11-20.json');
  assert.ok(v.app.innerHTML.includes(v.c.get('t')('match.notFound')));
  // A game the history has is shown from there.
  v.open('/match/g3'), await settle();
  assert.ok(shows(v.app));
});

test('a void game is shown to the staff alone', async () => {
  const answers = { [ALONE + 'g1.json']: { matches: [game('g1', { status: 'void' })] }, '/admin/annulments': { matches: [{ match_id: 'g1', reason: 'A crash', actor: 'Eve#5678', created_at: 1 }] } };
  const guest = await visit({ answers });
  guest.open('/match/g1'), await settle();
  assert.ok(guest.app.innerHTML.includes(guest.c.get('t')('match.notFound')));
  const staff = await visit({ answers, as: { battletag: who[0], role: 'moderator' }, hold: path => path === '/admin/annulments' });
  staff.open('/match/g1'), await settle();
  assert.match(staff.app.innerHTML, /class="loading"/, 'whether a panel stands above the table is known first');
  await staff.come('/admin/annulments');
  assert.ok(shows(staff.app));
  assert.match(staff.dom.one('#mannul').innerHTML, /A crash/);
  assert.deepEqual(staff.asks('/exports/'), [ALONE + 'g1.json']);
});

test('the staff\'s panel stands above the table from the first frame, and the list that comes later leaves it alone', async () => {
  const v = await visit({ as: { battletag: who[0], role: 'moderator' }, answers: { '/admin/annulments': { matches: [] } }, hold: path => path === '/admin/annulments' });
  v.open('/match/g1'), await settle();
  const panel = v.dom.one('#mannul');
  assert.match(panel.innerHTML, /id="ango"/);
  // The moderator is writing the reason already when the list comes.
  v.dom.one('#ango').onclick();
  assert.match(panel.innerHTML, /id="anreason"/);
  await v.come('/admin/annulments');
  assert.match(panel.innerHTML, /id="anreason"/);
});

test('after a correction the game is asked for as it is now, and shown so', async () => {
  let status = 'validated';
  const v = await visit({ as: { battletag: who[0], role: 'moderator' }, answers: { [ALONE + 'g1.json']: () => ({ matches: [game('g1', { status })] }), '/admin/annulments': { matches: [] } } });
  v.open('/match/g1'), await settle();
  assert.match(v.app.innerHTML, /class="pill ok"/);
  status = 'void', v.asked.length = 0;
  v.c.get('annulRefresh')(), v.c.run('pages.match("g1")');
  assert.ok(shows(v.app), 'the page stays until the answer is here');
  await settle();
  assert.match(v.app.innerHTML, /class="pill bad"/);
  assert.deepEqual(v.asks('/exports/'), [ALONE + 'g1.json?revision=now']);
});
