import { ApiError, assertMutation, gameFrom, integer, json, rateLimit, readJson,
  requirePosting, requireStaff, requireUser, textField } from './web-common.js';
import { advanceCount, advanceIfDone, customRound, seedOf, snake, standings, startRounds } from './web-tournament-core.js';
import { createTournament, eventAuthority, eventId, eventWrite, expectedRevision, getTournament, saveTournament } from './web-tournament-store.js';
import { canDelete, canManage, isOrganizer, isSelected, member, participants, tournamentBrief, tournamentFields, tournamentFull } from './web-tournament-view.js';
import { tournamentMatch } from './web-tournament-match.js';
import { setCaptain, subOf, subsOpen, swapPlayer } from './web-tournament-subs.js';
import { refreshIdentity } from './web-auth-identity.js';
import { tournamentImage } from './web-tournament-image.js';
import { assignPlayer, unassignPlayer, confirmTeams, draftStarted, isDone, isTeam, makeSchedule, regOpen, resetDraft, schedMatches, setRep, setTeams, setWinner, teamCommand, teamIndex, teamsFull } from './web-tournament-team.js';

function log(t, ctx, type, text = '') {
  t.log.push({ at: ctx.now, by: ctx.user.bt, type, text: String(text).slice(0, 300) });
  t.log = t.log.slice(-500);
}

const editableRoster = t => {
  if (!['registration', 'upcoming'].includes(t.status)) throw new ApiError(400, 'bad_state');
};
const hasResults = rounds => rounds.some(r => r.lobbies.some(l => l.places && !l.bye));

async function countries(ctx, t) {
  const { results } = await ctx.db.prepare(`SELECT p.battletag,c.country_code FROM players p
    JOIN player_countries c ON c.player_id=p.id
    WHERE p.battletag IN (SELECT value FROM json_each(?))`)
    .bind(JSON.stringify([...t.players, ...(t.subs || [])].map(p => p.bt))).all();
  return new Map(results.map(p => [p.battletag.toLowerCase(), p.country_code]));
}

// The linked Discord accounts of the applicants and substitutes, for the organizer and the staff only: to reach a
// player (a ping, a message) when a substitute is needed. By the site account, or by the BattleTag when none is known.
async function discords(ctx, t) {
  if (!(canManage(ctx.user) || isOrganizer(t, ctx.user))) return null;
  const list = [...t.players, ...(t.subs || [])];
  const { results } = await ctx.db.prepare(`SELECT id,battletag,discord_id,discord_name FROM web_users
    WHERE discord_id IS NOT NULL AND (id IN (SELECT value FROM json_each(?)) OR lower(battletag) IN (SELECT value FROM json_each(?)))`)
    .bind(JSON.stringify(list.filter(p => p.uid).map(p => String(p.uid))), JSON.stringify(list.map(p => p.bt.toLowerCase()))).all();
  const byId = new Map(results.map(r => [String(r.id), r])), byTag = new Map(results.map(r => [String(r.battletag).toLowerCase(), r]));
  const out = {};
  for (const p of list) {
    const r = (p.uid && byId.get(String(p.uid))) || byTag.get(p.bt.toLowerCase());
    if (r) out[p.bt] = { id: String(r.discord_id), name: r.discord_name || '' };
  }
  return out;
}

async function seedOrder(ctx, t) {
  const tags = participants(t).map(p => p.bt);
  if (t.seeding === 'order') return tags;
  if (t.seeding === 'mmr') {
    const { results } = await ctx.db.prepare(`SELECT battletag,mmr FROM players
      WHERE battletag IN (SELECT value FROM json_each(?))`).bind(JSON.stringify(tags)).all();
    const mmr = new Map(results.map(p => [p.battletag.toLowerCase(), p.mmr]));
    return tags.sort((a, b) => (mmr.get(b.toLowerCase()) ?? 0) - (mmr.get(a.toLowerCase()) ?? 0));
  }
  for (let i = tags.length - 1; i > 0; i--) {
    // Rejection sampling avoids bias for bracket sizes that do not divide 2^32.
    const ceiling = Math.floor(2 ** 32 / (i + 1)) * (i + 1);
    let value;
    do { value = crypto.getRandomValues(new Uint32Array(1))[0]; } while (value >= ceiling);
    const j = value % (i + 1);
    [tags[i], tags[j]] = [tags[j], tags[i]];
  }
  return tags;
}

