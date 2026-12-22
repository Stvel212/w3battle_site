import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/worker.js';
import { refreshExports, refreshFacts } from '../src/daily-exports.js';
import { daySummary, homeFacts, patchOf, newestPatch } from '../src/home-facts.js';
import { client, plain } from './web-client-helpers.js';
import { environment, request } from './helpers.js';

// The count the home page made itself over the games it had read, until December 2026, with the client's own functions.
function counted(c, games) {
  const key = c.get('verKey'), patch = c.get('verLatest')([...new Set(games.map(m => m.ver))]) || '1.59a';
  const inPatch = games.filter(m => key(m.ver) === patch), timed = inPatch.filter(m => m.dur);
  return { patch, players: new Set(games.flatMap(m => m.players.filter(p => p.tag).map(p => p.tag.toLowerCase()))).size,
    games: inPatch.length, average_ms: timed.length ? timed.reduce((sum, m) => sum + m.dur, 0) / timed.length : null };
}
const seen = m => m.status !== 'void' && m.status !== 'untracked';
const versions = ['1.59a', '1.59a_fix5', '3SurvivalChaosRebornv1_59afix7', '3SurvivalChaosRebornv1_59b', 'vivalChaosRebornv1_59bfix1',
  '3SurvivalChaosRebornv1_59c', '1.58d fix7', '1.59', '1.6', 'v1.59C', 'test', '', null];

test('the server reads map versions as the site does', async () => {
  const c = await client();
  for (const v of versions) assert.equal(patchOf(v), c.get('verKey')(v), String(v));
  for (let from = 0; from < versions.length; from++) for (let to = from + 1; to <= versions.length; to++) {
    const list = versions.slice(from, to);
    assert.equal(newestPatch([...new Set(list.map(patchOf))]), c.get('verLatest')(list) || '1.59a', list.join());
  }
});

test('the numbers are those the page counted from the same days, for visitors and for staff', async () => {
  const c = await client();
  const at = ms => new Date(Date.parse('2026-12-01T10:00:00Z') + ms).toISOString();
  const statuses = ['validated', 'pending', 'void', 'untracked', 'disputed'];
  const day = d => ({ date: '2026-12-0' + (d + 1), matches: Array.from({ length: 400 }, (_, i) => {
    const n = d * 400 + i, statistics = [{ status: 'missing' }, null, { status: 'reported', duration_ms: 1200000 + n * 1000, winner_slot: 0, players: [] },
      { status: 'corroborated', duration_ms: null, winner_slot: 0, players: [] }][n % 4];
    return { id: 'g' + n, map_version: versions[n % versions.length], status: statuses[n % 5], statistics,
      started_at: n % 9 ? at(0) : null, created_at: at(1000), finalized_at: n % 7 ? at([30000, 60000, 1800000 + n, 5 * 3600000][n % 3 + (n % 11 ? 0 : 1)]) : null,
      players: [0, 1, 2, 3].map(slot => ({ slot, battletag: slot === 3 && n % 6 === 0 ? null : (n % 2 ? 'Name#' : 'NAME#') + (n * 3 + slot) % 700, result: null })) };
  }) });
  const days = [day(0), day(1), day(2)], games = days.flatMap(d => d.matches.map(m => c.get('normFull')(structuredClone(m))));
  const facts = plain(homeFacts(days.map(d => plain(daySummary(d)))));
  assert.deepEqual(facts, { visitors: counted(c, games.filter(seen)), staff: counted(c, games) });
  assert.ok(facts.visitors.average_ms && facts.staff.games > facts.visitors.games);
  assert.deepEqual(homeFacts([]).visitors, { patch: '1.59a', players: 0, games: 0, average_ms: null });
});

