// A Warcraft III map's object data by kind, read with tools/mpq.mjs.
import { openMpq } from './mpq.mjs';
import { parseObjects, parseStrings } from './w3obj.mjs';
import { slkAbilities } from './w3slk.mjs';

// An optimized map's abilities from its SLK, war3map.w3a's own changes on top; a map
// without the SLK reads as before.
function withSlk(slk, w3a) {
  const out = { ...slk };
  for (const [id, o] of Object.entries(w3a)) {
    const s = out[id];
    if (!s) { out[id] = o; continue; }
    const mods = { ...s.mods };
    // A leveled field level by level: the SLK holds six levels, war3map.w3a the rest.
    for (const [f, v] of Object.entries(o.mods))
      mods[f] = Array.isArray(v) && Array.isArray(mods[f]) ? Array.from({ length: Math.max(v.length, mods[f].length) }, (_, i) => v[i] ?? mods[f][i]) : v;
    out[id] = { ...s, base: o.base ?? s.base, mods };
  }
  return out;
}

export function loadMap(file) {
  const mpq = openMpq(file);
  try {
    const strings = parseStrings(mpq.get('war3map.wts'));
    const read = (name, leveled) => parseObjects(mpq.get(name), leveled, strings);
    return {
      unit: { ...read('war3map.w3u', false), ...read('war3map.w3h', false) },
      ability: withSlk(slkAbilities((n) => mpq.get(n), strings), read('war3map.w3a', true)),
      upgrade: read('war3map.w3q', true),
      item: read('war3map.w3t', false),
      script: mpq.get('war3map.j')?.toString('latin1') ?? '',
      mpq: null,
    };
  } finally {
    mpq.close();
  }
}
// The kind of object data a knowledge-base node comes from.
export const kindOf = (type) => ({ unit: 'unit', hero: 'unit', building: 'unit', spell: 'ability', aura: 'ability', upgrade: 'upgrade', item: 'item', artifact: 'item' })[type];
