import { calculate as legacyCalculate, model as legacyModel } from "./mmr-legacy.js";

// One stake rounded to thousandths is transferred three times to the winner.
// Finishing order and individual uncertainty never change the common loss.
export const model = Object.freeze({ id: "winner-pool-v2", initial: 1500,
  sigma: 80, sigma_floor: 40, provisional_games: 3, precision: 1000 });

export function modelFor(id) {
  if (id === model.id) return model;
  if (id === legacyModel.id) return legacyModel;
  throw new Error("unsupported_mmr_model");
}

export function calculate(players, winner) {
  if (players.length !== 4 || !Number.isInteger(winner) || winner < 0 || winner > 3 ||
      players.some(p => !Number.isFinite(p.mmr) || Math.abs(p.mmr) > 1e9))
    throw new Error("invalid_mmr_roster");
  const mean = players.reduce((sum, p) => sum + p.mmr / 4, 0);
  const exponent = (players[winner].mmr - mean) / 300;
  const stake = Math.max(1, Math.round(16000 / (1 + 10 ** exponent)));
  return players.map((p, slot) => {
    const delta_milli = slot === winner ? 3 * stake : -stake;
    return { ...p, slot, mean, stake_milli: stake, delta_milli,
      delta: delta_milli / model.precision, factor: 1, probability: null };
  });
}

export function calculateFor(id, players, winner) {
  modelFor(id);
  return id === model.id ? calculate(players, winner) : legacyCalculate(players, winner);
}
