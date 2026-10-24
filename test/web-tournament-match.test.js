import test from 'node:test';
import assert from 'node:assert/strict';
import { call, create, fixture, get, join, mutate } from './web-tournament-helpers.js';
import { completeMatch, rankingSnapshot } from './web-season-helpers.js';

test('linked tournament results must agree with actual match roster and winner; ranking is immutable', async t => {
  const f = await fixture(t), { id } = await create(f, { format: 'swiss', swissRounds: 2, finalTop: false });
  await join(f, id, 4);
  const tags = f.players.slice(0, 4).map(u => u.bt);
  const matchId = 'tournament-linked-01';
  await completeMatch(f.env, matchId, '2026-10-24T00:00:00.000Z', { tags, winner: 2 });
  await completeMatch(f.env, 'tournament-other-001', '2026-10-24T00:00:00.000Z');
  const before = rankingSnapshot(f.env);
  await mutate(f, id, 'action', { action: 'start' });
  let view = await get(f, id), lobby = view.rounds[0].lobbies[0];
  const bad = Object.fromEntries(tags.map((bt, i) => [bt, i + 1]));
  const good = { [tags[2]]: 1, [tags[0]]: 2, [tags[1]]: 3, [tags[3]]: 4 };
  assert.equal((await mutate(f, id, 'result', { lobby: lobby.id, places: bad, game: matchId })).body.error, 'game_result_mismatch');
  assert.equal((await mutate(f, id, 'result', { lobby: lobby.id, places: good, game: '#99999' })).body.error, 'game_not_found');
  assert.equal((await mutate(f, id, 'result', { lobby: lobby.id, places: good, game: 'tournament-other-001' })).body.error, 'game_roster_mismatch');
  assert.equal((await mutate(f, id, 'result', { lobby: lobby.id, places: good, game: matchId })).status, 200);
  view = await get(f, id);
  assert.equal(view.rounds[0].lobbies[0].matchId, matchId);
  assert.equal((await mutate(f, id, 'result', { lobby: view.rounds[1].lobbies[0].id, places: good, game: matchId })).body.error, 'game_already_used');
  assert.deepEqual(rankingSnapshot(f.env), before);
});

test('game numbers resolve only to one validated match and deleted events cannot be recreated by stale writes', async t => {
  const f = await fixture(t), { id } = await create(f);
  await join(f, id, 4);
  const tags = f.players.slice(0, 4).map(u => u.bt), matchId = 'tournament-number-01';
  await completeMatch(f.env, matchId, '2026-10-24T00:00:00.000Z', { tags });
  f.env.db.prepare("INSERT INTO bots(id,name,collector_id) VALUES('number','Bot','test')").run();
  f.env.db.prepare(`INSERT INTO bot_games(id,bot_id,game_name,map_name,started_at,payload_hash,ladder_match_id,game_number)
    VALUES('number-game','number','Match 293','Survival Chaos Reborn','2026-10-24',?,?,293)`)
    .run('0'.repeat(64), matchId);
  await mutate(f, id, 'action', { action: 'start' });
  const view = await get(f, id), lobby = view.rounds[0].lobbies[0];
  const places = Object.fromEntries(tags.map((bt, i) => [bt, i + 1]));
  assert.equal((await mutate(f, id, 'result', { lobby: lobby.id, places, game: '#293' })).status, 200);
  assert.equal((await get(f, id)).rounds[0].lobbies[0].matchId, matchId);
  const current = await get(f, id);
  assert.equal((await mutate(f, id, 'action', { action: 'delete' }, f.owner)).status, 200);
  assert.equal((await call(f.env, '/tournaments/save', f.mod, { id, revision: current.revision, fields: { title: 'Recreate' } })).status, 404);
});
