import { ApiError, integer, textField } from './web-common.js';
import { IMAGE_ID } from './web-tournament-image.js';
import { advanceCount, championPath, groupTables, planAll, seedOf, standings } from './web-tournament-core.js';
import { isDone, isTeam, schedMatches, teamIndex, teamStandings, teamView, winnerOf } from './web-tournament-team.js';
import { benchOf, fieldOf, subOf, subsOpen } from './web-tournament-subs.js';

export const canManage = user => !!user && ['moderator', 'admin', 'owner'].includes(user.role);
// The organizer of a tournament manages it like the site staff (but does not delete it or hand it over).
export const isOrganizer = (t, user) => !!user && !!t.organizer && String(t.organizer).toLowerCase() === String(user.bt).toLowerCase();
// Anyone can apply; the organizer picks the participants (up to the size) among the applicants. A player saved
// before the selection existed has no mark and counts as picked.
export const isSelected = p => p.sel === undefined ? true : !!p.sel;
export const participants = t => isTeam(t) ? t.players : t.players.filter(isSelected);
export const canDelete = user => !!user && ['admin', 'owner'].includes(user.role);
export const member = (t, user) => t.players.find(p => p.uid === user.id ||
  (!p.uid && p.bt.toLowerCase() === user.bt.toLowerCase()));

const choice = (value, values, code) => {
  if (!values.includes(value)) throw new ApiError(400, code);
  return value;
};

// Game days: "1", "1 or 2", "3-5".
// A custom bracket's first round set in advance: lobbies of battletags.
function firstRound(value, k) {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value) || value.length > 64) throw new ApiError(400, 'bad_round');
  const seen = new Set();
  return value.map(g => {
    if (!Array.isArray(g) || !g.length || g.length > k) throw new ApiError(400, 'bad_round');
    return g.map(x => {
      const bt = textField(x, 64, 'bad_round');
      if (seen.has(bt.toLowerCase())) throw new ApiError(400, 'bad_round');
      seen.add(bt.toLowerCase());
      return bt;
    });
  });
}

// The game mode the tournament is played in, shown on its Info tab; set by the organizer on the Manage tab.
export const GAME_MODES = ['ladder', 'tournament', 'allrandom', 'allpick', 'threeracespick'];

function gameDays(value) {
  const text = textField(value ?? '1', 24, 'bad_days', 1).replace(/\s+/g, ' ');
  if (!/^\d{1,2}( ?(-|–|—|\/|or|или) ?\d{1,2})?$/iu.test(text)) throw new ApiError(400, 'bad_days');
  return text;
}

