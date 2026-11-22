// The abilities and items of the heroes and special units a bonus brings (Eudora,
// Sargeras): the map's script teaches each its skills when it is made (SelectHeroSkill
// under a branch on its unit type) and gives it an item at each of a few hero levels
// (UnitAddItemById under `if level>=N`). A bonus's `unit` gets `skills` led by those
// abilities and `items`, each with the level it comes at. Run tools/kb-game-icons.mjs
// after it for the icons. A standard ability the map leaves without text (Eudora's
// Critical Strike) takes the game's own, from the local Warcraft III installation.
// Usage: node tools/kb-bonus-heroes.mjs <map dir> <Warcraft III dir>
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadMap } from './w3map.mjs';
import { scriptHeroLists } from './kb-script-items.mjs';
import { openMpq } from './mpq.mjs';
import { FIELDS, fmt } from './kb-from-map.mjs';
import { openCasc } from './casc.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [mapDir, gameDir] = process.argv.slice(2);
if (!mapDir || !gameDir) throw new Error('usage: node tools/kb-bonus-heroes.mjs <map dir> <Warcraft III dir>');
// The game's ability strings (Tip=, Ubertip= of each section; a level's first).
const game = openCasc(gameDir), strings = {};
for (const name of game.names().filter((n) => /_locales\/enus\.w3mod:units\/[^/]*abilitystrings\.txt$/.test(n))) {
  let section = null;
  for (const line of game.get(name).toString('utf8').split(/\r?\n/)) {
    const m = /^\[([\w!]{4})\]/.exec(line), kv = /^(\w+)=(.*)$/.exec(line);
    if (m) section = (strings[m[1]] ||= {});
    else if (section && kv && section[kv[1]] == null) section[kv[1]] = kv[2].replace(/^"/, '').split('","')[0].replace(/"$/, '');
  }
}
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
// Heroes whose items the player picks, one of three at a hero level, in the bonus
// building (the map's Races/Vulpera/Heroes/Eudora.wurst and Races/Tauren/Heroes/ETC.wurst):
// the script gives them from a spell's handler, which the script reading above cannot follow.
const CHOICES = {
  O040: [[4, ['I020', 'I021', 'I022']], [8, ['I023', 'I024', 'I025']], [14, ['I026', 'I027', 'I028']], [20, ['I029', 'I02A', 'I02B']]],
  Oetc: [[4, ['Echo Pedal', 'Guitar Crash', 'Rockparty']], [8, ['Black Metal', 'Death Metal', 'Speed Metal']],
    [14, ['Bass Boost', 'Prog Rock', 'Crowd Pleaser']], [20, ['Guitar Hero']]],
};
const read = (kind, mods) => {
  const o = {};
  for (const [f, [, get]] of Object.entries(FIELDS[kind])) {
    if (f === 'duration' || f === 'targets') continue;
    let v;
    try { v = get(mods, 0); } catch { continue; }
    if (v != null && v !== '' && !/undefined|NaN/.test(String(v)) && !(Array.isArray(v) && !v.length)) o[f] = v;
  }
  return o;
};

for (const [dir, mapFile] of VERSIONS) {
  const file = path.join(mapDir, mapFile), map = loadMap(file), mpq = openMpq(file);
  const j = (mpq.get('war3map.j') ?? mpq.get('scripts' + String.fromCharCode(92) + 'war3map.j')).toString('latin1').split('\n').map((l) => l.trim());
  mpq.close?.();
  const { taught, given } = scriptHeroLists(j, map);
  // An item by its id, else by its name (E.T.C.'s ids are generated at the map's build).
  // The name without its tier ("Echo Pedal (Lv2)").
  const itemId = (k) => map.item[k] ? k : Object.keys(map.item).find((id) =>
    strip(fmt([].concat(map.item[id].mods.unam ?? [])[0] ?? '')).replace(/\s*\([^)]*\)\s*$/, '').toLowerCase() === k.toLowerCase());
  const choices = (unit) => (CHOICES[unit] || []).flatMap(([level, list]) => list.map((k) => itemId(k)).filter(Boolean)
    .map((id, _, all) => ({ id, level, ...(all.length > 1 ? { choice: true } : {}) })));
  let heroes = 0, withItems = 0;
  const files = (await fs.readdir(path.join(root, dir))).filter((f) => f.endsWith('.json') && !['index.json', 'versions.json'].includes(f));
  for (const f of files) {
    const at = path.join(root, dir, f), pack = JSON.parse(await fs.readFile(at, 'utf8')), d = pack.data;
    if (!d?.bonuses?.some((b) => b.unit)) continue;
    // The race's own nodes with text, by id.
    const own = new Map();
    const walk = (o, key) => {
      if (Array.isArray(o)) return o.forEach((x) => walk(x, key));
      if (!o || typeof o !== 'object' || key === 'unit') return;
      typeof o.id === 'string' && o.description && !own.has(o.id) && own.set(o.id, o);
      for (const [k, v] of Object.entries(o)) walk(v, k);
    };
    walk(d);
    const spell = (id) => {
      if (own.has(id) && own.get(id).type === 'spell') return { ...own.get(id) };
      // A standard ability the map does not change is the game's own.
      const a = map.ability[id] || (strings[id] && { mods: {} });
      if (!a) return null;
      const o = { type: 'spell', id, ...read('ability', a.mods) }, g = strings[id] || strings[a.base] || {};
      o.name = strip(o.name) || strip(fmt(g.Tip || g.Name));
      o.description ||= fmt(g.Ubertip || '');
      return o.name && o.description ? o : null;
    };
    for (const b of d.bonuses) {
      const u = b.unit;
      if (!u || !/^[A-Z]/.test(u.id) || !map.unit[u.id]) continue;
      // What the script teaches, then the hero abilities of its unit it leaves out.
      const uhab = String(map.unit[u.id].mods.uhab ?? '').split(',').map((s) => s.trim()).filter(Boolean);
      const ids = [...new Set([...(taught[u.id] || []), ...uhab])];
      const learnt = ids.map(spell).filter(Boolean);
      // The unit's own abilities (True Sight) stay after what it learns.
      const rest = (u.skills || []).filter((s) => !ids.includes(s.id) && !u.learnt?.includes(s.id));
      if (learnt.length) u.skills = [...learnt, ...rest], u.learnt = learnt.map((s) => s.id), heroes++;
      const items = (given[u.id] || choices(u.id)).map(({ id, level, choice }) => {
        const o = { type: 'item', id, ...read('item', map.item[id].mods), level, ...(choice ? { choice } : {}) };
        o.name = strip(o.name);
        return o.name ? o : null;
      }).filter(Boolean);
      if (items.length) u.items = items, withItems++;
      else delete u.items;
    }
    await fs.writeFile(at, JSON.stringify(pack));
  }
  console.log(`${dir}: ${heroes} bonus heroes with their abilities, ${withItems} with their items`);
}