// The bucket as the runtime gives it, as far as the exports and the numbers use it.
function bucket() {
  const objects = new Map();
  return { objects,
    get: async key => objects.has(key) ? { text: async () => objects.get(key).body, customMetadata: objects.get(key).customMetadata } : null,
    head: async key => objects.has(key) ? { customMetadata: objects.get(key).customMetadata } : null,
    put: async (key, body, options = {}) => { objects.set(key, { body, customMetadata: options.customMetadata }); },
    list: async ({ prefix }) => ({ objects: [...objects].filter(([key]) => key.startsWith(prefix)).map(([key, value]) => ({ key, customMetadata: value.customMetadata })), truncated: false }),
    delete: async keys => { for (const key of [keys].flat()) objects.delete(key); } };
}
async function site(t) {
  const e = await environment(t), clock = Date.now, prepare = e.DB.prepare, sql = [];
  let now = Date.parse('2026-12-20T12:00:00Z');
  Date.now = () => now;
  t.after(() => { Date.now = clock; });
  e.REPLAYS = bucket();
  e.DB.prepare = text => { sql.push(text); return prepare(text); };
  const facts = async () => { const response = await worker.fetch(request('/v1/home-facts'), e); return { status: response.status, headers: response.headers, body: await response.json() }; };
  // A W3Champions game with its players, twenty minutes long.
  const game = (day, number, tags, status = 'disputed', version = '1.59c') => {
    e.db.exec(`INSERT INTO matches(id,map_version,map_name,ranked,status,finalized_at) VALUES('w${number}','${version}','Survival Chaos Reborn',1,'${status}','${day} 09:20:00');
      INSERT INTO w3c_imports(w3c_id,match_id,number,started_at,ended_at,imported_at)
        VALUES('00000000000000000000abc${number}','w${number}',${number},'${day}T09:00:00.000Z','${day}T09:20:00.000Z',0);`);
    tags.forEach((tag, slot) => e.db.exec(`INSERT OR IGNORE INTO players(id,battletag) VALUES('${tag}','${tag}');
      INSERT INTO match_players(match_id,slot,player_id,game_name) SELECT 'w${number}',${slot},id,'${tag}' FROM players WHERE battletag='${tag}';`));
  };
  return { e, sql, facts, game, advance: ms => { now += ms; }, refresh: () => refreshFacts(e.DB, e.REPLAYS), exports: () => refreshExports(e.DB, e.REPLAYS) };
}

test('the sweep counts from the stored days and the visitor\'s request reads no database', async t => {
  const { e, sql, facts, game, advance, refresh, exports } = await site(t);
  assert.equal((await facts()).status, 503, 'nothing counted yet');
  game('2026-12-10', 1, ['A#1', 'B#1', 'C#1', 'D#1'], 'disputed', '1.59b');
  game('2026-12-11', 2, ['A#1', 'B#1', 'C#1', 'E#1']);
  game('2026-12-20', 3, ['A#1', 'F#1', 'G#1', 'H#1']);
  game('2026-12-20', 4, ['X#1', 'Y#1', 'Z#1', 'W#1'], 'void');
  await exports();
  assert.equal(await refresh(), false);
  assert.equal((await facts()).status, 503, 'never a sum with a day missing from it');
  await exports();
  assert.equal(await refresh(), true);
  sql.length = 0;
  const first = await facts();
  assert.equal(sql.length, 0);
  assert.equal(first.headers.get('Cache-Control'), 'public, max-age=60');
  assert.deepEqual(first.body.visitors, { patch: '1.59c', players: 8, games: 2, average_ms: 1200000 });
  assert.deepEqual(first.body.staff, { patch: '1.59c', players: 12, games: 3, average_ms: 1200000 });
  // The same as the page would count from the days as it reads them.
  const c = await client(), games = [];
  for (const day of ['2026-12-10', '2026-12-11', '2026-12-20'])
    for (const m of (await (await worker.fetch(request('/exports/daily/' + day + '.json?view=site'), e)).json()).matches) games.push(c.get('normFull')(m));
  assert.deepEqual(first.body.visitors, counted(c, games.filter(seen)));
  assert.deepEqual(first.body.staff, counted(c, games));

  // Ten minutes between the counts; then only the two newest days are read, in one statement each.
  game('2026-12-20', 5, ['I#1', 'F#1', 'G#1', 'H#1']);
  sql.length = 0;
  assert.equal(await refresh(), false);
  assert.equal(sql.length, 0);
  advance(10 * 60000);
  assert.equal(await refresh(), true);
  assert.equal(sql.filter(text => /selected AS/.test(text)).length, 1, 'today alone: yesterday has no games');
  assert.deepEqual((await facts()).body.visitors, { patch: '1.59c', players: 9, games: 3, average_ms: 1200000 });

  // A corrected older day is counted anew once its stored document is.
  e.db.exec("UPDATE matches SET status='void' WHERE id='w2'");
  await worker.fetch(request('/exports/daily/2026-12-11.json?revision=9'), e);
  advance(10 * 60000);
  await refresh();
  assert.equal((await facts()).body.visitors.games, 2);
});

test('a day that has just become an older one keeps its count until its document is stored', async t => {
  const { facts, game, advance, refresh, e } = await site(t);
  game('2026-12-19', 1, ['A#1', 'B#1', 'C#1', 'D#1']);
  await refresh();
  advance(12 * 3600000);
  assert.equal(e.REPLAYS.objects.has('exports/daily/2026-12-19.json'), false);
  assert.equal(await refresh(), true);
  assert.equal((await facts()).body.visitors.games, 1);
});

test('the minute\'s sweep leaves the numbers for the page', async t => {
  const { e, facts, game } = await site(t);
  game('2026-12-20', 1, ['A#1', 'B#1', 'C#1', 'D#1']);
  await worker.scheduled({}, e);
  assert.equal((await facts()).body.visitors.players, 4);
});
