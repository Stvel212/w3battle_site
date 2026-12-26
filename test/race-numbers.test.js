import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/worker.js';
import { refreshExports, refreshFacts } from '../src/daily-exports.js';
import { raceNumbersCount } from '../src/race-numbers.js';
import { client, plain } from './web-client-helpers.js';
import { environment, request } from './helpers.js';

// The numbers of the races as the pages counted them until December 2026, over the games as they keep and show them.
const PAGE = `(matches) => {
  const R = {};
  Object.keys(G.races).forEach((c) => R[c] = { picks: 0, wins: 0, placeSum: 0, placeN: 0, aliveSum: 0, aliveN: 0, places: [0, 0, 0, 0] });
  let total = 0;
  matches.forEach((m) => {
    m.hasStats && m.players.forEach((p) => {
      if (!p.race || !R[p.race]) return;
      const r = R[p.race];
      total++, r.picks++, p.place === 1 && r.wins++, p.place && (r.placeSum += p.place, r.placeN++, r.places[p.place - 1]++), p.alive && (r.aliveSum += p.alive, r.aliveN++);
    });
  });
  for (const r of Object.values(R)) r.wr = r.picks ? pct(r.wins, r.picks) : null, r.place = r.placeN ? r.placeSum / r.placeN : null, r.alive = r.aliveN ? r.aliveSum / r.aliveN : null, r.ci = wilson(r.wins, r.picks);
  return { R: Object.fromEntries(Object.entries(R).map(([c, { picks, wins, places, wr, place, alive, ci }]) => [c, { picks, wins, places, wr, place, alive, ci }])), total };
}`;

test('the numbers are those the pages counted from the same days, for visitors and for staff', async () => {
  const c = await client({ structuredClone });
  let seed = 5;
  const pick = n => Math.floor((seed = seed * 48271 % 2147483647) / 2147483647 * n);
  // The last three are no race of the site's: a code it does not know, none, and one that an older map had.
  const statuses = ['validated', 'validated', 'pending', 'void', 'untracked', 'disputed'], races = ['A190', 'A191', 'A192', 'A19C', 'A19L', 'ZZZZ', null, 'A0A0'];
  const day = date => ({ date, matches: Array.from({ length: 600 }, (_, i) => {
    const at = new Date(Date.parse(date + 'T00:00:00Z') + pick(86400) * 1000).toISOString(), winner = pick(4), left = pick(8) ? -1 : pick(4);
    // Some games have no statistics, some do not say who came where, and some lack a player.
    const statistics = [null, { status: 'missing', players: [{ slot: 0, race: 'A190', place: 1, time_alive_ms: 9 }] }, ...Array(6).fill(0).map((_, kind) => ({ status: 'reported', winner_slot: [winner, null, pick(4)][kind % 3],
      players: [0, 1, 2, 3].filter(slot => slot !== left).map(slot => ({ slot, race: races[pick(races.length)], place: kind < 3 ? (slot + winner) % 4 + 1 : null, time_alive_ms: pick(4) ? 60000 + pick(2000000) : null })) }))][pick(8)];
    return { id: date + i, status: statuses[pick(6)], statistics, started_at: pick(5) ? at : null, created_at: at,
      players: [0, 1, 2, 3].map(slot => ({ slot, battletag: 'Name#' + pick(300), result: [null, slot === winner ? 'WIN' : 'LOSS', 'WIN'][pick(9) ? 1 : pick(3)] })) };
  }) });
  const days = ['2026-12-03', '2026-12-02', '2026-12-01'].map(day), answer = plain(raceNumbersCount.answer(days.map(document => plain(raceNumbersCount.day(document)))));
  c.context.documents = days, c.context.answer = answer;
  c.run('{ const games = new Map(); for (const d of documents) dayGames(d.date, null, structuredClone(d), games); setMatches(games, false); }');
  const totals = [false, true].map(staff => {
    c.run(`AUTH.user = ${staff ? '{role:"moderator",battletag:"M#1"}' : 'null'}`);
    const page = plain(c.run(PAGE)(c.run('MS.list')));
    assert.deepEqual(plain(c.run('raceStats(MS.list)')), page, 'counted by the page itself, over any games');
    assert.deepEqual(plain(c.run(`Object.fromEntries(Object.keys(G.races).map(code => [code, raceSums(answer.${staff ? 'staff' : 'visitors'}[code])]))`)), page.R, 'counted by the server');
    return page;
  });
  // What the test would not notice without: more games for staff, places that only the winner has, games without a time, a
  // race that nobody took and one that is not the site's.
  assert.ok(totals[1].total > totals[0].total && totals[0].R.A19B.picks === 0 && totals[0].R.A19B.wr === null);
  const { places, picks } = totals[0].R.A190;
  assert.ok(places[0] > places[1] * 1.3 && places.reduce((a, b) => a + b) < picks);
  assert.ok(answer.visitors.ZZZZ[0] > 50 && answer.visitors.A190[6] < picks);
  assert.deepEqual(raceNumbersCount.answer([]), { visitors: {}, staff: {} });
});

