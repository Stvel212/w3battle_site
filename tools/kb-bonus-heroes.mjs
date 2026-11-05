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
const fcc = (n) => String.fromCharCode(n >>> 24 & 255, n >>> 16 & 255, n >>> 8 & 255, n & 255);
const strip = (s) => String(s ?? '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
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
  // The integer globals the script sets once (an item or unit type kept in a variable:
  // Iskar's branch compares with one).
  const globals = new Set(), value = {};
  for (const l of j) {
    const g = /^integer (\w+)(?:=\d+)?$/.exec(l);
    g && globals.add(g[1]);
  }
  // An id as the script writes it: decimal, hex ($49303259, 1.58 to 1.58c) or 'I02Y'.
  const ID = String.raw`\d{9,10}|\$[0-9a-fA-F]{8}|'[\w!]{4}'`;
  const literal = (w) => /^\d{9,10}$/.test(w) ? fcc(+w) : /^\$/.test(w) ? fcc(parseInt(w.slice(1), 16)) : /^'.{4}'$/.test(w) ? w.slice(1, 5) : null;
  for (const l of j) {
    const s = new RegExp(`^set (\\w+)=(${ID})$`).exec(l);
    s && globals.has(s[1]) && !(s[1] in value) && (value[s[1]] = literal(s[2]));
  }
  const idOf = (w) => literal(w) ?? value[w] ?? null;
  // UnitAddItemById and the functions that only call it (a Wurst build's wrapper).
  const adds = ['UnitAddItemById'];
  for (let i = 0; i + 1 < j.length; i++) {
    const f = /^function (\w+) takes unit \w+,integer \w+ returns item$/.exec(j[i]);
    f && /^return UnitAddItemById\(\w+,\w+\)$/.test(j[i + 1]) && adds.push(f[1]);
  }
  // A branch on a unit type: `if x==<unit> then`, the type written out or in a global.
  const branch = (l) => {
    const b = /^(?:if|elseif) \w+==([\w$']+) then$/.exec(l), id = b && idOf(b[1]);
    return id && map.unit[id] ? id : null;
  };
  // Per unit type: the skills taught under its branch and the items given by level.
  const taught = {}, given = {};
  for (let i = 0; i < j.length; i++) {
    const unit = branch(j[i]);
    if (!unit) continue;
    const skills = [], items = [];
    let level = 0;
    const local = {};
    for (let k = i + 1; k < j.length; k++) {
      const l = j[k];
      if (l === 'endfunction' || branch(l)) break;
      // A skill or an item kept in a variable first (`set Ugu=ML`).
      const set = /^set (\w+)=([\w$']+)$/.exec(l);
      if (set) { local[set[1]] = set[2]; continue; }
      const ref = (w) => idOf(w) ?? (local[w] && idOf(local[w]));
      const s = /^call SelectHeroSkill\(\w+,([\w$']+)\)$/.exec(l), skill = s && ref(s[1]);
      if (skill) { skills.push(skill); continue; }
      if (skills.length) break;
      // `if lvl>=8 then`, or in one line with the check that it lacks the item (1.58c:
      // `elseif lvl>=8 and has(u,I)==false then`).
      const lv = /^(?:if|elseif) \w+>=(\d+)(?: and .*)? then$/.exec(l);
      if (lv) { level = +lv[1]; continue; }
      const it = new RegExp(`^call (?:${adds.join('|')})\\(\\w+,([\\w$']+)\\)$`).exec(l);
      const item = it && ref(it[1]);
      if (item && level && map.item?.[item] && !items.some((x) => x.id === item)) items.push({ id: item, level });
    }
    // The longest list: another branch may teach a computer's hero only its first skill.
    if (skills.length > (taught[unit] || []).length) taught[unit] = skills;
    if (items.length >= 2 && !given[unit]) given[unit] = items;
  }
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
      const items = (given[u.id] || []).map(({ id, level }) => {
        const o = { type: 'item', id, ...read('item', map.item[id].mods), level };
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
