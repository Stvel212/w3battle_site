import test from 'node:test';
import assert from 'node:assert/strict';
import { setTeams, teamCommand, checkTeamRound, teamStandings, teamsFull, regOpen, settleDraft, PICK_MS } from '../src/web-tournament-team.js';
import { tournamentFields, tournamentBrief, tournamentFull } from '../src/web-tournament-view.js';

function room(count) {
  const f = tournamentFields({ title: 'Team cup', mode: 'team', teamCount: count, regEnd: 1000 });
  const t = { ...f, status: 'registration', players: Array.from({ length: 40 }, (_, i) => ({ uid: i + 1, bt: `P${i + 1}#100${i}`, at: 1 })), seeds: [], rounds: [], lobbySeq: 0, log: [] };
  return { t, bt: i => t.players[i].bt, user: i => ({ id: i + 1, bt: t.players[i].bt }) };
}

test('team tournament: the organizer sets the number of teams', () => {
  const f = tournamentFields({ title: 'Team cup', mode: 'team', teamCount: 6 });
  assert.equal(f.mode, 'team'); assert.equal(f.teamCount, 6); assert.equal(f.size, 0); assert.equal(f.lobbySize, 4);
  assert.throws(() => tournamentFields({ title: 'Team cup', mode: 'team', teamCount: 1 }), /integer|bad_team_count/);
  assert.equal(tournamentFields({ title: 'Team cup' }).teamCount, 0);
});

test('team tournament: ready, rolls, snake picks, timeout and frozen teams', () => {
  const { t, bt, user } = room(4);
  assert.equal(regOpen(t, 1), true); assert.equal(regOpen(t, 1000), false);
  const now = 2000;
  assert.throws(() => setTeams(t, [0, 1, 2].map(i => ({ captain: bt(i), members: [bt(i)] }))), /bad_teams/);
  setTeams(t, [0, 1, 2, 3].map(i => ({ captain: bt(i), members: [bt(i)] })));
  // Ready: not before the captains are named, only by a captain; the room opens when all are ready.
  assert.throws(() => teamCommand(t, user(10), { op: 'ready' }, now), /forbidden/);
  assert.throws(() => teamCommand(t, user(0), { op: 'ready' }, 1), /bad_state/);
  [0, 1, 2].forEach(i => teamCommand(t, user(i), { op: 'ready' }, now));
  assert.equal(t.draft, null);
  assert.throws(() => teamCommand(t, user(0), { op: 'roll' }, now), /bad_state/);
  teamCommand(t, user(3), { op: 'ready' }, now);
  assert.equal(t.draft.phase, 'roll');
  // Rolls: 0..100, once each (again after a tie only).
  [0, 1, 2, 3].forEach(i => { teamCommand(t, user(i), { op: 'roll' }, now); });
  while (t.draft.phase === 'roll') {
    [0, 1, 2, 3].forEach(i => { try { teamCommand(t, user(i), { op: 'roll' }, now); } catch { /* not needed */ } });
  }
  assert.equal(t.draft.phase, 'pick');
  const order = t.draft.order;
  assert.deepEqual([...order].sort(), [0, 1, 2, 3]);
  // The snake: 1 2 3 4 4 3 2 1.
  assert.deepEqual(t.draft.seq, [...order, ...order.slice().reverse()]);
  // Only the one whose turn it is picks, a taken player is not in the list.
  const first = order[0], second = order[1];
  assert.throws(() => teamCommand(t, user(second), { op: 'draftpick', bt: bt(20) }, now), /not_your_turn/);
  assert.throws(() => teamCommand(t, user(first), { op: 'draftpick', bt: bt(first) }, now), /bad_teams/);
  teamCommand(t, user(first), { op: 'draftpick', bt: bt(20) }, now);
  assert.deepEqual(t.teams[first].members, [bt(first), bt(20)]);
  assert.throws(() => teamCommand(t, user(second), { op: 'draftpick', bt: bt(20) }, now), /bad_teams/);
  // The time is up: a random player is picked for the captain.
  assert.equal(settleDraft(t, now + PICK_MS - 1), false);
  assert.equal(settleDraft(t, now + PICK_MS + 5), true);
  assert.equal(t.teams[second].members.length, 2);
  // The rest are picked by the captains.
  while (t.draft.phase === 'pick') {
    const free = t.players.find(p => !t.teams.some(x => x.members.includes(p.bt))).bt;
    teamCommand(t, user(t.draft.seq[t.draft.pos]), { op: 'draftpick', bt: free }, now);
  }
  assert.equal(t.draft.phase, 'done'); assert.equal(teamsFull(t), true);
  // Frozen: the chat still works, the picks do not.
  teamCommand(t, user(0), { op: 'say', text: 'gg' }, now);
  assert.equal(t.draft.log.at(-1).k, 'msg');
  assert.throws(() => teamCommand(t, user(0), { op: 'draftpick', bt: bt(39) }, now), /not_your_turn/);
});

