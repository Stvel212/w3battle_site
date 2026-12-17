import test from 'node:test';
import assert from 'node:assert/strict';
import { call, create, fixture, join, mutate, now } from './web-tournament-helpers.js';

const later = { now: now + 86400000 };
const see = async (f, id) => (await call(f.env, '/tournaments/get?id=' + id, f.mod)).body;

test('substitutes register after the main registration closes, until the organizer closes the list', async t => {
  const f = await fixture(t), { id } = await create(f, { size: 4, lobbySize: 2 });
  await join(f, id, 4);
  await mutate(f, id, 'action', { action: 'close' });
  const late = f.players[10];
  assert.equal((await call(f.env, '/tournaments/register', late, { id })).body.error, 'closed');
  // A player of the tournament is not a substitute as well.
  assert.equal((await call(f.env, '/tournaments/register', f.players[0], { id, sub: true })).body.error, 'already');
  assert.equal((await call(f.env, '/tournaments/register', late, { id, sub: true })).status, 200);
  assert.equal((await call(f.env, '/tournaments/register', late, { id, sub: true })).status, 200);
  let view = (await call(f.env, `/tournaments/get?id=${id}`, late)).body;
  assert.deepEqual(view.subs.map(p => p.bt), [late.bt]);
  assert.equal(view.me.sub, true); assert.equal(view.subsOpen, true);
  assert.equal(view.bench, undefined);
  // Still open once the tournament runs; the organizer closes and opens it, adds and removes substitutes.
  await mutate(f, id, 'action', { action: 'start' });
  assert.equal((await call(f.env, '/tournaments/register', f.players[11], { id, sub: true })).status, 200);
  assert.equal((await call(f.env, '/tournaments/unregister', f.players[11], { id, sub: true })).status, 200);
  assert.equal((await mutate(f, id, 'action', { action: 'subsopen', open: false })).status, 200);
  assert.equal((await call(f.env, '/tournaments/register', f.players[12], { id, sub: true })).body.error, 'closed');
  assert.equal((await mutate(f, id, 'action', { action: 'subadd', battletag: f.players[12].bt })).status, 200);
  assert.equal((await mutate(f, id, 'action', { action: 'subadd', battletag: f.players[0].bt })).body.error, 'already');
  assert.equal((await mutate(f, id, 'action', { action: 'subremove', battletag: f.players[12].bt })).status, 200);
  assert.equal((await mutate(f, id, 'action', { action: 'subsopen', open: true })).status, 200);
  view = await see(f, id);
  assert.deepEqual(view.subs.map(p => p.bt), [late.bt]);
  assert.ok(view.log.some(e => e.type === 'subjoin'));
  // Only the organizer and the staff manage the list.
  assert.equal((await mutate(f, id, 'action', { action: 'subsopen', open: false }, f.players[3])).status, 403);
});

