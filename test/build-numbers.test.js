import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/worker.js';
import { refreshExports, refreshFacts } from '../src/daily-exports.js';
import { refreshDayCounts } from '../src/day-counts.js';
import { buildNumbersCount, numbersOf } from '../src/build-numbers.js';
import { client, plain } from './web-client-helpers.js';
import { fixture, webRequest } from './web-auth-helpers.js';

// A build's numbers as its page counted them itself until December 2026: over all the games as the page reads, orders and
// shows them, with the latest six of those with the build's bonuses. `archive`: it looked into the W3Champions archive then.
const PAGE = `(b) => {
  const want = b.bonuses.slice(0, 2).filter(Boolean), ver = b.version ? verKey(b.version) : "";
  const games = MS.list.filter((m) => m.hasStats && verMatch(m.ver, ver)), race = [], took = [];
  games.forEach((m) => m.players.forEach((p) => {
    const has = new Set((p.bonus || []).filter(Boolean));
    if (p.race !== b.race || !p.place || !has.size) return;
    race.push({ m, p });
    want.every((c) => has.has(c)) && took.push({ m, p });
  }));
  const sum = (xs) => ({ n: xs.length, wr: pct(xs.filter((x) => x.p.place === 1).length, xs.length), place: xs.length ? xs.reduce((s, x) => s + x.p.place, 0) / xs.length : null });
  const a = sum(took), r = sum(race), d = a.n && r.n ? Math.round((a.wr - r.wr) * 10) / 10 : null, few = a.n < BD_STATS_MIN;
  return ver && !games.length ? "archive" : { a, r, d, few, recent: took.sort((x, y) => (y.m.t || 0) - (x.m.t || 0)).slice(0, few ? 4 : 6).map(({ m, p }) => [m.id, m.t, verKey(m.ver), p.place, p.tag]) };
}`;
// The same from the server's answer, as the page shows it now.
function shown(c, numbers) {
  if (!numbers || numbers.archive) return numbers && 'archive';
  const s = plain(c.get('bdStats')(numbers));
  return { ...s, recent: s.recent.map(([id, start, ...rest]) => [id, Date.parse(start), ...rest]) };
}
async function count(days, builds) {
  const { day, answer } = await buildNumbersCount.about({ builds: async () => builds });
  return plain(answer(days.map(document => plain(day(document)))));
}

