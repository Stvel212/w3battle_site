import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/worker.js';
import { refreshDayCounts } from '../src/day-counts.js';
import { keepDay } from '../src/export-store.js';
import { statisticsCount } from '../src/statistics.js';
import { client, plain } from './web-client-helpers.js';
import { environment, request } from './helpers.js';

const DAY = 864e5, count = statisticsCount.about();
// The page counted all of this itself until December 2026, over the games it showed.
const PAGE = `(ms, all, pool, now) => {
  const withS = ms.filter((m) => m.hasStats), durs = withS.map((m) => m.dur).filter(Boolean), sp = withS.flatMap((m) => m.players.filter((p) => p.race)), buckets = {}, hours = Array(24).fill(0), vs = {};
  const took = (codes) => { const M = {}; withS.forEach((m) => m.players.forEach((p) => codes(p).forEach((c) => { if (!c) return; const r = M[c] ||= [0, 0, 0, 0]; r[0]++, p.place === 1 && r[1]++, p.place && (r[2] += p.place, r[3]++); }))); return M; };
  durs.forEach((d) => { const b = Math.min(90, Math.floor(d / 3e5) * 5); buckets[b] = (buckets[b] || 0) + 1; }), ms.forEach((m) => hours[mskShift(m.t).getUTCHours()]++);
  withS.forEach((m) => { const ps = m.players.filter((p) => p.race && p.place); for (const a of ps) for (const b of ps) if (a !== b && a.race !== b.race) { const n = vs[a.race + "|" + b.race] ||= [0, 0]; n[0]++, a.place < b.place && n[1]++; } });
  const won = (ps) => [ps.length, ps.filter((p) => p.place === 1).length], own = all.filter((m) => matchPool(m) === pool), within = (n) => own.filter((m) => now - m.t < n * DAY), days = Object.fromEntries(counter(own.map((m) => mskDay(m.start))));
  return { stats: { games: ms.length, reported: withS.length, short: durs.filter((d) => d < 3e5).length, players: new Set(ms.flatMap((m) => m.players.map((p) => p.tag))).size, dur: [durs.reduce((a, b) => a + b, 0), durs.length],
    rerolled: won(sp.filter((p) => p.rerolls > 0)), kept: won(sp.filter((p) => !p.rerolls)), days: Object.fromEntries(counter(ms.map((m) => mskDay(m.start)))), hours, buckets, status: Object.fromEntries(counter(ms.map((m) => m.status))), races: countRaces(ms), vs,
    bonus: took((p) => p.bonus), aura: took((p) => [p.aura]), ult: took((p) => [p.ult]), pairs: took((p) => { const b = [...new Set(p.bonus)].sort(); return b.flatMap((x, i) => b.slice(i + 1).map((y) => x + "|" + y)); }) },
    activity: { today: days[mskDay(now)] || 0, d7: within(7).length, d30: within(30).length, players: new Set(within(30).flatMap((m) => m.players.map((p) => p.tag))).size, first: Object.keys(days).sort()[0], days } };
}`;
let seed = 11;
const pick = n => Math.floor((seed = seed * 48271 % 2147483647) / 2147483647 * n);
const statuses = ['validated', 'validated', 'pending', 'void', 'untracked', 'disputed'], versions = ['1.59c', '3SurvivalChaosRebornv1_59cfix2', '1.59b', '1.60', ''];
const document = (date, races, games = 60) => ({ date, total_matches: games, matches: Array.from({ length: games }, (_, i) => {
  const at = new Date(Date.parse(date + 'T00:00:00Z') + i * 1430000).toISOString(), winner = pick(4);
  const players = [0, 1, 2, 3].map(slot => ({ slot, race: pick(12) ? races[pick(6)] : null, bonus: ['BON' + pick(5), 'BON' + pick(5)], aura: pick(5) ? 'AUR' + pick(4) : null, ultimate: 'ULT' + pick(4), rerolls: pick(3), place: i % 7 ? (slot + winner) % 4 + 1 : null, time_alive_ms: 60000 }));
  return { id: date + i, source: ['bot', 'w3c', 'custom'][pick(3)], map_version: versions[pick(5)], status: statuses[pick(6)], started_at: pick(9) ? at : null, created_at: at, finalized_at: new Date(Date.parse(at) + 2e6).toISOString(),
    statistics: pick(10) ? { status: 'reported', winner_slot: winner, duration_ms: pick(6) ? 1e5 + pick(6e6) : null, players } : { status: 'missing' }, timeline: null,
    players: [0, 1, 2, 3].map(slot => ({ slot, battletag: `Name${slot}#${pick(40)}`, result: slot === winner ? 'WIN' : 'LOSS' })) };
}) });