test('single elimination: a substitute is swapped into a running bracket, the marked winners stay', async t => {
  const f = await fixture(t), { id } = await create(f, { size: 8, lobbySize: 2 });
  await join(f, id, 8);
  await mutate(f, id, 'action', { action: 'start' });
  const sub = f.players[12];
  await call(f.env, '/tournaments/register', sub, { id, sub: true }, later);
  let view = await see(f, id);
  const [a, b, c] = view.rounds[0].lobbies;
  // Winners of two games are marked; a player of the third game is swapped out.
  assert.equal((await mutate(f, id, 'result', { lobby: a.id, winner: a.players[1].bt })).status, 200);
  assert.equal((await mutate(f, id, 'result', { lobby: b.id, winner: b.players[0].bt })).status, 200);
  const out = c.players[0].bt;
  assert.equal((await mutate(f, id, 'action', { action: 'swap', out, in: sub.bt }, f.players[0])).status, 403);
  assert.equal((await mutate(f, id, 'action', { action: 'swap', out, in: 'Nobody#1111' })).body.error, 'bad_swap');
  const r = await mutate(f, id, 'action', { action: 'swap', out, in: sub.bt });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  view = await see(f, id);
  assert.equal(view.status, 'running');
  const [a2, b2, c2] = view.rounds[0].lobbies;
  assert.equal(a2.done, true); assert.equal(a2.players.find(p => p.place === 1).bt, a.players[1].bt);
  assert.equal(b2.done, true); assert.equal(b2.players.find(p => p.place === 1).bt, b.players[0].bt);
  assert.deepEqual(c2.players.map(p => p.bt), [sub.bt, c.players[1].bt]);
  assert.equal(c2.players[0].seed, c.players[0].seed);
  assert.deepEqual(view.subs, []);
  assert.equal(view.players.find(p => p.bt === sub.bt).sel, true);
  assert.equal(view.players.find(p => p.bt === out).sel, false);
  assert.ok(view.bench.includes(out));
  // The new player plays on: the next round has him, also when an earlier game is corrected.
  for (const l of view.rounds[0].lobbies.filter(l => !l.done)) {
    const winner = l.players.some(p => p.bt === sub.bt) ? sub.bt : l.players[0].bt;
    assert.equal((await mutate(f, id, 'result', { lobby: l.id, winner })).status, 200);
  }
  view = await see(f, id);
  assert.ok(view.rounds[1].lobbies.some(l => l.players.some(p => p.bt === sub.bt)));
  assert.equal((await mutate(f, id, 'result', { lobby: a.id, winner: a.players[0].bt })).status, 200);
  view = await see(f, id);
  assert.ok(view.rounds[1].lobbies.some(l => l.players.some(p => p.bt === sub.bt)));
  assert.ok(!view.rounds[1].lobbies.some(l => l.players.some(p => p.bt === out)));
  // A player knocked out of the bracket is not swapped.
  const lost = view.rounds[0].lobbies[1].players.find(p => p.place !== 1).bt;
  assert.equal((await mutate(f, id, 'action', { action: 'swap', out: lost, in: out })).body.error, 'swap_out');
  // A player of a played game of the current round: that game's result is cleared, the others stay.
  const [x, y] = view.rounds[1].lobbies;
  await mutate(f, id, 'result', { lobby: x.id, winner: x.players[0].bt });
  assert.equal((await mutate(f, id, 'action', { action: 'swap', out: x.players[1].bt, in: out })).status, 200);
  view = await see(f, id);
  assert.equal(view.rounds[1].lobbies[0].done, false);
  assert.equal(view.rounds[1].lobbies[0].players[1].bt, out);
  assert.equal(view.rounds[1].lobbies[1].id, y.id);
  assert.equal(view.rounds[0].lobbies.filter(l => l.done).length, 4);
});

test('single elimination before the start: the swap changes the picked participants and the draw', async t => {
  const f = await fixture(t), { id } = await create(f, { size: 4, lobbySize: 2 });
  await join(f, id, 5);
  assert.equal((await mutate(f, id, 'action', { action: 'draw', mode: 'manual', groups: [[f.players[0].bt, f.players[1].bt], [f.players[2].bt, f.players[3].bt]] })).status, 200);
  let view = await see(f, id);
  assert.deepEqual(view.bench, [f.players[4].bt]);
  assert.equal((await mutate(f, id, 'action', { action: 'swap', out: f.players[2].bt, in: f.players[4].bt })).status, 200);
  view = await see(f, id);
  assert.deepEqual(view.draw, [[f.players[0].bt, f.players[1].bt], [f.players[4].bt, f.players[3].bt]]);
  assert.deepEqual(view.players.filter(p => p.sel).map(p => p.bt).sort(), [0, 1, 3, 4].map(i => f.players[i].bt).sort());
  await mutate(f, id, 'action', { action: 'start' });
  view = await see(f, id);
  assert.deepEqual(view.rounds[0].lobbies[1].players.map(p => p.bt), [f.players[4].bt, f.players[3].bt]);
});

async function teamCup(f) {
  const { id } = await create(f, { mode: 'team', teamCount: 4, teamRounds: 1, teamGames: 2 });
  await join(f, id, 13);
  await mutate(f, id, 'action', { action: 'close' });
  const bt = i => f.players[i].bt;
  const r = await mutate(f, id, 'action', { action: 'teams', teams: [0, 1, 2, 3].map(i => ({ name: `T${i}`, captain: bt(i * 3), members: [bt(i * 3), bt(i * 3 + 1), bt(i * 3 + 2)] })) });
  assert.equal(r.status, 200, JSON.stringify(r.body));
  return { id, bt };
}

