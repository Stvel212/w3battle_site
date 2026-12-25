import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/worker.js';
import { refreshExports, refreshFacts } from '../src/daily-exports.js';
import { refreshDayCounts } from '../src/day-counts.js';
import { homeFactsCount } from '../src/home-facts.js';
import { raceDay, favouriteRaces, favouriteRacesCount } from '../src/favourite-races.js';
import { client, plain } from './web-client-helpers.js';
import { environment, request } from './helpers.js';

// The first three races of every player as the ladder's page counted them itself until December 2026: by the client's
// own functions, over the games of the days as it keeps, orders and shows them.
function counted(c, days, staff) {
  c.context.documents = days;
  c.run(`{ const games = new Map(); for (const d of documents) dayGames(d.date, null, structuredClone(d), games); setMatches(games, false); }
    AUTH.user = ${staff ? '{role:"moderator",battletag:"M#1"}' : 'null'}; FAV = FAV_OF = null; favRaces(MS.list);`);
  return Object.fromEntries([...c.get('FAV')].map(([tag, races]) => [tag, Object.entries(races)
    .sort((a, b) => b[1].n - a[1].n || b[1].w - a[1].w).slice(0, 3).map(([race, x]) => [race, x.n, x.w])]));
}

test('the races are those the page counted from the same days, in the same order, for visitors and for staff', async () => {
  const c = await client({ structuredClone });
  let seed = 7;
  const pick = n => Math.floor((seed = seed * 48271 % 2147483647) / 2147483647 * n);
  const statuses = ['validated', 'validated', 'pending', 'void', 'untracked', 'disputed'], races = ['A190', 'A191', 'A192', 'A19C', 'A19L', null];
  const day = date => ({ date, matches: Array.from({ length: 500 }, (_, i) => {
    const at = new Date(Date.parse(date + 'T00:00:00Z') + pick(86400) * 1000 + i).toISOString(), winner = pick(4), first = pick(280);
    const statistics = [null, { status: 'missing', players: [{ slot: 0, race: 'A190', place: 1 }] }, ...Array(6).fill(0).map((_, kind) => ({ status: 'reported', winner_slot: [winner, null, pick(4)][kind % 3],
      players: [0, 1, 2, 3].map(slot => ({ slot, race: races[pick(6)], place: kind < 3 ? (slot + winner) % 4 + 1 : null })) }))][pick(8)];
    return { id: date + i, status: statuses[pick(6)], statistics, started_at: pick(5) ? at : null, created_at: at,
      players: [0, 1, 2, 3].map(slot => ({ slot, battletag: (pick(2) ? 'Name#' : 'NAME#') + (first + slot), result: [null, slot === winner ? 'WIN' : 'LOSS', 'WIN'][pick(9) ? 1 : pick(3)] })) };
  }) });
  const days = ['2026-12-03', '2026-12-02', '2026-12-01'].map(day), answer = plain(favouriteRaces(days.map(d => plain(raceDay(d)))));
  const visitors = counted(c, days, false), staff = counted(c, days, true);
  assert.deepEqual(answer.visitors, visitors);
  assert.deepEqual({ ...answer.visitors, ...answer.staff }, staff);
  // Only those players are named for staff for whom staff see something else.
  for (const [tag, seen] of Object.entries(answer.staff)) assert.notDeepEqual(seen, answer.visitors[tag], tag);
  assert.ok(Object.keys(answer.staff).length > 50 && Object.keys(visitors).length > 250);
  // The days hold what decides between equal races: without the order kept this test would not notice.
  assert.ok(Object.values(visitors).filter(three => three.some(([, n, w], i) => i && three[i - 1][1] === n && three[i - 1][2] === w)).length > 50);
  assert.deepEqual(favouriteRaces([]), { visitors: {}, staff: {} });
});

