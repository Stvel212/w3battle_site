function counter(arr) {
  const m = /* @__PURE__ */ new Map();
  return arr.forEach((x) => x && m.set(x, (m.get(x) || 0) + 1)), [...m.entries()].sort((a, b) => b[1] - a[1]);
}
function raceStats(matches) {
  const R = {};
  Object.keys(G.races).forEach((c) => R[c] = { picks: 0, wins: 0, placeSum: 0, placeN: 0, aliveSum: 0, aliveN: 0, places: [0, 0, 0, 0] });
  let total = 0;
  return matches.forEach((m) => {
    m.hasStats && m.players.forEach((p) => {
      if (!p.race || !R[p.race]) return;
      const r = R[p.race];
      total++, r.picks++, p.place === 1 && r.wins++, p.place && (r.placeSum += p.place, r.placeN++, r.places[p.place - 1]++), p.alive && (r.aliveSum += p.alive, r.aliveN++);
    });
  }), Object.values(R).forEach((r) => {
    r.wr = r.picks ? pct(r.wins, r.picks) : null, r.place = r.placeN ? r.placeSum / r.placeN : null, r.alive = r.aliveN ? r.aliveSum / r.aliveN : null, r.ci = wilson(r.wins, r.picks);
  }), { R, total };
}
