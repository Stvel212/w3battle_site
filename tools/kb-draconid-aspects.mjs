// Draconid's Dragon Aspects (1.59 on): after the start the player picks the Blue, Black
// or Green Aspect in a menu of the map's script, and the pick decides the Special Unit
// (a form of Galakrond) and one Tower upgrade. The race gets `aspects`, each its upgrade,
// colour, the menu's text, its Special Unit and the id of its Tower upgrade; the Special
// Units leave the race's heroes. A Special Unit is the hero node an earlier pack of the
// version line has for it, with the map's hero abilities. Run tools/kb-game-icons.mjs
// after it for the icons.
// Usage: node tools/kb-draconid-aspects.mjs <map dir>
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadMap } from './w3map.mjs';
import { openMpq } from './mpq.mjs';
import { FIELDS, fmt, plain } from './kb-from-map.mjs';
import { scriptHeroLists } from './kb-script-items.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [mapDir] = process.argv.slice(2);
if (!mapDir) throw new Error('usage: node tools/kb-draconid-aspects.mjs <map dir>');
// Each version's folder, the map it was parsed from and the pack whose hero nodes the
// Special Units start from.
const VERSIONS = [
  ['web/kb', '5473_SurvivalChaosReborn_v1.59a_fix5.w3x', 'public/assets/kb-v1/1.59'],
  ['public/assets/kb-v1/1.59', 'SurvivalChaosReborn_v1.59.w3x', 'public/assets/kb-v1/1.59'],
];
// --only <version folder> <map file in the map dir>: that version alone (tools/kb-new-version.mjs),
// its Special Units starting from 1.59's pack.
const only = process.argv.indexOf('--only');
if (only > 0) VERSIONS.splice(0, VERSIONS.length, [...process.argv.slice(only + 1, only + 3), 'public/assets/kb-v1/1.59']);
const strip =(s) => plain(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const one = (v) => [].concat(v ?? [])[0];

for (const [dir, mapFile, from] of VERSIONS) {
  const file = path.join(mapDir, mapFile), map = loadMap(file), mpq = openMpq(file);
  const j = (mpq.get('war3map.j') ?? mpq.get('scripts' + String.fromCharCode(92) + 'war3map.j')).toString('latin1').split('\n').map((l) => l.trim());
  mpq.close?.();
  const { given } = scriptHeroLists(j, map);
  // The menu's function: its pictures, names and texts in the order of its buttons.
  const at = j.findIndex((l) => l.includes('Choose your Dragon Aspect'));
  if (at < 0) { console.log(`${dir}: no aspects`); continue; }
  let end = at;
  while (j[end] !== 'endfunction') end++;
  const strs = j.slice(at, end).flatMap((l) => [...l.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1].replace(/\\\\/g, '\\')));
  const icons = [...new Set(strs.filter((s) => /^BTN\w+\.blp$/i.test(s)))];
  const names = [...new Set(strs.filter((s) => /^\|c\w{8}\w+ Aspect\|r$/.test(s)))];
  const texts = [...new Set(strs.filter((s) => / as Special Unit/.test(s)))];
  const raceFile = path.join(root, dir, 'draconid.json'), pack = JSON.parse(await fs.readFile(raceFile, 'utf8')), d = pack.data;
  const base = JSON.parse(await fs.readFile(path.join(root, from, 'draconid.json'), 'utf8')).data;
  const baseHero = (id) => [...(base.heroes || []), ...(base.aspects || []).map((a) => a.unit)].find((h) => h && h.id === id);
  const upgradeBy = (name) => Object.keys(map.upgrade).find((id) => strip(one(map.upgrade[id].mods.gtp1) ?? one(map.upgrade[id].mods.gnam) ?? '') === name);
  const unitBy = (name) => Object.keys(map.unit).find((id) => /^[A-Z]/.test(id) && strip(map.unit[id].mods.unam) === name && map.unit[id].mods.uhab);
  const spell = (id, old) => {
    const a = map.ability[id];
    if (!a) return old || null;
    const o = { type: 'spell', id };
    for (const [f, [, read]] of Object.entries(FIELDS.ability)) {
      if (f === 'duration' || f === 'targets') continue;
      const v = read(a.mods, 0);
      if (v != null && v !== '' && !(Array.isArray(v) && !v.length)) o[f] = v;
    }
    o.name = strip(o.name);
    return o.name && o.description ? o : old || null;
  };
  d.aspects = names.map((n, i) => {
    const name = strip(n), color = /\|c\w{2}(\w{6})/.exec(n)[1], text = texts[i] || '';
    const su = strip(/^(.*?) as Special Unit/.exec(text)?.[1] ?? ''), tower = strip(/Tower: (\|c\w{8})?([^|]+)/.exec(text)?.[2] ?? '');
    const id = upgradeBy(name), unitId = unitBy(su), old = unitId && baseHero(unitId);
    let unit = null;
    if (unitId) {
      const m = map.unit[unitId].mods, ids = String(m.uhab ?? '').split(',').map((s) => s.trim()).filter(Boolean);
      unit = { ...(old || { type: 'hero', id: unitId, name: su }), description: fmt(m.utub) || old?.description };
      // The hero abilities as this map has them: the earlier node's where the map keeps it.
      unit.skills = ids.map((a) => spell(a, (old?.skills || []).find((s) => s.id === a))).filter(Boolean);
      // The artifacts this map's script gives it by level (with the Galakrond bonus), not
      // the earlier pack's.
      const items = (given[unitId] || []).map(({ id: itemId, level }) => {
        const o = { type: 'item', id: itemId };
        for (const [f, [, get]] of Object.entries(FIELDS.item)) {
          if (f === 'duration' || f === 'targets') continue;
          let v;
          try { v = get(map.item[itemId].mods, 0); } catch { continue; }
          if (v != null && v !== '' && !/undefined|NaN/.test(String(v)) && !(Array.isArray(v) && !v.length)) o[f] = v;
        }
        o.name = strip(o.name), o.level = level;
        return o.name ? o : null;
      }).filter(Boolean);
      if (items.length) unit.items = items;
      else delete unit.items;
    }
    const up = (d.towerUpgrades || []).find((u) => strip(u.name).replace(/\s*\[.*$/, '') === tower);
    return { type: 'upgrade', id: id || 'aspect' + i, name, color, art: icons[i], description: fmt(text), unit, tower: up?.id };
  });
  const sus = new Set(d.aspects.map((a) => a.unit?.id).filter(Boolean));
  d.heroes = (d.heroes || []).filter((h) => !sus.has(h.id));
  await fs.writeFile(raceFile, JSON.stringify(pack));
  console.log(`${dir}: ${d.aspects.map((a) => `${a.name} ${a.id} -> ${a.unit?.name}/${a.unit?.id} + ${a.tower}`).join('; ')}`);
}