test('of races picked as often the one picked last comes first, for staff among all their games', () => {
  const game = (at, race, status = 'validated') => ({ status, started_at: `2026-12-${at}:00Z`, players: [{ slot: 0, battletag: 'A#1', result: null }],
    statistics: { status: 'reported', winner_slot: null, players: [{ slot: 0, race, place: 2 }] } });
  const order = (...days) => { const all = favouriteRaces(days.map(matches => raceDay({ matches })));
    return [all.visitors['a#1'], all.staff['a#1'] ?? all.visitors['a#1']].map(races => races.map(([race]) => race).join(' ')); };
  // The game without a winner was played between the two that everybody sees.
  assert.deepEqual(order([game('10T09:00', 'A191'), game('10T10:00', 'A192'), game('10T09:30', 'A193', 'void')]), ['A192 A191', 'A192 A193 A191']);
  assert.deepEqual(order([game('10T09:00', 'A191'), game('10T10:00', 'A192'), game('10T11:00', 'A191', 'void')]), ['A192 A191', 'A191 A192']);
  // Another day's games come after, whatever kind they are.
  assert.deepEqual(order([game('11T09:00', 'A191')], [game('10T09:00', 'A192', 'untracked'), game('10T08:00', 'A193')]), ['A191 A193', 'A191 A192 A193']);
});

// The bucket as the runtime gives it, as far as the counts use it.
function bucket() {
  const objects = new Map();
  return { objects,
    get: async key => objects.has(key) ? { text: async () => objects.get(key).body, customMetadata: objects.get(key).customMetadata } : null,
    head: async key => objects.has(key) ? { customMetadata: objects.get(key).customMetadata } : null,
    put: async (key, body, options = {}) => { objects.set(key, { body, customMetadata: options.customMetadata }); },
    list: async ({ prefix }) => ({ objects: [...objects].filter(([key]) => key.startsWith(prefix)).map(([key, value]) => ({ key, customMetadata: value.customMetadata })), truncated: false }),
    delete: async keys => { for (const key of [keys].flat()) objects.delete(key); } };
}

test('the sweep counts the races and the visitor\'s request reads no database', async t => {
  const e = await environment(t), clock = Date.now, prepare = e.DB.prepare, sql = [];
  let now = Date.parse('2026-12-20T12:00:00Z');
  Date.now = () => now;
  t.after(() => { Date.now = clock; });
  e.REPLAYS = bucket();
  e.DB.prepare = text => { sql.push(text); return prepare(text); };
  const answer = async () => { const response = await worker.fetch(request('/v1/favourite-races'), e); return { status: response.status, headers: response.headers, body: await response.json() }; };
  // A W3Champions game with its statistics; the players come in the order of their places.
  const game = (day, number, seats, status = 'validated') => {
    e.db.exec(`INSERT INTO matches(id,map_version,map_name,ranked,status,finalized_at) VALUES('w${number}','1.59c','Survival Chaos Reborn',1,'${status}','${day} 09:20:00');
      INSERT INTO w3c_imports(w3c_id,match_id,number,started_at,ended_at,imported_at)
        VALUES('00000000000000000000abc${number}','w${number}',${number},'${day}T09:0${number}:00.000Z','${day}T09:20:00.000Z',0);`);
    seats.forEach(([tag], slot) => e.db.exec(`INSERT OR IGNORE INTO players(id,battletag) VALUES('${tag}','${tag}');
      INSERT INTO match_players(match_id,slot,player_id,game_name) SELECT 'w${number}',${slot},id,'${tag}' FROM players WHERE battletag='${tag}';`));
    e.db.prepare('INSERT INTO screborn_statistics(match_id,payload,imported_at) VALUES(?,?,0)').run('w' + number, JSON.stringify({ winner_slot: 0, duration_ms: 1200000,
      players: seats.map(([, race], slot) => ({ slot, race, bonus: [], aura: null, ultimate: null, place: slot + 1, time_alive_ms: null, rerolls: 0, initial_race: null, reroll_races: [] })) }));
  };
  assert.equal((await answer()).status, 503, 'nothing counted yet');
  game('2026-12-10', 1, [['A#1', 'A191'], ['B#1', 'A192'], ['C#1', 'A193'], ['D#1', 'A194']], 'disputed');
  game('2026-12-20', 2, [['B#1', 'A191'], ['A#1', 'A192'], ['C#1', 'A193'], ['D#1', 'A195']], 'disputed');
  game('2026-12-20', 3, [['A#1', 'A192'], ['B#1', 'A191'], ['C#1', 'A190'], ['D#1', 'A195']], 'void');
  await refreshExports(e.DB, e.REPLAYS);
  sql.length = 0;
  assert.equal(await refreshFacts(e.DB, e.REPLAYS), true);
  assert.equal(sql.filter(text => /selected AS/.test(text)).length, 1, 'today is read once for the races and the home page\'s numbers together');
  sql.length = 0;
  const first = await answer();
  assert.equal(sql.length, 0);
  assert.equal(first.headers.get('Cache-Control'), 'public, max-age=60');
  assert.deepEqual(first.body.visitors, { 'a#1': [['A191', 1, 1], ['A192', 1, 0]], 'b#1': [['A191', 1, 1], ['A192', 1, 0]], 'c#1': [['A193', 2, 0]], 'd#1': [['A195', 1, 0], ['A194', 1, 0]] });
  assert.deepEqual(first.body.staff, { 'a#1': [['A192', 2, 1], ['A191', 1, 1]], 'b#1': [['A191', 2, 1], ['A192', 1, 0]], 'c#1': [['A193', 2, 0], ['A190', 1, 0]], 'd#1': [['A195', 2, 0], ['A194', 1, 0]] });
  // The same as the page would count from the days as it reads them.
  const c = await client({ structuredClone }), days = [];
  for (const day of ['2026-12-20', '2026-12-10']) days.push(await (await worker.fetch(request('/exports/daily/' + day + '.json?view=site'), e)).json());
  assert.deepEqual(first.body.visitors, counted(c, days, false));
  assert.deepEqual({ ...first.body.visitors, ...first.body.staff }, counted(c, days, true));
  now += 10 * 60000;
  game('2026-12-20', 4, [['A#1', 'A192'], ['B#1', 'A191'], ['C#1', 'A190'], ['D#1', 'A195']], 'disputed');
  await refreshFacts(e.DB, e.REPLAYS);
  assert.deepEqual((await answer()).body.visitors['a#1'], [['A192', 2, 1], ['A191', 1, 1]]);
});

