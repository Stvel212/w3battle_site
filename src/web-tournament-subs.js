import { ApiError } from './web-common.js';
import { isDone, isTeam, schedMatches, teamIndex } from './web-tournament-team.js';

// Substitutes: people who apply after (or besides) the main registration. They are taken until the tournament ends,
// or until the organizer closes the list; the organizer swaps one of them into the bracket for a player there.
const lc = s => String(s || '').toLowerCase();
const isSelected = p => p.sel === undefined ? true : !!p.sel;
export const subsOpen = t => ['registration', 'upcoming', 'running'].includes(t.status) && !t.subsClosed;
export const subOf = (t, user) => (t.subs || []).find(p => p.uid === user.id || (!p.uid && lc(p.bt) === lc(user.bt)));

// Who may come into the bracket: the substitutes, and the applicants who are not in it (not picked, or out of the teams).
export function benchOf(t) {
  const out = (t.subs || []).map(p => p.bt);
  if (isTeam(t)) { if ((t.teams || []).length) out.push(...t.players.filter(p => teamIndex(t, p.bt) < 0).map(p => p.bt)); }
  else out.push(...t.players.filter(p => !isSelected(p) && !(t.seeds || []).some(s => lc(s) === lc(p.bt))).map(p => p.bt));
  return out;
}

// Who of the bracket may be swapped out: the team members, or the participants (the seeds once started).
export function fieldOf(t) {
  if (isTeam(t)) return (t.teams || []).flatMap(team => team.members);
  return t.status === 'running' ? t.seeds.slice() : t.players.filter(isSelected).map(p => p.bt);
}

// The bracket names a player in the place of another: lobbies not played yet, the draw, the seed.
const rename = (list, from, to) => list.map(bt => bt === from ? to : bt);
function renameLobby(l, from, to) {
  l.players = rename(l.players, from, to);
  if (l.places && Object.hasOwn(l.places, from)) {
    l.places = Object.fromEntries(Object.entries(l.places).map(([bt, v]) => [bt === from ? to : bt, v]));
  }
  if (l.winner === from) l.winner = to;
}

// The player who comes in takes the roster record from the substitutes; the one who goes out stays an applicant,
// off the bracket (and may be swapped back).
function moveRoster(t, from, to, ctx) {
  const sub = (t.subs || []).find(p => lc(p.bt) === lc(to));
  if (sub) {
    t.subs = t.subs.filter(p => p !== sub);
    t.players.push({ uid: sub.uid || null, bt: sub.bt, at: sub.at || ctx.now, ...(isTeam(t) ? {} : { sel: true }) });
  } else if (!isTeam(t)) t.players.find(p => p.bt === to).sel = true;
  if (!isTeam(t)) { const out = t.players.find(p => p.bt === from); if (out) out.sel = false; }
}

export function swapPlayer(t, outTag, inTag, ctx) {
  if (!['registration', 'upcoming', 'running'].includes(t.status)) throw new ApiError(400, 'bad_state');
  const from = fieldOf(t).find(bt => lc(bt) === lc(outTag));
  const to = benchOf(t).find(bt => lc(bt) === lc(inTag));
  if (!from || !to) throw new ApiError(400, 'bad_swap');
  if (isTeam(t)) {
    if (t.draft && ['roll', 'pick'].includes(t.draft.phase)) throw new ApiError(400, 'draft_started');
    const idx = teamIndex(t, from), team = t.teams[idx];
    team.members = rename(team.members, from, to);
    if (team.captain === from) {
      team.captain = to;
      if (t.ready && Object.hasOwn(t.ready, lc(from))) { t.ready[lc(to)] = t.ready[lc(from)]; delete t.ready[lc(from)]; }
    }
    // The matches already played keep who played them; the coming ones get the new player.
    for (const m of schedMatches(t)) if (!isDone(m) && m.reps[idx] === from) m.reps[idx] = to;
  } else if (t.status === 'running') {
    if (t.format !== 'se') throw new ApiError(400, 'bad_state');
    const last = t.rounds.at(-1), lobby = last?.lobbies.find(l => l.players.includes(from));
    if (!lobby) throw new ApiError(400, 'swap_out');
    // The game of this lobby was not played by the new player: its result is cleared; the other games keep theirs.
    if (lobby.places && !lobby.bye) Object.assign(lobby, { places: null, winner: null, game: '', matchId: null, at: null, by: '' });
    renameLobby(lobby, from, to);
    t.seeds = rename(t.seeds, from, to);
    // Should an earlier game be corrected, the round after it is made again: the new player is there, not the old one.
    (t.swaps ||= {})[lc(from)] = to;
    delete t.swaps[lc(to)];
  } else {
    if (Array.isArray(t.draw)) t.draw = t.draw.map(g => rename(g, from, to));
    if (Array.isArray(t.bracket)) t.bracket = t.bracket.map(g => rename(g, from, to));
  }
  moveRoster(t, from, to, ctx);
  return { from, to };
}

