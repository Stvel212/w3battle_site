// Winner-only first factor of Weng–Lin Plackett–Luce (not a tie among losers).
// Calibration v1: 1000 / sigma 80 / beta 60; gamma=sigma/c; sigma floor 40.
// https://jmlr.csail.mit.edu/papers/volume12/weng11a/weng11a.pdf §4.3, §6.
export const model = Object.freeze({ id: "winner-pl-v1", initial: 1000,
  sigma: 80, beta: 60, sigma_floor: 40, provisional_games: 10 });

export function calculate(players, winner) {
  if (players.length !== 4 || !Number.isInteger(winner) || winner < 0 || winner > 3 ||
      players.some(p => !Number.isFinite(p.mmr) || !Number.isFinite(p.sigma) ||
        p.sigma < model.sigma_floor || p.sigma > model.sigma))
    throw new Error("invalid_mmr_roster");
  const c = Math.sqrt(players.reduce((sum, p) => sum + p.sigma ** 2, 0) + 4 * model.beta ** 2);
  const max = Math.max(...players.map(p => p.mmr));
  const weights = players.map(p => Math.exp((p.mmr - max) / c));
  const total = weights.reduce((a, b) => a + b, 0);
  return players.map((p, slot) => {
    const probability = weights[slot] / total;
    // Sum other weights avoids cancellation in 1-P for overwhelming favorites.
    const residual = slot === winner ? weights.reduce((s, w, i) => s + (i === slot ? 0 : w), 0) / total : -probability;
    const delta = p.sigma ** 2 / c * residual;
    const factor = Math.sqrt(Math.max(0.0001, 1 - (p.sigma / c) ** 3 * probability * (1 - probability)));
    return { ...p, slot, probability, delta, factor };
  });
}
