// A new map version in the knowledge base, in one command: the races built from the
// map (tools/kb-map-versions.mjs), the changelog from the version before it
// (tools/kb-changelogs.mjs), both added to web/kb/versions.json, so the Races pages'
// version picker and the Changelog page (and the map changelog editor's "Compare
// versions") show it once the site is rebuilt and pushed.
//
// Which objects make up each race is taken from the version before (by default the
// current one, web/kb): an object the new map adds to a race that the earlier
// version does not list (a new hero, a new tower upgrade) does not show.
//
// Usage: node tools/kb-new-version.mjs <map.w3x> <version> [--from <version>] [--refs <dir>] [--game <dir>]
//   <version>  the name it gets, as "1.59b" or "1.59a fix6"
//   --from     the version it is compared with (default: the current one)
//   --game     the local Warcraft III installation (default D:/Warcraft III), for each
//              magic level's spells, the bonus heroes' skills and the game's own icons
//   --refs     the folder with the reference maps tools/kb-map-versions.mjs reads
//              (SurvivalChaosReborn_v1.59.w3x, 5473_SurvivalChaosReborn_v1.59a_fix5.w3x,
//              SurvivalChaosReborn v1.57h.w3x); default: the new map's folder
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadRefs, buildVersion, REFERENCES } from './kb-map-versions.mjs';
import { loadMap } from './w3map.mjs';
import { buildChangelog } from './kb-changelogs.mjs';
import { addVersions, addChangelogs } from './kb-versions-list.mjs';
import { addBaseAttack } from './kb-hero-attack.mjs';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2), opt = (k) => { const i = args.indexOf(k); return i < 0 ? null : args.splice(i, 2)[1]; };
const fromArg = opt('--from'), refsArg = opt('--refs'), gameArg = opt('--game');
const [mapFile, version] = args;
if (!mapFile || !version || !/^\d+\.\d+[a-z]*( fix\d+)?$/.test(version)) {
  console.error('usage: node tools/kb-new-version.mjs <map.w3x> <version, as "1.59b" or "1.59a fix6"> [--from <version>] [--refs <dir>]');
  process.exit(1);
}
await fs.access(mapFile);
const versions = JSON.parse(await fs.readFile(path.join(root, 'web/kb/versions.json'), 'utf8'));
const from = fromArg || versions.current;
if (version === versions.current) throw new Error(`${version} is the current version (web/kb), built from the wiki: give the new one another name`);
if (from !== versions.current && !versions.history.includes(from)) throw new Error(`no version ${from}; there are: ${[versions.current, ...versions.history].join(', ')}`);
const dirOf = (v) => v === versions.current ? path.join(root, 'web/kb') : path.join(root, 'public/assets/kb-v1', v.replace(/ /g, '-'));

// Versions the wiki parsed itself (the others were built from their maps here).
const WIKI = new Set([versions.current, '1.59', '1.57f', '1.57d', '1.57c', '1.57b', '1.57', '1.56', '1.55b', '1.55a', '1.55', '1.54m']);
const norm = (s) => String(s ?? '').replace(/<[^>]+>/g, '').replace(/\|[cC][0-9a-fA-F]{8}|\|[rRnN]/g, '').replace(/\s*\[[^\]]*\]\s*$/, '').replace(/\s+/g, ' ').trim().toLowerCase();
const KIND = { unit: 'unit', hero: 'unit', bonus: 'unit', spell: 'ability', aura: 'ability', upgrade: 'upgrade' };
const namesOf = (kind, m) => (kind === 'unit' ? [m.unam, m.utip] : kind === 'ability' ? [m.anam, [].concat(m.atp1 ?? [])[0]] : [[].concat(m.gnam ?? [])[0], [].concat(m.gtp1 ?? [])[0]])
  .filter((v) => v != null).map(norm).filter(Boolean);

// The races' structure from a version's packs, in the shape the wiki's list has. A
// wiki node whose id is another object in the map (the wiki's ids are not always the
// map's) takes the id of the map's one object of its name.
async function structureOf(dir, mapFile) {
  const T = loadMap(mapFile), byName = {}, moved = [];
  for (const kind of ['unit', 'ability', 'upgrade']) for (const [id, o] of Object.entries(T[kind]))
    for (const n of new Set(namesOf(kind, o.mods))) ((byName[kind] ||= {})[n] ||= new Set()).add(id);
  const idOf = (node) => {
    if (!node?.id) return node?.id;
    const kind = KIND[node.type], o = kind && T[kind][node.id], want = norm(node.name);
    if (!kind || !want || (o && (!namesOf(kind, o.mods).length || namesOf(kind, o.mods).includes(want)))) return node.id;
    const hit = [...(byName[kind]?.[want] || [])];
    if (hit.length !== 1) return node.id;
    return moved.push(`${node.id} -> ${hit[0]} (${node.name.replace(/<[^>]+>/g, '')})`), hit[0];
  };
  const index = JSON.parse(await fs.readFile(path.join(dir, 'index.json'), 'utf8')), races = [];
  const ids = (list) => (list || []).filter(Boolean).map(idOf);
  for (const key of Object.values(index.races)) {
    const d = JSON.parse(await fs.readFile(path.join(dir, key + '.json'), 'utf8')).data, byItem = {};
    for (const b of d.bonuses || []) for (const item of b.relatedID || []) byItem[item] = idOf(b);
    races.push({
      id: d.id, key, name: d.name, description: d.description, bonusPicker: d.bonusPickerId, bonuses: ids(d.bonuses), bonusByItemId: byItem,
      auras: ids(d.auras), towerUpgrades: ids(d.towerUpgrades), t1spell: idOf(d.t1spell), t2spell: idOf(d.t2spell),
      buildings: { fort: ids(d.buildings?.fort), tower: idOf(d.buildings?.tower), barrack: ids(d.buildings?.barrack) },
      heroes: ids(d.heroes), magic: (d.magic || []).map(idOf),
      baseUpgrades: Object.fromEntries(Object.entries(d.baseUpgrades || {}).map(([k, u]) => [k, idOf(u)])),
      units: Object.fromEntries(Object.entries(d.units || {}).map(([k, u]) => [k, idOf(u)])),
    });
  }
  moved.length && console.log(`${moved.length} objects found under another id in ${path.basename(mapFile)}: ${moved.slice(0, 12).join(', ')}${moved.length > 12 ? ', …' : ''}`);
  return races;
}

