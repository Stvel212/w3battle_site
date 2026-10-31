// Adds the icons the knowledge base lacks (web/kb/*.json entries with no icon rectangle)
// from the map itself: the object data names each object's icon file, and the map's
// imports, or any folder of game textures given after it, hold the image. New icons
// are appended to the sprite of the file that shows the object.
// An object with no icon of its own shows its base object's, down to the game's stock
// one (the *skin.txt tables of a stock data folder given with --stock).
// Usage: node tools/kb-map-icons.mjs <map repo> [textures folder...] [--stock <dir>] [--dry]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { likeness, readMapObjects, value } from './kb-map-texts.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const kbDir = path.join(root, 'web/kb');
const CELL = 64, GAP = 2;

const ICON = ['setIconNormal', 'raw_aart', 'setIconGameInterface', 'raw_uico', 'setIconResearch', 'raw_arar', 'raw_gar1', 'setInterfaceIcon', 'raw_iico'];
const ownIcon = (ob) => {
  for (const key of ICON) {
    const v = value(ob, key);
    if (v) return v.split(',')[0];
  }
  return null;
};

// Stock Art per rawcode from the game's skin tables.
export function stockIcons(dir) {
  const art = new Map();
  if (!dir) return art;
  for (const file of fs.readdirSync(dir).filter((f) => /skin\.txt$/i.test(f))) {
    let id = null;
    for (const line of fs.readFileSync(path.join(dir, file), 'utf8').split(/\r?\n/)) {
      const section = /^\[(.{4})\]$/.exec(line);
      if (section) id = section[1];
      else if (id && /^Art=/i.test(line) && !art.has(id)) art.set(id, line.slice(4).split(',')[0].trim());
    }
  }
  return art;
}
// The stdlib's ability classes: AbilityDefinitionPhoenixFire -> 'Apxf'.
export function abilityClasses(stdlib) {
  const ids = new Map(), classes = new Map();
  const read = (f) => fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
  for (const m of read(path.join(stdlib, '_wurst/assets/AbilityIds.wurst')).matchAll(/static constant (\w+)\s*=\s*'(.{4})'/g)) ids.set(m[1], m[2]);
  for (const m of read(path.join(stdlib, 'objediting/AbilityObjEditing.wurst')).matchAll(/class (AbilityDefinition\w+) extends[^]*?super\(newAbilityId, (?:AbilityIds\.(\w+)|'(.{4})')\)/g))
    classes.set(m[1], m[3] || ids.get(m[2]));
  return classes;
}
// The icon an object shows: its own, else its base's, down to the stock one.
export function iconResolver(objs, stock, classes) {
  return function iconPath(ob, depth = 0) {
    const own = ownIcon(ob);
    if (own || depth > 4) return own;
    const base = ob.base || classes.get(ob.cls);
    if (!base || base === ob.id) return stock.get(ob.id) || null;
    const parent = objs.get(base);
    return parent ? iconPath(parent, depth + 1) : stock.get(base) || null;
  };
}
// The map reuses ids between versions: an icon is only taken while the id still names
// the object the knowledge base describes.
const NAMES = ['setName', 'setTooltipNormal', 'setTooltipBasic', 'setTooltipLearn', 'raw_anam', 'raw_atp1', 'raw_unam', 'raw_utip', 'raw_gnam', 'raw_gtp1'];
const sameObject = (o, ob) => !o.name || NAMES.some((key) => {
  const v = value(ob, key);
  return v && likeness(o.name.replace(/\(Lv\d+\)|\[\w+( \d+)?\]/g, ''), v) >= 0.5;
});

// Every image file under the folders, by lower-case path without extension, and by
// bare file name for folders laid out differently from the game's own.
export function texturesIndex(dirs) {
  const byPath = new Map(), byName = new Map();
  const walk = (base, d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(base, p);
      else if (/\.(blp|dds|tga|png)$/i.test(e.name)) {
        const key = path.relative(base, p).replaceAll('\\', '/').toLowerCase().replace(/\.\w+$/, '');
        byPath.has(key) || byPath.set(key, p);
        const name = key.split('/').pop();
        byName.has(name) || byName.set(name, p);
      }
    }
  };
  dirs.forEach((d) => fs.existsSync(d) && walk(d, d));
  return (icon) => {
    const key = icon.replaceAll('\\', '/').toLowerCase().replace(/\.\w+$/, '');
    return byPath.get(key) || byName.get(key.split('/').pop()) || null;
  };
}

