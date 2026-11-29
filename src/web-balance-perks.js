import { ApiError } from './web-common.js';
import { RACE_BY_NAME } from './w3c-replay-codes.js';

// The patch 1.6 tab of Balance (/balance/perks/<race>): each helper's set of perks for a race — the race's
// own card and each of its bonuses — for the map's new systems. cold: ±% to Cold Resistance; fire: ±% to
// Fire Resistance; dmg: ±% damage to a race (r, its code); txt: a perk of the helper's own, as free text (s).
// A set is one balance proposal (kind race) voted on as a whole; its perks column holds
// {"s": {code: [perk…]}, "n": {code: bonus name}}, and its text is written here from them, so the
// developers' board, Trello and the log read it as any other proposal's.
export const PERK_TYPES = Object.freeze(['cold', 'fire', 'dmg', 'txt']);
export const MAX_PERKS = 12, MAX_VALUE = 1000, MAX_SUBJECTS = 30;
const CODE = /^[!-*,-9;-~]{4}$/;
const RACE_NAME = new Map(Object.entries(RACE_BY_NAME).map(([name, code]) => [code, name === 'Kultiras' ? "Kul'Tiras" : name]));
const LABEL = { cold: 'Cold Resistance', fire: 'Fire Resistance' };
const plain = (v, max, code) => {
  if (typeof v !== 'string') throw new ApiError(400, code);
  const s = v.replace(/\s+/g, ' ').trim();
  if (!s || s.length > max || /[\x00-\x1f\x7f]/.test(s)) throw new ApiError(400, code);
  return s;
};

// Whole numbers, not zero, in a technical range only: the values are still being tried out.
function cleanPerk(p) {
  if (!p || typeof p !== 'object' || Array.isArray(p) || !PERK_TYPES.includes(p.t)) throw new ApiError(400, 'bad_perks');
  if (p.t === 'txt') return { t: 'txt', s: plain(p.s, 120, 'bad_perk_text') };
  if (!Number.isInteger(p.v) || p.v === 0 || Math.abs(p.v) > MAX_VALUE) throw new ApiError(400, 'bad_perk_value');
  if (p.t === 'dmg') {
    if (!RACE_NAME.has(p.r)) throw new ApiError(400, 'bad_perk_race');
    return { t: p.t, v: p.v, r: p.r };
  }
  if (p.r != null && p.r !== '') throw new ApiError(400, 'bad_perks');
  return { t: p.t, v: p.v };
}

// A set: the race's own perks under its code, each bonus's under the bonus's; one perk at least in all.
export function cleanPerkSet(value, race) {
  if (!value || typeof value !== 'object' || Array.isArray(value) || !value.s || typeof value.s !== 'object' || Array.isArray(value.s)) throw new ApiError(400, 'bad_perks');
  const entries = Object.entries(value.s);
  if (entries.length > MAX_SUBJECTS) throw new ApiError(400, 'bad_perks');
  const s = {}, n = {}, names = value.n && typeof value.n === 'object' && !Array.isArray(value.n) ? value.n : {};
  // The race first, then its bonuses in the order the page sent them.
  for (const [code, list] of entries.sort(([a], [b]) => (b === race) - (a === race))) {
    if (!CODE.test(code) || !Array.isArray(list) || list.length > MAX_PERKS) throw new ApiError(400, 'bad_perks');
    if (!list.length) continue;
    s[code] = list.map(cleanPerk);
    if (code !== race) n[code] = names[code] == null ? code : plain(names[code], 60, 'bad_perks');
  }
  if (!Object.keys(s).length) throw new ApiError(400, 'bad_perks');
  return { s, n };
}

// "+5% damage to Undead", "-5% to Cold Resistance", or the helper's own words: one line a perk;
// a bonus's lines start with its name.
export const perkLine = (p) => p.t === 'txt' ? p.s : `${p.v > 0 ? '+' : ''}${p.v}% ${p.t === 'dmg' ? 'damage to ' + RACE_NAME.get(p.r) : 'to ' + LABEL[p.t]}`;
export const perksText = (set) => Object.entries(set.s)
  .flatMap(([code, list]) => list.map((p) => (set.n[code] ? set.n[code] + ': ' : '') + perkLine(p))).join('\n');

// The column as the page gets it: {s, n}, or null for an ordinary proposal. The cards of the first
// version held one subject's list (an array) for the proposal's own code.
export function perksView(raw, code) {
  if (raw == null) return null;
  try {
    const v = JSON.parse(raw);
    if (Array.isArray(v)) return { s: { [code]: v }, n: {} };
    return v && typeof v === 'object' && v.s ? { s: v.s, n: v.n || {} } : { s: {}, n: {} };
  } catch {
    return { s: {}, n: {} };
  }
}
