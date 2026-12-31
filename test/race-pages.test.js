import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/worker.js';
import { racePagesCount } from '../src/race-pages.js';
import { client, plain, settle } from './web-client-helpers.js';
import { environment, request } from './helpers.js';

const count = racePagesCount.about();
// The statistics of a race's page as it counted them itself until December 2026, over the games it showed.
const PAGE = `(ms, code) => {
  const ps = ms.filter((m) => m.hasStats).flatMap((m) => m.players.filter((p) => p.race === code).map((p) => ({ p, m }))), bon = counter(ps.flatMap((x) => x.p.bonus)).slice(0, 8), aur = counter(ps.map((x) => x.p.aura)).slice(0, 6), ult = counter(ps.map((x) => x.p.ult)).slice(0, 6), heroes = counter(ms.filter((m) => m.tl).flatMap((m) => {
    const p = m.players.find((x) => x.race === code);
    return p ? m.tl.e.filter((e) => e[0] === p.slot && e[1] === "HERO_BUY").map((e) => e[2]) : [];
  })).slice(0, 8), { W, N } = matchupStats(ms);
  return { bonus: bon, hero: heroes, aura: aur, ult, vs: Object.fromEntries(Object.keys(G.races).filter((c) => c !== code && N[code + "|" + c]).map((c) => [c, [N[code + "|" + c], W[code + "|" + c] || 0]])) };
}`;

test('the statistics of a race are those its page counted from the same days, for visitors and for staff', async () => {
  const c = await client({ structuredClone });
  let seed = 7;
  const pick = n => Math.floor((seed = seed * 48271 % 2147483647) / 2147483647 * n);
  const statuses = ['validated', 'validated', 'pending', 'void', 'untracked', 'disputed'], races = c.run('Object.keys(G.races)').slice(0, 6), row = race => c.run(`G.catalogBuilds.at(-1).races["${race}"]`);
  const day = date => ({ date, matches: Array.from({ length: 300 }, (_, i) => {
    const at = new Date(Date.parse(date + 'T00:00:00Z') + i * 200000).toISOString(), winner = pick(4), taken = [0, 1, 2, 3].map(() => pick(12) ? races[pick(6)] : null);
    const bonuses = race => race ? Object.entries(row(race)).filter(([role]) => role.startsWith('bonus[')).map(([, code]) => code) : [];
    const players = taken.map((race, slot) => ({ slot, race, bonus: [pick(9), pick(9)].map(n => bonuses(race)[n]).filter(Boolean), aura: pick(5) ? 'AUR' + pick(8) : null, ultimate: 'ULT' + pick(9),
      place: i % 7 ? (slot + winner) % 4 + 1 : null, time_alive_ms: 60000 }));
    return { id: date + i, map_version: '1.59c', status: statuses[pick(6)], started_at: at, created_at: at,
      statistics: pick(10) ? { status: 'reported', winner_slot: winner, players } : { status: 'missing' },
      timeline: pick(3) ? { status: 'complete', events: [0, 1, 2, 3].map(slot => ({ slot, type: 'HERO_BUY', id: 'HER' + pick(9), time: 1000 * slot })) } : null,
      players: [0, 1, 2, 3].map(slot => ({ slot, battletag: 'Name#' + pick(300), result: slot === winner ? 'WIN' : 'LOSS' })) };
  }) });
  const days = ['2026-12-03', '2026-12-02', '2026-12-01'].map(day), answer = plain(count.answer(days.map(document => plain(count.day(document)))));
  c.context.documents = days;
  c.run('{ const games = new Map(); for (const d of documents) dayGames(d.date, null, structuredClone(d), games); setMatches(games, false); }');
  for (const staff of [false, true]) {
    c.run(`AUTH.user = ${staff ? '{role:"moderator",battletag:"M#1"}' : 'null'}`);
    for (const race of races) {
      const page = plain(c.run(PAGE)(c.run('MS.list'), race));
      assert.ok(page.bonus.length === 8 && page.hero.length === 8 && Object.keys(page.vs).length === 5);
      const own = answer[staff ? 'staff' : 'visitors'][race];
      // Of two taken as often the visitors see the same one first. For staff the order of such two is open.
      const counts = ({ vs, ...lists }) => ({ vs, ...Object.fromEntries(Object.entries(lists).map(([kind, list]) => [kind, list.map(([, n]) => n)])) });
      staff ? assert.deepEqual(counts(own), counts(page), race) : assert.deepEqual(own, page, race);
    }
  }
  assert.notDeepEqual(answer.staff, answer.visitors);
});

test('a page is given its own race alone, and nobody the whole of it', async t => {
  const e = await environment(t), one = { bonus: [['x001', 2]], hero: [], aura: [], ult: [], vs: {} };
  const ask = async query => { const r = await worker.fetch(request('/v1/race-statistics' + query), e); return [r.status, await r.json()]; };
  e.REPLAYS = { get: async () => null };
  assert.equal((await ask('?race=A190'))[0], 503, 'nothing counted yet');
  e.REPLAYS = { get: async key => key === racePagesCount.answerKey ? { text: async () => JSON.stringify({ visitors: { A190: one }, staff: { A190: one }, updated_at: '' }) } : null };
  assert.deepEqual(await ask('?race=A190'), [200, { visitors: one, staff: one }]);
  assert.deepEqual((await ask('?race=A191'))[1].staff, { bonus: [], hero: [], aura: [], ult: [], vs: {} });
  assert.deepEqual([(await ask(''))[0], (await ask('?race=../a'))[0]], [400, 400]);
});

// The days are read from the newest until there are games enough.
test('the newest games of a kind cost the days they were played on, not the history', async () => {
  const asked = [], day = (date, ids) => ({ date, matches: ids.map((id, i) => ({ id, status: id === 'hid' ? 'void' : 'validated', created_at: `${date}T0${i}:00:00Z`, map_version: '1.59c', statistics: null, players: [] })) });
  const days = { '2026-12-03': day('2026-12-03', ['a', 'hid']), '2026-12-02': day('2026-12-02', ['b', 'c', 'd']), '2026-12-01': day('2026-12-01', ['e']) };
  const c = await client({ fetcher: async url => { asked.push(url.replace('https://w3battle.net', '')); const date = /(\d{4}-\d\d-\d\d)\.json/.exec(url)?.[1];
    return { ok: true, status: 200, json: async () => date ? days[date] : { days: Object.keys(days).reverse().map(date => ({ date, url: `/exports/daily/${date}.json` })) } }; } });
  const newest = async (count, wanted = () => true) => (await c.get('newestGames')(count, wanted)).map(m => m.id);
  assert.deepEqual(plain(await newest(3)), ['a', 'd', 'c']);
  assert.deepEqual(asked, ['/exports/daily/index.json', '/exports/daily/2026-12-03.json?view=site', '/exports/daily/2026-12-02.json?view=site']);
  assert.deepEqual(plain(await newest(2, m => m.id > 'c')), ['d', 'e']);
  await settle();
  assert.equal(c.get('MS').all, null, 'the history itself is not begun');
});
