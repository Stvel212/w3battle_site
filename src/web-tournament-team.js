import { ApiError, textField } from './web-common.js';

// Team tournament. Applications are not limited. After the registration the organizer names a captain for each
// of the teams; when every captain is ready they roll, and take the other players of their teams in turns
// (a snake order, 30 seconds a pick). Every match has one representative of some of the teams (2 to 4).
export const TEAM_SIZE = 3;
export const PICK_MS = 30000;
export const isTeam = t => t.mode === 'team';
export const teamCount = t => t.teamCount || 4;
const lc = s => String(s || '').toLowerCase();

// Applications are taken until the registration end (when one is set) and while the status is "registration".
export const regOpen = (t, now) => t.status === 'registration' && !(t.regEnd && now >= t.regEnd);

export const teamIndex = (t, bt) => (t.teams || []).findIndex(team => team.members.some(m => lc(m) === lc(bt)));
export const captainIndex = (t, bt) => (t.teams || []).findIndex(team => lc(team.captain) === lc(bt));
const nameOf = bt => String(bt).split('#')[0].slice(0, 24);

export const teamsFull = t => (t.teams || []).length === teamCount(t) && t.teams.every(team => team.members.length === TEAM_SIZE);
export const draftStarted = t => !!t.draft && t.draft.phase !== 'ready';

function resetDraft(t) { t.draft = null; t.ready = {}; t.picks = {}; }

// The organizer's arrangement: the captains with the names of their teams (the members may be only the captain).
export function setTeams(t, raw) {
  const n = teamCount(t);
  if (!Array.isArray(raw) || raw.length !== n) throw new ApiError(400, 'bad_teams');
  const roster = new Map(t.players.map(p => [lc(p.bt), p.bt])), used = new Set(), names = new Set();
  t.teams = raw.map(entry => {
    if (!entry || typeof entry !== 'object' || !Array.isArray(entry.members) || !entry.members.length || entry.members.length > TEAM_SIZE)
      throw new ApiError(400, 'bad_teams');
    const take = x => {
      const bt = roster.get(lc(x));
      if (!bt || used.has(lc(bt))) throw new ApiError(400, 'bad_teams');
      used.add(lc(bt));
      return bt;
    };
    const captain = take(entry.captain);
    const members = [captain, ...entry.members.filter(x => lc(x) !== lc(entry.captain)).map(take)];
    const name = textField(entry.name || nameOf(captain), 24, 'bad_team_name', 1);
    if (names.has(lc(name))) throw new ApiError(400, 'bad_team_name');
    names.add(lc(name));
    return { name, captain, members };
  });
  resetDraft(t);
}

export { resetDraft };

// A match: one representative of 2 to 4 different teams.
export function checkTeamRound(t, groups) {
  const teams = t.teams || [];
  if (groups.length !== 1 || groups[0].length < 2 || groups[0].length > Math.min(4, teams.length)) throw new ApiError(400, 'bad_round');
  const seen = new Set(groups[0].map(bt => teamIndex(t, bt)));
  if (seen.size !== groups[0].length || seen.has(-1)) throw new ApiError(400, 'bad_round');
}

// Team table: the points of each representative's place go to the team.
export function teamStandings(t) {
  const rows = (t.teams || []).map((team, idx) => ({ idx, name: team.name, points: 0, firsts: 0, played: 0 }));
  for (const round of t.rounds) {
    for (const l of round.lobbies) {
      if (!l.places || l.bye) continue;
      for (const bt of l.players) {
        const row = rows[teamIndex(t, bt)];
        if (!row) continue;
        row.played++;
        row.points += t.points[l.places[bt] - 1] ?? 0;
        if (l.places[bt] === 1) row.firsts++;
      }
    }
  }
  rows.sort((a, b) => b.points - a.points || b.firsts - a.firsts || a.idx - b.idx);
  return rows.map((row, i) => ({ ...row, place: i + 1 }));
}

// --- The pick room ---------------------------------------------------------------------------------
const pool = t => t.players.map(p => p.bt).filter(bt => teamIndex(t, bt) < 0);
// The room's events are kept as data: the page words them in the language of the viewer.
function say(t, now, k, data = {}) {
  t.draft.log.push({ at: now, k, ...data });
  t.draft.log = t.draft.log.slice(-300);
}
const rollKey = a => (a || []).join(',');
const needsRoll = (d, key) => {
  const own = d.rolls[key] || [];
  return !own.length || Object.entries(d.rolls).some(([k, other]) => k !== key && rollKey(other) === rollKey(own));
};
const byRolls = d => (a, b) => {
  const x = d.rolls[lc(a.captain)], y = d.rolls[lc(b.captain)];
  for (let i = 0; i < Math.max(x.length, y.length); i++) if ((y[i] ?? -1) !== (x[i] ?? -1)) return (y[i] ?? -1) - (x[i] ?? -1);
  return 0;
};
const randomInt = max => {
  const ceiling = Math.floor(2 ** 32 / max) * max;
  let v;
  do { v = crypto.getRandomValues(new Uint32Array(1))[0]; } while (v >= ceiling);
  return v % max;
};

function turn(t, now) {
  const d = t.draft, idx = d.seq[d.pos];
  d.deadline = now + PICK_MS;
  say(t, now, 'turn', { team: t.teams[idx].name, who: nameOf(t.teams[idx].captain), n: d.pos + 1, of: d.seq.length });
}

