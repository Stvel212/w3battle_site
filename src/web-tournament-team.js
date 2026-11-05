import { ApiError, textField } from './web-common.js';

// Team tournament: four teams of three; every match has four players, one representative of each team.
// Applications are not limited. The organizer names the four captains, each captain takes two more
// players from the applicants, and the captain chooses who plays each match.
export const TEAMS = 4;
export const TEAM_SIZE = 3;
export const isTeam = t => t.mode === 'team';
const lc = s => String(s || '').toLowerCase();

// Applications are taken until the registration end (when one is set) and while the status is "registration".
export const regOpen = (t, now) => t.status === 'registration' && !(t.regEnd && now >= t.regEnd);

export const teamIndex = (t, bt) => (t.teams || []).findIndex(team => team.members.some(m => lc(m) === lc(bt)));

const nameOf = bt => String(bt).split('#')[0].slice(0, 24);

// The organizer's arrangement: four teams, each with its captain and up to three members (the captain among them).
// The members may be only the captain: the captain then takes the others from the applicants.
export function setTeams(t, raw) {
  if (!Array.isArray(raw) || raw.length !== TEAMS) throw new ApiError(400, 'bad_teams');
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
  t.picks = {};
}

export const teamsFull = t => (t.teams || []).length === TEAMS && t.teams.every(team => team.members.length === TEAM_SIZE);

export function checkTeamRound(t, groups) {
  const teams = t.teams || [];
  if (teams.length !== TEAMS || groups.length !== 1 || groups[0].length !== TEAMS) throw new ApiError(400, 'bad_round');
  const seen = new Set(groups[0].map(bt => teamIndex(t, bt)));
  if (seen.size !== TEAMS || seen.has(-1)) throw new ApiError(400, 'bad_round');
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

// A captain's own commands: take an applicant into the team ({op:'take', bt}), let one go ({op:'drop', bt}) and
// choose who plays the next match ({op:'pick', rep}).
export function teamCommand(t, user, body, now) {
  const idx = (t.teams || []).findIndex(team => lc(team.captain) === lc(user.bt));
  if (idx < 0 || !['registration', 'upcoming', 'running'].includes(t.status)) throw new ApiError(403, 'forbidden');
  const team = t.teams[idx];
  if (body.op === 'take' || body.op === 'drop') {
    if (t.status === 'running' || regOpen(t, now)) throw new ApiError(400, 'bad_state');
    if (body.op === 'take') {
      const bt = t.players.find(p => lc(p.bt) === lc(body.bt))?.bt;
      if (!bt || teamIndex(t, bt) >= 0) throw new ApiError(400, 'bad_teams');
      if (team.members.length >= TEAM_SIZE) throw new ApiError(400, 'team_full');
      team.members.push(bt);
    } else {
      const bt = team.members.find(m => lc(m) === lc(body.bt));
      if (!bt || lc(bt) === lc(team.captain)) throw new ApiError(400, 'bad_teams');
      team.members = team.members.filter(m => m !== bt);
      for (const key of Object.keys(t.picks || {})) if (lc(t.picks[key]) === lc(bt)) delete t.picks[key];
    }
    return body.op;
  }
  if (body.op === 'pick') {
    const rep = team.members.find(m => lc(m) === lc(body.rep));
    if (!rep) throw new ApiError(400, 'bad_teams');
    (t.picks ||= {})[idx] = rep;
    return 'pick';
  }
  throw new ApiError(400, 'bad_action');
}

export function teamView(t, user) {
  const idx = user ? teamIndex(t, user.bt) : -1;
  return {
    regEnd: t.regEnd || null,
    teams: (t.teams || []).map((team, i) => ({ name: team.name, captain: team.captain, members: team.members.slice(),
      pick: t.picks?.[i] || null })),
    // Applicants nobody has taken yet: the captains choose among them.
    pool: (t.teams || []).length ? t.players.map(p => p.bt).filter(bt => teamIndex(t, bt) < 0) : [],
    standings: teamStandings(t),
    myTeam: idx < 0 ? null : idx,
    iCaptain: idx >= 0 && lc(t.teams[idx].captain) === lc(user.bt),
  };
}
