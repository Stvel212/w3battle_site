function counter(arr) {
  const m = /* @__PURE__ */ new Map();
  return arr.forEach((x) => x && m.set(x, (m.get(x) || 0) + 1)), [...m.entries()].sort((a, b) => b[1] - a[1]);
}
// What the pages say of a race, from its sums (web/race-numbers.js). A race that nobody took has none.
function raceSums([picks, ...sums] = [0, 0, 0, 0, 0, 0, 0]) {
  const places = sums.slice(0, 4), [wins] = places, [aliveSum, aliveN] = sums.slice(4), placeN = places.reduce((a, b) => a + b);
  return { picks, wins, places, wr: picks ? pct(wins, picks) : null, place: placeN ? places.reduce((sum, n, i) => sum + n * (i + 1), 0) / placeN : null,
    alive: aliveN ? aliveSum / aliveN : null, ci: wilson(wins, picks) };
}
function raceStats(matches, sums = countRaces(matches)) {
  const R = {};
  for (const code of Object.keys(G.races)) R[code] = raceSums(sums[code]);
  return { R, total: Object.values(R).reduce((total, r) => total + r.picks, 0) };
}
