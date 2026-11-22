// What the map's own objects add to the wiki's bonuses and ultimates:
// - a bonus's building (the unit the picker builds, under the bonus's id) gets its
//   abilities where the wiki has none of them (Reign of Chaos, The Hut Rising!) and
//   `research`: the upgrades researched in it (Kobold Slaves, Desecrated Souls);
// - an ultimate picker that gives two abilities ("Teleport / Shiny Bag") gets its
//   second one, found by its name among the map's abilities.
// Run tools/kb-game-icons.mjs after it for the icons.
// Usage: node tools/kb-bonus-buildings.mjs <map dir>
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadMap } from './w3map.mjs';
import { FIELDS, plain } from './kb-from-map.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [mapDir] = process.argv.slice(2);
if (!mapDir) throw new Error('usage: node tools/kb-bonus-buildings.mjs <map dir>');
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
// Text without markup, for telling one tooltip or name from another.
const P = (s) => plain(String(s ?? '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const bare = (s) => P(s).replace(/\[[^\]]*\]/g, '').replace(/\bUW\b/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
const list = (v) => String([].concat(v ?? []).join(',')).split(',').map((s) => s.trim()).filter(Boolean);
const node = (map, kind, type, id) => {
  const o = map[kind][id];
  if (!o) return null;
  const n = { type, id };
  for (const [f, [, read]] of Object.entries(FIELDS[kind])) {
    const v = read(o.mods, 0);
    if (v != null && v !== '' && !(Array.isArray(v) && !v.length)) n[f] = v;
  }
  return n.name && n.description ? n : null;
};
// A bonus building's spells the script adds in the game, not in its object data: the
// Undead's Blood Mage (Talnos has no abilities of his own and casts these from the
// building; the map's Races/Undead/Bonuses/TheEpiphanyOfDeath.wurst).
const CAST = { h03E: ['A1BM', 'A1BN', 'A0D6', 'A1BO', 'A1BR', 'A144', 'A1BP', 'A0VW', 'A1BS', 'A1BT', 'A1BU', 'A1BV'] };
// Abilities every building has (Invulnerable, the shop's item pick-up range) say nothing.
const SKIP = new Set(['Avul', 'Abgl', 'Aneu', 'Ane2', 'Apit', 'Aall', 'Asid', 'Asud', 'Aloc']);

for (const [dir, mapFile] of VERSIONS) {
  const map = loadMap(path.join(mapDir, mapFile));
  let spells = 0, research = 0, ults = 0;
  for (const f of (await fs.readdir(path.join(root, dir))).filter((f) => f.endsWith('.json'))) {
    const file = path.join(root, dir, f), pack = JSON.parse(await fs.readFile(file, 'utf8')), d = pack.data;
    let changed = false;
    for (const x of d?.bonuses || []) {
      const u = map.unit[x.id];
      // Spells the script gives the bonus building as its hero levels (Talnos casts his
      // from it): listed even though the bonus brings a unit.
      const cast = (CAST[x.id] || []).filter((a) => !(x.spells || []).some((s) => s.id === a)).map((a) => node(map, 'ability', 'spell', a)).filter(Boolean);
      if (cast.length) x.spells = [...(x.spells || []), ...cast], spells += cast.length, changed = true;
      // A bonus that brings a unit (Lavablood Hurler) is that unit, not a building.
      if (!u || x.unit) continue;
      // An ability is new unless one with its name and text is there already. The one named
      // as the bonus stays when it says more than the bonus (Yogg-Saron Mystery Box, Teldrassil),
      // and two of one name stay apart by their text (Light Orb, Light Orb [S]).
      // One that only changes a word or two of the bonus's text (Arcane Mastery) says nothing more.
      const key = (s) => bare(s.name) + '|' + P(s.description);
      const words = new Set(P(x.description).toLowerCase().split(/\W+/));
      const more = (s) => bare(s.name) !== bare(x.name) || P(s.description).toLowerCase().split(/\W+/).filter((w) => w && !words.has(w)).length >= 5;
      const has = x.spells || [], seen = new Set(has.map(key));
      const own = list(u.mods.uabi).filter((a) => !SKIP.has(a) && !has.some((s) => s.id === a)).map((a) => node(map, 'ability', 'spell', a))
        .filter((s) => s && P(s.description) !== P(x.description) && more(s) && !seen.has(key(s)) && seen.add(key(s)));
      if (own.length) x.spells = [...has, ...own], spells += own.length, changed = true;
      const ups = list(u.mods.ures).map((r) => node(map, 'upgrade', 'upgrade', r)).filter(Boolean);
      if (ups.length && JSON.stringify(ups) !== JSON.stringify(x.research)) x.research = ups, research += ups.length, changed = true;
    }
    // A picker named "A / B" gives two abilities: B is the map's ability of that name.
    if (f === 'ultimates.json' && d?.pickers) {
      const byName = {};
      for (const [id, a] of Object.entries(map.ability)) (byName[bare(a.mods.atp1)] ||= []).push([id, a]);
      for (const p of d.pickers) {
        const parts = P(p.name).replace(/\[[^\]]*\]\s*$/, '').split('/').map((s) => s.trim()).filter(Boolean), have = d.spells[p.id] ||= [];
        if (parts.length < 2 || have.length >= parts.length) continue;
        for (const part of parts.slice(1)) {
          const found = (byName[bare(part)] || []).sort((a, b) => (b[1].base === 'ANcl') - (a[1].base === 'ANcl'))[0];
          const s = found && !have.some((h) => h.id === found[0]) && node(map, 'ability', 'spell', found[0]);
          if (s) have.push(s), ults++, changed = true;
        }
      }
    }
    if (changed) await fs.writeFile(file, JSON.stringify(pack));
  }
  console.log(`${dir}: +${spells} building abilities, ${research} researches, +${ults} second ultimates`);
}