test('team tournament: a captain resigns, the team is dissolved and the admin names a new captain', () => {
  const { t, bt, user } = room(4);
  setTeams(t, [0, 1, 2, 3].map(i => ({ captain: bt(i), members: [bt(i)] })));
  [0, 1, 2, 3].forEach(i => teamCommand(t, user(i), { op: 'ready' }, 2000));
  assert.equal(t.draft.phase, 'roll');
  teamCommand(t, user(1), { op: 'resign' }, 2000);
  assert.equal(t.teams[1].captain, null); assert.deepEqual(t.teams[1].members, []);
  assert.equal(t.draft, null); assert.deepEqual(t.ready, {});
  assert.throws(() => teamCommand(t, user(1), { op: 'ready' }, 2000), /forbidden/);
  assert.equal(t.teams[0].captain, bt(0));
  setTeams(t, [0, 1, 2, 3].map(i => ({ captain: bt(i === 1 ? 5 : i), members: [bt(i === 1 ? 5 : i)] })));
  assert.equal(t.teams[1].captain, bt(5));
});

test('team tournament: matches of representatives and the team table', () => {
  const { t, bt, user } = room(6);
  setTeams(t, [0, 1, 2, 3, 4, 5].map(i => ({ captain: bt(i), members: [bt(i), bt(10 + i), bt(20 + i)] })));
  assert.equal(teamsFull(t), true);
  teamCommand(t, user(0), { op: 'pick', rep: bt(10) }, 5000);
  assert.equal(t.picks[0], bt(10));
  assert.throws(() => teamCommand(t, user(0), { op: 'pick', rep: bt(11) }, 5000), /bad_teams/);
  const reps = [bt(0), bt(11), bt(22)];
  checkTeamRound(t, [reps]);
  checkTeamRound(t, [[bt(0), bt(1), bt(2), bt(3)]]);
  assert.throws(() => checkTeamRound(t, [[bt(0)]]), /bad_round/);
  assert.throws(() => checkTeamRound(t, [[bt(0), bt(10)]]), /bad_round/);
  assert.throws(() => checkTeamRound(t, [[bt(0), bt(1), bt(2), bt(3), bt(4)]]), /bad_round/);
  t.rounds.push({ stage: 'custom', lobbies: [{ id: 1, players: reps, places: { [reps[0]]: 2, [reps[1]]: 1, [reps[2]]: 3 } }] });
  const st = teamStandings(t);
  assert.equal(st[0].name, 'P2'); assert.equal(st[0].points, 3);
  const full = tournamentFull({ ...t, id: 1, revision: 1, status: 'running' }, user(0));
  assert.equal(full.team.capIdx, 0); assert.equal(full.team.myTeam, 0); assert.equal(full.mode, 'team');
  assert.equal(tournamentBrief({ ...t, id: 1, revision: 1 }).teamCount, 6);
});
