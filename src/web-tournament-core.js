// Pure bracket calculations. Time and seed order are supplied by the caller.
export function snake(list, groups) {
  const out = Array.from({ length: groups }, () => []);
  list.forEach((x, i) => {
    const row = Math.floor(i / groups), col = i % groups;
    out[row % 2 ? groups - 1 - col : col].push(x);
  });
  return out;
}

function chunk(list, groups) {
  let offset = 0;
  return Array.from({ length: groups }, (_, i) => {
    const size = Math.floor(list.length / groups) + (i < list.length % groups ? 1 : 0);
    const group = list.slice(offset, offset + size);
    offset += size;
    return group;
  });
}

const lobbyCount = (n, k) => Math.max(1, Math.ceil(n / k));
export const advanceCount = (n, advance) => Math.min(advance, Math.max(1, n - 1));
export const seedOf = (t, bt) => t.seeds.indexOf(bt) + 1;

function eliminationPlan(n, t) {
  const plan = [];
  while (n > 0) {
    const count = lobbyCount(n, t.lobbySize);
    plan.push({ stage: count === 1 ? 'final' : 'se', players: n, lobbies: count });
    if (count === 1) break;
    n = snake(Array(n).fill(null), count).reduce((sum, g) => sum + advanceCount(g.length, t.advance), 0);
  }
  return plan;
}

export function planAll(t, n) {
  n = Math.max(2, n);
  const count = lobbyCount(n, t.lobbySize);
  if (t.format === 'swiss') {
    const plan = Array.from({ length: t.swissRounds }, () => ({ stage: 'swiss', players: n, lobbies: count }));
    if (t.finalTop && n > t.lobbySize) plan.push({ stage: 'final', players: t.lobbySize, lobbies: 1 });
    return plan;
  }
  if (t.format === 'groups') {
    const plan = Array.from({ length: t.groupGames }, () => ({ stage: 'group', players: n, lobbies: count }));
    if (count > 1) {
      const qualified = snake(Array(n).fill(null), count).reduce((sum, g) => sum + Math.min(t.groupAdvance, g.length), 0);
      plan.push(...eliminationPlan(qualified, t));
    }
    return plan;
  }
  return eliminationPlan(n, t);
}

function lobby(t, players, now, extra = {}) {
  const row = { id: ++t.lobbySeq, players, places: null, game: '', matchId: null, at: null, by: '', ...extra };
  if (players.length === 1) Object.assign(row, { places: { [players[0]]: 1 }, bye: true, at: now });
  return row;
}

function eliminationRound(t, players, now) {
  const count = lobbyCount(players.length, t.lobbySize);
  return { stage: count === 1 ? 'final' : 'se', lobbies: snake(players, count).map(g => lobby(t, g, now)) };
}

export function startRounds(t, now) {
  if (t.format === 'se') return [eliminationRound(t, t.seeds, now)];
  const stage = t.format === 'groups' ? 'group' : 'swiss';
  return [{ stage, lobbies: snake(t.seeds, lobbyCount(t.seeds.length, t.lobbySize))
    .map((g, i) => lobby(t, g, now, stage === 'group' ? { group: i } : {})) }];
}

function pointsMap(t, stage) {
  const points = new Map();
  for (const round of t.rounds.filter(r => r.stage === stage)) {
    for (const l of round.lobbies) {
      if (!l.places) continue;
      for (const bt of l.players) points.set(bt, (points.get(bt) || 0) + t.points[l.places[bt] - 1]);
    }
  }
  return points;
}

function stats(t, bt, stage) {
  let firsts = 0, played = 0, sum = 0;
  for (const r of t.rounds) {
    if (stage && r.stage !== stage) continue;
    for (const l of r.lobbies) {
      if (!l.places || l.bye || !l.players.includes(bt)) continue;
      played++; sum += l.places[bt];
      if (l.places[bt] === 1) firsts++;
    }
  }
  return { firsts, played, avg: played ? sum / played : 0 };
}

const scoreCompare = (a, b) => b.points - a.points || b.firsts - a.firsts || a.avg - b.avg || a.seed - b.seed;
function scoreRows(t, tags, stage) {
  const points = pointsMap(t, stage);
  return tags.map(bt => ({ bt, seed: seedOf(t, bt), points: points.get(bt) || 0, ...stats(t, bt, stage) })).sort(scoreCompare);
}

export function groupTables(t) {
  const first = t.rounds.find(r => r.stage === 'group');
  if (!first) return [];
  const moved = t.rounds.some(r => r.stage !== 'group') || t.status === 'finished';
  return first.lobbies.map((l, group) => ({
    group, rows: scoreRows(t, l.players, 'group').map((row, i) => ({ ...row, rank: i + 1,
      qualified: i < t.groupAdvance, final: moved })),
    played: t.rounds.filter(r => r.stage === 'group' && r.lobbies[group].places).length,
    total: t.groupGames,
  }));
}