// The days as the counts read them: two older ones kept in the bucket and today's from the database.
function days() {
  const now = Date.parse('2026-12-20T12:00:00Z'), store = bucket(), document = date => JSON.stringify({ date, matches: [{ status: 'validated', map_version: '1.59c', started_at: date + 'T09:00:00Z',
    finalized_at: date + 'T09:20:00Z', statistics: { status: 'reported', winner_slot: 0, players: [{ slot: 0, race: 'A191', place: 1 }] }, players: [{ slot: 0, battletag: 'A#1', result: 'WIN' }] }] });
  for (const date of ['2026-12-11', '2026-12-10']) store.objects.set(`exports/daily/${date}.json`, { body: document(date), customMetadata: { etag: `"${date}"`, readAt: String(now) } });
  const read = { revision: async () => 5, index: async () => ({ days: ['2026-12-20', '2026-12-11', '2026-12-10'].map(date => ({ date })) }), day: async date => document(date) };
  const told = (count, days = []) => ({ ...count, days, day: d => (days.push(d.date), count.day(d)) });
  return { now, store, read, home: told(homeFactsCount), races: told(favouriteRacesCount), written: count => JSON.parse(store.objects.get(count.answerKey)?.body ?? 'null') };
}

test('a count that is new reads all the days for itself alone, and the others keep what they have counted', async () => {
  const { now, store, read, written, home, races } = days();
  assert.equal(await refreshDayCounts(store, read, [home], now), true);
  assert.deepEqual(home.days, ['2026-12-20', '2026-12-11', '2026-12-10']);
  home.days.length = 0;
  // A minute later, the first with the new count in it: it is due at once.
  assert.equal(await refreshDayCounts(store, read, [home, races], now + 60000), true);
  assert.deepEqual([home.days, races.days], [[], ['2026-12-20', '2026-12-11', '2026-12-10']]);
  assert.deepEqual(written(favouriteRacesCount).visitors, { 'a#1': [['A191', 3, 3]] });
  assert.equal(await refreshDayCounts(store, read, [home, races], now + 120000), false, 'ten minutes between the counts');
});

test('a count that fails is told of, and does not take the others with it', async () => {
  const { now, store, read, written } = days(), broken = { ...favouriteRacesCount, day() { throw new Error('a game without players'); } };
  await assert.rejects(refreshDayCounts(store, read, [broken, homeFactsCount], now), /a game without players/);
  assert.equal(written(favouriteRacesCount), null);
  assert.equal(written(homeFactsCount).visitors.games, 3);
});
