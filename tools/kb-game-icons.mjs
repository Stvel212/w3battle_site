// Fills in the icons a knowledge-base version has no picture for: objects the map
// leaves at the game's own art (a standard ability such as Resurrection, or a custom
// one on a standard picture) were never in the wiki's sprites. The art path is the
// map's (when the version has its map) or the game's default for the object or the
// object it is based on; the picture is the map's imported file or the game's own,
// read from the local Warcraft III installation. Each found icon is added to the
// race's sprite, below what it has.
// Usage: node tools/kb-game-icons.mjs <Warcraft III dir> <map dir>
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { openCasc } from './casc.mjs';
import { decodeDds } from './dds.mjs';
import { decodeBlp } from './blp.mjs';
import { openMpq } from './mpq.mjs';
import { loadMap, kindOf } from './w3map.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [gameDir, mapDir] = process.argv.slice(2);
if (!gameDir || !mapDir) throw new Error('usage: node tools/kb-game-icons.mjs <Warcraft III dir> <map dir>');
// Each version's folder and, where we have it, the map it was parsed from.
const VERSIONS = [
  ['web/kb', '5473_SurvivalChaosReborn_v1.59a_fix5.w3x'],
  ['public/assets/kb-v1/1.59', 'SurvivalChaosReborn_v1.59.w3x'],
  ['public/assets/kb-v1/1.58d-fix7', 'SurvivalChaosReborn_v1.58d_fix7_w3p.w3x'],
  ['public/assets/kb-v1/1.58c-fix8', 'SurvivalChaosReborn v1.58c_fix8_w3p.w3x'],
  ['public/assets/kb-v1/1.58b-fix2', 'SurvivalChaosReborn v1.58b_fix2_w3p.w3x'],
  ['public/assets/kb-v1/1.58a', '5473_SurvivalChaosReborn v1.58a_w3p.w3x'],
  ['public/assets/kb-v1/1.58', 'SurvivalChaosReborn v1.58_w3p.w3x'],
  ['public/assets/kb-v1/1.57f', 'SurvivalChaosReborn v1.57h.w3x'],
  ...['1.57d', '1.57c', '1.57b', '1.57', '1.56', '1.55b', '1.55a', '1.55', '1.54m'].map((v) => ['public/assets/kb-v1/' + v, null]),
];
const SIZE = 64, GAP = 2;
const ART = { unit: 'uico', ability: 'aart', upgrade: 'gar1', item: 'iico' };
const isId = (s) => typeof s === 'string' && /^[\w!]{4}$/.test(s);

// The game's default art of every object: Art= of its section in units/*.txt.
const game = openCasc(gameDir), defaults = {};
for (const name of game.names().filter((n) => /^war3\.w3mod:units\/[^/:]+\.txt$/.test(n))) {
  let section = null;
  for (const line of game.get(name).toString('utf8').split(/\r?\n/)) {
    const s = /^\[(\w{4})\]/.exec(line);
    if (s) section = s[1];
    else if (section && /^Art=/i.test(line) && !defaults[section]) defaults[section] = line.slice(4).split(',')[0].trim();
  }
}
const gamePicture = (art) => {
  const file = 'war3.w3mod:' + art.toLowerCase().replace(/\\/g, '/').replace(/\.(blp|tga|dds)$/, '') + '.dds';
  const b = game.get(file);
  return b && decodeDds(b);
};

for (const [dir, mapFile] of VERSIONS) {
  const map = mapFile ? loadMap(path.join(mapDir, mapFile)) : null;
  const mpq = mapFile ? openMpq(path.join(mapDir, mapFile)) : null;
  const artOf = (kind, id) => {
    for (const k of kind ? [kind] : Object.keys(ART)) {
      const o = map?.[k]?.[id];
      const own = o && [].concat(o.mods[ART[k]] ?? [])[0];
      if (own) return own;
      if (o?.base && defaults[o.base]) return defaults[o.base];
    }
    return defaults[id];
  };
  const picture = async (art) => {
    const inMap = mpq?.get(art) ?? mpq?.get(art.replace(/\.blp$/i, '.dds'));
    if (inMap?.toString('latin1', 0, 4) === 'BLP1') return decodeBlp(inMap);
    if (inMap?.toString('latin1', 0, 4) === 'DDS ') return decodeDds(inMap);
    return gamePicture(art);
  };
  let added = 0;
  const files = (await fs.readdir(path.join(root, dir))).filter((f) => f.endsWith('.json') && !['index.json', 'versions.json'].includes(f));
  for (const f of files) {
    const file = path.join(root, dir, f), pack = JSON.parse(await fs.readFile(file, 'utf8'));
    if (!pack.icons || !pack.sprite) continue;
    // Every named object without a picture, once.
    const want = new Map();
    const walk = (o) => {
      if (Array.isArray(o)) return o.forEach(walk);
      if (!o || typeof o !== 'object') return;
      if (isId(o.id) && (o.name || o.description) && !pack.icons[o.id] && !pack.icons[o.id + '-1'] && !want.has(o.id)) want.set(o.id, kindOf(o.type));
      Object.values(o).forEach(walk);
    };
    walk(pack.data);
    const found = [];
    for (const [id, kind] of want) {
      const art = artOf(kind, id), pic = art && await picture(art);
      if (pic) found.push([id, pic]);
    }
    if (!found.length) continue;
    // New rows below the sprite, as many icons a row as fit its width.
    const img = path.join(root, dir, 'img', pack.key + '.webp');
    const per = Math.max(1, Math.floor((pack.sprite.w + GAP) / (SIZE + GAP)));
    const top = pack.sprite.h + GAP, rows = Math.ceil(found.length / per);
    const layers = [];
    for (const [n, [id, { width, height, data }]] of found.entries()) {
      const at = [(n % per) * (SIZE + GAP), top + Math.floor(n / per) * (SIZE + GAP)];
      layers.push({ input: await sharp(Buffer.from(data), { raw: { width, height, channels: 4 } }).resize(SIZE, SIZE).png().toBuffer(), left: at[0], top: at[1] });
      pack.icons[id] = [...at, SIZE, SIZE];
    }
    const w = Math.max(pack.sprite.w, SIZE), h = top + rows * (SIZE + GAP) - GAP;
    const webp = await sharp({ create: { width: w, height: h, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
      .composite([{ input: await fs.readFile(img), left: 0, top: 0 }, ...layers]).webp({ quality: 85 }).toBuffer();
    await fs.writeFile(img, webp);
    pack.sprite = { w, h };
    await fs.writeFile(file, JSON.stringify(pack));
    added += found.length;
  }
  mpq?.close();
  console.log(`${dir}: ${added} icons added`);
}
