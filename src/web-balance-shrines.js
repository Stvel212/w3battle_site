import { ApiError } from './web-common.js';

// The Shrine Abilities tab of Balance (/balance/shrine-abilities): a helper's card for one shrine ability — its
// name and icon as the map has them, its effect now (the proposal's "before"), and its levels, one line of the
// helper's own text a level (what the level does). A card is a balance proposal of kind shrine with no time
// limit; its shrine column holds {"n": name, "l": [level text…]}, and its text is written here from it, so the
// developers' board, Trello and the log read it as any other proposal's.
// A helper may also propose a shrine ability the map does not have: its code is NEW_SHRINE, and its card holds the
// name the helper gave it, the icon picked for it ("i", an ability's rawcode) and its tier ("t": 1 Q, 2 E, 3 W).
export const MAX_LEVELS = 9, MAX_LEVEL_TEXT = 1000, NEW_SHRINE = 'NEW0';
const CODE = /^[!-*,-9;-~]{4}$/;

const line = (v, max, code, min = 0) => {
  if (typeof v !== 'string') throw new ApiError(400, code);
  const s = v.replace(/\r\n?/g, '\n').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
  if (s.length < min || s.length > max || /[\x00-\x09\x0b-\x1f\x7f]/.test(s)) throw new ApiError(400, code);
  return s;
};

// The number of levels is the number of lines (1 to 9); a line may stay empty, but one at least says something.
export function cleanShrineCard(value, code) {
  if (!value || typeof value !== 'object' || Array.isArray(value) || !Array.isArray(value.l)) throw new ApiError(400, 'bad_levels');
  if (value.l.length < 1 || value.l.length > MAX_LEVELS) throw new ApiError(400, 'bad_levels');
  const l = value.l.map(v => line(v ?? '', MAX_LEVEL_TEXT, 'bad_level_text'));
  if (!l.some(Boolean)) throw new ApiError(400, 'bad_level_text');
  const n = line(value.n, 80, code === NEW_SHRINE ? 'bad_name' : 'bad_subject', 1).replace(/\s+/g, ' ');
  if (code !== NEW_SHRINE) return { n, l };
  if (typeof value.i !== 'string' || !CODE.test(value.i)) throw new ApiError(400, 'bad_icon');
  if (![1, 2, 3].includes(value.t)) throw new ApiError(400, 'bad_tier');
  return { n, i: value.i, t: value.t, l };
}

// A new card's levels, for a shrine ability only; null for any other proposal. It has no time limit either.
export function proposedShrine(body, kind, perks) {
  if (body.shrine == null) return null;
  if (kind !== 'shrine' || perks) throw new ApiError(400, 'bad_subject');
  return cleanShrineCard(body.shrine, body.code);
}

// A new ability's text starts with the line of title and icon Balance's cards use ({{{"n","i"}}}), so the board shows them.
export const shrineText = (card) => (card.i ? `{{${JSON.stringify({ n: card.n, i: card.i })}}}\n` : '')
  + [card.i ? `New ${'QEW'[card.t - 1]} shrine ability: ${card.n}` : card.n, ...card.l.map((s, i) => `Level ${i + 1}: ${s.replace(/\n/g, ' / ')}`)].join('\n');

export function shrineView(raw) {
  if (raw == null) return null;
  try {
    const v = JSON.parse(raw);
    return { n: String(v && v.n || ''), l: Array.isArray(v && v.l) ? v.l.map(String) : [], ...(v && v.i ? { i: String(v.i), t: +v.t || 1 } : {}) };
  } catch {
    return { n: '', l: [] };
  }
}