test('the statistics are those the page counted from the same days, by rating and patch, for visitors and for staff', async () => {
  const c = await client({ structuredClone }), now = Date.parse('2026-12-20T09:00:00Z'), races = c.run('Object.keys(G.races)').slice(0, 6);
  const days = Array.from({ length: 45 }, (_, i) => document(new Date(now - i * DAY).toISOString().slice(0, 10), races));
  const sums = days.map(d => plain(count.day(d))), months = [...new Set(days.map(d => d.date.slice(0, 7)))].map(name => plain(count.month(sums.filter((_, i) => days[i].date.startsWith(name)), now)));
  const answer = plain(count.answer(months, now));
  assert.equal(months.length, 2);
  c.context.documents = days, c.context.now = now;
  c.run('{ const games = new Map(); for (const d of documents) dayGames(d.date, null, structuredClone(d), games); setMatches(games, false); }');
  for (const staff of [false, true]) {
    c.run(`AUTH.user = ${staff ? '{role:"moderator",battletag:"M#1"}' : 'null'}`);
    for (const pool of ['ladder', 'w3c']) {
      const all = answer[staff ? 'staff' : 'visitors'], own = all.pools[pool];
      assert.deepEqual([own.version, [...own.versions].sort()], ['1.60', ['1.59b', '1.59c', '1.60']]);
      for (const [patch, stats] of own.of) {
        c.context.pool = pool, c.context.patch = patch;
        const page = plain(c.run(`(${PAGE})(MS.list.filter((m) => matchPool(m) === pool && verMatch(m.ver, patch)), MS.list, pool, now)`));
        assert.ok(page.stats.games > 100);
        assert.deepEqual(stats, page.stats, `${pool} ${patch}`);
        const { days: chart, ...numbers } = all.activity[pool], { days: every, ...expected } = page.activity;
        assert.deepEqual(numbers, expected);
        assert.deepEqual(chart, Object.fromEntries(Object.entries(every).sort().slice(-31)));
        // The page counts a period or a rating itself, by the same rule.
        assert.deepEqual(plain(c.run('sumStats([countStats(MS.list.filter((m) => matchPool(m) === pool && verMatch(m.ver, patch)))])')), page.stats);
        assert.deepEqual(plain(c.run('activityOf(MS.list, now)[pool]')), page.activity);
      }
    }
  }
  assert.notDeepEqual(answer.staff, answer.visitors);
});

