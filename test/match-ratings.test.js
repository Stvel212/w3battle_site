import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/worker.js';
import { settleMmr } from '../src/mmr.js';
import { environment, request } from './helpers.js';

const game = (e, id, { ranked = 1, status = 'validated' } = {}) => {
  e.db.exec(`INSERT INTO matches(id,map_version,map_name,ranked,status,finalized_at) VALUES('${id}','1.59c','Survival Chaos Reborn',${ranked},'pending',NULL)`);
  for (let slot = 0; slot < 4; slot++) e.db.exec(`INSERT OR IGNORE INTO players(id,battletag) VALUES('P#${slot}','P#${slot}');
    INSERT INTO match_players(match_id,slot,player_id,game_name) VALUES('${id}',${slot},'P#${slot}','P${slot}');
    INSERT INTO reports(match_id,player_id,result) VALUES('${id}','P#${slot}','${slot === 1 ? 'WIN' : 'LOSS'}');`);
  e.db.exec(`UPDATE matches SET status='${status}',finalized_at='2026-12-10 10:00:00' WHERE id='${id}'`);
};

test('the ratings of many matches come with one request, and are those of each match\'s own answer', async t => {
  const e = await environment(t), ask = async path => { const r = await worker.fetch(request(path), e); return { status: r.status, body: await r.json() }; };
  for (const id of ['rated-game-0001', 'rated-game-0002']) game(e, id);
  game(e, 'a-test-game-001', { ranked: 0 }), game(e, 'still-open-0001', { status: 'pending' });
  await settleMmr(e.DB);
  const { status, body } = await ask('/v1/ratings?matches=rated-game-0001,rated-game-0002,a-test-game-001,still-open-0001,unknown-game-01');
  assert.equal(status, 200);
  assert.deepEqual(Object.keys(body.ratings).sort(), ['rated-game-0001', 'rated-game-0002']);
  for (const id of Object.keys(body.ratings)) {
    const { body: match } = await ask('/v1/matches/' + id);
    assert.deepEqual(body.ratings[id], Object.fromEntries(match.players.map(p => [p.slot, [p.mmr_before, p.mmr_change]])));
    assert.ok(body.ratings[id][1][1] > 0 && body.ratings[id][0][1] < 0);
  }
  for (const wrong of ['', '?matches=', '?matches=short', '?matches=' + Array.from({ length: 61 }, (_, i) => 'some-game-id-' + i).join(',')])
    assert.equal((await ask('/v1/ratings' + wrong)).status, 400);
});

test('every match is found by its key', async t => {
  const e = await environment(t), prepare = e.DB.prepare; let sql;
  e.DB.prepare = text => { sql = text; return prepare(text); };
  await worker.fetch(request('/v1/ratings?matches=rated-game-0001'), e);
  const plan = e.db.prepare('EXPLAIN QUERY PLAN ' + sql).all().map(r => r.detail);
  assert.equal(plan.filter(step => /^SCAN/.test(step)).length, 1, plan.join('; '));
  assert.match(plan[0], /^SCAN asked/);
});