function startPicks(t, now) {
  const d = t.draft, caps = t.teams.map((team, i) => ({ ...team, i })).sort(byRolls(d));
  const order = caps.map(c => c.i);
  // 1 2 3 4 … 4 3 2 1: the snake, the last captain picks twice in a row.
  d.order = order;
  d.seq = [];
  for (let round = 0; round < TEAM_SIZE - 1; round++) d.seq.push(...(round % 2 ? order.slice().reverse() : order));
  d.pos = 0; d.phase = 'pick';
  say(t, now, 'order', { list: order.map(i => nameOf(t.teams[i].captain)) });
  turn(t, now);
}

function finish(t, now) {
  const d = t.draft;
  d.phase = 'done'; d.deadline = null;
  say(t, now, 'done');
}

function pickPlayer(t, now, bt, auto) {
  const d = t.draft, idx = d.seq[d.pos], team = t.teams[idx];
  team.members.push(bt);
  say(t, now, 'pick', { who: nameOf(team.captain), bt: nameOf(bt), auto: !!auto });
  d.pos++;
  if (d.pos >= d.seq.length || !pool(t).length) finish(t, now);
  else turn(t, now);
}

// A pick whose time is up is made for the captain, with a random player of the list.
export function settleDraft(t, now) {
  const d = t.draft;
  if (!d || d.phase !== 'pick' || now < d.deadline) return false;
  const free = pool(t);
  if (!free.length) finish(t, now);
  else pickPlayer(t, now, free[randomInt(free.length)], true);
  return true;
}

// A captain's own commands: ready, roll, pick, say (the room) and the representative of the team for a match.
export function teamCommand(t, user, body, now) {
  const idx = captainIndex(t, user.bt);
  if (idx < 0 || !['registration', 'upcoming', 'running'].includes(t.status)) throw new ApiError(403, 'forbidden');
  const team = t.teams[idx], key = lc(user.bt), d = t.draft;
  if (body.op === 'resign') {
    // The captain steps down: the team lets go of all its slots and waits for a new captain from the admin;
    // the picks start over, the other teams keep only their captains.
    if (t.status === 'running') throw new ApiError(400, 'bad_state');
    team.captain = null; team.members = [];
    for (const other of t.teams) if (other.captain) other.members = [other.captain];
    resetDraft(t);
    return 'resign';
  }
  if (body.op === 'ready') {
    if (regOpen(t, now) || t.status === 'running' || (d && d.phase !== 'ready')) throw new ApiError(400, 'bad_state');
    (t.ready ||= {})[key] = body.value === false ? false : true;
    if (t.teams.every(x => t.ready[lc(x.captain)])) {
      t.draft = { phase: 'roll', rolls: {}, log: [], seq: [], pos: 0, deadline: null, order: [] };
      say(t, now, 'ready_all');
    }
    return 'ready';
  }
  if (body.op === 'roll') {
    if (!d || d.phase !== 'roll' || !needsRoll(d, key)) throw new ApiError(400, 'bad_state');
    const value = randomInt(101);
    (d.rolls[key] ||= []).push(value);
    say(t, now, 'roll', { who: nameOf(user.bt), v: value });
    if (t.teams.every(x => d.rolls[lc(x.captain)])) {
      if (t.teams.some(x => needsRoll(d, lc(x.captain)))) say(t, now, 'tie');
      else startPicks(t, now);
    }
    return 'roll';
  }
  if (body.op === 'say') {
    if (!d) throw new ApiError(400, 'bad_state');
    say(t, now, 'msg', { who: nameOf(user.bt), text: textField(body.text, 200, 'bad_text', 1) });
    return 'say';
  }
  if (body.op === 'draftpick') {
    if (!d || d.phase !== 'pick' || d.seq[d.pos] !== idx) throw new ApiError(400, 'not_your_turn');
    const bt = pool(t).find(x => lc(x) === lc(body.bt));
    if (!bt) throw new ApiError(400, 'bad_teams');
    pickPlayer(t, now, bt, false);
    return 'draftpick';
  }
  if (body.op === 'pick') {
    const rep = team.members.find(m => lc(m) === lc(body.rep));
    if (!rep) throw new ApiError(400, 'bad_teams');
    (t.picks ||= {})[idx] = rep;
    return 'pick';
  }
  throw new ApiError(400, 'bad_action');
}

export function teamView(t, user, now = Date.now()) {
  const idx = user ? teamIndex(t, user.bt) : -1, d = t.draft;
  return {
    regEnd: t.regEnd || null, count: teamCount(t), now,
    teams: (t.teams || []).map((team, i) => ({ name: team.name, captain: team.captain, members: team.members.slice(),
      pick: t.picks?.[i] || null, ready: !!t.ready?.[lc(team.captain)],
      rolls: d?.rolls?.[lc(team.captain)] || [], needsRoll: d?.phase === 'roll' && needsRoll(d, lc(team.captain)) })),
    pool: (t.teams || []).length ? pool(t) : [],
    draft: d ? { phase: d.phase, order: d.order, seq: d.seq, pos: d.pos, deadline: d.deadline, log: d.log.slice(-120) } : null,
    standings: teamStandings(t),
    myTeam: idx < 0 ? null : idx,
    capIdx: user ? captainIndex(t, user.bt) : -1,
  };
}
