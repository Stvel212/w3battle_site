import test from 'node:test';
import assert from 'node:assert/strict';
import { assignPlayer, unassignPlayer, confirmTeams, setTeams, teamCommand, makeSchedule, setRep, setWinner, isDone, winnerOf, schedMatches, quotas, teamStandings, teamsFull, regOpen, pairsMet } from '../src/web-tournament-team.js';
import { startRounds, advanceIfDone } from '../src/web-tournament-core.js';
import { tournamentFields, tournamentBrief, tournamentFull, isOrganizer, participants, isSelected } from '../src/web-tournament-view.js';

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
  // No timer: the turn waits for the captain, and the log keeps every step.
  assert.equal(t.draft.deadline, null);
  assert.ok(t.draft.log.some(e => e.k === 'pick'));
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

test('team tournament: captains are named while the registration is open, some teams may wait for theirs', () => {
  const { t, bt, user } = room(4);
  assert.equal(regOpen(t, 1), true);
  // Two captains now, two later: the waiting teams keep a name and no members.
  setTeams(t, [0, 1, 2, 3].map(i => i < 2 ? { captain: bt(i), members: [bt(i)] } : { name: '', captain: '', members: [] }));
  assert.deepEqual(t.teams.map(x => x.captain), [bt(0), bt(1), null, null]);
  assert.deepEqual(t.teams.map(x => x.name), ['P1', 'P2', 'Team 3', 'Team 4']);
  assert.throws(() => setTeams(t, [0, 1, 2, 3].map(() => ({ captain: '', members: [] }))), /bad_teams/);
  // The pick room waits for every captain, not for the end of the registration.
  [0, 1].forEach(i => teamCommand(t, user(i), { op: 'ready' }, 1));
  assert.equal(t.draft, null);
  setTeams(t, [0, 1, 2, 3].map(i => ({ captain: bt(i), members: [bt(i)] })));
  [0, 1, 2, 3].forEach(i => teamCommand(t, user(i), { op: 'ready' }, 1));
  assert.equal(t.draft.phase, 'roll');
  while (t.draft.phase === 'roll') [0, 1, 2, 3].forEach(i => { try { teamCommand(t, user(i), { op: 'roll' }, 1); } catch { /* not needed */ } });
  // A late applicant joins the pool while the picks go on.
  t.players.push({ uid: 99, bt: 'Late#9999', at: 5 });
  teamCommand(t, user(t.draft.seq[t.draft.pos]), { op: 'draftpick', bt: 'Late#9999' }, 1);
  assert.throws(() => confirmTeams(t), /no_teams/);
  while (t.draft.phase === 'pick') {
    const free = t.players.find(p => !t.teams.some(x => x.members.includes(p.bt))).bt;
    teamCommand(t, user(t.draft.seq[t.draft.pos]), { op: 'draftpick', bt: free }, 1);
  }
  // Confirmed: the registration closes, the applicants outside the teams are the reserve, in their order.
  t.subs = [{ uid: null, bt: 'Sub#1111', at: 3 }];
  const outside = t.players.filter(p => !t.teams.some(x => x.members.includes(p.bt))).map(p => p.bt);
  assert.equal(confirmTeams(t), outside.length);
  assert.equal(t.status, 'upcoming');
  assert.equal(t.players.length, 12);
  assert.deepEqual(t.subs.map(p => p.bt), [...outside, 'Sub#1111']);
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
  // Not during the picks nor when the teams are frozen.
  [0, 1, 2, 3].forEach(i => teamCommand(t, user(i === 1 ? 5 : i), { op: 'ready' }, 2000));
  while (t.draft.phase === 'roll') [0, 1, 2, 3].forEach(i => { try { teamCommand(t, user(i === 1 ? 5 : i), { op: 'roll' }, 2000); } catch { /* not needed */ } });
  assert.equal(t.draft.phase, 'pick');
  assert.throws(() => teamCommand(t, user(0), { op: 'resign' }, 2000), /bad_state/);
});