test('team tournament: editing the grid keeps the winners of the matches that stay', async t => {
  const f = await fixture(t), { id } = await teamCup(f);
  assert.equal((await mutate(f, id, 'action', { action: 'schedule', mode: 'manual', rounds: [[[0, 1], [2, 3], [0, 2], [1, 3]]] })).status, 200);
  let m = (await see(f, id)).team.sched[0].matches;
  await mutate(f, id, 'action', { action: 'winner', match: m[0].id, team: 1 });
  await mutate(f, id, 'action', { action: 'winner', match: m[2].id, team: 2 });
  await mutate(f, id, 'action', { action: 'rep', match: m[1].id, team: 2, rep: f.players[7].bt });
  assert.equal((await mutate(f, id, 'action', { action: 'schedule', mode: 'manual', rounds: [[[1, 0], [2, 3], [0, 3], [1, 2]]] })).status, 200);
  const after = (await see(f, id)).team.sched[0].matches;
  assert.equal(after[0].id, m[0].id); assert.equal(after[0].winner, 1);
  assert.equal(after[1].id, m[1].id); assert.equal(after[1].reps[0], f.players[7].bt);
  // The matches whose teams changed are new and have no winner.
  assert.equal(after[2].winner, null); assert.equal(after[3].winner, null);
  assert.ok(!after.some(x => x.id === m[2].id));
  // Running: the organizer's grid may still be corrected, the played matches keep their results.
  assert.equal((await mutate(f, id, 'action', { action: 'start' })).status, 200);
  m = after;
  assert.equal((await mutate(f, id, 'action', { action: 'schedule', mode: 'manual', rounds: [[[0, 1], [2, 3], [0, 2], [1, 3]]] })).status, 200);
  const running = (await see(f, id)).team.sched[0].matches;
  assert.equal(running[0].winner, 1); assert.equal(running[0].id, m[0].id);
  assert.equal((await mutate(f, id, 'action', { action: 'schedule', mode: 'random' })).body.error, 'bad_state');
});

test('team tournament: a substitute takes a team member\'s place without stopping the tournament', async t => {
  const f = await fixture(t), { id, bt } = await teamCup(f);
  await mutate(f, id, 'action', { action: 'schedule', mode: 'manual', rounds: [[[0, 1], [2, 3], [0, 2], [1, 3]]] });
  let m = (await see(f, id)).team.sched[0].matches;
  await mutate(f, id, 'action', { action: 'rep', match: m[0].id, team: 0, rep: bt(1) });
  await mutate(f, id, 'action', { action: 'rep', match: m[2].id, team: 0, rep: bt(2) });
  await mutate(f, id, 'action', { action: 'winner', match: m[0].id, team: 0 });
  await mutate(f, id, 'action', { action: 'winner', match: m[1].id, team: 3 });
  await mutate(f, id, 'action', { action: 'start' });
  const sub = f.players[15];
  assert.equal((await call(f.env, '/tournaments/register', sub, { id, sub: true }, later)).status, 200);
  let view = await see(f, id);
  // The applicant left out of the teams waits as well.
  assert.deepEqual(view.bench.sort(), [bt(12), sub.bt].sort());
  // The captain and a member who played: the played match keeps him, the coming one gets the substitute.
  assert.equal((await mutate(f, id, 'action', { action: 'swap', out: bt(1), in: sub.bt })).status, 200);
  assert.equal((await mutate(f, id, 'action', { action: 'swap', out: bt(2), in: bt(12) })).status, 200);
  assert.equal((await mutate(f, id, 'action', { action: 'swap', out: bt(0), in: bt(2) })).status, 200);
  view = await see(f, id);
  assert.equal(view.status, 'running');
  assert.equal(view.team.teams[0].captain, bt(2));
  assert.deepEqual(view.team.teams[0].members, [bt(2), sub.bt, bt(12)]);
  m = view.team.sched[0].matches;
  assert.equal(m[0].winner, 0); assert.equal(m[0].reps[0], bt(1));
  assert.equal(m[1].winner, 3);
  assert.equal(m[2].reps[0], bt(12));
  assert.deepEqual(view.subs, []);
  assert.ok(view.log.some(e => e.type === 'swap'));
});

