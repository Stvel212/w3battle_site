// Adds each spell's cast range to the knowledge base (web/kb/*.json). The base only
// carried "area" (the ability's area of effect); the map keeps the cast range in its
// own field (aran), which is a different number: Holy Light finds its targets within
// 900 of the target but is cast from 700 away.
// Usage: node tools/kb-map-ranges.mjs <map.w3x> [--dry]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadMap } from './w3map.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const kbDir = path.join(root, 'web/kb');

export function addRanges(mapFile, { dry = false } = {}) {
  const abilities = loadMap(mapFile).ability, stats = { files: 0, spells: 0, set: 0 };
  const walk = (node, ctx) => {
    if (Array.isArray(node)) return node.forEach((x) => walk(x, ctx));
    if (!node || typeof node !== 'object') return;
    if ((node.type === 'spell' || node.type === 'aura') && node.id) {
      stats.spells++;
      const r = abilities[node.id]?.mods?.aran;
      const range = Array.isArray(r) ? r.map((x) => x ?? null) : r == null ? [] : [r];
      if (range.some((v) => v)) {
        if (JSON.stringify(node.range) !== JSON.stringify(range)) ctx.changed = true, stats.set++;
        node.range = range;
      }
    }
    Object.values(node).forEach((x) => walk(x, ctx));
  };
  for (const file of fs.readdirSync(kbDir)) {
    if (!file.endsWith('.json') || file === 'index.json' || file === 'versions.json') continue;
    const pack = JSON.parse(fs.readFileSync(path.join(kbDir, file), 'utf8')), ctx = { changed: false };
    walk(pack.data, ctx);
    if (ctx.changed && !dry) fs.writeFileSync(path.join(kbDir, file), JSON.stringify(pack));
    if (ctx.changed) stats.files++;
  }
  return stats;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (!process.argv[2]) throw new Error('usage: node tools/kb-map-ranges.mjs <map.w3x> [--dry]');
  console.log(JSON.stringify(addRanges(process.argv[2], { dry: process.argv.includes('--dry') })));
}