test('team tournament: the grid of tours, representatives and the team table', () => {
  const { t, bt, user } = room(6);
  Object.assign(t, { teamGames: 3 });
  assert.throws(() => makeSchedule(t, 'random'), /no_teams/);
  setTeams(t, [0, 1, 2, 3, 4, 5].map(i => ({ captain: bt(i), members: [bt(i), bt(10 + i), bt(20 + i)] })));
  assert.deepEqual(quotas(t), [3]);
  // Random: one list of matches, every team plays its limit, no team twice in a match, at most 4 teams.
  for (let n = 0; n < 20; n++) {
    makeSchedule(t, 'random');
    assert.equal(t.sched.length, 1);
    t.sched.forEach((round, r) => {
      const seen = new Array(6).fill(0);
      for (const m of round.matches) { assert.ok(m.teams.length <= 4 && new Set(m.teams).size === m.teams.length); m.teams.forEach(x => seen[x]++); }
      assert.ok(seen.every(c => c === quotas(t)[r]));
    });
  }
  // Manual: one list; no team twice in a match, none above the limit.
  assert.throws(() => makeSchedule(t, 'manual', [[[0, 1, 2, 3]], [[0, 1]]]), /bad_schedule/);
  assert.throws(() => makeSchedule(t, 'manual', [[[0, 0, 2, 3], [1, 4, 5]]]), /bad_schedule/);
  assert.throws(() => makeSchedule(t, 'manual', [[[0, 1], [0, 2], [0, 3], [0, 4]]]), /bad_schedule/);
  makeSchedule(t, 'manual', [[[0, 1, 2], [3, 4, 5], [0, 3], [1, 4], [2, 5], [0, 1, 2, 3], [4, 5]]]);
  const ms = schedMatches(t);
  assert.equal(ms.length, 7);
  // Representatives: a player of the team plays one match only.
  const m1 = ms[0].id, m3 = ms[2].id;
  assert.throws(() => setRep(t, m1, 0, bt(5)), /bad_teams/);
  assert.throws(() => setRep(t, m1, 3, bt(3)), /not_found/);
  teamCommand(t, user(0), { op: 'rep', match: m1, rep: bt(10) }, 5000);
  assert.throws(() => teamCommand(t, user(0), { op: 'rep', match: m3, rep: bt(10) }, 5000), /rep_limit/);
  assert.throws(() => teamCommand(t, user(0), { op: 'rep', match: ms[1].id, rep: bt(10) }, 5000), /not_found/);
  teamCommand(t, user(0), { op: 'rep', match: m3, rep: bt(0) }, 5000);
  // Points: the place of the representative goes to the team.
  Object.assign(ms[0], { reps: { 0: bt(0), 1: bt(1), 2: bt(2) }, places: { [bt(0)]: 2, [bt(1)]: 1, [bt(2)]: 3 } });
  const st = teamStandings(t);
  assert.equal(st[0].name, 'P2'); assert.equal(st[0].points, 3);
  // The organizer marks a winner without places; it can be taken back and put on another team.
  const m2 = ms[1];
  assert.equal(isDone(m2), false);
  assert.throws(() => setWinner(t, m2.id, [0, 1, 2, 3, 4, 5].find(i => !m2.teams.includes(i))), /bad_teams/);
  setWinner(t, m2.id, m2.teams[0]);
  assert.equal(isDone(m2), true); assert.equal(winnerOf(m2), m2.teams[0]);
  assert.equal(teamStandings(t).find(r => r.idx === m2.teams[0]).firsts >= 1, true);
  setWinner(t, m2.id, m2.teams[1]);
  assert.equal(winnerOf(m2), m2.teams[1]);
  setWinner(t, m2.id, null);
  assert.equal(isDone(m2), false);
  const full = tournamentFull({ ...t, id: 1, revision: 1, status: 'running' }, user(0));
  assert.equal(full.team.capIdx, 0); assert.equal(full.team.sched.length, 1); assert.equal(full.progress.total, 7); assert.equal(full.progress.done, 1);
  assert.equal(tournamentBrief({ ...t, id: 1, revision: 1 }).teamCount, 6);
  // The limit of matches per team is one number.
  const many = tournamentFields({ title: 'Team cup', mode: 'team', teamGames: 2 });
  assert.deepEqual(quotas(many), [2]);
  assert.throws(() => tournamentFields({ title: 'Team cup', mode: 'team', teamRounds: 2, teamGames: 4 }), /integer|bad_tours/);
});
test('the organizer of a tournament gets the manage tab, others do not', () => {
  const { t, user } = room(4);
  t.organizer = 'P5#1004';
  const view = u => tournamentFull({ ...t, id: 1, revision: 1 }, u).me;
  assert.equal(isOrganizer(t, user(4)), true); assert.equal(isOrganizer(t, user(5)), false); assert.equal(isOrganizer({ organizer: '' }, user(0)), false);
  assert.equal(view(user(4)).canManage, true); assert.equal(view(user(4)).canDelete, false);
  assert.equal(view(user(5)).canManage, false);
  assert.equal(view({ ...user(5), role: 'moderator' }).canManage, true);
});

