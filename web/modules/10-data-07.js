// By "race|other race": the games in which both are known to have ended somewhere, and those the first ended higher in.
function matchupStats(matches) {
  const W = {}, N = {};
  for (const [k, [n, won]] of Object.entries(countMatchups(matches))) N[k] = n, won && (W[k] = won);
  return { W, N };
}
