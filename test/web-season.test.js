import test from 'node:test';
import assert from 'node:assert/strict';
import { call, fixture, now, readBarrier } from './web-tournament-helpers.js';
import { completeMatch, rankingSnapshot } from './web-season-helpers.js';
import { seasonRange } from '../src/web-season.js';

test('season boundary uses UTC start evidence, ledger deltas and current policy without ranking writes', async t => {
  const f = await fixture(t), { env } = f;
  const { from, to } = seasonRange(2026, 4);
  assert.equal(new Date(from).toISOString(), '2026-10-01T00:00:00.000Z');
  assert.equal(new Date(to).toISOString(), '2027-01-01T00:00:00.000Z');
  await completeMatch(env, 'season-before-0001', new Date(from - 1).toISOString());
  await completeMatch(env, 'season-start-00001', new Date(from).toISOString());
  await completeMatch(env, 'season-last-000001', new Date(to - 1).toISOString());
  await completeMatch(env, 'season-after-00001', new Date(to).toISOString());
  await completeMatch(env, 'season-test-000001', new Date(from + 1000).toISOString(), { mode: 'test' });
  await completeMatch(env, 'season-unsettled-1', new Date(from + 2000).toISOString());
  env.db.prepare('DELETE FROM mmr_events WHERE match_id=?').run('season-unsettled-1');
  env.db.prepare('DELETE FROM mmr_settlements WHERE match_id=?').run('season-unsettled-1');
  const alpha = env.db.prepare("SELECT id FROM players WHERE battletag='Alpha#1234'").get().id;
  env.db.prepare("INSERT INTO player_countries VALUES(?,'FR','dns_ecs',?)").run(alpha, now / 1000);
  const before = rankingSnapshot(env);
  const r = await call(env, '/season/standings?year=2026&quarter=4');
  assert.equal(r.status, 200);
  assert.equal(r.body.matches, 2); assert.equal(r.body.pendingMatches, 1);
  assert.equal(r.body.policy.start, 1500); assert.equal(r.body.policy.minGames, 3);
  assert.equal(r.body.policy.model, 'winner-pool-v2');
  const expected = env.db.prepare(`SELECT ROUND(1500+SUM(delta_milli)/1000.0,1) AS pts FROM mmr_events
    WHERE player_id=? AND match_id IN ('season-start-00001','season-last-000001')`).get(alpha).pts;
  const player = r.body.players.find(p => p.tag === 'Alpha#1234');
  assert.equal(player.pts, expected); assert.equal(player.games, 2);
  assert.equal(player.country_code, 'FR'); assert.equal(player.rank, null);
  assert.equal(player.last, to - 1);
  assert.deepEqual(rankingSnapshot(env), before);
  assert.equal(r.headers.get('Cache-Control'), 'no-store');
});

test('actual match start overrides registration time, and test bot games stay excluded', async t => {
  const { env } = await fixture(t);
  await completeMatch(env, 'season-bot-start-1', '2026-09-30T20:00:00.000Z');
  await completeMatch(env, 'season-bot-test-01', '2026-10-01T00:00:00.000Z');
  env.db.prepare("INSERT INTO bots(id,name,collector_id) VALUES('bot','Test bot','test')").run();
  const insert = env.db.prepare(`INSERT INTO bot_games(id,bot_id,game_name,map_name,started_at,is_test,payload_hash,ladder_match_id)
    VALUES(?,'bot','Test game','Survival Chaos Reborn','2026-10-01T00:00:00.000Z',?,?,?)`);
  insert.run('start', 0, '0'.repeat(64), 'season-bot-start-1');
  insert.run('test', 1, '1'.repeat(64), 'season-bot-test-01');
  const r = await call(env, '/season/standings?year=2026&quarter=4');
  assert.equal(r.body.matches, 1);
  assert.equal(r.body.players[0].last, Date.parse('2026-10-01T00:00:00.000Z'));
});

test('legacy policy baseline, qualification and invalid seasons', async t => {
  const { env } = await fixture(t);
  env.db.prepare("UPDATE mmr_policy SET model='winner-pl-v1',initial=1000 WHERE id=1").run();
  for (let i = 0; i < 3; i++) await completeMatch(env, `season-legacy-00${i}`, '2026-10-01T00:00:00.000Z');
  const before = rankingSnapshot(env);
  const r = await call(env, '/season/standings?year=2026&quarter=4');
  assert.equal(r.body.policy.start, 1000);
  assert.equal(r.body.players[0].rank, 1);
  assert.equal(r.body.players[0].games, 3);
  assert.ok(r.body.players[0].pts > 1000 && r.body.players[0].pts < 1500);
  for (const query of ['', '?year=2026&quarter=5', '?year=2019&quarter=1', '?year=2026.5&quarter=1'])
    assert.equal((await call(env, '/season/standings' + query)).status, 400);
  assert.equal((await call(env, '/season/standings?year=2026&quarter=4&game=global')).status, 404);
  assert.deepEqual(rankingSnapshot(env), before);
});