test('standard tournament: the participants are picked among any number of applicants', () => {
  const f = tournamentFields({ title: 'Cup', size: 4 });
  const players = [{ bt: 'A#1111', sel: true }, { bt: 'B#2222', sel: false }, { bt: 'C#3333' }, { bt: 'D#4444', sel: true }];
  const t = { ...f, status: 'registration', players, seeds: [], rounds: [], log: [] };
  assert.deepEqual(participants(t).map(p => p.bt), ['A#1111', 'C#3333', 'D#4444'], 'a player saved before the selection counts as picked');
  assert.equal(isSelected(players[1]), false);
  const view = tournamentFull({ ...t, id: 1, revision: 1 }, null);
  assert.equal(view.count, 4); assert.equal(view.selected, 3);
  assert.deepEqual(view.players.map(p => p.sel), [true, false, true, true]);
  assert.throws(() => tournamentFields({ title: 'Cup', size: 2 }, t), /size_too_small/);
  assert.equal(participants({ mode: 'team', players }).length, 4, 'a team tournament takes every applicant');
});

test('single elimination: the first round follows the organizer\'s draw when it covers the participants', () => {
  const base = { format: 'se', lobbySize: 2, advance: 1, status: 'running', seeds: ['A#1', 'B#2', 'C#3', 'D#4'], lobbySeq: 0, rounds: [], points: [1, 0] };
  const drawn = startRounds({ ...base, draw: [['A#1', 'D#4'], ['B#2', 'C#3']] }, 1);
  assert.deepEqual(drawn[0].lobbies.map(l => l.players), [['A#1', 'D#4'], ['B#2', 'C#3']]);
  // A draw that does not cover everybody is ignored: the seeding decides (1 with 4, 2 with 3).
  const seeded = startRounds({ ...base, lobbySeq: 0, draw: [['A#1', 'B#2']] }, 1);
  assert.deepEqual(seeded[0].lobbies.map(l => l.players), [['A#1', 'D#4'], ['B#2', 'C#3']]);
  // The winners of the drawn games meet in the final.
  const t = { ...base, lobbySeq: 0, draw: [['A#1', 'D#4'], ['B#2', 'C#3']] };
  t.rounds = startRounds(t, 1);
  t.rounds[0].lobbies[0].places = { 'A#1': 1, 'D#4': 2 }; t.rounds[0].lobbies[1].places = { 'C#3': 1, 'B#2': 2 };
  advanceIfDone(t, 2);
  assert.deepEqual(t.rounds[1].lobbies[0].players.slice().sort(), ['A#1', 'C#3']);
});