async function registration(ctx, body, joining) {
  const user = requireUser(ctx);
  if (joining) requirePosting(ctx);
  if (body.sub !== undefined && typeof body.sub !== 'boolean') throw new ApiError(400, 'bad_sub');
  if (body.sub) return subRegistration(ctx, body, joining, user);
  // Only self-service membership commands are safe to replay on a newer revision.
  for (let attempt = 0; attempt < 8; attempt++) {
    const t = await getTournament(ctx, body.id);
    if (body.revision !== undefined) expectedRevision(body, t.revision);
    if (!regOpen(t, ctx.now)) throw new ApiError(403, 'closed');
    const existing = member(t, user);
    if ((joining && existing?.uid === user.id) || (!joining && !existing))
      return json({ ok: true, count: t.players.length, revision: t.revision });
    if (joining) {
      // A substitute who gets into the main registration is not a substitute any more.
      const sub = subOf(t, user);
      if (sub) t.subs = t.subs.filter(p => p !== sub);
      if (existing) existing.uid = user.id;
      else {
        if (t.players.some(p => p.bt.toLowerCase() === user.bt.toLowerCase())) throw new ApiError(409, 'already');
        // An application is never refused: the first ones fill the places, the rest wait and the organizer can pick others.
        t.players.push({ uid: user.id, bt: user.bt, at: ctx.now, ...(isTeam(t) ? {} : { sel: participants(t).length < t.size }) });
      }
    } else {
      t.players = t.players.filter(p => p !== existing);
      // A captain named during the registration who leaves it: the team waits for a new captain. Once the
      // picks have started a player in a team stays: the organizer swaps him with a substitute.
      const team = isTeam(t) ? (t.teams || [])[teamIndex(t, existing.bt)] : null;
      if (team && draftStarted(t)) throw new ApiError(403, 'in_team');
      if (team) {
        if (team.captain && team.captain.toLowerCase() === existing.bt.toLowerCase()) team.captain = null, team.members = [];
        else team.members = team.members.filter(m => m.toLowerCase() !== existing.bt.toLowerCase());
        resetDraft(t);
      }
    }
    log(t, ctx, joining ? 'join' : 'leave');
    try {
      await saveTournament(ctx, t, joining ? 'tour.join' : 'tour.leave');
      return json({ ok: true, count: t.players.length, revision: t.revision });
    } catch (error) {
      if (error.message !== 'revision_conflict' || body.revision !== undefined || attempt === 7) throw error;
    }
  }
}

// The substitutes' list: open after the main registration, until the tournament ends or the organizer closes it.
async function subRegistration(ctx, body, joining, user) {
  for (let attempt = 0; attempt < 8; attempt++) {
    const t = await getTournament(ctx, body.id);
    if (body.revision !== undefined) expectedRevision(body, t.revision);
    if (joining && !subsOpen(t)) throw new ApiError(403, 'closed');
    const existing = subOf(t, user);
    if ((joining && existing?.uid === user.id) || (!joining && !existing))
      return json({ ok: true, count: (t.subs || []).length, revision: t.revision });
    if (joining) {
      if (member(t, user)) throw new ApiError(409, 'already');
      if (existing) existing.uid = user.id;
      else (t.subs ||= []).push({ uid: user.id, bt: user.bt, at: ctx.now });
    } else t.subs = t.subs.filter(p => p !== existing);
    log(t, ctx, joining ? 'subjoin' : 'subleave');
    try {
      await saveTournament(ctx, t, joining ? 'tour.join' : 'tour.leave');
      return json({ ok: true, count: t.subs.length, revision: t.revision });
    } catch (error) {
      if (error.message !== 'revision_conflict' || body.revision !== undefined || attempt === 7) throw error;
    }
  }
}