test('the numbers are those the page counted from the same days, for visitors and for staff', async () => {
  const c = await client({ structuredClone });
  let seed = 11;
  const pick = n => Math.floor((seed = seed * 48271 % 2147483647) / 2147483647 * n), one = list => list[pick(list.length)];
  const races = ['A192', 'A19H', 'A190'], versions = ['1.59a fix5', '3SurvivalChaosRebornv1_59afix7', '1.59b', '1.59', null];
  // x00| and x00~ are the names an older map had for x010 and x012, x00q is the one 1.59b has for x010 (web/catalog-build.js).
  const bonuses = { A192: ['x010', 'x00|', 'x00q', 'n02C'], A19H: ['x012', 'x00~', 'nshp'], A190: ['n02N', 'n00I'] };
  const day = date => ({ date, matches: Array.from({ length: 700 }, (_, i) => {
    // Some games began the evening before the day they are of, and some have no start of their own.
    const at = new Date(Date.parse(date + 'T00:00:00Z') + (pick(30) ? pick(86400) : -pick(3600)) * 1000 + i).toISOString(), winner = pick(4), hidden = !pick(12);
    const seats = [0, 1, 2, 3].map(slot => { const race = one(races), own = bonuses[race]; return { slot, race, initial_race: pick(4) ? null : one(races), place: (slot + winner) % 4 + 1,
      bonus: [[], [null, null], [one(own)], [one(own), one(own)], [one(own), own[0]], [own[0], one(own)]][pick(6)], aura: null, ultimate: null }; });
    const statistics = [null, { status: 'missing', players: seats }, ...Array(8).fill(0).map((_, kind) => ({ status: 'reported', winner_slot: [winner, null, pick(4)][kind % 3],
      players: kind < 5 ? seats : seats.map(s => ({ ...s, place: null })) }))][pick(10)];
    const events = seats.flatMap(({ slot, race, bonus }) => [{ slot, type: 'INITIAL_RACE', id: race, time: 0 }, ...bonus.filter(Boolean).map(id => ({ slot, type: 'PICK_BONUS', id, time: 60 }))]);
    return { id: date + i, map_version: hidden && !pick(3) ? '1.60' : one(versions), status: hidden ? one(['void', 'untracked']) : one(['validated', 'validated', 'pending', 'disputed']), statistics,
      timeline: pick(3) ? null : { status: 'complete', events }, started_at: pick(5) ? at : null, created_at: at,
      players: seats.map(({ slot }) => ({ slot, battletag: `Name${pick(300)}#1`, result: [null, slot === winner ? 'WIN' : 'LOSS', 'WIN'][pick(9) ? 1 : pick(3)] })) };
  }) });
  const days = ['2026-12-03', '2026-12-02', '2026-12-01'].map(day);
  const build = (race, version, ...bonuses) => ({ race, version, bonuses });
  const builds = [build('A192', '1.59a fix5', 'x010'), build('A192', '', 'x010', 'n02C'), build('A192', '1.59b', 'n02C', 'x010', 'x00q', 'n016'), build('A192', '1.59', 'x00q'), build('A19H', '1.59a', 'x012', 'nshp'),
    build('A19H', '1.59b fix1', 'nshp'), build('A190', '1.59', 'n00I', 'n02N'), build('A190', '1.59b', 'zzzz'), build('A191', '1.59b', 'n02N'), build('A192', '1.60', 'x010'), build('A192', '1.58d fix7', 'x010')];
  const answer = await count(days, builds), all = {};
  c.context.documents = days;
  c.run('{ const games = new Map(); for (const d of documents) dayGames(d.date, null, structuredClone(d), games); setMatches(games, false); }');
  for (const staff of [false, true]) {
    c.run(`AUTH.user = ${staff ? '{role:"moderator",battletag:"M#1"}' : 'null'}`);
    all[staff] = builds.map(b => plain(c.run(PAGE)(b)));
    assert.deepEqual(builds.map(b => shown(c, numbersOf(answer, b, staff))), all[staff]);
  }
  // What the test would not notice without: more games for staff, a version that only their games have, the archive, no game
  // with the bonuses, none of the race, few of them, and two players of one race in one of the latest games.
  assert.ok(all.true.filter((s, i) => s.a?.n > all.false[i].a?.n).length > 4);
  assert.deepEqual(all.false.slice(9), ['archive', 'archive']);
  assert.ok(all.true[9].a.n > 0 && all.true[10] === 'archive');
  assert.ok(all.false[7].a.n === 0 && all.false[7].r.n > 50 && all.false[8].r.n === 0);
  assert.ok(all.true.some(s => s.few && s.a.n) && all.true.some(s => s.recent?.some(([id], i) => s.recent[i - 1]?.[0] === id)));
  // And the names of the bonuses: without the catalogue every fourth of the games would be missing.
  const named = days.flatMap(d => d.matches).filter(m => m.statistics?.status === 'reported' && /^1\.59a|59afix/.test(m.map_version) && !['void', 'untracked'].includes(m.status))
    .flatMap(m => m.statistics.players).filter(p => p.race === 'A192' && p.place && p.bonus.includes('x010')).length;
  assert.ok(all.false[0].a.n > named * 1.2, `${all.false[0].a.n} games, ${named} by the name itself`);
});

// The bucket as the runtime gives it, as far as the counts use it.
function bucket() {
  const objects = new Map(), asked = [];
  return { objects, asked,
    get: async key => { asked.push(key); return objects.has(key) ? { text: async () => objects.get(key).body, customMetadata: objects.get(key).customMetadata } : null; },
    head: async key => objects.has(key) ? { customMetadata: objects.get(key).customMetadata } : null,
    put: async (key, body, options = {}) => { objects.set(key, { body, customMetadata: options.customMetadata }); },
    list: async ({ prefix }) => ({ objects: [...objects].filter(([key]) => key.startsWith(prefix)).map(([key, value]) => ({ key, customMetadata: value.customMetadata })), truncated: false }),
    delete: async keys => { for (const key of [keys].flat()) objects.delete(key); } };
}

