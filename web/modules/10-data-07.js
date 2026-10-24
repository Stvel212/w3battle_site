function matchupStats(matches) {
  const W = {}, N = {};
  return matches.forEach((m) => {
    if (!m.hasStats) return;
    const ps = m.players.filter((p) => p.race && p.place);
    for (const a of ps) for (const b of ps) {
      if (a === b || a.race === b.race) continue;
      const k = a.race + "|" + b.race;
      N[k] = (N[k] || 0) + 1, a.place < b.place && (W[k] = (W[k] || 0) + 1);
    }
  }), { W, N };
}