test('public prizes, privileged editing, disabled shop, reset and stale/concurrent revisions', async t => {
  const f = await fixture(t), { env } = f;
  const body = { key: 'default', places: [{ text: 'A trophy', note: 'For first place' }], revision: 0 };
  assert.deepEqual((await call(env, '/season/prizes')).body, { prizes: {}, revision: 0 });
  assert.equal((await call(env, '/admin/season-prizes', null, body)).status, 401);
  assert.equal((await call(env, '/admin/season-prizes', f.players[0], body)).status, 403);
  assert.equal((await call(env, '/admin/season-prizes', f.mod, body, { headers: { Origin: 'null' } })).status, 403);
  assert.equal((await call(env, '/admin/season-prizes', f.mod, { ...body, revision: undefined })).status, 428);
  assert.equal((await call(env, '/admin/season-prizes', f.mod, { ...body, places: [{ skin: 'super-race' }] })).body.error, 'shop_disabled');
  assert.equal((await call(env, '/admin/season-prizes', f.mod, { ...body, key: '__proto__' })).status, 400);
  assert.equal((await call(env, '/admin/season-prizes', f.mod, body)).status, 200);
  assert.equal((await call(env, '/admin/season-prizes', f.mod, body)).status, 409);
  const db = readBarrier(env.DB, 'SELECT data,revision FROM web_season_prizes');
  const writes = await Promise.all(['2026-Q3', '2026-Q4'].map(key => call(env, '/admin/season-prizes', f.mod,
    { ...body, key, revision: 1 }, { db })));
  assert.deepEqual(writes.map(r => r.status).sort(), [200, 409]);
  const prizes = await call(env, '/season/prizes');
  assert.equal(prizes.body.prizes.default.length, 3);
  assert.equal(prizes.body.prizes.default[0].skin, '');
  assert.equal((await call(env, '/admin/season-prizes', f.admin, { key: 'default', reset: true, revision: 2 })).status, 200);
  assert.equal((await call(env, '/season/prizes')).body.prizes.default, undefined);
});

test('seasons by number: 0, the test one, is all history validated before 1 December 2026; 1 «winter» the three months after', async t => {
  const { env } = await fixture(t);
  await completeMatch(env, 'season-zero-old-01', '2026-03-01T10:00:00.000Z');
  await completeMatch(env, 'season-zero-last-1', '2026-11-30T23:59:59.000Z');
  await completeMatch(env, 'season-one-first-1', '2026-12-01T00:00:00.000Z');
  const zero = await call(env, '/season/standings?season=0');
  assert.equal(zero.status, 200);
  assert.equal(zero.body.season, 0); assert.equal(zero.body.name, 'test');
  assert.equal(zero.body.from, 0); assert.equal(zero.body.to, Date.UTC(2026, 11, 1));
  assert.equal(zero.body.matches, 2);
  const one = await call(env, '/season/standings?season=1');
  assert.equal(one.body.name, 'winter'); assert.equal(one.body.matches, 1);
  // The page refuses any other policy (web/modules/34-seasons-00-api.js): the season's table showed an error on 1.12.
  assert.deepEqual([one.body.policy.minGames, one.body.policy.tzOffsetHours], [3, 0]);
  assert.equal(one.body.from, Date.UTC(2026, 11, 1)); assert.equal(one.body.to, Date.UTC(2027, 1, 28, 21));
  for (const bad of ['season=2', 'season=-1', 'season=x', 'season=1.5'])
    assert.equal((await call(env, '/season/standings?' + bad)).status, 400, bad);
  // A season's own prizes are kept under S<number>.
  const f = await fixture(t);
  assert.equal((await call(f.env, '/admin/season-prizes', f.mod, { key: 'S1', places: [{ text: 'Winter' }], revision: 0 })).status, 200);
  assert.equal((await call(f.env, '/admin/season-prizes', f.mod, { key: 'S2', places: [], revision: 1 })).status, 400);
});

test('a season reads its own matches alone, by the moment of the result in either form it is written', async t => {
  const { env } = await fixture(t), table = async no => { const { body } = await call(env, '/season/standings?season=' + no); return [body.matches, body.pendingMatches]; };
  // The database writes a moment without the T, the W3Champions import with it.
  const moments = { 0: ['2026-11-30 23:59:59', '2026-11-30T23:59:59.999Z'],
    1: ['2026-12-01 00:00:00', '2026-12-01T00:00:00.000Z', '2027-02-28 20:59:59', '2027-02-28T20:59:59.999Z'], after: ['2027-02-28 21:00:00', '2027-02-28T21:00:00.000Z'] };
  for (const [season, list] of Object.entries(moments)) for (const [i, at] of list.entries()) await completeMatch(env, `season-${season}-moment-${i}`, at);
  assert.deepEqual([await table(0), await table(1)], [[2, 0], [4, 0]]);
  // A match off the ranked maps is in no table, nor one whose lobby was hosted on another map.
  env.db.exec("UPDATE matches SET map_name='Another map' WHERE id='season-1-moment-0'");
  env.db.exec(`INSERT INTO bots(id,name,collector_id) VALUES('bot','Test bot','test');
    INSERT INTO bot_games(id,bot_id,game_name,map_name,started_at,payload_hash,ladder_match_id)
      VALUES('lobby','bot','Test game','Another map','2026-12-01T00:00:00.000Z','${'0'.repeat(64)}','season-1-moment-1')`);
  assert.deepEqual(await table(1), [2, 0]);
  env.db.exec("DELETE FROM mmr_events WHERE match_id='season-1-moment-2'; DELETE FROM mmr_settlements WHERE match_id='season-1-moment-2'");
  assert.deepEqual(await table(1), [1, 1], 'a match without its rating is counted as one that waits');
  const asked = [], prepare = env.DB.prepare;
  env.DB.prepare = sql => { asked.push(sql); return prepare(sql); };
  await table(1);
  const plan = env.db.prepare('EXPLAIN QUERY PLAN ' + asked.find(sql => /eligible AS/.test(sql))).all().map(row => row.detail).join('\n');
  assert.match(plan, /SEARCH m USING INDEX matches_rated \(mmr_pool=\? AND finalized_at>\? AND finalized_at<\?\)/);
  assert.doesNotMatch(plan, /SCAN (m|h|e|r|p)\b/);
});