test('a build has its numbers with the next sweep, and every reader their own', async t => {
  const clock = Date.now, sql = [];
  let now = Date.parse('2026-12-20T12:00:00Z');
  Date.now = () => now;
  t.after(() => { Date.now = clock; });
  const e = await fixture(t), prepare = e.DB.prepare;
  e.REPLAYS = bucket();
  e.DB.prepare = text => { sql.push(text); return prepare(text); };
  const call = async (path, options) => (await worker.fetch(webRequest(path, options), e)).json(), save = async (user, body) => (await call('/racebuilds/save', { method: 'POST', user, body })).build.id;
  const numbers = async (id, user) => (await call('/racebuilds/get?id=' + id, { user })).build.numbers;
  // A W3Champions game with its statistics; the players come in the order of their places.
  const game = (day, number, seats, status = 'disputed') => {
    e.db.exec(`INSERT INTO matches(id,map_version,map_name,ranked,status,finalized_at) VALUES('w${number}','1.59c','Survival Chaos Reborn',1,'${status}','${day} 09:20:00');
      INSERT INTO w3c_imports(w3c_id,match_id,number,started_at,ended_at,imported_at)
        VALUES('00000000000000000000abc${number}','w${number}',${number},'${day}T09:0${number}:00.000Z','${day}T09:20:00.000Z',0);`);
    seats.forEach(([tag], slot) => e.db.exec(`INSERT OR IGNORE INTO players(id,battletag) VALUES('${tag}','${tag}');
      INSERT INTO match_players(match_id,slot,player_id,game_name) SELECT 'w${number}',${slot},id,'${tag}' FROM players WHERE battletag='${tag}';`));
    e.db.prepare('INSERT INTO screborn_statistics(match_id,payload,imported_at) VALUES(?,?,0)').run('w' + number, JSON.stringify({ winner_slot: 0, duration_ms: 1200000,
      players: seats.map(([, race, ...bonus], slot) => ({ slot, race, bonus, aura: null, ultimate: null, place: slot + 1, time_alive_ms: null, rerolls: 0, initial_race: null, reroll_races: [] })) }));
  };
  const others = [['C#1', 'A193', 'n02D'], ['D#1', 'A194', 'n02E']];
  game('2026-12-10', 1, [['A#1', 'A192', 'n02C', 'n016'], ['B#1', 'A192', 'n02C', 'n02F'], ...others]);
  game('2026-12-20', 2, [['C#1', 'A193', 'n02D'], ['A#1', 'A192', 'n016', 'n02C'], ['B#1', 'A190', 'h00B'], ['D#1', 'A194', 'n02E']]);
  game('2026-12-20', 3, [['B#1', 'A192', 'n02C', 'n016'], ['A#1', 'A190', 'h00B'], ...others], 'void');
  const human = { race: 'A192', version: '1.59c', title: 'Two bonuses', bonuses: ['n02C', 'n016'], stages: [{ until: 20, note: 'First', items: [] }] };
  const first = await save('alice', human);
  assert.equal(await numbers(first), null, 'nothing counted yet');
  await refreshExports(e.DB, e.REPLAYS);
  assert.equal(await refreshFacts(e.DB, e.REPLAYS), true);

  sql.length = 0;
  const row = (number, day, place, tag) => ['w' + number, `${day}T09:0${number}:00.000Z`, '1.59c', place, tag];
  assert.deepEqual(await numbers(first), { took: [2, 1, 3], race: [3, 1, 5], latest: [row(2, '2026-12-20', 2, 'A#1'), row(1, '2026-12-10', 1, 'A#1')] });
  assert.ok(sql.some(text => /web_race_builds/.test(text)) && !sql.some(text => /match_players|w3c_imports|export_revision/.test(text)), 'the games are not read for a visitor');
  assert.deepEqual(await numbers(first, 'moderator'), { took: [3, 2, 4], race: [4, 2, 6], latest: [row(3, '2026-12-20', 1, 'B#1'), row(2, '2026-12-20', 2, 'A#1'), row(1, '2026-12-10', 1, 'A#1')] });
  assert.deepEqual(await numbers(first, 'alice'), await numbers(first), 'a signed-in player is not staff');

  // A build with other bonuses: counted by the sweep of the next minute, the numbers of the first standing meanwhile.
  now += 60000;
  const second = await save('bob', { ...human, title: 'One bonus', bonuses: ['n02C'] }), before = await numbers(first);
  assert.deepEqual([await numbers(second), before.took], [null, [2, 1, 3]]);
  assert.equal(await refreshFacts(e.DB, e.REPLAYS), true);
  assert.deepEqual((await numbers(second)).took, [3, 1, 5]);
  assert.deepEqual(await numbers(first), before);
  // Nothing new to count: a title changed, the bonuses of another build in another order, a build without any.
  now += 60000;
  await save('bob', { ...human, id: second, title: 'The same bonus', bonuses: ['n02C'] });
  const third = await save('bob', { ...human, title: 'Turned round', bonuses: ['n016', 'n02C', 'n02F'] }), none = await save('bob', { ...human, title: 'None', bonuses: [] });
  assert.equal(await refreshFacts(e.DB, e.REPLAYS), false);
  assert.deepEqual(await numbers(third), before);
  assert.equal(await numbers(none), undefined);
  // Of 1.58 the site has no games: the page looks into the archive, and does not wait for a sweep to be told so.
  const old = await save('bob', { ...human, title: 'Older', version: '1.58d fix7' });
  assert.deepEqual(await numbers(old), { archive: true });
  // The cards have the numbers without the games.
  const { builds } = await call('/racebuilds/list');
  assert.deepEqual(builds.map(b => [b.title, b.numbers]), [['Older', { archive: true }], ['None', undefined], ['Turned round', { took: [2, 1, 3], race: [3, 1, 5] }],
    ['The same bonus', { took: [3, 1, 5], race: [3, 1, 5] }], ['Two bonuses', { took: [2, 1, 3], race: [3, 1, 5] }]]);
  // The one deleted is no longer counted; the others keep their numbers.
  await call('/racebuilds/delete', { method: 'POST', user: 'bob', body: { id: second } });
  now += 10 * 60000;
  assert.equal(await refreshFacts(e.DB, e.REPLAYS), true);
  assert.deepEqual(await numbers(first), before);
  assert.deepEqual(Object.keys(JSON.parse(e.REPLAYS.objects.get(buildNumbersCount.answerKey).body).visitors.counts), ['A192:1.59c:n016:n02C', 'A192:1.58d:n016:n02C']);
});

