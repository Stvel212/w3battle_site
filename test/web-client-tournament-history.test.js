import test from 'node:test';
import assert from 'node:assert/strict';
import { routed, settle } from './web-client-helpers.js';

// The list of the tournaments and a tournament's page waited for the whole match history, 3.7 MB, and showed nothing until
// its last day was here. The list needs none of it. A tournament needs it only for the names of some games: the page is
// shown at once, a link to a bot lobby is whole from the start, and the other names are put right when the history comes.

const player = (bt, place) => ({ bt, seed: 1, sel: true, at: 1, place });
const lobby = (id, game, matchId) => ({ id, group: null, done: !!game, bye: false, players: [player('Alice#1234', 1), player('Bob#2345', 2)], game, matchId });
const cup = (more = {}) => ({ id: 5, revision: 3, title: 'The winter cup', status: 'running', mode: 'standard', format: 'custom', size: 16, count: 2, selected: 2, lobbySize: 4, advance: 1, points: [3, 2, 1, 0], totalRounds: 1,
  progress: { done: 0, total: 5 }, prizes: [], sponsors: [], players: [], plan: [{ lobbies: 1, players: 4, stage: 'se' }], draw: [], standings: [], groups: [], rounds: [], subs: [], bench: [], field: [], log: [], desc: '', rules: '', me: null, ...more });
const game = (id, source, number) => ({ id, source, game_number: number, game_name: null, status: 'validated', created_at: '2026-12-24 17:00:00',
  players: [0, 1, 2, 3].map(slot => ({ slot, battletag: `P${slot}#1234`, result: null })) });

