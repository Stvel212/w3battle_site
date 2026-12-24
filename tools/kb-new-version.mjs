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
//              magic level's spells, the bonus heroes' skills, the game's own icons and
//              the numbers in the texts
//   --refs     the folder with the reference maps tools/kb-map-versions.mjs reads
//              (SurvivalChaosReborn_v1.59.w3x, 5473_SurvivalChaosReborn_v1.59a_fix5.w3x,
//              SurvivalChaosReborn v1.57h.w3x); default: the new map's folder
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadRefs, buildVersion, REFERENCES } from './kb-map-versions.mjs';
import { loadMap } from './w3map.mjs';
import { openMpq } from './mpq.mjs';
import { buildChangelog } from './kb-changelogs.mjs';
import { addVersions, addChangelogs } from './kb-versions-list.mjs';
import { addBaseAttack } from './kb-hero-attack.mjs';
import { forgetCodes } from './kb-text-numbers.mjs';
import { wikiCheck } from './kb-wiki-check.mjs';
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
// A level the wiki writes into a name the map does not ("Black Magic (Lv2)"): tried when the full name finds nothing.
const noLevel = (n) => n.replace(/\s*\(lv\s*\d+\)/g, '').replace(/\s+/g, ' ').trim();
const KIND = { unit: 'unit', hero: 'unit', bonus: 'unit', spell: 'ability', aura: 'ability', upgrade: 'upgrade' };
const namesOf = (kind, m) => (kind === 'unit' ? [m.unam, m.utip] : kind === 'ability' ? [m.anam, [].concat(m.atp1 ?? [])[0]] : [[].concat(m.gnam ?? [])[0], [].concat(m.gtp1 ?? [])[0]])
  .filter((v) => v != null).map(norm).filter(Boolean);

