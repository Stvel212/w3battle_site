import { calculate as legacyCalculate, model as legacyModel } from "./mmr-legacy.js";

// One stake rounded to thousandths is transferred three times to the winner.
// Finishing order and individual uncertainty never change the common loss.
export const model = Object.freeze({ id: "winner-pool-v2", initial: 1500,
  sigma: 80, sigma_floor: 40, provisional_games: 3, precision: 1000 });

// Each losing player pays the winner a stake of their own: 16 points scaled by
// the chance that this player, not the winner, would have won between the two
// (ten times likelier per 300 MMR). A favourite's loss costs them more than it
// costs the weaker players beside them, and a win over weaker players pays less.
// A player's first games move their own rating faster (placement), so the
// transfers of such a game need not sum to zero.
export const pairModel = Object.freeze({ id: "winner-pair-v3", initial: 1500,
  sigma: 80, sigma_floor: 40, provisional_games: 3, precision: 1000,
  stake: 16, scale: 300, placement: Object.freeze([Object.freeze([10, 3]), Object.freeze([20, 2])]) });

// The models an admin may switch between; the first is the default.
export const selectable = Object.freeze([model.id, pairModel.id]);

export function modelFor(id) {
  if (id === model.id) return model;
  if (id === pairModel.id) return pairModel;
  if (id === legacyModel.id) return legacyModel;
  throw new Error("unsupported_mmr_model");
}

const validRoster = (players, winner) => players.length === 4 && Number.isInteger(winner) &&
  winner >= 0 && winner <= 3 && players.every(p => Number.isFinite(p.mmr) && Math.abs(p.mmr) <= 1e9);

export function calculate(players, winner) {
  if (!validRoster(players, winner)) throw new Error("invalid_mmr_roster");
  const mean = players.reduce((sum, p) => sum + p.mmr / 4, 0);
  const exponent = (players[winner].mmr - mean) / 300;
  const stake = Math.max(1, Math.round(16000 / (1 + 10 ** exponent)));
  return players.map((p, slot) => {
    const delta_milli = slot === winner ? 3 * stake : -stake;
    return { ...p, slot, mean, stake_milli: stake, delta_milli,
      delta: delta_milli / model.precision, factor: 1, probability: null };
  });
}

// How many times a player's own change counts after `games` rated games.
export const seasonPlacement = Object.freeze([Object.freeze([3, 3])]);
export const placementForSeason = season => season > 0 ? seasonPlacement : pairModel.placement;
export const placementFactor = games => pairModel.placement.find(([below]) => games < below)?.[1] ?? 1;

// `games` is each player's count of rated games in this pool before the match.
export function calculatePair(players, winner, season = 0) {
  if (!validRoster(players, winner) || players.some(p => !Number.isInteger(p.games) || p.games < 0))
    throw new Error("invalid_mmr_roster");
  const top = players[winner].mmr, unit = pairModel.stake * pairModel.precision;
  const stakes = players.map((p, slot) => slot === winner ? 0
    : Math.max(1, Math.round(unit / (1 + 10 ** ((top - p.mmr) / pairModel.scale)))));
  const pot = stakes.reduce((sum, s) => sum + s, 0);
  return players.map((p, slot) => {
    const stake = slot === winner ? pot : stakes[slot], placement = placementForSeason(season).find(([below]) => p.games < below)?.[1] ?? 1;
    const delta_milli = (slot === winner ? stake : -stake) * placement;
    return { ...p, slot, stake_milli: stake, placement, delta_milli,
      delta: delta_milli / pairModel.precision, factor: 1, probability: null };
  });
}

export function calculateFor(id, players, winner, season = 0) {
  modelFor(id);
  return id === model.id ? calculate(players, winner)
    : id === pairModel.id ? calculatePair(players, winner, season) : legacyCalculate(players, winner);
}