async function action(ctx, t, body) {
  const name = body.action;
  if (name === 'open') {
    // A registration that has ended by its date takes nobody, though nobody has closed it: it may be opened as well.
    const over = t.status === 'registration' && !regOpen(t, ctx.now);
    if (!over && !['upcoming', 'cancelled'].includes(t.status)) throw new ApiError(400, 'bad_state');
    t.status = t.status === 'cancelled' && t.cancelledFrom === 'running' ? 'running' : 'registration';
    delete t.cancelledFrom;
    // An end date that has passed would refuse every player still: it is taken off, one to come stays.
    if (t.status === 'registration' && !regOpen(t, ctx.now)) t.regEnd = null;
    // The admin's own teams stay when the registration opens again, and all of them do when only its date was over.
    if (isTeam(t) && t.status === 'registration' && !t.adminTeams && !over) { t.teams = []; resetDraft(t); }
  } else if (name === 'close') {
    if (t.status !== 'registration') throw new ApiError(400, 'bad_state');
    t.status = 'upcoming';
  } else if (name === 'adminteams') {
    // The site admin's switch: the teams are made by the admin alone (no ready, rolls or picks), or by the captains.
    // Switched on, the room closes and the teams keep their players; switched off, the captains go on from there.
    if (!canDelete(ctx.user)) throw new ApiError(403, 'forbidden');
    if (!isTeam(t) || typeof body.on !== 'boolean') throw new ApiError(400, 'bad_action');
    if (body.on) { t.adminTeams = true; t.draft = null; t.ready = {}; } else delete t.adminTeams;
    log(t, ctx, 'adminteams', body.on ? 'on' : 'off');
    return;
  } else if (name === 'assign' || name === 'unassign') {
    // The site admin puts a registered player into any team, or takes him out of it.
    if (!canDelete(ctx.user)) throw new ApiError(403, 'forbidden');
    if (!isTeam(t)) throw new ApiError(400, 'bad_state');
    const bt = textField(body.battletag, 64, 'bad_battletag');
    log(t, ctx, name, name === 'assign' ? assignPlayer(t, integer(body.team, 0, 63, 'bad_teams'), bt, ctx.now) : unassignPlayer(t, bt));
    return;
  } else if (name === 'add' || name === 'remove') {
    // The site admin adds a player by force: also after the start and in spite of a mute.
    const force = canDelete(ctx.user);
    if (!(force && name === 'add' && t.status === 'running')) editableRoster(t);
    const bt = textField(body.battletag, 64, 'bad_battletag');
    // Site admins may register any nick, also without a number (for tests).
    if (!/^[^\s\x00-\x1f\x7f#]{1,32}#\d{3,12}$/u.test(bt) && !(canDelete(ctx.user) && /^[^\s\x00-\x1f\x7f#]{1,32}$/u.test(bt))) throw new ApiError(400, 'bad_battletag');
    const user = await ctx.db.prepare('SELECT id,battletag,mute_until FROM web_users WHERE battletag=?').bind(bt).first();
    const found = t.players.find(p => p.bt.toLowerCase() === bt.toLowerCase() || (user && p.uid === user.id));
    if (name === 'add') {
      if (found) throw new ApiError(400, 'already');
      if (!force && user?.mute_until > ctx.now) throw new ApiError(403, 'muted');
      // A substitute put into the registration is not a substitute any more.
      t.subs = (t.subs || []).filter(p => !(p.bt.toLowerCase() === bt.toLowerCase() || (user && p.uid === user.id)));
      // Added by the organizer: picked at once while there is room (after the start: an applicant off the bracket).
      t.players.push({ uid: user?.id || null, bt: user?.battletag || bt, at: ctx.now, ...(isTeam(t) ? {} : { sel: t.status !== 'running' && participants(t).length < t.size }) });
    } else {
      t.players = t.players.filter(p => p !== found);
      // A removed teammate breaks the teams: the organizer arranges them again.
      if (found && isTeam(t) && teamIndex(t, found.bt) >= 0) { t.teams = []; resetDraft(t); }
    }
    log(t, ctx, name, bt);
    return;
  } else if (name === 'subsopen') {
    // The organizer closes the substitutes' list (or opens it again).
    if (typeof body.open !== 'boolean') throw new ApiError(400, 'bad_action');
    if (body.open) delete t.subsClosed; else t.subsClosed = true;
  } else if (name === 'subadd' || name === 'subremove') {
    if (!['registration', 'upcoming', 'running'].includes(t.status)) throw new ApiError(400, 'bad_state');
    const bt = textField(body.battletag, 64, 'bad_battletag');
    if (!/^[^\s\x00-\x1f\x7f#]{1,32}#\d{3,12}$/u.test(bt) && !(canDelete(ctx.user) && /^[^\s\x00-\x1f\x7f#]{1,32}$/u.test(bt))) throw new ApiError(400, 'bad_battletag');
    const user = await ctx.db.prepare('SELECT id,battletag,mute_until FROM web_users WHERE battletag=?').bind(bt).first();
    const same = p => p.bt.toLowerCase() === bt.toLowerCase() || (user && p.uid === user.id);
    const found = (t.subs || []).find(same);
    if (name === 'subadd') {
      if (found || t.players.some(same)) throw new ApiError(400, 'already');
      if (user?.mute_until > ctx.now) throw new ApiError(403, 'muted');
      (t.subs ||= []).push({ uid: user?.id || null, bt: user?.battletag || bt, at: ctx.now });
    } else t.subs = (t.subs || []).filter(p => p !== found);
    log(t, ctx, name, bt);
    return;
  } else if (name === 'swap') {
    // A substitute (or a waiting applicant) takes the place of a player in the bracket; nothing else changes.
    const { from, to, exchange } = swapPlayer(t, body.out, body.in, ctx);
    log(t, ctx, 'swap', `${from} ${exchange ? '↔' : '→'} ${to}`);
    return;
  } else if (name === 'captain') {
    // The organizer names another member of a team its captain.
    if (!isTeam(t) || !['registration', 'upcoming', 'running'].includes(t.status)) throw new ApiError(400, 'bad_state');
    log(t, ctx, 'captain', setCaptain(t, integer(body.team, 0, 63, 'bad_teams'), body.battletag));
    return;
  } else if (name === 'schedule') {
    // The tournament grid of a team tournament, once the teams are frozen: a random draw or the organizer's own.
    // The organizer's own grid may be corrected while the games go on: the matches that stay keep their results.
    if (!isTeam(t)) throw new ApiError(400, 'bad_state');
    if (!(body.mode === 'manual' && t.status === 'running')) editableRoster(t);
    if (body.mode === 'clear') t.sched = [];
    else makeSchedule(t, body.mode, body.rounds);
  } else if (name === 'rep') {
    // The organizer names who of a team plays a match.
    if (!isTeam(t) || !['registration', 'upcoming', 'running'].includes(t.status)) throw new ApiError(400, 'bad_state');
    setRep(t, Number(body.match), integer(body.team, 0, 63, 'bad_teams'), body.rep ?? null);
  } else if (name === 'winner') {
    // The organizer marks which team won a game (or clears the mark).
    if (!isTeam(t) || t.status === 'cancelled') throw new ApiError(400, 'bad_state');
    setWinner(t, Number(body.match), body.team === null ? null : Number(body.team));
    log(t, ctx, 'winner', `#${body.match}: ${body.team === null ? '-' : t.teams[Number(body.team)]?.name || ''}`);
    syncFinish(ctx, t);
  } else if (name === 'draw') {
    // Single elimination: the first round drawn by lot or placed by hand (before the start).
    if (isTeam(t) || t.format !== 'se') throw new ApiError(400, 'bad_state');
    editableRoster(t);
    const people = participants(t).map(p => p.bt), k = t.lobbySize;
    if (body.mode === 'clear') t.draw = [];
    else if (body.mode === 'random') {
      if (people.length < 2) throw new ApiError(400, 'few_players');
      const order = people.slice();
      for (let i = order.length - 1; i > 0; i--) { const j = crypto.getRandomValues(new Uint32Array(1))[0] % (i + 1); [order[i], order[j]] = [order[j], order[i]]; }
      t.draw = snake(order, Math.max(1, Math.ceil(order.length / k)));
    } else if (body.mode === 'manual') {
      const raw = body.groups, roster = new Map(people.map(bt => [bt.toLowerCase(), bt])), used = new Set();
      if (!Array.isArray(raw) || !raw.length || raw.length > 64) throw new ApiError(400, 'bad_draw');
      const groups = raw.filter(g => Array.isArray(g) && g.length).map(g => {
        if (g.length > k) throw new ApiError(400, 'bad_draw');
        return g.map(x => {
          const bt = roster.get(String(x).toLowerCase());
          if (!bt || used.has(bt)) throw new ApiError(400, 'bad_draw');
          used.add(bt);
          return bt;
        });
      });
      if (used.size !== people.length) throw new ApiError(400, 'bad_draw');
      t.draw = groups;
    } else throw new ApiError(400, 'bad_draw');
  } else if (name === 'organizer') {
    // A site admin can change the organizer at any moment, whatever the state of the tournament.
    if (!canDelete(ctx.user)) throw new ApiError(403, 'forbidden');
    t.organizer = textField(body.organizer, 64, 'bad_organizer', 0);
    log(t, ctx, 'organizer', t.organizer);
    return;
  } else if (name === 'select') {
    // The participants among the applicants, up to the size of the tournament.
    if (isTeam(t)) throw new ApiError(400, 'bad_state');
    editableRoster(t);
    const list = body.battletags;
    if (!Array.isArray(list) || list.length > 128) throw new ApiError(400, 'bad_players');
    const wanted = new Set(list.map(x => String(x).toLowerCase()));
    if (wanted.size > t.size) throw new ApiError(403, 'full');
    if ([...wanted].some(bt => !t.players.some(p => p.bt.toLowerCase() === bt))) throw new ApiError(400, 'bad_players');
    for (const p of t.players) p.sel = wanted.has(p.bt.toLowerCase());
    log(t, ctx, 'select', wanted.size);
    return;
  } else if (name === 'teams') {
    // The organizer names the captains among the applicants, also while the registration is open; the pick
    // room opens only after it ends (the captains' "ready", web-tournament-team.js).
    if (!isTeam(t)) throw new ApiError(400, 'bad_state');
    editableRoster(t);
    if (draftStarted(t)) throw new ApiError(400, 'draft_started');
    // The captains-only arrangement would drop the players the admin put into the teams.
    if (t.adminTeams) throw new ApiError(400, 'admin_teams');
    setTeams(t, body.teams);
  } else if (name === 'confirmteams') {
    // The teams are full: the registration closes, the rest of the applicants go to the reserve.
    if (!isTeam(t)) throw new ApiError(400, 'bad_state');
    editableRoster(t);
    log(t, ctx, 'confirmteams', confirmTeams(t));
    return;
  } else if (name === 'resetdraft') {
    // Back to the captains alone: the ready marks and the picks are cleared.
    if (!isTeam(t)) throw new ApiError(400, 'bad_state');
    editableRoster(t);
    if (t.adminTeams) throw new ApiError(400, 'admin_teams');
    for (const team of t.teams || []) team.members = team.captain ? [team.captain] : [];
    resetDraft(t);
  } else if (name === 'round' || name === 'finish') {
    // The organizer's own bracket: each round is set by hand, after the previous one is played.
    if (t.format !== 'custom' || isTeam(t) || t.status !== 'running') throw new ApiError(400, 'bad_state');
    const last = t.rounds.at(-1);
    if (last && last.lobbies.some(l => !l.places)) throw new ApiError(400, 'round_open');
    if (name === 'finish') {
      if (!last) throw new ApiError(400, 'bad_state');
      t.status = 'finished'; t.finishedAt = ctx.now;
    } else {
      const raw = body.lobbies;
      if (!Array.isArray(raw) || !raw.length || raw.length > 64) throw new ApiError(400, 'bad_round');
      const roster = new Map(participants(t).map(p => [p.bt.toLowerCase(), p.bt])), used = new Set();
      const groups = raw.map(g => {
        if (!Array.isArray(g) || !g.length || g.length > t.lobbySize) throw new ApiError(400, 'bad_round');
        return g.map(x => {
          const bt = roster.get(String(x).toLowerCase());
          if (!bt || used.has(bt)) throw new ApiError(400, 'bad_round');
          used.add(bt);
          return bt;
        });
      });
      t.rounds.push(customRound(t, groups, ctx.now));
      advanceIfDone(t, ctx.now);
    }
  } else if (name === 'start') {
    editableRoster(t);
    if (isTeam(t)) {
      if (!teamsFull(t)) throw new ApiError(400, 'no_teams');
      if (!t.sched?.length) throw new ApiError(400, 'no_schedule');
      t.seeds = t.teams.flatMap(x => x.members);
    } else {
      if (participants(t).length < 2) throw new ApiError(400, 'few_players');
      t.seeds = await seedOrder(ctx, t);
    }
    t.rounds = startRounds(t, ctx.now); t.status = 'running';
    t.startedAt = ctx.now; t.finishedAt = null;
    advanceIfDone(t, ctx.now);
  } else if (name === 'unstart') {
    if (t.status !== 'running' || hasResults(t.rounds) || schedMatches(t).some(isDone)) throw new ApiError(400, 'has_results');
    t.status = 'registration'; t.rounds = []; t.seeds = []; t.startedAt = null; t.finishedAt = null;
  } else if (name === 'cancel') {
    if (['finished', 'cancelled'].includes(t.status)) throw new ApiError(400, 'bad_state');
    t.cancelledFrom = t.status; t.status = 'cancelled';
  } else if (name === 'reopen') {
    if (t.status !== 'finished') throw new ApiError(400, 'bad_state');
    t.status = 'running'; t.finishedAt = null;
  } else throw new ApiError(400, 'bad_action');
  log(t, ctx, name, name === 'start' ? participants(t).length : '');
}

// The tournament is finished when every match is, even if it was never started (the winners were marked in Upcoming),
// and runs again when a finished match is reopened.
function syncFinish(ctx, t) {
  const matches = schedMatches(t), all = matches.length > 0 && matches.every(isDone);
  if (all && ['registration', 'upcoming', 'running'].includes(t.status)) { t.status = 'finished'; t.finishedAt = ctx.now; log(t, ctx, 'finish', ''); }
  else if (!all && t.status === 'finished') { t.status = 'running'; t.finishedAt = null; }
}

// A match of a team tournament: the places of the representatives, linked to a played game.
async function teamResult(ctx, t, body) {
  const id = eventId(body.lobby), match = schedMatches(t).find(m => m.id === id);
  if (!match) throw new ApiError(404, 'not_found');
  if (body.clear !== undefined && typeof body.clear !== 'boolean') throw new ApiError(400, 'bad_clear');
  if (body.clear) {
    Object.assign(match, { places: null, winner: null, game: '', matchId: null, at: null, by: '' });
    log(t, ctx, 'clear', `#${match.id}`);
    syncFinish(ctx, t);
    return;
  }
  const players = match.teams.map(i => match.reps[i]);
  if (players.some(bt => !bt)) throw new ApiError(400, 'reps_missing');
  const places = body.places;
  if (!places || Array.isArray(places) || typeof places !== 'object' || Object.keys(places).length !== players.length ||
    players.some(bt => !Object.hasOwn(places, bt))) throw new ApiError(400, 'bad_places');
  const values = players.map(bt => integer(places[bt], 1, players.length, 'bad_places'));
  if (new Set(values).size !== values.length) throw new ApiError(400, 'bad_places');
  const link = await tournamentMatch(ctx, { rounds: t.sched.map(r => ({ lobbies: r.matches })) }, { id: match.id, players }, body.game, places);
  Object.assign(match, { ...link, places: Object.fromEntries(players.map(bt => [bt, places[bt]])), at: ctx.now, by: ctx.user.bt });
  log(t, ctx, 'result', `#${match.id}: ${players.slice().sort((a, b) => places[a] - places[b]).join(', ')}`);
  syncFinish(ctx, t);
}

async function result(ctx, t, body) {
  if (t.status !== 'running') throw new ApiError(400, 'bad_state');
  if (isTeam(t)) return teamResult(ctx, t, body);
  const lobbyId = eventId(body.lobby);
  const index = t.rounds.findIndex(r => r.lobbies.some(l => l.id === lobbyId));
  if (index < 0) throw new ApiError(404, 'not_found');
  if (hasResults(t.rounds.slice(index + 1))) throw new ApiError(400, 'next_has_results');
  const lobby = t.rounds[index].lobbies.find(l => l.id === lobbyId);
  if (lobby.bye) throw new ApiError(400, 'bye');
  if (body.clear !== undefined && typeof body.clear !== 'boolean') throw new ApiError(400, 'bad_clear');
  if (body.clear || body.winner === null) {
    Object.assign(lobby, { places: null, winner: null, game: '', matchId: null, at: null, by: '' });
    t.rounds.length = index + 1;
    log(t, ctx, 'clear', `#${lobby.id}`);
    return;
  }
  if (body.winner !== undefined) {
    // Only the winner is marked: it takes the first place and alone goes on, the others follow by seed.
    const win = lobby.players.find(bt => bt.toLowerCase() === String(body.winner).toLowerCase());
    if (!win) throw new ApiError(400, 'bad_places');
    const rest = lobby.players.filter(bt => bt !== win).sort((a, b) => seedOf(t, a) - seedOf(t, b));
    Object.assign(lobby, { places: Object.fromEntries([[win, 1], ...rest.map((bt, i) => [bt, i + 2])]), winner: win, game: '', matchId: null, at: ctx.now, by: ctx.user.bt });
    t.rounds.length = index + 1;
    log(t, ctx, 'result', `#${lobby.id}: ${win}`);
    advanceIfDone(t, ctx.now);
    if (t.status === 'finished') log(t, ctx, 'finish', standings(t)[0]?.bt || '');
    return;
  }
  const places = body.places;
  if (!places || Array.isArray(places) || typeof places !== 'object' ||
    Object.keys(places).length !== lobby.players.length ||
    lobby.players.some(bt => !Object.hasOwn(places, bt))) throw new ApiError(400, 'bad_places');
  const values = lobby.players.map(bt => integer(places[bt], 1, lobby.players.length, 'bad_places'));
  if (new Set(values).size !== values.length) throw new ApiError(400, 'bad_places');
  const link = await tournamentMatch(ctx, t, lobby, body.game, places);
  Object.assign(lobby, { ...link, places: Object.fromEntries(lobby.players.map(bt => [bt, places[bt]])), at: ctx.now, by: ctx.user.bt });
  t.rounds.length = index + 1;
  log(t, ctx, 'result', `#${lobby.id}: ${lobby.players.slice().sort((a, b) => places[a] - places[b]).join(', ')}`);
  advanceIfDone(t, ctx.now);
  if (t.status === 'finished') log(t, ctx, 'finish', standings(t)[0]?.bt || '');
}

// A teammate's vote for the captain and the captain's pick; replayed on a newer revision, as these are self-service.
async function teamSelf(ctx, body) {
  const user = requirePosting(ctx);
  for (let attempt = 0; attempt < 8; attempt++) {
    const t = await getTournament(ctx, body.id);
    if (!isTeam(t)) throw new ApiError(400, 'bad_state');
    // An administrator presses Ready in place of a team's captain: {op: 'ready', team: index}.
    let actor = user;
    if (body.op === 'ready' && body.team !== undefined) {
      if (!canManage(ctx.user)) throw new ApiError(403, 'forbidden');
      const captain = Number.isInteger(body.team) ? t.teams?.[body.team]?.captain : null;
      if (!captain) throw new ApiError(400, 'bad_teams');
      actor = { ...user, bt: captain };
    }
    const type = teamCommand(t, actor, body, ctx.now);
    log(t, ctx, type, body.bt || body.rep || '');
    try {
      await saveTournament(ctx, t, 'tour.vote');
      return json({ ok: true, revision: t.revision });
    } catch (error) {
      if (error.message !== 'revision_conflict' || attempt === 7) throw error;
    }
  }
}

// Players chosen when the tournament is made: battletags, those of site users linked to their accounts.
async function initialPlayers(ctx, list, size) {
  if (list === undefined) return [];
  if (!Array.isArray(list) || list.length > 128) throw new ApiError(400, 'bad_players');
  const tags = [...new Map(list.map(x => {
    const bt = textField(x, 64, 'bad_battletag');
    if (!/^[^\s\x00-\x1f\x7f#]{1,32}#\d{3,12}$/u.test(bt)) throw new ApiError(400, 'bad_battletag');
    return [bt.toLowerCase(), bt];
  })).values()];
  if (!tags.length) return [];
  const { results } = await ctx.db.prepare('SELECT id,battletag FROM web_users WHERE battletag IN (SELECT value FROM json_each(?))')
    .bind(JSON.stringify(tags)).all();
  const users = new Map(results.map(u => [u.battletag.toLowerCase(), u]));
  return tags.map((bt, i) => ({ uid: users.get(bt.toLowerCase())?.id || null, bt: users.get(bt.toLowerCase())?.battletag || bt, at: ctx.now, ...(size ? { sel: i < size } : {}) }));
}

const paths = new Set(['list', 'get', 'save', 'action', 'result', 'register', 'unregister', 'team', 'image']);
export async function tournamentRoute(context) {
  const { request, url } = context;
  if (!url.pathname.startsWith('/tournaments/')) return null;
  const route = url.pathname.slice('/tournaments/'.length);
  if (!paths.has(route)) return null;
  const ctx = { ...context, game: gameFrom(url) };
  await refreshIdentity(ctx);
  if (route === 'image') return tournamentImage(ctx, async (id) => {
    if (canManage(ctx.user)) return;
    if (!id || !isOrganizer(await getTournament(ctx, id), ctx.user)) throw new ApiError(403, 'forbidden');
  });
  if (request.method === 'GET') {
    if (route === 'list') {
      const { results } = await ctx.db.prepare('SELECT id,revision,data FROM web_tournaments WHERE game_id=? ORDER BY id DESC')
        .bind(ctx.game).all();
      const tournaments = results.map(r => tournamentBrief({ ...JSON.parse(r.data), id: r.id, revision: r.revision }))
        .sort((a, b) => (b.startAt || 0) - (a.startAt || 0) || b.id - a.id);
      return json({ tournaments, me: ctx.user ? { battletag: ctx.user.bt, canManage: canManage(ctx.user) } : null });
    }
    if (route === 'get') {
      const t = await getTournament(ctx, url.searchParams.get('id'));
      return json(tournamentFull(t, ctx.user, await countries(ctx, t), await discords(ctx, t)));
    }
    throw new ApiError(405, 'method_not_allowed');
  }
  assertMutation(request);
  requireUser(ctx);
  if (['list', 'get'].includes(route)) throw new ApiError(405, 'method_not_allowed');
  if (!['register', 'unregister', 'team'].includes(route)) requirePosting(ctx);
  const body = await readJson(request);
  await rateLimit(ctx, 'tournaments', 60);
  if (route === 'team') return teamSelf(ctx, body);
  if (route === 'register' || route === 'unregister') return registration(ctx, body, route === 'register');
  if (route === 'save' && body.id === undefined) {
    requireStaff(ctx);
    const fields = tournamentFields(body.fields);
    const t = { ...fields, organizer: fields.organizer || ctx.user.bt, status: 'registration',
      createdAt: ctx.now, createdBy: ctx.user.bt, players: await initialPlayers(ctx, body.fields.players, fields.size), seeds: [], rounds: [], lobbySeq: 0, log: [] };
    log(t, ctx, 'create', t.title);
    const created = await createTournament(ctx, t);
    return json({ ok: true, id: created.id, revision: created.revision });
  }
  const t = await getTournament(ctx, body.id);
  // The site staff and the organizer of this tournament manage it.
  const staff = canManage(ctx.user);
  if (!staff && !isOrganizer(t, ctx.user)) throw new ApiError(403, 'forbidden');
  expectedRevision(body, t.revision);
  if (route === 'save') {
    const organizer = t.organizer;
    Object.assign(t, tournamentFields(body.fields, t)); log(t, ctx, 'edit');
    if (!staff) t.organizer = organizer;
    // Saving the settings never touches the grid of a team tournament: its matches, representatives and results stay
    // (the limit of matches per team is only checked when the grid is made or edited).
  }
  else if (route === 'action' && body.action === 'delete') {
    requireStaff(ctx, 'admin');
    const guard = eventAuthority(ctx, 'tour.delete');
    await eventWrite(ctx, ctx.db.prepare(`DELETE FROM web_tournaments WHERE game_id=? AND id=? AND revision=? AND ${guard.sql}`)
      .bind(ctx.game, t.id, t.revision, ...guard.values), 'tour.delete', t.id);
    return json({ ok: true, deleted: true });
  } else if (route === 'action') await action(ctx, t, body);
  else await result(ctx, t, body);
  await saveTournament(ctx, t, `tour.${staff ? "" : "org."}${route === 'save' ? 'edit' : route === 'result' ? (body.clear ? 'clear' : 'result') : body.action}`);
  return json({ ok: true, id: t.id, status: t.status, revision: t.revision });
}