// The races' structure from a version's packs, in the shape the wiki's list has. A
// wiki node whose id is another object in the map (the wiki's ids are not always the
// map's) takes the id of the map's one object of its name.
async function structureOf(dir, mapFile, prevFile) {
  const T = loadMap(mapFile), byName = {}, moved = [], prev = prevFile && existsSync(prevFile) ? loadMap(prevFile) : null;
  for (const kind of ['unit', 'ability', 'upgrade']) for (const [id, o] of Object.entries(T[kind]))
    for (const n of new Set(namesOf(kind, o.mods))) ((byName[kind] ||= {})[n] ||= new Set()).add(id);
  // A name several objects share (Gunpowder, Critical Strike, Foundation: 1.59b renumbered
  // them) is the one tied to this race: its own buildings and units research, upgrade or
  // carry it, or it lists the race's objects (a Foundation upgrades into the race's
  // bonuses). Still several: the one that had another name in the version before (the
  // object moved there), not one that already had this name.
  let own = new Set(), race = new Set(), wiki = new Set();
  const listOf = (v) => [].concat(v ?? []).flatMap((s) => String(s).split(',')).map((s) => s.trim()).filter(Boolean);
  // The ids each id is listed with (a race's Pick Aura lists its auras): an object the map
  // renamed in place (1.59b's Venthyr Inspiration Aura became Soul Sacrifice Aura) is
  // still listed with the race's other objects, and keeps its place.
  const kin = new Map();
  for (const kind of ['unit', 'ability', 'upgrade']) for (const o of Object.values(T[kind])) for (const v of Object.values(o.mods)) {
    const list = listOf(v);
    if (list.length > 1) for (const id of list) for (const other of list) other !== id && (kin.get(id) ?? kin.set(id, new Set()).get(id)).add(other);
  }
  const inPlace = (id) => [...(kin.get(id) ?? [])].some((x) => wiki.has(x));
  const LISTS = ['ures', 'upgr', 'uabi', 'uhab', 'utra', 'useu', 'uupt'];
  // How much an object belongs to the race: carried by its own units first, then how many
  // of the race's objects it lists (every Foundation lists the shared Item Merchant).
  const tied = (kind, id) => (own.has(id) ? 1000 : 0) + listOf(LISTS.flatMap((f) => T[kind][id]?.mods[f] ?? [])).filter((x) => race.has(x)).length;
  const idOf = (node) => {
    if (!node?.id) return node?.id;
    const kind = KIND[node.type], o = kind && T[kind][node.id], want = norm(node.name);
    // A stock object the map leaves its game name (Udea) has no name of its own: it stays.
    const own = o && { unit: o.mods.unam, ability: o.mods.anam, upgrade: o.mods.gnam }[kind];
    if (!kind || !want || (o && (own == null || namesOf(kind, o.mods).includes(want)))) return node.id;
    const name = byName[kind]?.[want] ? want : noLevel(want);
    let hit = [...(byName[kind]?.[name] || [])];
    const best = Math.max(0, ...hit.map((id) => tied(kind, id)));
    // No object of the name belongs to the race, and the id is still listed with its others.
    if (o && !best && inPlace(node.id)) return node.id;
    if (hit.length > 1 && best) hit = hit.filter((id) => tied(kind, id) === best);
    const fresh = (id) => !prev || !namesOf(kind, prev[kind][id]?.mods ?? {}).map(noLevel).includes(name);
    if (hit.length > 1 && hit.some(fresh)) hit = hit.filter(fresh);
    if (hit.length !== 1) return node.id;
    return moved.push(`${node.id} -> ${hit[0]} (${node.name.replace(/<[^>]+>/g, '')})`), hit[0];
  };
  const ownOf = (unitIds) => new Set(unitIds.filter(Boolean).flatMap((id) => {
    const m = T.unit[id]?.mods ?? {};
    return LISTS.flatMap((f) => listOf(m[f]));
  }));
  // A race's auras are its Pick Aura's list in the new map (1.59b gave Venthyr Phantom
  // Carriage for Reconstruction Aura): the picker is the ability that lists most of them.
  const aurasOf = (found) => {
    let best = null, most = 1;
    for (const o of Object.values(T.ability)) {
      const list = listOf(o.mods.spb1);
      const n = list.filter((id) => found.includes(id)).length;
      if (n > most && list.every((id) => T.ability[id])) best = list, most = n;
    }
    return best ?? found;
  };
  // The wiki's parse can miss a Fortress upgrade (1.59a fix5: Troll's Arcanite Armor,
  // Dwarf's Stone Craftsmanship). A missing one comes from the newest built version that
  // has it, when the race's fortress still researches that id in this map.
  const built = (await fs.readdir(path.join(root, 'public/assets/kb-v1'))).filter((v) => /^\d/.test(v))
    .sort((a, b) => b.localeCompare(a, 'en', { numeric: true }));
  const ORDER = ['melee', 'armor', 'range', 'wall'];
  const baseUpgradesOf = async (key, base, forts) => {
    const out = Object.fromEntries(Object.entries(base).map(([k, u]) => [k, idOf(u)]));
    const researched = new Set(forts.flatMap((id) => listOf(T.unit[id]?.mods.ures)));
    for (const k of ORDER.filter((k) => !out[k])) for (const v of built) {
      const id = await fs.readFile(path.join(root, 'public/assets/kb-v1', v, key + '.json'), 'utf8')
        .then((s) => JSON.parse(s).data?.baseUpgrades?.[k]?.id, () => null);
      if (id && T.upgrade[id] && researched.has(id)) { out[k] = id; console.log(`${key}: ${k} upgrade ${id} taken from ${v}`); break; }
    }
    return Object.fromEntries([...ORDER, ...Object.keys(out)].filter((k, i, a) => out[k] && a.indexOf(k) === i).map((k) => [k, out[k]]));
  };
  // The map's script lists each race's three heroes and its Special Unit after the race's
  // name (set X[i]="Tauren"): 1.59b gave Tauren the Kodo Tower, and the wiki lost Undead's
  // Skeleton Lord. A place the script fills from a variable keeps the wiki's hero.
  const mpq = openMpq(mapFile), script = (mpq.get('war3map.j') ?? mpq.get('scripts' + String.fromCharCode(92) + 'war3map.j'))?.toString('latin1').split('\n') ?? [];
  mpq.close?.();
  const fourcc = (n) => String.fromCharCode(n >>> 24, (n >> 16) & 255, (n >> 8) & 255, n & 255);
  const heroesOf = (name, wikiHeroes) => {
    const at = script.findIndex((l) => /^set \w+\[\w+\]="(.*)"$/.exec(l.trim())?.[1] === name);
    if (at < 0) return wikiHeroes;
    // The name, its colour, its picker and two abilities, then the four.
    const values = script.slice(at + 1, at + 12).map((l) => /^set \w+\[\w+\]=(\S+)$/.exec(l.trim())?.[1]).filter(Boolean);
    const four = values.slice(4, 8).map((v) => /^\d+$/.test(v) && T.unit[fourcc(+v)] ? fourcc(+v) : null);
    if (four.length !== 4 || four.filter(Boolean).length < 2) return wikiHeroes;
    const out = four.map((id, i) => id ?? wikiHeroes[i]).filter(Boolean);
    const changed = out.filter((id) => !wikiHeroes.includes(id));
    changed.length && console.log(`${name}: heroes from the map's script ${out.join(',')} (wiki ${wikiHeroes.join(',')})`);
    return out;
  };
  const index = JSON.parse(await fs.readFile(path.join(dir, 'index.json'), 'utf8')), races = [];
  const ids = (list) => (list || []).filter(Boolean).map(idOf);
  for (const key of Object.values(index.races)) {
    const d = JSON.parse(await fs.readFile(path.join(dir, key + '.json'), 'utf8')).data, byItem = {};
    own = new Set(), race = new Set();
    wiki = new Set(JSON.stringify(d).match(/"id":"[^"]+"/g)?.map((s) => s.slice(6, -1)));
    const unitNodes = [...(d.buildings?.fort || []), d.buildings?.tower, ...(d.buildings?.barrack || []), ...Object.values(d.units || {}), ...(d.heroes || [])];
    // The race's objects found without doubt first: what the doubtful ones are tied to.
    race = new Set([...unitNodes, ...(d.bonuses || []), ...(d.towerUpgrades || []), ...(d.magic || []), ...Object.values(d.baseUpgrades || {})]
      .map(idOf).filter(Boolean));
    own = ownOf(unitNodes.map(idOf));
    for (const b of d.bonuses || []) for (const item of b.relatedID || []) byItem[item] = idOf(b);
    races.push({
      id: d.id, key, name: d.name, description: d.description, bonusPicker: d.bonusPickerId, bonuses: ids(d.bonuses), bonusByItemId: byItem,
      auras: aurasOf(ids(d.auras)), towerUpgrades: ids(d.towerUpgrades), t1spell: idOf(d.t1spell), t2spell: idOf(d.t2spell),
      buildings: { fort: ids(d.buildings?.fort), tower: idOf(d.buildings?.tower), barrack: ids(d.buildings?.barrack) },
      heroes: heroesOf(d.name, ids(d.heroes)), magic: (d.magic || []).map(idOf),
      baseUpgrades: await baseUpgradesOf(key, d.baseUpgrades || {}, ids(d.buildings?.fort)),
      units: Object.fromEntries(Object.entries(d.units || {}).map(([k, u]) => [k, idOf(u)])),
    });
  }
  moved.length && console.log(`${moved.length} objects found under another id in ${path.basename(mapFile)}: ${moved.slice(0, 12).join(', ')}${moved.length > 12 ? ', …' : ''}`);
  return races;
}

const game = gameArg || 'D:/Warcraft III', refsDir = refsArg || path.dirname(path.resolve(mapFile));
const refs = await loadRefs(refsDir);
const slashed = (dir) => path.relative(root, dir).split(path.sep).join('/');
const run = (tool, ...a) => (console.log(`\n${tool}`), execFileSync(process.execPath, [path.join(root, 'tools', tool), ...a], { stdio: 'inherit', cwd: root }));
// One version from its map, as the other map-built versions are: the races, then what
// they got after their build, for this one alone: each magic level's spells, the units
// bonuses bring and the bonus heroes' skills and items, the game's own icons, the
// numbers in every text those left (last: they all copy texts), the heroes' base attack.
async function build(name, mapFile, races) {
  const built = await buildVersion(name, mapFile, races, refs), dir = dirOf(name);
  const only = ['--only', slashed(dir), path.basename(mapFile)], mapDir = path.dirname(mapFile);
  if (existsSync(game)) {
    run('kb-magic-spells.mjs', mapDir, game, ...only);
    // kb-bonus-units.mjs is kept outside the repository.
    existsSync(path.join(root, 'tools/kb-bonus-units.mjs')) ? run('kb-bonus-units.mjs', mapDir, game, ...only)
      : console.log('\ntools/kb-bonus-units.mjs is not here: the units bonuses bring, and the bonus heroes, left out.');
    run('kb-bonus-heroes.mjs', mapDir, game, ...only);
    // A unique bonus's building abilities and the upgrades researched in it (Source of Magic).
    run('kb-bonus-buildings.mjs', mapDir, ...only);
    if (existsSync(path.join(dir, 'draconid.json'))) run('kb-draconid-aspects.mjs', mapDir, ...only);
    // The units unique bonuses bring, named in their buildings' abilities (the Golden Gargantuan).
    existsSync(path.join(root, 'tools/kb-bonus-units.mjs')) && run('kb-bonus-units.mjs', mapDir, game, ...only, '--unique');
    run('kb-game-icons.mjs', game, mapDir, ...only);
    run('kb-text-numbers.mjs', mapDir, game, ...only);
  } else console.log(`\nNo Warcraft III at ${game} (--game <dir>): magic spells, bonus units and heroes, the game's icons and the numbers in the texts left out.`);
  for (const f of (await fs.readdir(dir)).filter((f) => f.endsWith('.json') && f !== 'index.json')) {
    const file = path.join(dir, f), p = JSON.parse(await fs.readFile(file, 'utf8'));
    if (p.data?.heroes?.length) addBaseAttack(p.data.heroes, false), await fs.writeFile(file, JSON.stringify(p));
  }
  return built;
}

const map = path.resolve(mapFile);
const ref = REFERENCES.find(([label]) => label === from), fromMap = ref && path.join(refsDir, ref[1]);
const built = await build(version, map, await structureOf(dirOf(from), map, fromMap));
// The icons fixed by hand (tools/kb-icon-pins.json) carried to the new version by race and
// name and put back on its sprites; then each picture that differs from the committed one.
run('kb-icon-pins.mjs', 'carry', from, version);
run('kb-icon-pins.mjs', 'changed', version);
// The new map is the one played: Races opens on it ("latest"); web/kb stays the base the
// rest of the site reads (Misc, Balance, tier lists), listed as its own version.
await addVersions([version], { latest: version });

// The changelog compares like with like: a version the wiki parsed is built again from
// its map (when the references have it) into a folder of its own, removed after.
let side = from, temp = null, edge = WIKI.has(from);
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
  forgetCodes(slashed(dirOf(temp)));
  cl = { ...cl, name };
}
await addChangelogs([cl.name]);
// Each race's places against the wiki's: an object found under a wrong id shows here,
// not only on the Races page. A name the map really changed goes into
// tools/kb-wiki-check-accepted.json; anything else is a mapping to fix in structureOf.
const check = wikiCheck(version);
console.log(`\nAgainst the wiki (tools/kb-wiki-check.mjs): ${check.places} places, ${check.differ.length} differ` +
  (check.differ.length ? ':\n  ' + check.differ.join('\n  ') + '\nEach is a real change (add it to tools/kb-wiki-check-accepted.json) or an id to fix.' : '.'));
console.log(`
${version}: ${built.races} races, ${built.missing.length} icons without a picture; changelog ${from} -> ${version}: ${cl.count} changes.
Next: npm run build, npm test, then commit public/assets/kb-v1 and web/kb/versions.json with the rebuilt site and push.`);