// A visitor whose match history is on its way until the test sends it.
async function visitor(tournament) {
  const site = await routed(async url => {
    const { pathname } = new URL(url, 'https://w3battle.net');
    const body = pathname === '/tournaments/list' ? { tournaments: [tournament] } : pathname === '/tournaments/get' ? tournament : null;
    return { ok: !!body, status: body ? 200 : 503, json: async () => structuredClone(body ?? { error: 'unavailable' }) };
  });
  const { c, app, dom } = site, histories = [];
  c.context.history_ = () => new Promise((ok, no) => histories.push({ async come(games) { c.context.games_ = games; ok(c.run('MS.done = true, MS.list = games_.map(normFull)')), await settle(); }, async fail() { no(new Error('match_data_unavailable')), await settle(); } }));
  c.run('MS.list = null, MS.done = false; loadMatches = () => history_(); loadLadder = async () => [];');
  // The names on the page that wait for the history; one is replaced where it stands, as a browser does it.
  const body = dom.one('#tbody'), NAME = /<(a|span) class="(tgame|fgame)" data-game="([^"]*)"(?: data-id="([^"]*)")?[^>]*>(.*?)<\/\1>/gs;
  app.querySelectorAll = selector => selector !== '[data-game]' ? dom.all(selector) : [...body.innerHTML.matchAll(NAME)].map(([html, , kind, game, id, inner]) => ({
    dataset: { game, id }, classList: { contains: name => name === kind }, textContent: inner.replace(/<[^>]*>/g, ''), set outerHTML(next) { body.innerHTML = body.innerHTML.replace(html, () => next); } }));
  const open = async path => { site.open(path), await settle(); };
  const names = () => [...body.innerHTML.matchAll(/<(a|span)( [^>]*)?class="[tf]game"([^>]*)>(.*?)<\/\1>/gs)].map(([, tag, before, after, inner]) =>
    [tag === 'a' ? (before + after).match(/href="([^"]*)"/)[1] : null, inner.includes('tocome') ? 'soon' : inner.replace(/<[^>]*>/g, '')]);
  return { ...site, body, open, names, histories, link: id => c.get('href')('match', id) };
}

test('the list of the tournaments is shown as soon as its own answer is here', async () => {
  const page = await visitor(cup());
  await page.open('/tournaments');
  assert.match(page.dom.one('#tlist').innerHTML, /The winter cup/);
  assert.equal(page.histories.length, 0, 'it does not ask for the match history');
});

const linked = cup({ rounds: [{ stage: 'se', lobbies: [lobby(1, '#293', 'bot-293'), lobby(2, 'g00000000000000c', 'g00000000000000c'), lobby(3, '', null), lobby(4, '#77', null)] }] });

test('a tournament is shown without the history: a lobby has its link at once, the other names come where they stand', async () => {
  const page = await visitor(linked);
  await page.open('/tournament/5/bracket');
  assert.deepEqual(page.names(), [[page.link('bot-293'), '#293'], [page.link('g00000000000000c'), 'soon'], [null, '#77']]);
  // A form opened meanwhile stands in the same place: nothing but the names is written.
  page.body.innerHTML += '<form>typed in meanwhile</form>';
  await page.histories[0].come([game('bot-77', undefined, 77), game('g00000000000000c', 'custom', 12)]);
  assert.deepEqual(page.names(), [[page.link('bot-293'), '#293'], [page.link('g00000000000000c'), 'Custom #12'], [page.link('bot-77'), '#77']]);
  assert.match(page.body.innerHTML, /<form>typed in meanwhile<\/form>$/);
  assert.doesNotMatch(page.body.innerHTML, /data-game|tocome/);
});

test('where the history does not come, the names stay as the server knows them', async () => {
  const page = await visitor(linked);
  await page.open('/tournament/5/bracket'), await page.histories[0].fail();
  assert.deepEqual(page.names(), [[page.link('bot-293'), '#293'], [page.link('g00000000000000c'), 'g00000000000000c'], [null, '#77']]);
  assert.doesNotMatch(page.body.innerHTML, /data-game|tocome/);
});

test('a bracket drawn anew by its Edit button asks again for the names that did not come', async () => {
  const me = { battletag: 'Alice#1234', canManage: true }, match = { id: 1, teams: [0], reps: ['Alice#1234'], places: null, winner: null, done: true, game: 'g00000000000000c', matchId: 'g00000000000000c' };
  const teams = cup({ me, mode: 'team', team: { now: 1, count: 1, teamGames: 1, repLimit: 1, capIdx: -1, myTeam: null, pool: [], standings: [], teams: [{ name: 'One', captain: 'Alice#1234', members: ['Alice#1234'], rolls: [] }], sched: [{ n: 1, matches: [match] }], draft: null } });
  for (const tournament of [{ ...linked, format: 'se', me, rounds: [{ stage: 'se', lobbies: [linked.rounds[0].lobbies[1]] }] }, teams]) {
    const page = await visitor(tournament), name = text => [[page.link('g00000000000000c'), text]];
    await page.open('/tournament/5/bracket'), await page.histories[0].fail();
    assert.deepEqual(page.names(), name('g00000000000000c'));
    page.dom.one('[data-tbedit]').onclick(), await settle();
    assert.deepEqual(page.names(), name('soon'));
    await page.histories[1].come([game('g00000000000000c', 'custom', 12)]);
    assert.deepEqual(page.names(), name('Custom #12'));
  }
});

test('a game named in the text of a tournament becomes a link when the history is here', async () => {
  const page = await visitor(cup({ desc: 'See game #12.', rules: 'As in W3C #12, <b> not in #999' }));
  await page.open('/tournament/5');
  assert.deepEqual(page.names(), [[null, '#12'], [null, 'W3C #12'], [null, '#999']]);
  await page.histories[0].come([game('bot-12', undefined, 12), game('g00000000000000d', 'w3c', 12)]);
  assert.deepEqual(page.names(), [[page.link('bot-12'), '#12'], [page.link('g00000000000000d'), 'W3C #12']]);
  assert.match(page.body.innerHTML, /&lt;b&gt; not in #999</, 'a number that is no game stays the text it was');
  // A text of the forum, whose page waits for the history itself, has only whole links.
  page.c.run('MS.list = null, MS.done = false;');
  assert.equal(page.c.get('bb')('See game #12.'), 'See game #12.');
});

test('a tournament that names no such game does not ask for the history', async () => {
  const page = await visitor(cup({ desc: 'No games yet', rounds: [{ stage: 'se', lobbies: [lobby(1, '#293', 'bot-293'), lobby(2, '', null)] }] }));
  for (const tab of ['info', 'bracket', 'table', 'subs', 'log']) await page.open('/tournament/5/' + tab), assert.notEqual(page.body.innerHTML, '', tab);
  assert.equal(page.histories.length, 0);
});
