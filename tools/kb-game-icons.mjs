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
import { plain } from './kb-from-map.mjs';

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
// --only <version folder> <map file in the map dir>: that version alone (tools/kb-new-version.mjs).
const only = process.argv.indexOf('--only');
if (only > 0) VERSIONS.splice(0, VERSIONS.length, process.argv.slice(only + 1, only + 3));
const SIZE = 64, GAP = 2;
const ART = { unit: 'uico', ability: 'aart', upgrade: 'gar1', item: 'iico' };
// An object id is any four printable characters: 1.59c numbers abilities on past "z" (AM5{, AMb~).
const isId = (s) => typeof s === 'string' && /^[!-~]{4}$/.test(s);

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
// An ability with no art of its own shows the one its code is (abilitydata.slk:
// creep Healing Wave AChv is the orcs' AOhw).
const code = {};
{
  let row = null;
  for (const line of game.get('war3.w3mod:units/abilitydata.slk').toString('utf8').split(/\r?\n/)) {
    const c = /^C;(?:X(\d+);)?(?:Y\d+;)?K"([^"]*)"/.exec(line);
    if (!c) continue;
    if (c[1] === '1') row = c[2];
    else if (c[1] === '2' && row) code[row] = c[2];
  }
}
const gameArt = (id) => defaults[id] ?? defaults[code[id]];
const gamePicture = (art) => {
  const file = 'war3.w3mod:' + art.toLowerCase().replace(/\\/g, '/').replace(/\.(blp|tga|dds)$/, '') + '.dds';
  const b = game.get(file);
  return b && decodeDds(b);
};

