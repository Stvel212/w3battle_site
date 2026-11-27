import { ApiError } from './web-common.js';
import { RACE_BY_NAME } from './w3c-replay-codes.js';

// The perks of a card on the patch 1.6 tab of Balance (/balance/perks): the map's new systems as
// numbers a race or one of its bonuses gets. cold: ±% to Cold Resistance; fire: ±% to Fire
// Resistance; dmg: ±% damage to a race (r, its code). A card is a balance proposal with these in
// its perks column; its text is written here from them, so the developers' board, Trello and the
// log read it as any other proposal's.
export const PERK_TYPES = Object.freeze(['cold', 'fire', 'dmg']);
export const MAX_PERKS = 12, MAX_VALUE = 1000;
const RACE_NAME = new Map(Object.entries(RACE_BY_NAME).map(([name, code]) => [code, name === 'Kultiras' ? "Kul'Tiras" : name]));
const LABEL = { cold: 'Cold Resistance', fire: 'Fire Resistance' };

// Whole numbers, not zero, in a technical range only: the values are still being tried out.
export function cleanPerks(value) {
  if (!Array.isArray(value) || !value.length || value.length > MAX_PERKS) throw new ApiError(400, 'bad_perks');
  return value.map((p) => {
    if (!p || typeof p !== 'object' || Array.isArray(p) || !PERK_TYPES.includes(p.t)) throw new ApiError(400, 'bad_perks');
    if (!Number.isInteger(p.v) || p.v === 0 || Math.abs(p.v) > MAX_VALUE) throw new ApiError(400, 'bad_perk_value');
    if (p.t === 'dmg') {
      if (!RACE_NAME.has(p.r)) throw new ApiError(400, 'bad_perk_race');
      return { t: p.t, v: p.v, r: p.r };
    }
    if (p.r != null && p.r !== '') throw new ApiError(400, 'bad_perks');
    return { t: p.t, v: p.v };
  });
}

// "+5% damage to Undead", "-5% to Cold Resistance": one line a perk.
export const perkLine = (p) => `${p.v > 0 ? '+' : ''}${p.v}% ${p.t === 'dmg' ? 'damage to ' + RACE_NAME.get(p.r) : 'to ' + LABEL[p.t]}`;
export const perksText = (perks) => perks.map(perkLine).join('\n');

// The column as the page gets it: the list, or null for an ordinary proposal.
export function perksView(raw) {
  if (raw == null) return null;
  try {
    const list = JSON.parse(raw);
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}
