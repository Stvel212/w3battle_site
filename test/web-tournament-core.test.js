import test from 'node:test';
import assert from 'node:assert/strict';
import { advanceIfDone, groupTables, planAll, standings, startRounds } from '../src/web-tournament-core.js';
import { call, create, finishLobby, fixture, get, join, mutate } from './web-tournament-helpers.js';

function tournament(format, size, lobbySize, advance) {
  return { format, lobbySize, advance, swissRounds: 3, finalTop: true, groupGames: 2,
    groupAdvance: Math.min(2, lobbySize - 1), points: Array.from({ length: lobbySize }, (_, i) => lobbySize - i - 1),
    seeds: Array.from({ length: size }, (_, i) => `Player${i}#1234`), lobbySeq: 0, status: 'running', rounds: [] };
}

test('all bracket formats terminate with unique players and match the published plan', () => {
  for (const format of ['se', 'swiss', 'groups']) for (const size of [2, 3, 4, 5, 7, 8, 9, 16, 17, 127, 128]) {
    for (const lobbySize of [2, 3, 4]) for (let advance = 1; advance < lobbySize; advance++) {
      const t = tournament(format, size, lobbySize, advance);
      const plan = planAll(t, size);
      t.rounds = startRounds(t, 10);
      for (let guard = 0; guard < 30 && t.status === 'running'; guard++) {
        const round = t.rounds.at(-1), players = round.lobbies.flatMap(l => l.players);
        assert.equal(new Set(players).size, players.length);
        for (const l of round.lobbies) {
          assert.ok(l.players.length > 0 && l.players.length <= lobbySize);
          if (!l.bye) l.places = Object.fromEntries(l.players.map((bt, i) => [bt, i + 1]));
        }
        advanceIfDone(t, 20);
      }
      assert.equal(t.status, 'finished', `${format}/${size}/${lobbySize}/${advance}`);
      assert.deepEqual(t.rounds.map(r => ({ stage: r.stage, players: r.lobbies.reduce((s, l) => s + l.players.length, 0),
        lobbies: r.lobbies.length })), plan);
      assert.equal(standings(t).length, size);
      assert.equal(new Set(standings(t).map(p => p.bt)).size, size);
    }
  }
});

test('small elimination lobbies eliminate by result and playoffs never change group tiebreaks', () => {
  const elimination = tournament('se', 5, 4, 3);
  assert.deepEqual(planAll(elimination, 5).map(r => r.players), [5, 3]);
  const t = tournament('groups', 8, 4, 1);
  t.groupGames = 1;
  t.rounds = startRounds(t, 10);
  for (const l of t.rounds[0].lobbies) l.places = Object.fromEntries(l.players.map((bt, i) => [bt, i + 1]));
  advanceIfDone(t, 20);
  const before = groupTables(t);
  const final = t.rounds.at(-1).lobbies[0];
  final.places = Object.fromEntries([...final.players].reverse().map((bt, i) => [bt, i + 1]));
  advanceIfDone(t, 30);
  assert.deepEqual(groupTables(t), before);
});

test('Swiss byes award points and Swiss finalists use the same tiebreak as standings', () => {
  const t = tournament('swiss', 5, 2, 1);
  t.swissRounds = 1; t.finalTop = false;
  t.rounds = startRounds(t, 10);
  const bye = t.rounds[0].lobbies.find(l => l.bye);
  for (const l of t.rounds[0].lobbies) if (!l.bye) l.places = Object.fromEntries(l.players.map((bt, i) => [bt, i + 1]));
  advanceIfDone(t, 20);
  assert.equal(standings(t).find(p => p.bt === bye.players[0]).points, 1);
  assert.equal(t.status, 'finished');
});

for (const format of ['swiss', 'groups']) test(`${format} lifecycle persists through every API round`, async t => {
  const f = await fixture(t), { id } = await create(f, { format, size: 7, swissRounds: 2, groupGames: 2 });
  await join(f, id, 7);
  await mutate(f, id, 'action', { action: 'start' });
  for (let guard = 0; guard < 20; guard++) {
    const view = await get(f, id);
    if (view.status === 'finished') break;
    assert.equal((await finishLobby(f, id, view.rounds.at(-1).lobbies.find(l => !l.done))).status, 200);
  }
  const view = await get(f, id);
  assert.equal(view.status, 'finished');
  assert.equal(view.standings.length, 7);
  assert.ok(view.standings.some(p => p.points > 0));
  assert.equal(view.rounds.at(-1).stage, 'final');
  if (format === 'groups') assert.equal(view.groups.length, 2);
  assert.equal((await call(f.env, '/tournaments/list')).body.tournaments[0].champion, view.champion);
});