for (const [dir, mapFile] of VERSIONS) {
  const map = mapFile ? loadMap(path.join(mapDir, mapFile)) : null;
  const mpq = mapFile ? openMpq(path.join(mapDir, mapFile)) : null;
  // A build renumbers its generated objects: the map's object counts only while its
  // name or tooltip is the node's (or the map gives it no text to tell).
  const text = (v) => plain([].concat(v ?? [])[0] ?? '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
  const node = (n) => [text(n.name), text(n.description).slice(0, 40)];
  const texts = (k, m) => [text(k === 'unit' || k === 'item' ? m.unam : k === 'ability' ? m.atp1 ?? m.anam : m.gtp1),
    text(k === 'unit' || k === 'item' ? m.utub : k === 'ability' ? m.aub1 : m.gub1).slice(0, 40)];
  const agrees = (k, o, n) => {
    const [name, tip] = texts(k, o.mods), [nn, nt] = node(n);
    if (!name && !tip) return true;
    // The object's own name counts too: an upgrade's tooltip is "Research Shapeshift (Lv1) [Z]".
    const own = text(k === 'unit' || k === 'item' ? o.mods.unam : k === 'ability' ? o.mods.anam : o.mods.gnam);
    return (!!name && name === nn) || (!!own && own === nn) || (!!tip && !!nt && tip === nt);
  };
  // The map's objects by their tooltip (its first 150 letters: copies differ in their
  // numbers), to find a renumbered object again.
  const long = (k, m) => text(k === 'unit' || k === 'item' ? m.utub : k === 'ability' ? m.aub1 : m.gub1).slice(0, 150);
  const byTip = {};
  for (const k of Object.keys(ART)) for (const [id, o] of Object.entries(map?.[k] ?? {})) {
    const tip = long(k, o.mods);
    if (tip.length >= 20) ((byTip[k] ||= {})[tip] ||= []).push(id);
  }
  // The art of a map object: its own, else what the game shows for the object it is based on.
  const artIn = (k, o) => [].concat(o.mods[ART[k]] ?? [])[0] || (o.base ? gameArt(o.base) : gameArt(o.id));
  // The objects with the node's tooltip, when they all show one picture: that picture.
  const twin = (k, n) => {
    const arts = new Set((byTip[k]?.[text(n.description).slice(0, 150)] ?? []).map((id) => artIn(k, map[k][id])?.toLowerCase()));
    return arts.size === 1 ? [...arts][0] || null : null;
  };
  const artOf = (kind, id, n) => {
    for (const k of kind ? [kind] : Object.keys(ART)) {
      let o = map?.[k]?.[id];
      if (!o) continue;
      const own = [].concat(o.mods[ART[k]] ?? [])[0];
      // An object with no art of its own shows its base's, whatever it is named
      // (1.59c's digp, "Petrify" in the map, is the Dwarf's Hurl Boulder).
      if (!agrees(k, o, n)) return twin(k, n) || gameArt(id) || (!own && o.base && gameArt(o.base)) || null;
      if (own) return own;
      if (o.base && gameArt(o.base)) return gameArt(o.base);
    }
    return gameArt(id);
  };
  const picture = async (art) => {
    const inMap = mpq?.get(art) ?? mpq?.get(art.replace(/\.blp$/i, '.dds'));
    if (inMap?.toString('latin1', 0, 4) === 'BLP1') return decodeBlp(inMap);
    if (inMap?.toString('latin1', 0, 4) === 'DDS ') return decodeDds(inMap);
    return gamePicture(art);
  };
  // A unit whose art is missing from the map and the game (the Tavern's BTnef0ern)
  // shows the button named after its model, as the game's own Tavern does.
  const byModel = (id) => {
    const mdl = [].concat(map?.unit?.[id]?.mods.umdl ?? [])[0];
    return mdl && 'ReplaceableTextures\\CommandButtons\\BTN' + mdl.replace(/^.*[\\/]/, '').replace(/\.mdl$/i, '') + '.blp';
  };
  let added = 0;
  const files = (await fs.readdir(path.join(root, dir))).filter((f) => f.endsWith('.json') && !['index.json', 'versions.json'].includes(f));
  for (const f of files) {
    const file = path.join(root, dir, f), pack = JSON.parse(await fs.readFile(file, 'utf8'));
    if (!pack.icons || !pack.sprite) continue;
    // Every named object without a picture, once, and every picture the wiki cut by
    // the id of a map whose object under it is another one (when that one is found).
    const want = new Map();
    const misplaced = (o, k = kindOf(o.type)) => {
      const m = k && map?.[k]?.[o.id];
      return !!m && !(pack.iconsMoved || []).includes(o.id) && !agrees(k, m, o) && !!twin(k, o);
    };
    const walk = (o) => {
      if (Array.isArray(o)) return o.forEach(walk);
      if (!o || typeof o !== 'object') return;
      if (isId(o.id) && (o.name || o.description) && !want.has(o.id) && (!pack.icons[o.id] && !pack.icons[o.id + '-1'] || misplaced(o))) want.set(o.id, [kindOf(o.type), o]);
      Object.values(o).forEach(walk);
    };
    walk(pack.data);
    const img = path.join(root, dir, 'img', pack.key + '.webp'), found = [];
    // A picture as 16x16 grey pixels, to tell whether a misplaced one is really another.
    const small = (input) => sharp(input).resize(16, 16).greyscale().raw().toBuffer();
    const differ = (a, b) => a.reduce((d, v, i) => d + Math.abs(v - b[i]), 0) / a.length > 12;
    // The sprite is read into memory: an image sharp holds open could not be written over.
    let moved = false, sprite = null;
    for (const [id, [kind, n]] of want) {
      // A node may name its picture itself (a Dragon Aspect: the menu's button, not its upgrade's).
      const art = n.art ? (n.art.includes('\\') ? n.art : 'ReplaceableTextures\\CommandButtons\\' + n.art) : artOf(kind, id, n), pic = (art && await picture(art)) || (byModel(id) && await picture(byModel(id)));
      if (!pic) continue;
      const had = pack.icons[id];
      if (had) {
        (pack.iconsMoved ||= []).push(id), moved = true;
        const [x, y, w, h] = had, raw = { raw: { width: pic.width, height: pic.height, channels: 4 } };
        if (!differ(await small(await sharp(sprite ||= await fs.readFile(img)).extract({ left: x, top: y, width: w, height: h }).toBuffer()), await small(await sharp(Buffer.from(pic.data), raw).png().toBuffer()))) continue;
      }
      found.push([id, pic]);
    }
    if (!found.length) {
      if (moved) await fs.writeFile(file, JSON.stringify(pack));
      continue;
    }
    // New rows below the sprite, as many icons a row as fit its width.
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
      .composite([{ input: sprite || await fs.readFile(img), left: 0, top: 0 }, ...layers]).webp({ quality: 85 }).toBuffer();
    await fs.writeFile(img, webp);
    pack.sprite = { w, h };
    await fs.writeFile(file, JSON.stringify(pack));
    added += found.length;
  }
  mpq?.close();
  console.log(`${dir}: ${added} icons added`);
}
