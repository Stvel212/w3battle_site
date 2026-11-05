import test from 'node:test';
import assert from 'node:assert/strict';
import { setTeams, teamCommand, checkTeamRound, teamStandings, teamsFull, regOpen } from '../src/web-tournament-team.js';
import { tournamentFields, tournamentBrief, tournamentFull } from '../src/web-tournament-view.js';

test('team tournament: captains draft their teams, representatives and the team table', () => {
  const f = tournamentFields({ title: 'Team cup', mode: 'team', regEnd: Date.now() + 1000 });
  assert.equal(f.mode, 'team'); assert.equal(f.format, 'custom'); assert.equal(f.lobbySize, 4); assert.equal(f.size, 0);
  const t = { ...f, status: 'registration', players: Array.from({ length: 30 }, (_, i) => ({ uid: i + 1, bt: `P${i + 1}#100${i}`, at: 1 })), seeds: [], rounds: [], lobbySeq: 0, log: [] };
  assert.equal(regOpen(t, 1), true); assert.equal(regOpen(t, f.regEnd + 1), false);
  const after = f.regEnd + 1, bt = i => t.players[i].bt;
  // The organizer names the four captains.
  assert.throws(() => setTeams(t, [0, 1, 2].map(i => ({ captain: bt(i), members: [bt(i)] }))), /bad_teams/);
  assert.throws(() => setTeams(t, [0, 0, 2, 3].map(i => ({ captain: bt(i), members: [bt(i)] }))), /bad_teams/);
  setTeams(t, [0, 1, 2, 3].map(i => ({ captain: bt(i), members: [bt(i)] })));
  assert.equal(t.teams[0].name, 'P1');
  assert.equal(teamsFull(t), false);
  const user = i => ({ id: i + 1, bt: bt(i) });
  // A captain takes two players; no more, and nobody who is already taken.
  assert.throws(() => teamCommand(t, user(10), { op: 'take', bt: bt(11) }, after), /forbidden/);
  assert.throws(() => teamCommand(t, user(0), { op: 'take', bt: bt(10) }, 1), /bad_state/);
  teamCommand(t, user(0), { op: 'take', bt: bt(10) }, after);
  assert.throws(() => teamCommand(t, user(1), { op: 'take', bt: bt(10) }, after), /bad_teams/);
  assert.throws(() => teamCommand(t, user(1), { op: 'take', bt: bt(2) }, after), /bad_teams/);
  teamCommand(t, user(0), { op: 'take', bt: bt(11) }, after);
  assert.throws(() => teamCommand(t, user(0), { op: 'take', bt: bt(12) }, after), /team_full/);
  teamCommand(t, user(0), { op: 'drop', bt: bt(11) }, after);
  assert.throws(() => teamCommand(t, user(0), { op: 'drop', bt: bt(0) }, after), /bad_teams/);
  teamCommand(t, user(0), { op: 'take', bt: bt(11) }, after);
  [1, 2, 3].forEach(i => { teamCommand(t, user(i), { op: 'take', bt: bt(10 + i * 2) }, after); teamCommand(t, user(i), { op: 'take', bt: bt(11 + i * 2) }, after); });
  assert.equal(teamsFull(t), true);
  // The captain's choice of the representative.
  teamCommand(t, user(0), { op: 'pick', rep: bt(10) }, after);
  assert.equal(t.picks[0], bt(10));
  assert.throws(() => teamCommand(t, user(0), { op: 'pick', rep: bt(5) }, after), /bad_teams/);
  const reps = [0, 1, 2, 3].map(i => t.teams[i].members[i % 2]);
  checkTeamRound(t, [reps]);
  assert.throws(() => checkTeamRound(t, [[reps[0], t.teams[0].members[1], reps[2], reps[3]]]), /bad_round/);
  t.rounds.push({ stage: 'custom', lobbies: [{ id: 1, players: reps, places: { [reps[0]]: 2, [reps[1]]: 1, [reps[2]]: 3, [reps[3]]: 4 } }] });
  const st = teamStandings(t);
  assert.equal(st[0].name, 'P2'); assert.equal(st[0].points, 3);
  const full = tournamentFull({ ...t, id: 1, revision: 1, status: 'running' }, user(0));
  assert.equal(full.team.myTeam, 0); assert.equal(full.team.iCaptain, true); assert.equal(full.mode, 'team');
  assert.equal(tournamentBrief({ ...t, id: 1, revision: 1 }).mode, 'team');
});