// A BLP1 texture's first mipmap as RGBA: JPEG content (four channels, BGRA) or a
// 256-colour palette with its own alpha.
export async function decodeBlp(buf) {
  if (buf.toString('ascii', 0, 4) !== 'BLP1') throw new Error('not a BLP1 texture');
  const content = buf.readUInt32LE(4), alphaBits = buf.readUInt32LE(8), w = buf.readUInt32LE(12), h = buf.readUInt32LE(16);
  const off = buf.readUInt32LE(28), size = buf.readUInt32LE(92), out = Buffer.alloc(w * h * 4);
  if (content === 0) {
    const head = buf.readUInt32LE(156);
    const jpg = Buffer.concat([buf.subarray(160, 160 + head), buf.subarray(off, off + size)]);
    const { data } = await sharp(jpg).pipelineColourspace('cmyk').toColourspace('cmyk').raw().toBuffer({ resolveWithObject: true });
    // The JPEG is CMYK without Adobe's marker, so the decoder reads every channel
    // inverted: the game's colours (and alpha) are 255 minus what it returns.
    const inv = jpg.includes(Buffer.from('Adobe')) ? (v) => v : (v) => 255 - v;
    for (let i = 0; i < w * h; i++)
      out[i * 4] = inv(data[i * 4 + 2]), out[i * 4 + 1] = inv(data[i * 4 + 1]), out[i * 4 + 2] = inv(data[i * 4]), out[i * 4 + 3] = alphaBits ? inv(data[i * 4 + 3]) : 255;
    // A wholly transparent result would be an empty button: the game shows it opaque.
    if (!out.some((v, i) => i % 4 === 3 && v > 16)) for (let i = 3; i < out.length; i += 4) out[i] = 255;
  } else {
    const px = buf.subarray(off, off + size);
    for (let i = 0; i < w * h; i++) {
      const c = 156 + px[i] * 4;
      let a = 255;
      if (alphaBits === 8) a = px[w * h + i];
      else if (alphaBits === 4) a = ((px[w * h + (i >> 1)] >> ((i & 1) * 4)) & 15) * 17;
      else if (alphaBits === 1) a = (px[w * h + (i >> 3)] >> (i & 7)) & 1 ? 255 : 0;
      out[i * 4] = buf[c + 2], out[i * 4 + 1] = buf[c + 1], out[i * 4 + 2] = buf[c], out[i * 4 + 3] = a;
    }
  }
  return { data: out, width: w, height: h };
}

export async function iconImage(file) {
  if (/\.blp$/i.test(file)) {
    const { data, width, height } = await decodeBlp(fs.readFileSync(file));
    return sharp(data, { raw: { width, height, channels: 4 } }).resize(CELL, CELL).png().toBuffer();
  }
  return sharp(fs.readFileSync(file)).resize(CELL, CELL).png().toBuffer();
}

export async function addIcons(mapRepo, textureDirs = [], { dry = false, stock: stockDir = null } = {}) {
  const objs = readMapObjects(path.join(mapRepo, '_build/cache/objectEditingOutput'));
  const stock = stockIcons(stockDir), iconPath = iconResolver(objs, stock, abilityClasses(path.join(mapRepo, '_build/dependencies/wurstStdlib2/wurst')));
  const find = texturesIndex([path.join(mapRepo, 'imports'), ...textureDirs]);
  const stats = { added: 0, noObject: 0, otherObject: 0, noIcon: 0, noFile: 0, failed: [], missing: [] };
  for (const file of fs.readdirSync(kbDir).filter((f) => f.endsWith('.json') && f !== 'index.json')) {
    const pack = JSON.parse(fs.readFileSync(path.join(kbDir, file), 'utf8'));
    const want = new Map();
    const walk = (o) => {
      if (Array.isArray(o)) return o.forEach(walk);
      if (!o || typeof o !== 'object') return;
      if (typeof o.id === 'string' && (o.name || o.description) && !pack.icons[o.id] && !pack.icons[o.id + '-1'] && !want.has(o.id)) {
        const ob = objs.get(o.id), icon = ob ? iconPath(ob) : stock.get(o.id), src = icon && find(icon);
        if (!ob && !icon) stats.noObject++;
        else if (ob && !sameObject(o, ob)) stats.otherObject++;
        else if (!icon) stats.noIcon++;
        else if (!src) stats.noFile++, stats.missing.length < 400 && stats.missing.push(icon);
        else want.set(o.id, src);
      }
      Object.values(o).forEach(walk);
    };
    walk(pack.data);
    if (!want.size) continue;
    const tiles = [];
    for (const [id, src] of want) {
      try {
        tiles.push([id, await iconImage(src)]);
      } catch (e) {
        stats.failed.push(`${file} ${id} ${src}: ${e.message}`);
      }
    }
    if (!tiles.length || dry) {
      stats.added += dry ? tiles.length : 0;
      continue;
    }
    // New icons start on a fresh row under the sprite's lowest one.
    const cols = Math.max(1, Math.floor((pack.sprite.w + GAP) / (CELL + GAP)));
    const top = Object.values(pack.icons).reduce((m, r) => Math.max(m, r[1] + r[3] + GAP), 0);
    const placed = tiles.map(([id, png], i) => [id, png, (i % cols) * (CELL + GAP), top + Math.floor(i / cols) * (CELL + GAP)]);
    const w = Math.max(pack.sprite.w, cols * (CELL + GAP) - GAP), h = Math.max(pack.sprite.h, placed.at(-1)[3] + CELL);
    const img = path.join(kbDir, 'img', pack.key + '.webp');
    const sprite = await sharp({ create: { width: w, height: h, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
      .composite([{ input: fs.readFileSync(img), left: 0, top: 0 }, ...placed.map(([, png, left, y]) => ({ input: png, left, top: y }))])
      .webp({ quality: 92, effort: 6 }).toBuffer();
    fs.writeFileSync(img, sprite);
    for (const [id, , x, y] of placed) pack.icons[id] = [x, y, CELL, CELL];
    pack.sprite = { w, h };
    fs.writeFileSync(path.join(kbDir, file), JSON.stringify(pack));
    stats.added += placed.length;
  }
  stats.missing = [...new Set(stats.missing)];
  return stats;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const argv = process.argv.slice(2), at = argv.indexOf('--stock'), stock = at >= 0 ? argv.splice(at, 2)[1] : null;
  const args = argv.filter((a) => a !== '--dry');
  if (!args[0]) throw new Error('usage: node tools/kb-map-icons.mjs <map repo> [textures folder...] [--dry]');
  const s = await addIcons(args[0], args.slice(1), { dry: process.argv.includes('--dry'), stock });
  console.log(JSON.stringify({ ...s, missing: s.missing.length, missingSample: s.missing.slice(0, 20) }, null, 1));
}