test('team tournament: the organizer exchanges players of two teams and names another captain', async t => {
  const f = await fixture(t), { id, bt } = await teamCup(f);
  await mutate(f, id, 'action', { action: 'schedule', mode: 'manual', rounds: [[[0, 1], [2, 3], [0, 2], [1, 3]]] });
  let m = (await see(f, id)).team.sched[0].matches;
  await mutate(f, id, 'action', { action: 'rep', match: m[0].id, team: 0, rep: bt(1) });
  await mutate(f, id, 'action', { action: 'rep', match: m[0].id, team: 1, rep: bt(4) });
  await mutate(f, id, 'action', { action: 'rep', match: m[2].id, team: 2, rep: bt(6) });
  await mutate(f, id, 'action', { action: 'winner', match: m[2].id, team: 2 });
  // A player of the same team is not an exchange; only the organizer edits.
  assert.equal((await mutate(f, id, 'action', { action: 'swap', out: bt(1), in: bt(2) })).body.error, 'bad_swap');
  assert.equal((await mutate(f, id, 'action', { action: 'swap', out: bt(1), in: bt(4) }, f.players[0])).status, 403);
  assert.equal((await mutate(f, id, 'action', { action: 'swap', out: bt(1), in: bt(4) })).status, 200);
  // A captain exchanged: the other player leads the team now; the played match keeps who played it.
  assert.equal((await mutate(f, id, 'action', { action: 'swap', out: bt(0), in: bt(6) })).status, 200);
  let view = await see(f, id);
  assert.deepEqual(view.team.teams[0].members, [bt(6), bt(4), bt(2)]);
  assert.deepEqual(view.team.teams[1].members, [bt(3), bt(1), bt(5)]);
  assert.deepEqual(view.team.teams[2].members, [bt(0), bt(7), bt(8)]);
  assert.equal(view.team.teams[0].captain, bt(6)); assert.equal(view.team.teams[2].captain, bt(0));
  m = view.team.sched[0].matches;
  assert.deepEqual(m[0].reps, [bt(4), bt(1)]);
  assert.equal(m[2].reps[1], bt(6)); assert.equal(m[2].winner, 2);
  assert.ok(view.log.some(e => e.type === 'swap' && e.text.includes('↔')));
  // Another member is named the captain.
  assert.equal((await mutate(f, id, 'action', { action: 'captain', team: 0, battletag: bt(9) })).body.error, 'bad_teams');
  assert.equal((await mutate(f, id, 'action', { action: 'captain', team: 0, battletag: bt(2) }, f.players[6])).status, 403);
  assert.equal((await mutate(f, id, 'action', { action: 'captain', team: 0, battletag: bt(2) })).status, 200);
  view = await see(f, id);
  assert.equal(view.team.teams[0].captain, bt(2));
  assert.ok(view.log.some(e => e.type === 'captain'));
});

test('the organizer and the staff see the linked Discord of the applicants and substitutes, nobody else does', async t => {
  const f = await fixture(t), { id } = await create(f, { size: 4, lobbySize: 2 });
  await join(f, id, 3);
  const link = (u, did, name) => f.env.db.prepare('UPDATE web_users SET discord_id=?,discord_name=? WHERE id=?').run(did, name, u.id);
  link(f.players[1], '111', 'one'); link(f.players[10], '222', 'ten');
  // A substitute added by the organizer has no site account in the list: found by the BattleTag.
  assert.equal((await mutate(f, id, 'action', { action: 'subadd', battletag: f.players[10].bt })).status, 200);
  const view = await see(f, id);
  assert.deepEqual(view.discord, { [f.players[1].bt]: { id: '111', name: 'one' }, [f.players[10].bt]: { id: '222', name: 'ten' } });
  assert.equal((await call(f.env, `/tournaments/get?id=${id}`, f.admin)).body.discord[f.players[1].bt].id, '111');
  assert.equal((await call(f.env, `/tournaments/get?id=${id}`, f.players[1])).body.discord, undefined);
  assert.equal((await call(f.env, `/tournaments/get?id=${id}`)).body.discord, undefined);
});
