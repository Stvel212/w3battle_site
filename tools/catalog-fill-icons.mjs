// Fills the empty cells of the catalog icon sprite (web/img/icons.webp, the icons of
// match cards) from the map: each code's icon as the knowledge base tools resolve it.
// Usage: node tools/catalog-fill-icons.mjs <map repo> [textures folder...] --stock <dir> [--dry]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { readMapObjects } from './kb-map-texts.mjs';
import { abilityClasses, iconImage, iconResolver, stockIcons, texturesIndex } from './kb-map-icons.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const catalogDir = path.join(root, 'web/games/survival-chaos'), spritePath = path.join(root, 'web/img/icons.webp');

export async function fillCatalogIcons(mapRepo, textureDirs, stockDir, { dry = false } = {}) {
  const codes = Object.assign({}, ...fs.readdirSync(catalogDir).filter((f) => /^codes-\d+\.json$/.test(f))
    .map((f) => JSON.parse(fs.readFileSync(path.join(catalogDir, f), 'utf8'))));
  const cols = JSON.parse(fs.readFileSync(path.join(catalogDir, 'cols-0.json'), 'utf8'));
  const { data, info } = await sharp(fs.readFileSync(spritePath)).raw().toBuffer({ resolveWithObject: true });
  const size = info.width / cols;
  // A cell is empty when it is (nearly) black throughout.
  const empty = (i) => {
    const x0 = (i % cols) * size, y0 = Math.floor(i / cols) * size;
    let sum = 0, n = 0;
    for (let y = y0 + 4; y < y0 + size - 4; y += 3)
      for (let x = x0 + 4; x < x0 + size - 4; x += 3) {
        const p = (y * info.width + x) * info.channels;
        sum += data[p] + data[p + 1] + data[p + 2], n++;
      }
    return sum / n / 3 < 12;
  };
  const objs = readMapObjects(path.join(mapRepo, '_build/cache/objectEditingOutput'));
  const stock = stockIcons(stockDir), iconPath = iconResolver(objs, stock, abilityClasses(path.join(mapRepo, '_build/dependencies/wurstStdlib2/wurst')));
  const find = texturesIndex([path.join(mapRepo, 'imports'), ...textureDirs]);
  const tiles = [], stats = { empty: 0, filled: [], missing: [] };
  for (const [code, e] of Object.entries(codes)) {
    if (e.i == null || !empty(e.i)) continue;
    stats.empty++;
    const ob = objs.get(code), icon = ob ? iconPath(ob) : stock.get(code), src = icon && find(icon);
    if (!src) {
      stats.missing.push(`${code} ${e.n} ${icon || '(no icon)'}`);
      continue;
    }
    const png = await sharp(await iconImage(src)).resize(size, size).png().toBuffer();
    tiles.push({ input: png, left: (e.i % cols) * size, top: Math.floor(e.i / cols) * size }), stats.filled.push(`${code} ${e.n}`);
  }
  if (tiles.length && !dry) fs.writeFileSync(spritePath, await sharp(fs.readFileSync(spritePath)).composite(tiles).webp({ quality: 75, smartSubsample: true, effort: 6 }).toBuffer());
  return stats;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const argv = process.argv.slice(2), at = argv.indexOf('--stock'), stock = at >= 0 ? argv.splice(at, 2)[1] : null;
  const args = argv.filter((a) => a !== '--dry');
  if (!args[0] || !stock) throw new Error('usage: node tools/catalog-fill-icons.mjs <map repo> [textures folder...] --stock <dir> [--dry]');
  console.log(JSON.stringify(await fillCatalogIcons(args[0], args.slice(1), stock, { dry: argv.includes('--dry') }), null, 1));
}