const game = gameArg || 'D:/Warcraft III', refsDir = refsArg || path.dirname(path.resolve(mapFile));
const refs = await loadRefs(refsDir);
const run = (tool, ...a) => (console.log(`\n${tool}`), execFileSync(process.execPath, [path.join(root, 'tools', tool), ...a], { stdio: 'inherit', cwd: root }));
// One version from its map, as the other map-built versions are: the races, then what
// they got after their build, for this one alone: each magic level's spells, the units
// bonuses bring and the bonus heroes' skills and items, the game's own icons last,
// the heroes' base attack.
async function build(name, mapFile, races) {
  const built = await buildVersion(name, mapFile, races, refs), dir = dirOf(name);
  const only = ['--only', path.relative(root, dir).split(path.sep).join('/'), path.basename(mapFile)], mapDir = path.dirname(mapFile);
  if (existsSync(game)) {
    run('kb-magic-spells.mjs', mapDir, game, ...only);
    // kb-bonus-units.mjs is kept outside the repository.
    existsSync(path.join(root, 'tools/kb-bonus-units.mjs')) ? run('kb-bonus-units.mjs', mapDir, game, ...only)
      : console.log('\ntools/kb-bonus-units.mjs is not here: the units bonuses bring, and the bonus heroes, left out.');
    run('kb-bonus-heroes.mjs', mapDir, game, ...only);
    run('kb-game-icons.mjs', game, mapDir, ...only);
  } else console.log(`\nNo Warcraft III at ${game} (--game <dir>): magic spells, bonus units and heroes and the game's icons left out.`);
  for (const f of (await fs.readdir(dir)).filter((f) => f.endsWith('.json') && f !== 'index.json')) {
    const file = path.join(dir, f), p = JSON.parse(await fs.readFile(file, 'utf8'));
    if (p.data?.heroes?.length) addBaseAttack(p.data.heroes, false), await fs.writeFile(file, JSON.stringify(p));
  }
  return built;
}

const map = path.resolve(mapFile);
const built = await build(version, map, await structureOf(dirOf(from), map));
// The new map is the one played: Races opens on it ("latest"); web/kb stays the base the
// rest of the site reads (Misc, Balance, tier lists), listed as its own version.
await addVersions([version], { latest: version });

// The changelog compares like with like: a version the wiki parsed is built again from
// its map (when the references have it) into a folder of its own, removed after.
let side = from, temp = null, edge = WIKI.has(from);
const ref = REFERENCES.find(([label]) => label === from), fromMap = ref && path.join(refsDir, ref[1]);
if (edge && fromMap && existsSync(fromMap)) {
  side = temp = `${from} map`, edge = false;
  console.log(`\n${from} is the wiki's parse: built again from ${ref[1]} to compare with`);
  await build(temp, fromMap, await structureOf(dirOf(from), fromMap));
}
let cl = await buildChangelog(side, version, edge);
if (temp) {
  const name = `${from}-${version}`.replace(/ /g, '_'), dir = path.join(root, 'public/assets/kb-v1/changelog');
  const j = JSON.parse(await fs.readFile(path.join(dir, cl.name + '.json'), 'utf8'));
  await fs.writeFile(path.join(dir, name + '.json'), JSON.stringify({ ...j, from }));
  await fs.rename(path.join(dir, 'img', cl.name + '.webp'), path.join(dir, 'img', name + '.webp'));
  await fs.rm(path.join(dir, cl.name + '.json'));
  await fs.rm(dirOf(temp), { recursive: true });
  cl = { ...cl, name };
}
await addChangelogs([cl.name]);
console.log(`
${version}: ${built.races} races, ${built.missing.length} icons without a picture; changelog ${from} -> ${version}: ${cl.count} changes.
Next: npm run build, npm test, then commit public/assets/kb-v1 and web/kb/versions.json with the rebuilt site and push.`);
