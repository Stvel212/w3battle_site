// Stores where each knowledge base object sits on the game's 4x3 command card, so
// pages can lay icons out as the game does: pos [column, row] as the map itself sets
// it on the object or on a base object of the map. Stock defaults are left out: many
// objects share them, so they place nothing.
// Usage: node tools/kb-map-layout.mjs <map repo> [--dry]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readMapObjects, value } from './kb-map-texts.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const kbDir = path.join(root, 'web/kb');

export function layout(mapRepo, { dry = false } = {}) {
  const objs = readMapObjects(path.join(mapRepo, '_build/cache/objectEditingOutput'));
  const own = (ob, axis) => {
    const v = value(ob, (ob.kind === 'w3a' ? 'setButtonPositionNormal' : 'setButtonPosition') + axis);
    return Number.isInteger(v) ? v : null;
  };
  const posOf = (id, depth = 0) => {
    const ob = objs.get(id);
    if (!ob) return [null, null];
    const [bx, by] = ob.base && ob.base !== id && depth < 5 ? posOf(ob.base, depth + 1) : [null, null];
    return [own(ob, 'X') ?? bx, own(ob, 'Y') ?? by];
  };
  const stats = { placed: 0, unplaced: 0 };
  for (const file of fs.readdirSync(kbDir).filter((f) => f.endsWith('.json') && f !== 'index.json')) {
    const pack = JSON.parse(fs.readFileSync(path.join(kbDir, file), 'utf8'));
    let changed = false;
    const walk = (o) => {
      if (Array.isArray(o)) return o.forEach(walk);
      if (!o || typeof o !== 'object') return;
      if (typeof o.id === 'string' && (o.name || o.description)) {
        const [x, y] = posOf(o.id), p = x != null && y != null && x >= 0 && x <= 3 && y >= 0 && y <= 2 ? [x, y] : null;
        if (p) stats.placed++, String(o.pos) !== String(p) && (o.pos = p, changed = true);
        else stats.unplaced++, 'pos' in o && (delete o.pos, changed = true);
      }
      Object.values(o).forEach(walk);
    };
    walk(pack.data);
    if (changed && !dry) fs.writeFileSync(path.join(kbDir, file), JSON.stringify(pack));
  }
  return stats;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (!process.argv[2]) throw new Error('usage: node tools/kb-map-layout.mjs <map repo> [--dry]');
  console.log(JSON.stringify(layout(process.argv[2], { dry: process.argv.includes('--dry') })));
}
