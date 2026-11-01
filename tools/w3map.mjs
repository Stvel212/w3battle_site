// A Warcraft III map's object data by kind, read with tools/mpq.mjs.
import { openMpq } from './mpq.mjs';
import { parseObjects, parseStrings } from './w3obj.mjs';

export function loadMap(file) {
  const mpq = openMpq(file);
  try {
    const strings = parseStrings(mpq.get('war3map.wts'));
    const read = (name, leveled) => parseObjects(mpq.get(name), leveled, strings);
    return {
      unit: { ...read('war3map.w3u', false), ...read('war3map.w3h', false) },
      ability: read('war3map.w3a', true),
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
