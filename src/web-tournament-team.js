import { ApiError, textField } from './web-common.js';

// Team tournament. Applications are not limited. After the registration the organizer names a captain for each
// of the teams; when every captain is ready they roll, and take the other players of their teams in turns
// (a snake order, no time limit on a pick). Every match has one representative of some of the teams (2 to 4).
export const TEAM_SIZE = 3;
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

function resetDraft(t) { t.draft = null; t.ready = {}; t.sched = []; }

// The organizer's arrangement: the captains with the names of their teams (the members may be only the captain).
// A team may wait for its captain (none named yet, as after a captain steps down): no members, a name of its own.
export function setTeams(t, raw) {
  const n = teamCount(t);
  if (!Array.isArray(raw) || raw.length !== n) throw new ApiError(400, 'bad_teams');
  const roster = new Map(t.players.map(p => [lc(p.bt), p.bt])), used = new Set(), names = new Set();
  if (!raw.some(entry => entry && entry.captain)) throw new ApiError(400, 'bad_teams');
  t.teams = raw.map((entry, i) => {
    if (entry && typeof entry === 'object' && !entry.captain && Array.isArray(entry.members) && !entry.members.length) {
      const name = textField(entry.name || `Team ${i + 1}`, 24, 'bad_team_name', 1);
      if (names.has(lc(name))) throw new ApiError(400, 'bad_team_name');
      names.add(lc(name));
      return { name, captain: null, members: [] };
    }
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

// The organizer confirms the full teams: the registration closes and the applicants no team took become
// substitutes (the reserve), in the order they applied.
export function confirmTeams(t) {
  if (!teamsFull(t)) throw new ApiError(400, 'no_teams');
  const rest = t.players.filter(p => teamIndex(t, p.bt) < 0);
  t.players = t.players.filter(p => teamIndex(t, p.bt) >= 0);
  const subs = t.subs || [];
  t.subs = [...rest.filter(p => !subs.some(s => lc(s.bt) === lc(p.bt))).map(p => ({ uid: p.uid ?? null, bt: p.bt, at: p.at })), ...subs];
  if (t.status === 'registration') t.status = 'upcoming';
  return rest.length;
}

// --- The matches ---------------------------------------------------------------------------------
// No knockout: a plain list of matches. A match has one representative of 2 to 4 different teams (four slots); the
// number of matches a team may play is only a limit. A player represents his team in a limited number of matches.
export const matchSize = t => Math.min(4, (t.teams || []).length || teamCount(t));
// A player of a team plays one match only: a team has three players, so it plays at most three matches.
export const repLimit = () => 1;
// The limit of matches a team plays: one list of matches, no tours (the list holds one entry, kept as an array for the draw).
export const quotas = t => [Math.max(1, t.teamGames || 1)];
export const schedMatches = t => (t.sched || []).flatMap(r => r.matches);

function shuffle(list) {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) { const j = randomInt(i + 1); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}
// The teams of one tour in matches: spread evenly, no team twice in a match.
function packRound(order, q, k) {
  const m = Math.max(1, Math.ceil(order.length * q / k)), matches = Array.from({ length: m }, () => []);
  let pos = 0;
  for (let j = 0; j < q; j++) {
    for (const team of order) {
      let tries = 0;
      while (tries < m && (matches[pos % m].length >= k || matches[pos % m].includes(team))) { pos++; tries++; }
      if (tries === m) matches.push([team]); else { matches[pos % m].push(team); pos++; }
    }
  }
  return matches.filter(x => x.length);
}
// The random draw: of many draws the one where most pairs of teams meet (every pair, when the numbers allow it,
// as 8 teams of 3 matches in 4-team games), then the one where the fewest pairs meet twice.
const pairKey = (a, b) => a < b ? a * 64 + b : b * 64 + a;
function meetings(plan) {
  const met = new Map();
  for (const round of plan) for (const m of round) for (let i = 0; i < m.length; i++) for (let j = i + 1; j < m.length; j++) {
    const key = pairKey(m[i], m[j]);
    met.set(key, (met.get(key) || 0) + 1);
  }
  return met;
}
const planScore = plan => { const met = meetings(plan); let twice = 0; for (const c of met.values()) twice += c - 1; return met.size * 1000 - twice; };
function randomPlan(n, q, k) {
  const all = n * (n - 1) / 2;
  let best = null, bestScore = -Infinity;
  for (let attempt = 0; attempt < 200; attempt++) {
    const plan = [];
    for (const count of q) {
      // Each tour: the draw of a few that meets the most new pairs.
      let pick = null, pickScore = -Infinity;
      for (let i = 0; i < 12; i++) {
        const round = packRound(shuffle([...Array(n).keys()]), count, k), score = planScore([...plan, round]);
        if (score > pickScore) { pick = round; pickScore = score; }
      }
      plan.push(pick);
    }
    const score = planScore(plan);
    if (score > bestScore) { best = plan; bestScore = score; }
    if (meetings(best).size === all && bestScore === all * 1000) break;
  }
  return best;
}
export const pairsMet = plan => meetings(plan).size;
const fresh = (t, teams) => ({ id: ++t.lobbySeq, teams, reps: {}, places: null, game: '', matchId: null, at: null, by: '' });

// mode "random": a random draw; mode "manual": the organizer's own tours, {rounds: [[[team, team…], …], …]}.
export function makeSchedule(t, mode, rounds) {
  if (!teamsFull(t)) throw new ApiError(400, 'no_teams');
  const n = t.teams.length, k = matchSize(t), q = quotas(t);
  let plan;
  // The draw is made as the old tours (each team once per pass, as many passes as the limit) and then listed as one set of matches.
  if (mode === 'random') plan = [randomPlan(n, Array(q[0]).fill(1), k).flat()];
  else if (mode === 'manual') {
    if (!Array.isArray(rounds) || rounds.length !== 1) throw new ApiError(400, 'bad_schedule');
    plan = rounds.map((round, r) => {
      if (!Array.isArray(round) || round.length > 64) throw new ApiError(400, 'bad_schedule');
      const matches = round.filter(m => Array.isArray(m) && m.length).map(m => m.map(x => {
        if (!Number.isInteger(x) || x < 0 || x >= n) throw new ApiError(400, 'bad_schedule');
        return x;
      }));
      const seen = new Array(n).fill(0);
      for (const m of matches) {
        if (m.length > k || new Set(m).size !== m.length) throw new ApiError(400, 'bad_schedule');
        m.forEach(x => seen[x]++);
      }
      // A team may play up to its limit of matches, not necessarily all of them.
      if (!matches.length || seen.some(count => count > q[r])) throw new ApiError(400, 'bad_schedule');
      return matches;
    });
  } else throw new ApiError(400, 'bad_schedule');
  // A match of the same tour with the same teams stays as it was: its representatives, winner and places are kept.
  const key = teams => teams.slice().sort((a, b) => a - b).join(',');
  const old = (t.sched || []).map(r => r.matches.slice());
  t.sched = plan.map((matches, r) => ({ matches: matches.map(m => {
    const i = (old[r] || []).findIndex(x => key(x.teams) === key(m));
    return i < 0 ? fresh(t, m) : old[r].splice(i, 1)[0];
  }) }));
}

// A match is finished when its places are entered or the organizer marked the winner.
export const isDone = m => !!m.places || (m.winner !== null && m.winner !== undefined);
// The winning team of a match: the marked one, or the one whose representative took the first place.
export const winnerOf = m => m.winner ?? (m.places ? m.teams.find(i => m.places[m.reps[i]] === 1) ?? null : null);

// Who plays a match for a team: the captain (or the organizer) names a player of the team, up to the limit of matches.
export function setRep(t, matchId, teamIdx, bt) {
  const match = schedMatches(t).find(m => m.id === matchId);
  if (!match || !match.teams.includes(teamIdx)) throw new ApiError(404, 'not_found');
  if (isDone(match)) throw new ApiError(400, 'bad_state');
  if (bt === null || bt === '') { delete match.reps[teamIdx]; return; }
  const rep = t.teams[teamIdx].members.find(m => lc(m) === lc(bt));
  if (!rep) throw new ApiError(400, 'bad_teams');
  const used = schedMatches(t).filter(m => m !== match && lc(m.reps[teamIdx]) === lc(rep)).length;
  if (used >= repLimit(t)) throw new ApiError(400, 'rep_limit');
  match.reps[teamIdx] = rep;
}

// Team table: the points of each representative's place go to the team.
export function teamStandings(t) {
  const rows = (t.teams || []).map((team, idx) => ({ idx, name: team.name, points: 0, firsts: 0, played: 0 }));
  for (const match of schedMatches(t)) {
    if (!isDone(match)) continue;
    for (const idx of match.teams) {
      // Without places only the winner is known: it takes the points of the first place.
      const place = match.places ? match.places[match.reps[idx]] : winnerOf(match) === idx ? 1 : t.points.length;
      if (!place) continue;
      rows[idx].played++;
      rows[idx].points += t.points[place - 1] ?? 0;
      if (place === 1) rows[idx].firsts++;
    }
  }
  // No points are shown: the teams stand by their wins (places only break a tie).
  rows.sort((a, b) => b.firsts - a.firsts || b.points - a.points || a.idx - b.idx);
  return rows.map((row, i) => ({ ...row, place: i + 1 }));
}

// The organizer marks the winner of a match, takes the mark back or puts another team instead (team: null clears).
export function setWinner(t, matchId, team) {
  const match = schedMatches(t).find(m => m.id === matchId);
  if (!match) throw new ApiError(404, 'not_found');
  if (team === null) { match.winner = null; return; }
  if (!Number.isInteger(team) || !match.teams.includes(team)) throw new ApiError(400, 'bad_teams');
  match.winner = team;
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
function randomInt(max) {
  const ceiling = Math.floor(2 ** 32 / max) * max;
  let v;
  do { v = crypto.getRandomValues(new Uint32Array(1))[0]; } while (v >= ceiling);
  return v % max;
}

// A team the admin has already filled by hand misses its turns.
function skipFull(t) {
  const d = t.draft;
  while (d.pos < d.seq.length && t.teams[d.seq[d.pos]].members.length >= TEAM_SIZE) d.pos++;
}

function turn(t, now) {
  skipFull(t);
  const d = t.draft;
  if (d.pos >= d.seq.length || !pool(t).length) return finish(t, now);
  const idx = d.seq[d.pos];
  d.deadline = null;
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

function pickPlayer(t, now, bt) {
  const d = t.draft, idx = d.seq[d.pos], team = t.teams[idx];
  team.members.push(bt);
  say(t, now, 'pick', { who: nameOf(team.captain), bt: nameOf(bt) });
  d.pos++;
  turn(t, now);
}

// The site admin puts an applicant (or a substitute) into any team with a free place, or takes a member out of
// a team back to the applicants. Not while the captains roll or pick. A team without a captain gets the first one
// put in as its captain; a captain taken out hands the team to the next member.
export function assignPlayer(t, teamIdx, tag, now) {
  if (!['registration', 'upcoming', 'running'].includes(t.status)) throw new ApiError(400, 'bad_state');
  if (t.draft && ['roll', 'pick'].includes(t.draft.phase)) throw new ApiError(400, 'draft_started');
  if (!(t.teams || []).length) t.teams = Array.from({ length: teamCount(t) }, (_, i) => ({ name: `Team ${i + 1}`, captain: null, members: [] }));
  const team = t.teams[teamIdx];
  if (!team) throw new ApiError(400, 'bad_teams');
  const sub = (t.subs || []).find(p => lc(p.bt) === lc(tag));
  let player = t.players.find(p => lc(p.bt) === lc(tag));
  if (!player && !sub) throw new ApiError(400, 'bad_players');
  if (teamIndex(t, (player || sub).bt) >= 0) throw new ApiError(400, 'in_team');
  if (team.members.length >= TEAM_SIZE) throw new ApiError(400, 'team_full');
  if (!player) {
    t.subs = t.subs.filter(p => p !== sub);
    player = { uid: sub.uid || null, bt: sub.bt, at: sub.at || now };
    t.players.push(player);
  }
  team.members.push(player.bt);
  if (!team.captain) team.captain = player.bt;
  return `${player.bt} → ${team.name}`;
}

export function unassignPlayer(t, tag) {
  if (!['registration', 'upcoming', 'running'].includes(t.status)) throw new ApiError(400, 'bad_state');
  if (t.draft && ['roll', 'pick'].includes(t.draft.phase)) throw new ApiError(400, 'draft_started');
  const idx = teamIndex(t, tag);
  if (idx < 0) throw new ApiError(400, 'bad_players');
  const team = t.teams[idx], bt = team.members.find(m => lc(m) === lc(tag));
  // The matches the player has played keep him; he leaves only the ones not played yet.
  if (schedMatches(t).some(m => isDone(m) && lc(m.reps[idx]) === lc(bt))) throw new ApiError(400, 'played');
  for (const m of schedMatches(t)) if (!isDone(m) && lc(m.reps[idx]) === lc(bt)) delete m.reps[idx];
  team.members = team.members.filter(m => m !== bt);
  if (lc(team.captain) === lc(bt)) {
    if (t.ready) delete t.ready[lc(bt)];
    team.captain = team.members[0] || null;
  }
  return `${bt} ← ${team.name}`;
}

const eventNumber = v => { if (!Number.isSafeInteger(v) || v < 1) throw new ApiError(400, 'not_found'); return v; };

// A captain's own commands: ready, roll, pick, say (the room) and the representative of the team for a match.
export function teamCommand(t, user, body, now) {
  const idx = captainIndex(t, user.bt);
  if (idx < 0 || !['registration', 'upcoming', 'running'].includes(t.status)) throw new ApiError(403, 'forbidden');
  const team = t.teams[idx], key = lc(user.bt), d = t.draft;
  // The admin makes the teams alone: no ready, no rolls, no picks.
  if (t.adminTeams && ['resign', 'ready', 'roll', 'draftpick'].includes(body.op)) throw new ApiError(400, 'admin_teams');
  if (body.op === 'resign') {
    // The captain steps down: the team lets go of all its slots and waits for a new captain from the admin;
    // the rolls start over, the other teams keep only their captains.
    // Only before the picks: once the players are being taken the teams are not to be dissolved.
    if (t.status === 'running' || (d && !['ready', 'roll'].includes(d.phase))) throw new ApiError(400, 'bad_state');
    team.captain = null; team.members = [];
    for (const other of t.teams) if (other.captain) other.members = [other.captain];
    resetDraft(t);
    return 'resign';
  }
  if (body.op === 'ready') {
    // Also while the registration is open: the captains pick among the applicants there are, new ones join the pool.
    if (t.status === 'running' || (d && d.phase !== 'ready')) throw new ApiError(400, 'bad_state');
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
  if (body.op === 'rep') {
    if (t.status === 'finished') throw new ApiError(400, 'bad_state');
    setRep(t, eventNumber(body.match), idx, body.rep ?? null);
    return 'rep';
  }
  throw new ApiError(400, 'bad_action');
}

export function teamView(t, user, now = Date.now()) {
  const idx = user ? teamIndex(t, user.bt) : -1, d = t.draft;
  return {
    regEnd: t.regEnd || null, count: teamCount(t), now, adminTeams: !!t.adminTeams,
    teams: (t.teams || []).map((team, i) => ({ name: team.name, captain: team.captain, members: team.members.slice(),
      ready: !!t.ready?.[lc(team.captain)],
      rolls: d?.rolls?.[lc(team.captain)] || [], needsRoll: d?.phase === 'roll' && needsRoll(d, lc(team.captain)) })),
    pool: (t.teams || []).length ? pool(t) : [],
    draft: d ? { phase: d.phase, order: d.order, seq: d.seq, pos: d.pos, deadline: d.deadline, log: d.log } : null,
    standings: teamStandings(t),
    repLimit: repLimit(t), teamRounds: t.teamRounds || 1, teamGames: t.teamGames || 1,
    sched: (t.sched || []).map((r, i) => ({ n: i + 1, matches: r.matches.map(m => ({ id: m.id, teams: m.teams,
      reps: m.teams.map(idx => m.reps[idx] || null), places: m.places, winner: winnerOf(m), game: m.game, matchId: m.matchId, done: isDone(m), at: m.at })) })),
    myTeam: idx < 0 ? null : idx,
    capIdx: user ? captainIndex(t, user.bt) : -1,
  };
}
