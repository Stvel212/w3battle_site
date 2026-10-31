// Stores where each knowledge base object sits on the game's 4x3 command card, so
// pages can lay icons out as the game does: pos [column, row] from the map's object
// data, else its base object's, else the stock Buttonpos of the *func.txt tables.
// Usage: node tools/kb-map-layout.mjs <map repo> --stock <dir> [--dry]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readMapObjects, value } from './kb-map-texts.mjs';
import { abilityClasses } from './kb-map-icons.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const kbDir = path.join(root, 'web/kb');

function stockPositions(dir) {
  const pos = new Map();
  for (const file of fs.readdirSync(dir).filter((f) => /func\.txt$/i.test(f))) {
    let id = null;
    for (const line of fs.readFileSync(path.join(dir, file), 'utf8').split(/\r?\n/)) {
      const section = /^\[(.{4})\]$/.exec(line), at = /^Buttonpos=(\d+),(\d+)/i.exec(line);
      if (section) id = section[1];
      else if (id && at && !pos.has(id)) pos.set(id, [+at[1], +at[2]]);
    }
  }
  return pos;
}

export function layout(mapRepo, stockDir, { dry = false } = {}) {
  const objs = readMapObjects(path.join(mapRepo, '_build/cache/objectEditingOutput'));
  const stock = stockPositions(stockDir), classes = abilityClasses(path.join(mapRepo, '_build/dependencies/wurstStdlib2/wurst'));
  const own = (ob, axis) => {
    const v = value(ob, (ob.kind === 'w3a' ? 'setButtonPositionNormal' : 'setButtonPosition') + axis);
    return Number.isInteger(v) ? v : null;
  };
  const posOf = (id, depth = 0) => {
    const ob = objs.get(id);
    if (!ob) return stock.get(id) || null;
    const base = ob.base || classes.get(ob.cls), inherited = base && base !== id && depth < 5 ? posOf(base, depth + 1) : stock.get(id) || null;
    const x = own(ob, 'X') ?? inherited?.[0], y = own(ob, 'Y') ?? inherited?.[1];
    return x != null && y != null && x >= 0 && x <= 3 && y >= 0 && y <= 2 ? [x, y] : null;
  };
  const stats = { placed: 0, unplaced: 0 };
  for (const file of fs.readdirSync(kbDir).filter((f) => f.endsWith('.json') && f !== 'index.json')) {
    const pack = JSON.parse(fs.readFileSync(path.join(kbDir, file), 'utf8'));
    let changed = false;
    const walk = (o) => {
      if (Array.isArray(o)) return o.forEach(walk);
      if (!o || typeof o !== 'object') return;
      if (typeof o.id === 'string' && (o.name || o.description)) {
        const p = posOf(o.id);
        if (p) stats.placed++, (String(o.pos) !== String(p)) && (o.pos = p, changed = true);
        else stats.unplaced++;
      }
      Object.values(o).forEach(walk);
    };
    walk(pack.data);
    if (changed && !dry) fs.writeFileSync(path.join(kbDir, file), JSON.stringify(pack));
  }
  return stats;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const argv = process.argv.slice(2), at = argv.indexOf('--stock'), stock = at >= 0 ? argv.splice(at, 2)[1] : null;
  if (!argv[0] || !stock) throw new Error('usage: node tools/kb-map-layout.mjs <map repo> --stock <dir> [--dry]');
  console.log(JSON.stringify(layout(argv[0], stock, { dry: argv.includes('--dry') })));
}
