// The spells each level of a race's magic gives: the abilities whose requirement in
// the map is that magic upgrade at that level (areq/arqa). Each magic level gets
// `gives`, its spells as knowledge-base nodes: the race's own node when the version
// has one, otherwise read from the map. Run tools/kb-game-icons.mjs after it for
// the icons of spells new to a version. A spell the map leaves unnamed (a standard
// ability) takes the game's own name from the local Warcraft III installation.
// Usage: node tools/kb-magic-spells.mjs <map dir> <Warcraft III dir>
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadMap } from './w3map.mjs';
import { FIELDS } from './kb-from-map.mjs';
import { openCasc } from './casc.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [mapDir, gameDir] = process.argv.slice(2);
if (!mapDir || !gameDir) throw new Error('usage: node tools/kb-magic-spells.mjs <map dir> <Warcraft III dir>');
// Each version's folder and the map it was parsed from.
const VERSIONS = [
  ['web/kb', '5473_SurvivalChaosReborn_v1.59a_fix5.w3x'],
  ['public/assets/kb-v1/1.59', 'SurvivalChaosReborn_v1.59.w3x'],
  ['public/assets/kb-v1/1.58d-fix7', 'SurvivalChaosReborn_v1.58d_fix7_w3p.w3x'],
  ['public/assets/kb-v1/1.58c-fix8', 'SurvivalChaosReborn v1.58c_fix8_w3p.w3x'],
  ['public/assets/kb-v1/1.58b-fix2', 'SurvivalChaosReborn v1.58b_fix2_w3p.w3x'],
  ['public/assets/kb-v1/1.58a', '5473_SurvivalChaosReborn v1.58a_w3p.w3x'],
  ['public/assets/kb-v1/1.58', 'SurvivalChaosReborn v1.58_w3p.w3x'],
  ['public/assets/kb-v1/1.57f', 'SurvivalChaosReborn v1.57h.w3x'],
];
// --only <version folder> <map file in the map dir>: that version alone (tools/kb-new-version.mjs).
const only = process.argv.indexOf('--only');
if (only > 0) VERSIONS.splice(0, VERSIONS.length, process.argv.slice(only + 1, only + 3));
const strip = (s) => String(s ?? '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const split = (v) => String(v ?? '').split(',').map((x) => x.trim());
// The game's English ability names: Name= of each section in units/*abilitystrings.txt.
const game = openCasc(gameDir), gameName = {};
for (const name of game.names().filter((n) => /_locales\/enus\.w3mod:units\/[^/]*abilitystrings\.txt$/.test(n))) {
  let section = null;
  for (const line of game.get(name).toString('utf8').split(/\r?\n/)) {
    const m = /^\[(\w{4})\]/.exec(line);
    if (m) section = m[1];
    else if (section && /^Name=/.test(line) && !gameName[section]) gameName[section] = line.slice(5).trim();
  }
}

for (const [dir, mapFile] of VERSIONS) {
  const map = loadMap(path.join(mapDir, mapFile));
  // Abilities by the one upgrade they require and its level.
  // Abilities by the one upgrade they require and its level; those that leave the
  // level unset (Goblin's Rage) under 0, placed later by the level that names them.
  const byReq = {};
  for (const [id, a] of Object.entries(map.ability)) {
    const req = split([].concat(a.mods.areq ?? []).join(',')), lvl = split(a.mods.arqa);
    if (req.length !== 1 || !req[0]) continue;
    ((byReq[req[0]] ||= {})[+lvl[0] > 0 ? +lvl[0] : 0] ||= []).push(id);
  }
  // `named`: the spell as the magic level's text gives it ("can cast Fire Wave", then
  // its effect), for a copy of a standard ability the map leaves without text
  // (Vulpera's Fire Wave is a Shockwave).
  const fromMap = (id, named) => {
    const m = map.ability[id].mods, o = { type: 'spell', id };
    for (const [f, [, read]] of Object.entries(FIELDS.ability)) {
      if (f === 'duration' || f === 'targets') continue;
      const v = read(m, 0);
      if (v != null && v !== '' && !(Array.isArray(v) && !v.length)) o[f] = v;
    }
    if (o.name) o.name = strip(o.name);
    if (!o.name && !o.description && named) o.name = named.name, o.description = named.effect;
    return o.name || o.description ? o : null;
  };
  const castIn = (text) => {
    const m = /can (?:cast|use)\s*<span[^>]*>([^<]+)<\/span>\s*(?:<br\s*\/?>\s*)?(?:<span[^>]*>([^<]+)<\/span>)?/i.exec(text || '');
    return m ? { name: m[1].trim(), effect: (m[2] || '').trim() } : null;
  };
  const named = (text, id) => {
    const n = strip(fmtName(id));
    return n && strip(text).toLowerCase().includes(n.toLowerCase().replace(/\s*\(\d+\)$/, ''));
  };
  const fmtName = (id) => [].concat(map.ability[id]?.mods.atp1 ?? map.ability[id]?.mods.anam ?? [])[0] || '';
  let levels = 0, read = 0;
  const files = (await fs.readdir(path.join(root, dir))).filter((f) => f.endsWith('.json') && !['index.json', 'versions.json'].includes(f));
  for (const f of files) {
    const file = path.join(root, dir, f), pack = JSON.parse(await fs.readFile(file, 'utf8')), d = pack.data;
    if (!d?.magic?.length) continue;
    // The race's own nodes with text, by id.
    const own = new Map();
    const walk = (o, key) => {
      if (Array.isArray(o)) return o.forEach((x) => walk(x, key));
      if (!o || typeof o !== 'object' || key === 'gives') return;
      if (typeof o.id === 'string' && o.description && !own.has(o.id)) own.set(o.id, o);
      for (const [k, v] of Object.entries(o)) walk(v, k);
    };
    walk(d);
    // What an object of the race has, not an upgrade's list of the spells that require it.
    const used = new Set();
    const has = (o, key) => {
      if (Array.isArray(o)) return o.forEach((x) => has(x, key));
      if (!o || typeof o !== 'object' || key === 'gives' || key === 'spells') return;
      typeof o.id === 'string' && used.add(o.id);
      for (const [k, v] of Object.entries(o)) has(v, k);
    };
    has(d);
    const req = byReq[d.magic[0].id] || {};
    d.magic.forEach((m, i) => {
      // A hidden copy beside the spell a unit has is left out.
      let ids = req[i + 1] || [];
      if (!ids.length) ids = (req[0] || []).filter((id) => named(m.description, id));
      const mine = ids.filter((id) => used.has(id));
      const gives = (mine.length ? mine : ids).map((id) => {
        let o = own.has(id) ? { ...own.get(id) } : fromMap(id, castIn(m.description));
        if (o && !own.has(id)) read++;
        const base = map.ability[id]?.base;
        if (o && !strip(o.name)) o.name = gameName[id] || gameName[base] || o.name;
        return o;
      }).filter(Boolean);
      // A magic no ability requires (Rogue's Black Magic): the race's skill its text
      // names ("Wizard can use Curse").
      const cast = castIn(m.description), nm = (s) => strip(s.name).replace(/\s*-?\s*\[.*$/, '').toLowerCase();
      if (!gives.length && cast) {
        const skill = [...own.values()].find((o) => o.type === 'spell' && used.has(o.id) && nm(o) === cast.name.toLowerCase());
        skill && gives.push({ ...skill });
      }
      if (gives.length) m.gives = gives, levels++;
      else delete m.gives;
    });
    await fs.writeFile(file, JSON.stringify(pack));
  }
  console.log(`${dir}: ${levels} magic levels with their spells, ${read} spells read from the map`);
}