export function tournamentFields(fields, old) {
  if (!fields || typeof fields !== 'object' || Array.isArray(fields)) throw new ApiError(400, 'invalid_fields');
  const locked = old && !['upcoming', 'registration'].includes(old.status);
  const f = { ...old, ...fields };
  if (locked) for (const key of ['size', 'advance', 'seeding', 'format', 'lobbySize', 'points',
    'swissRounds', 'finalTop', 'groupGames', 'groupAdvance', 'bracket', 'mode', 'teamCount', 'teamRounds', 'teamGames']) f[key] = old[key];
  const mode = choice(f.mode ?? 'standard', ['standard', 'team'], 'bad_mode');
  if (old && old.players.length && (old.mode || 'standard') !== mode) throw new ApiError(400, 'bad_state');
  // Team tournament: always four players in a match, played as the organizer's own rounds.
  if (mode === 'team') Object.assign(f, { format: 'custom', lobbySize: 4, advance: 1, bracket: [], seeding: 'order' });
  const k = integer(f.lobbySize ?? 4, 2, 4, 'bad_lobby_size');
  const list = (value, max, length, code) => {
    if (!Array.isArray(value) || value.length > max) throw new ApiError(400, code);
    return value.map(x => textField(x, length, code, 0));
  };
  const points = f.points ?? Array.from({ length: k }, (_, i) => k - i - 1);
  if (!Array.isArray(points) || points.length !== k) throw new ApiError(400, 'bad_points');
  points.forEach((p, i) => {
    integer(p, 0, 100, 'bad_points');
    if (i && p > points[i - 1]) throw new ApiError(400, 'bad_points');
  });
  if (f.finalTop !== undefined && typeof f.finalTop !== 'boolean') throw new ApiError(400, 'bad_final_top');
  const data = {
    title: textField(f.title, 80, 'short_title', 3),
    desc: textField(f.desc ?? '', 3000, 'bad_desc', 0),
    rules: textField(f.rules ?? '', 3000, 'bad_rules', 0),
    map: textField(f.map ?? 'Survival Chaos Reborn 1.59a', 60, 'bad_map', 0),
    organizer: textField(f.organizer ?? '', 64, 'bad_organizer', 0),
    prizeFund: textField(f.prizeFund ?? '', 60, 'bad_prize_fund', 0),
    prizes: list(f.prizes ?? [], 8, 80, 'bad_prizes'),
    sponsors: list(f.sponsors ?? [], 8, 64, 'bad_sponsors').filter(Boolean),
    settingsImage: f.settingsImage == null || f.settingsImage === '' ? '' : IMAGE_ID.test(f.settingsImage) ? f.settingsImage : (() => { throw new ApiError(400, 'bad_image'); })(),
    mode, teamCount: mode === 'team' ? integer(f.teamCount ?? 4, 2, 16, 'bad_team_count') : 0,
    teamRounds: mode === 'team' ? integer(f.teamRounds ?? 3, 1, 20, 'bad_tours') : 0,
    teamGames: mode === 'team' ? integer(f.teamGames ?? 3, 1, 3, 'bad_tours') : 0,
    size: mode === 'team' ? 0 : integer(f.size ?? 16, 2, 128, 'bad_size'),
    regEnd: f.regEnd == null || f.regEnd === 0 ? null : integer(f.regEnd, 1, 8640000000000000, 'bad_date'),
    lobbySize: k, advance: integer(f.advance ?? 1, 1, k - 1, 'bad_advance'),
    format: choice(f.format ?? 'se', ['se', 'de', 'custom', 'swiss', 'groups'], 'bad_format'),
    days: gameDays(f.days),
    gameMode: choice(f.gameMode ?? 'tournament', GAME_MODES, 'bad_game_mode'),
    bracket: f.format === 'custom' ? firstRound(f.bracket, k) : [],
    seeding: choice(f.seeding ?? 'mmr', ['mmr', 'random', 'order'], 'bad_seeding'),
    points, swissRounds: integer(f.swissRounds ?? 3, 1, 12, 'bad_rounds'), finalTop: f.finalTop ?? true,
    groupGames: integer(f.groupGames ?? 2, 1, 6, 'bad_group_games'),
    groupAdvance: integer(f.groupAdvance ?? Math.min(2, k - 1), 1, k - 1, 'bad_group_advance'),
    startAt: f.startAt == null || f.startAt === 0 ? null : integer(f.startAt, 1, 8640000000000000, 'bad_date'),
  };
  if (old && mode !== 'team' && data.size < participants(old).length) throw new ApiError(400, 'size_too_small');
  return data;
}

function planned(t) {
  const plan = planAll(t, t.seeds.length || participants(t).length || t.size);
  return Array.from({ length: Math.max(plan.length, t.rounds.length) }, (_, i) => {
    const r = t.rounds[i];
    return r ? { stage: r.stage, lobbies: r.lobbies.length,
      players: r.lobbies.reduce((sum, l) => sum + l.players.length, 0), real: true } : plan[i];
  }).filter(p => p && (t.status !== 'finished' || p.real));
}

// A team tournament has no single winner: the players who won their match, in the order of the matches.
function teamWinners(t) {
  const seen = new Set(), out = [];
  for (const m of schedMatches(t)) {
    const rep = isDone(m) ? m.reps[winnerOf(m)] : null;
    if (rep && !seen.has(rep.toLowerCase())) { seen.add(rep.toLowerCase()); out.push(rep); }
  }
  return out;
}