// The bucket as the runtime gives it, as far as the exports and the counts use it.
function bucket() {
  const objects = new Map(), asked = [];
  return { objects, asked, get: async key => { asked.push(key); return objects.has(key) ? { text: async () => objects.get(key).body, customMetadata: objects.get(key).customMetadata } : null; },
    head: async key => objects.has(key) ? { customMetadata: objects.get(key).customMetadata } : null,
    put: async (key, body, options = {}) => { objects.set(key, { body, customMetadata: options.customMetadata }); },
    list: async ({ prefix }) => ({ objects: [...objects].filter(([key]) => key.startsWith(prefix)).map(([key, value]) => ({ key, customMetadata: value.customMetadata })), truncated: false }) };
}
test('the days are kept by month, and only a month in which a day changed is read again', async () => {
  const start = Date.parse('2026-12-03T12:00:00Z'), dates = ['2026-12-03', '2026-12-02', '2026-12-01', '2026-11-30', '2026-11-29', '2026-10-31'], store = bucket(), races = ['A190', 'A191', 'A192', 'A193', 'A194', 'A195'];
  const days = Object.fromEntries(dates.map(date => [date, document(date, races, 10)])), keep = date => keepDay(store, date, JSON.stringify(days[date]), 'r1');
  const read = { revision: async () => 'r1', index: async () => ({ days: dates.map(date => ({ date })) }), day: async date => JSON.stringify(days[date]) };
  const months = name => statisticsCount.daysKey.replace('.json', '/' + name + '.json');
  let now = start;
  const pass = async about => {
    now += 11 * 60000, store.asked.length = 0;
    // The refresh of the exports goes on beside it: every kept day was looked at lately.
    for (const [key, value] of store.objects) if (value.customMetadata?.etag && value.customMetadata.readAt) value.customMetadata = { ...value.customMetadata, readAt: String(now) };
    const done = await refreshDayCounts(store, read, [about ? { ...statisticsCount, about } : statisticsCount], now);
    return [done, ['2026-12', '2026-11', '2026-10'].filter(name => store.asked.includes(months(name))), store.asked.filter(key => /site.*\d{4}-\d\d-\d\d\.json$/.test(key)).map(key => key.slice(-15, -5)).sort()];
  };
  const answered = () => { const { updated_at, ...answer } = JSON.parse(store.objects.get(statisticsCount.answerKey).body); return answer; };
  const expected = () => plain(count.answer(['2026-12', '2026-11', '2026-10'].map(name => count.month(dates.filter(date => date.startsWith(name)).map(date => plain(count.day(days[date]))), now)), now));
  for (const date of dates.slice(3)) await keep(date);
  // The first of December is not kept yet, a minute after midnight: no answer without it.
  assert.deepEqual((await pass()).slice(0, 2), [false, ['2026-12', '2026-11', '2026-10']]);
  assert.equal(store.objects.has(statisticsCount.answerKey), false);
  await keep('2026-12-01');
  assert.deepEqual(await pass(), [true, ['2026-12'], ['2026-12-01']]);
  assert.deepEqual(answered(), expected());
  assert.deepEqual(await pass(), [true, [], []], 'nothing changed');
  days['2026-11-29'] = document('2026-11-29', races, 14), await keep('2026-11-29');
  assert.deepEqual(await pass(), [true, ['2026-11'], ['2026-11-29']]);
  assert.deepEqual(answered(), expected());
  assert.equal(answered().staff.pools.ladder.of[0][1].games + answered().staff.pools.w3c.of[0][1].games, 64);
  // Counted for another catalogue, all the days are read once more.
  const other = () => ({ ...count, of: 'another catalogue' });
  assert.deepEqual((await pass(other))[2], dates.slice(2).sort());
  assert.deepEqual((await pass(other)).slice(1), [[], []]);
  assert.deepEqual(answered(), expected());
});

test('a page is given one rating and one patch', async t => {
  const e = await environment(t), ask = async query => { const r = await worker.fetch(request('/v1/statistics' + query), e); return [r.status, await r.json()]; };
  e.REPLAYS = { get: async () => null };
  assert.equal((await ask(''))[0], 503, 'nothing counted yet');
  const side = name => ({ activity: { of: name }, pools: { ladder: { version: '1.60', versions: ['1.60', '1.59c'], of: [['', name + ' all'], ['1.60', name + ' new'], ['1.59c', name + ' old']] }, w3c: { version: '', versions: [], of: [['', name + ' none']] } } });
  e.REPLAYS = { get: async key => key === statisticsCount.answerKey ? { text: async () => JSON.stringify({ visitors: side('v'), staff: side('s'), updated_at: 'now' }) } : null };
  assert.deepEqual(await ask('?pool=ladder'), [200, { version: '1.60', versions: ['1.60', '1.59c'], activity: { of: 'v' }, stats: 'v new', updated_at: 'now' }]);
  const stats = async query => { const [status, body] = await ask(query); return [status, body.version, body.stats]; };
  assert.deepEqual(await stats('?version=all'), [200, '', 'v all']);
  assert.deepEqual(await stats('?version=1.59c&games=all'), [200, '1.59c', 's old']);
  assert.deepEqual(await stats('?pool=w3c'), [200, '', 'v none']);
  for (const [query, status] of [['?version=9.99', 404], ['?pool=x', 400], ['?games=some', 400], ['?version=' + 'a'.repeat(65), 400]]) assert.equal((await ask(query))[0], status, query);
});