test('single elimination: a game with a marked winner sends only the winner to round 2, even when two advance', () => {
  const t = { format: 'se', lobbySize: 4, advance: 2, status: 'running', seeds: ['A#1', 'B#2', 'C#3', 'D#4', 'E#5', 'F#6', 'G#7', 'H#8'], lobbySeq: 0, rounds: [], points: [3, 2, 1, 0] };
  t.rounds = startRounds(t, 1);
  const [one, two] = t.rounds[0].lobbies;
  // Game one: only the winner is marked; game two: full places, two advance.
  Object.assign(one, { winner: one.players[0], places: Object.fromEntries(one.players.map((bt, i) => [bt, i + 1])) });
  Object.assign(two, { places: Object.fromEntries(two.players.map((bt, i) => [bt, i + 1])) });
  advanceIfDone(t, 2);
  const next = t.rounds[1].lobbies.flatMap(l => l.players);
  assert.equal(next.includes(one.players[0]), true); assert.equal(next.includes(one.players[1]), false, 'the second of a game with a winner does not advance');
  assert.equal(next.includes(two.players[0]) && next.includes(two.players[1]), true);
});

test('team tournament: the random draw of 8 teams in 3 tours meets every pair of teams, as the organizers sheet', () => {
  const { t, bt } = room(8);
  Object.assign(t, { teamGames: 3 });
  setTeams(t, [0, 1, 2, 3, 4, 5, 6, 7].map(i => ({ captain: bt(i), members: [bt(i), bt(10 + i), bt(20 + i)] })));
  for (let n = 0; n < 10; n++) {
    makeSchedule(t, 'random');
    const plan = t.sched.map(r => r.matches.map(m => m.teams));
    assert.deepEqual(plan.map(r => r.map(m => m.length)), [[4, 4, 4, 4, 4, 4]]);
    assert.equal(pairsMet(plan), 28);
  }
});

test('team tournament: the admin puts players into teams and takes them out', () => {
  const { t, bt } = room(4);
  t.subs = [{ uid: 99, bt: 'Sub#1', at: 1 }];
  // No teams yet: they are made empty, the first one put in is the captain.
  assignPlayer(t, 2, bt(5), 5);
  assert.equal(t.teams.length, 4);
  assert.deepEqual(t.teams[2], { name: 'Team 3', captain: bt(5), members: [bt(5)] });
  assert.throws(() => assignPlayer(t, 1, bt(5), 5), /in_team/);
  assert.throws(() => assignPlayer(t, 1, 'Nobody#1', 5), /bad_players/);
  // A substitute comes into the registration.
  assignPlayer(t, 2, 'Sub#1', 5);
  assert.equal(t.subs.length, 0);
  assert.ok(t.players.some(p => p.bt === 'Sub#1'));
  assignPlayer(t, 2, bt(6), 5);
  assert.throws(() => assignPlayer(t, 2, bt(7), 5), /team_full/);
  // The captain taken out hands the team to the next member.
  unassignPlayer(t, bt(5));
  assert.equal(t.teams[2].captain, 'Sub#1');
  assert.deepEqual(t.teams[2].members, ['Sub#1', bt(6)]);
  assert.throws(() => unassignPlayer(t, bt(5)), /bad_players/);
  t.draft = { phase: 'pick' };
  assert.throws(() => assignPlayer(t, 0, bt(8), 5), /draft_started/);
});

test('team tournament: admin-made teams switch off the ready, rolls and picks', () => {
  const { t, bt, user } = room(2);
  t.adminTeams = true;
  [0, 1, 2].forEach(i => assignPlayer(t, 0, bt(i), 5));
  [3, 4, 5].forEach(i => assignPlayer(t, 1, bt(i), 5));
  assert.equal(teamsFull(t), true);
  assert.throws(() => teamCommand(t, user(0), { op: 'ready' }, 5), /admin_teams/);
  assert.throws(() => teamCommand(t, user(0), { op: 'resign' }, 5), /admin_teams/);
  assert.equal(confirmTeams(t), 34);
  assert.equal(t.status, 'upcoming');
});