export function tournamentBrief(t) {
  const plan = planned(t);
  const done = t.rounds.reduce((sum, r) => sum + r.lobbies.filter(l => l.places && !l.bye).length, 0);
  const total = plan.reduce((sum, r, i) => sum + (t.rounds[i]?.lobbies.filter(l => !l.bye).length ?? r.lobbies), 0);
  const fields = ['id', 'revision', 'title', 'status', 'size', 'startAt', 'map', 'prizeFund', 'format',
    'lobbySize', 'advance', 'points', 'swissRounds', 'finalTop', 'groupGames', 'groupAdvance', 'days'];
  const mode = GAME_MODES.includes(t.gameMode) ? t.gameMode : 'tournament';
  return { ...Object.fromEntries(fields.map(key => [key, t[key]])), gameMode: mode, mode: t.mode || 'standard', teamCount: t.teamCount || 0, teamRounds: t.teamRounds || 0, teamGames: t.teamGames || 0, regEnd: t.regEnd || null, createdAt: t.createdAt || null, count: t.players.length, selected: participants(t).length,
    winners: t.status === 'finished' && isTeam(t) ? teamWinners(t) : [],
    // A solo tournament: the first four places for the card.
    podium: t.status === 'finished' && !isTeam(t) ? standings(t).slice(0, 4).map(p => ({ bt: p.bt, place: p.place })) : [],
    finishedAt: t.finishedAt || null, champion: t.status === 'finished' ? (isTeam(t) ? teamStandings(t)[0]?.name : standings(t)[0]?.bt) || null : null,
    progress: isTeam(t) ? { done: schedMatches(t).filter(isDone).length, total: schedMatches(t).length } : { done, total: Math.max(done, total) } };
}

export function tournamentFull(t, user, countries = new Map(), discord = null) {
  const st = standings(t), plan = planned(t);
  const champ = t.status === 'finished' ? st[0]?.bt || null : null;
  const country = bt => ({ country_code: countries.get(bt.toLowerCase()) || null });
  return { ...tournamentBrief(t), bracket: t.bracket || [], desc: t.desc, rules: t.rules, prizes: t.prizes, sponsors: t.sponsors, settingsImage: t.settingsImage || '',
    seeding: t.seeding, createdAt: t.createdAt, createdBy: t.createdBy, organizer: t.organizer,
    startedAt: t.startedAt || null, draw: t.draw || [],
    players: t.players.map(p => ({ bt: p.bt, at: p.at, sel: isSelected(p), seed: t.seeds.length ? seedOf(t, p.bt) : null, ...country(p.bt) })),
    rounds: t.rounds.map((r, i) => ({ n: i + 1, stage: r.stage,
      stageN: t.rounds.slice(0, i + 1).filter(x => x.stage === r.stage).length,
      lobbies: r.lobbies.map(l => ({ id: l.id, group: l.group, track: l.track || null, final: !!l.final, bye: !!l.bye,
        players: l.players.map(bt => ({ bt, seed: seedOf(t, bt), team: isTeam(t) ? teamIndex(t, bt) : null, place: l.places?.[bt] ?? null,
          pts: l.places && ['group', 'swiss'].includes(r.stage) ? t.points[l.places[bt] - 1] : null,
          advances: !!l.places && ['se', 'de'].includes(r.stage) && l.track !== 'F' && l.places[bt] <= (l.winner ? 1 : advanceCount(l.players.length, t.advance)), ...country(bt) })),
        done: !!l.places, game: l.game, matchId: l.matchId, at: l.at,
      })),
    })),
    plan, totalRounds: isTeam(t) ? (t.sched || []).length : plan.length, standings: st.map(p => ({ ...p, ...country(p.bt) })),
    groups: groupTables(t), champion: isTeam(t) && champ ? teamStandings(t)[0]?.name || null : champ,
    championPath: champ && !isTeam(t) ? championPath(t, champ) : [],
    subs: (t.subs || []).map(p => ({ bt: p.bt, at: p.at, ...country(p.bt) })), subsOpen: subsOpen(t),
    ...(user && (canManage(user) || isOrganizer(t, user)) ? { bench: benchOf(t), field: fieldOf(t), discord: discord || {} } : {}),
    log: [...t.log].reverse(), team: isTeam(t) ? teamView(t, user) : null,
    me: user ? { battletag: user.bt, registered: !!member(t, user), sub: !!subOf(t, user), canManage: canManage(user) || isOrganizer(t, user), canDelete: canDelete(user) } : null,
  };
}
