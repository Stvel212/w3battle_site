function itemStats(matches, kind) {
  const M = /* @__PURE__ */ new Map();
  return matches.forEach((m) => {
    m.hasStats && m.players.forEach((p) => {
      (kind === "bonus" ? p.bonus : [kind === "aura" ? p.aura : p.ult]).forEach((c) => {
        if (!c) return;
        const r = M.get(c) || { picks: 0, wins: 0, placeSum: 0, placeN: 0 };
        r.picks++, p.place === 1 && r.wins++, p.place && (r.placeSum += p.place, r.placeN++), M.set(c, r);
      });
    });
  }), [...M.entries()].map(([c, r]) => ({ c, picks: r.picks, wins: r.wins, wr: pct(r.wins, r.picks), place: r.placeN ? r.placeSum / r.placeN : null, ci: wilson(r.wins, r.picks) }));
}