function advanceRound(t, now) {
  const r = t.rounds.at(-1);
  if (!r || r.lobbies.some(l => !l.places)) return false;
  if (r.stage === 'final') {
    t.status = 'finished'; t.finishedAt = now;
  } else if (r.stage === 'se') {
    const advancing = [];
    for (let place = 1; place <= t.advance; place++) {
      advancing.push(...r.lobbies.filter(l => place <= advanceCount(l.players.length, t.advance))
        .map(l => l.players.find(bt => l.places[bt] === place)).filter(Boolean)
        .sort((a, b) => seedOf(t, a) - seedOf(t, b)));
    }
    t.rounds.push(eliminationRound(t, advancing, now));
  } else if (r.stage === 'swiss') {
    const order = scoreRows(t, t.seeds, 'swiss').map(x => x.bt);
    if (t.rounds.filter(x => x.stage === 'swiss').length < t.swissRounds) {
      t.rounds.push({ stage: 'swiss', lobbies: chunk(order, lobbyCount(order.length, t.lobbySize)).map(g => lobby(t, g, now)) });
    } else if (t.finalTop && order.length > t.lobbySize) {
      t.rounds.push({ stage: 'final', lobbies: [lobby(t, order.slice(0, t.lobbySize), now)] });
    } else { t.status = 'finished'; t.finishedAt = now; }
  } else {
    if (t.rounds.filter(x => x.stage === 'group').length < t.groupGames) {
      t.rounds.push({ stage: 'group', lobbies: t.rounds[0].lobbies
        .map((l, group) => lobby(t, [...l.players], now, { group })) });
    } else {
      const groups = groupTables(t);
      if (groups.length === 1) { t.status = 'finished'; t.finishedAt = now; }
      else {
        const qualified = [];
        for (let i = 0; i < t.groupAdvance; i++) qualified.push(...groups.map(g => g.rows[i])
          .filter(Boolean).sort(scoreCompare).map(x => x.bt));
        t.rounds.push(eliminationRound(t, qualified, now));
      }
    }
  }
  return true;
}

export function advanceIfDone(t, now) {
  // Generated byes must never leave a completed round waiting for a manual result.
  while (t.status === 'running' && advanceRound(t, now)) { /* bounded by the plan */ }
}

export function standings(t) {
  if (!t.rounds.length) return [];
  const out = [], seen = new Set(), last = t.rounds.at(-1);
  const points = pointsMap(t, t.format === 'groups' ? 'group' : 'swiss');
  const push = (bt, extra) => {
    if (seen.has(bt)) return;
    seen.add(bt);
    const { firsts, played } = stats(t, bt);
    out.push({ bt, seed: seedOf(t, bt), points: points.get(bt) || 0, firsts, played,
      alive: t.status === 'running' && last.lobbies.some(l => !l.places && l.players.includes(bt)), ...extra });
  };
  for (let i = t.rounds.length - 1; i >= 0; i--) {
    const r = t.rounds[i];
    if (!['se', 'final'].includes(r.stage)) continue;
    const rows = r.lobbies.flatMap(l => l.players.map(bt => ({ bt, lobby: l.id, lp: l.places?.[bt] ?? null })));
    rows.sort((a, b) => (a.lp || 9) - (b.lp || 9) || seedOf(t, a.bt) - seedOf(t, b.bt));
    rows.forEach(x => push(x.bt, { round: i + 1, stage: r.stage, lobby: x.lobby, lobbyPlace: x.lp }));
  }
  if (t.format === 'groups') {
    groupTables(t).flatMap(g => g.rows.map(x => ({ ...x, group: g.group })))
      .sort((a, b) => a.rank - b.rank || scoreCompare(a, b))
      .forEach(x => push(x.bt, { round: null, stage: 'group', group: x.group, groupRank: x.rank }));
  } else if (t.format === 'swiss') {
    scoreRows(t, t.seeds, 'swiss').forEach(x => push(x.bt, { round: null, stage: 'swiss' }));
  }
  t.seeds.forEach(bt => push(bt, { round: null, stage: t.format }));
  return out.map((row, i) => ({ ...row, place: i + 1 }));
}

export function championPath(t, bt) {
  return t.rounds.flatMap((r, i) => {
    const l = r.lobbies.find(x => x.players.includes(bt));
    return !l || l.bye ? [] : [{ round: i + 1, stage: r.stage, final: r.stage === 'final',
      group: l.group, lobby: l.id, place: l.places?.[bt] ?? null,
      rivals: l.players.filter(x => x !== bt), game: l.game, matchId: l.matchId }];
  });
}