// The bucket as the runtime gives it, as far as the exports and the counts use it.
function bucket() {
  const objects = new Map();
  return { objects,
    get: async key => objects.has(key) ? { text: async () => objects.get(key).body, customMetadata: objects.get(key).customMetadata } : null,
    head: async key => objects.has(key) ? { customMetadata: objects.get(key).customMetadata } : null,
    put: async (key, body, options = {}) => { objects.set(key, { body, customMetadata: options.customMetadata }); },
    list: async ({ prefix }) => ({ objects: [...objects].filter(([key]) => key.startsWith(prefix)).map(([key, value]) => ({ key, customMetadata: value.customMetadata })), truncated: false }),
    delete: async keys => { for (const key of [keys].flat()) objects.delete(key); } };
}

test('the sweep counts the races from the stored days, and a visitor\'s request reads no database', async t => {
  const e = await environment(t), clock = Date.now, prepare = e.DB.prepare, sql = [];
  Date.now = () => Date.parse('2026-12-20T12:00:00Z');
  t.after(() => { Date.now = clock; });
  e.REPLAYS = bucket();
  e.DB.prepare = text => { sql.push(text); return prepare(text); };
  const answer = async () => { const response = await worker.fetch(request('/v1/race-numbers'), e); return { status: response.status, headers: response.headers, body: await response.json() }; };
  assert.equal((await answer()).status, 503, 'nothing counted yet');
  // A W3Champions game with its statistics; the players come in the order of their places.
  const game = (day, number, races, status = 'disputed') => {
    e.db.exec(`INSERT INTO matches(id,map_version,map_name,ranked,status,finalized_at) VALUES('w${number}','1.59c','Survival Chaos Reborn',1,'${status}','${day} 09:20:00');
      INSERT INTO w3c_imports(w3c_id,match_id,number,started_at,ended_at,imported_at)
        VALUES('00000000000000000000abc${number}','w${number}',${number},'${day}T09:00:00.000Z','${day}T09:20:00.000Z',0);`);
    races.forEach((_, slot) => e.db.exec(`INSERT OR IGNORE INTO players(id,battletag) VALUES('P#${slot}','P#${slot}');
      INSERT INTO match_players(match_id,slot,player_id,game_name) SELECT 'w${number}',${slot},id,'P#${slot}' FROM players WHERE battletag='P#${slot}';`));
    e.db.prepare('INSERT INTO screborn_statistics(match_id,payload,imported_at) VALUES(?,?,0)').run('w' + number, JSON.stringify({ winner_slot: 0, duration_ms: 1200000,
      players: races.map((race, slot) => ({ slot, race, bonus: [], aura: null, ultimate: null, place: slot + 1, time_alive_ms: slot ? 300000 * (4 - slot) : null, rerolls: 0, initial_race: null, reroll_races: [] })) }));
  };
  game('2026-12-10', 1, ['A192', 'A190', 'A191', 'A19C']);
  game('2026-12-20', 2, ['A190', 'A192', 'A191', 'A19C']);
  game('2026-12-20', 3, ['A192', 'A190', 'A191', 'A19C'], 'void');
  await refreshExports(e.DB, e.REPLAYS);
  assert.equal(await refreshFacts(e.DB, e.REPLAYS), true);
  sql.length = 0;
  const { status, headers, body } = await answer();
  assert.deepEqual([status, headers.get('Cache-Control'), sql.filter(text => /matches|match_players|export_revision/.test(text))], [200, 'public, max-age=60', []]);
  assert.deepEqual(body.visitors, { A192: [2, 1, 1, 0, 0, 900000, 1], A190: [2, 1, 1, 0, 0, 900000, 1], A191: [2, 0, 0, 2, 0, 1200000, 2], A19C: [2, 0, 0, 0, 2, 600000, 2] });
  assert.deepEqual(body.staff, { A192: [3, 2, 1, 0, 0, 900000, 1], A190: [3, 1, 2, 0, 0, 1800000, 2], A191: [3, 0, 0, 3, 0, 1800000, 3], A19C: [3, 0, 0, 0, 3, 900000, 3] });
});