test('another build has all the days read again, a hundred in a minute, and the numbers stand until all are', async () => {
  const start = Date.parse('2026-12-20T12:00:00Z'), store = bucket(), dates = Array.from({ length: 251 }, (_, i) => new Date(start - i * 86400000).toISOString().slice(0, 10));
  const document = date => JSON.stringify({ date, matches: [{ id: date, status: 'pending', map_version: '1.59c', started_at: date + 'T09:00:00Z', players: [{ slot: 0, battletag: 'A#1', result: null }],
    statistics: { status: 'reported', winner_slot: 0, players: [{ slot: 0, race: 'A192', place: 1, bonus: ['n02C', 'n016'] }] } }] });
  for (const date of dates.slice(2)) store.objects.set(`exports/daily/${date}.json`, { body: document(date), customMetadata: { etag: `"${date}"`, readAt: String(start) } });
  const build = (...bonuses) => ({ race: 'A192', version: '1.59c', bonuses }), read = { revision: async () => 5, index: async () => ({ days: dates.map(date => ({ date })) }), day: async date => document(date) };
  const days = [], told = { ...buildNumbersCount, about: async from => { const about = await buildNumbersCount.about(from); return { ...about, day: d => (days.push(d.date), about.day(d)) }; } };
  const pass = async (minute, ...builds) => { days.length = 0; const done = await refreshDayCounts(store, { ...read, builds: async () => builds }, [told], start + minute * 60000); return [done, days.length]; };
  const games = b => numbersOf(JSON.parse(store.objects.get(buildNumbersCount.answerKey)?.body ?? 'null'), b)?.took[0] ?? null, one = build('n02C'), two = build('n016');
  assert.deepEqual([await pass(0, one), games(one)], [[false, 102], null], 'never a sum with days missing from it');
  assert.deepEqual([await pass(1, one), games(one)], [[false, 100], null], 'the next one goes on where this one ended');
  assert.deepEqual([await pass(2, one), games(one)], [[true, 49], 251]);
  // Nothing has changed: ten minutes later no day is read.
  assert.deepEqual(await pass(12, one), [true, 0]);
  // Another build: the first keeps the numbers it has.
  assert.deepEqual([await pass(22, one, two), games(one), games(two)], [[false, 102], 251, null]);
  assert.deepEqual([await pass(23, one, two), games(one), games(two)], [[false, 100], 251, null]);
  assert.deepEqual([await pass(24, one, two), games(one), games(two)], [[true, 49], 251, 251]);
  // The older days are read as the site's view of them.
  assert.ok(JSON.parse(store.objects.get('exports/site/' + dates[9] + '.json')?.body ?? '{}').view === 'site');
});
