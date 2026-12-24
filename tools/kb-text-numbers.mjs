// The numbers in the abilities' texts. A tooltip of the map names a number by its place in
// the data: <AHtc,DataA1> is column DataA of ability AHtc at level 1, and ",%" after it is
// a share shown in percent (0.1 as 10). The game puts the number in as it shows the text;
// the wiki's parse and the packs built from the maps keep the name, so the site had only
// "…" to show. Here every name becomes its number, in the packs themselves.
//
// Which number:
// - The ability's own. A copy of an ability keeps the text of what it was copied from (Great
//   Blizzard, A00Y, names <AHbz,DataB1>), and the game shows the other ability's damage in
//   it. The map's authors counted that a mistake and pointed such texts to the ability's own
//   numbers after 1.59c (docs/tooltip-audit.md in the map's repository): here it is so in
//   every version. A name of another kind of ability is read as written.
// - Of the first level. The wiki took the text of whichever level the map writes itself (the
//   fourth of Thunder Clap), and no page says which level a text is of. Where it ran the
//   texts of several levels together ('… 10%.","Slams …'), the first one stays.
// - What the map's script does, where the field holds only a blank (SCRIPT).
// A name nobody knows the number of stays in the text, and the page shows "…" for it: how
// long a unit without a time limit stays, and a spell whose every number is 0, for there the
// text is the game's own and a script does something else.
//
// The texts with their names are kept in tools/kb-text-codes.json, so that this can run
// again, and a new version can take a text it leaves at the game's own from an earlier
// version without that version's numbers (withCodes, in tools/kb-map-versions.mjs).
//
// Usage: node tools/kb-text-numbers.mjs <map dir> <Warcraft III dir> [<map repository>] [--dry]
//          [--only <version folder> <map file in the map dir>]
// The map repository is only for the versions whose map nobody kept: a release's commit holds
// the build's own list of the abilities. Without it they are left as they are.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { openMpq } from './mpq.mjs';
import { openCasc } from './casc.mjs';
import { parseObjects, parseStrings } from './w3obj.mjs';
import { slkTable } from './w3slk.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CODES = path.join(root, 'tools/kb-text-codes.json');
// Each version's folder and the map it was parsed from, or the map repository's commit.
const VERSIONS = [
  ['web/kb', '5473_SurvivalChaosReborn_v1.59a_fix5.w3x'],
  ['public/assets/kb-v1/1.59c', 'SurvivalChaosReborn_v1.59c.w3x'],
  ['public/assets/kb-v1/1.59b', 'SurvivalChaosReborn_v1.59b.w3x'],
  ['public/assets/kb-v1/1.59', 'SurvivalChaosReborn_v1.59.w3x'],
  ['public/assets/kb-v1/1.58d-fix7', 'SurvivalChaosReborn_v1.58d_fix7_w3p.w3x'],
  ['public/assets/kb-v1/1.58c-fix8', 'SurvivalChaosReborn v1.58c_fix8_w3p.w3x'],
  ['public/assets/kb-v1/1.58b-fix2', 'SurvivalChaosReborn v1.58b_fix2_w3p.w3x'],
  ['public/assets/kb-v1/1.58a', '5473_SurvivalChaosReborn v1.58a_w3p.w3x'],
  ['public/assets/kb-v1/1.58', 'SurvivalChaosReborn v1.58_w3p.w3x'],
  ['public/assets/kb-v1/1.57f', 'SurvivalChaosReborn v1.57h.w3x'],
  ['public/assets/kb-v1/1.57d', { commit: '6da7fd3b' }],
  ['public/assets/kb-v1/1.57c', { commit: '0e906ab8' }],
  ['public/assets/kb-v1/1.57b', { commit: '77239f5d' }],
  ['public/assets/kb-v1/1.57', { commit: '07064270' }],
  ['public/assets/kb-v1/1.56', { commit: '5e34e054' }],
  ['public/assets/kb-v1/1.55b', { commit: '99eaa607' }],
  ['public/assets/kb-v1/1.55a', { commit: '50aa500d' }],
  ['public/assets/kb-v1/1.55', { commit: 'aa86872b' }],
  ['public/assets/kb-v1/1.54m', { commit: '2a64febf' }],
];
// A field that holds a blank because the map's script does the work: [the blank, the number].
const SCRIPT = {
  // A hit on a unit with Evasion misses with a chance of 9 + 3 × level % (DamageDetect).
  AEev: { DataA: [0, 0.12] },
  // Nefarian's Ground Slam deals 350 + 50 × level around him; the copied War Stomp only stuns.
  A13W: { DataA: [1, 400] },
};
// A placeholder of the map's authors that got out in place of an ability's name and text. The maps
// released up to 1.59c keep it for good, and a version can be built from its map again; an ability
// the map has words of its own for is left as it is. By the ability: [the name, the text].
// - The name is the one the same maps give the ability in the text of its hero, upgrade or bonus;
//   War Stomp and Tornado Damage, which they name nowhere, have the authors' from after 1.59c.
// - The text is what the authors put there after 1.59c, with each version's own numbers; they wrote
//   none for Thunder Hammer, Blinding Shot and the Veteran's Deafening Shriek. What a script does
//   has its number here where every version does the same (150 damage), and none where they differ:
//   Soul Drain takes 6% since 1.58 and took 8% before, or 16% from a Hero; Lightning Shield lasts
//   20 seconds since 1.58a and lasted 30.
const PLACEHOLDER = /^Fuck You( COCKJOE)?$/;
const PROPER = {
  // Blood Elf: In'thul, Liadrin.
  A02P: ['Rekindle', 'Rejuvenates the target and up to 6 wounded friendly units nearby: each restores <A02P,DataA1> HP over <A02P,Dur1> seconds. Affects organic units only.'],
  A1C4: ['Eternal Flame', "Allied non-Hero units within <A1C4,Area1> range gain 75 maximum HP, In'thul 2250."],
  A0NU: ['Resurrection', 'Brings back to life up to <A0NU,DataA1> corpses of friendly units.'],
  A0TQ: ['Burning Spirit', 'Deals 150 damage to enemy units within 450 range and heals allied units there for 150 HP. Does not affect mechanical units and buildings.'],
  A1C2: ['Inspiration Aura', 'Friendly units within <A1C2,Area1> range deal <A1C2,DataA1> bonus attack damage.'],
  // Dwarf: the Dwarven Avatar, the Adventurer (whose shot is a script that casts one of two copies of Cripple).
  A0NS: ['Thunder Hammer', 'Gives a <A0NS,DataA1>% chance on attack to stun the target for <A0NS,Dur1> seconds (<A0NS,HeroDur1> seconds on Heroes).'],
  A1E3: ['Blinding Shot', 'Reduces the damage and attack rate of an enemy Hero by <A1E4,DataC1,%>% and burns 10 of its mana per second for <A1E4,Dur1> seconds (<A1E5,Dur1> seconds on Special Units).'],
  // Fel Orc.
  A01U: ['Fel Blades', 'Attacks reduce the armor of the target by <A01U,DataB1> for <A01U,Dur1> seconds (<A01U,HeroDur1> seconds on Heroes). Does not affect Special Units.'],
  A01X: ['Chaotic Attack', 'Gives a <A01X,DataA1>% chance on attack to deal <A01X,DataB1> damage to enemy land units within <A01X,DataC1> range.'],
  A173: ['Fel Mark', 'Marks an enemy non-Hero unit, which takes <A173,DataA1> damage per second for <A173,Dur1> seconds. If it dies while marked, a Fel Hound appears.'],
  // Gnoll: the Redridge Shaman.
  A1G7: ['Covering Mist', 'Friendly units within <A1G7,Area1> range regenerate <A1G7,DataC1> HP per second for <A1G7,Dur1> seconds.'],
  // Murloc: the Coral Golem, whose skill had its name.
  A1BD: ['Bash', 'Gives a <A1BD,DataA1>% chance on attack to deal <A1BD,DataC1> bonus damage and stun the target for <A1BD,Dur1> seconds.'],
  // Tauren: two upgrades, then the abilities of Kodo Celebrities (with the tornado's own, by level).
  A01B: ['Indomitable Will', 'Gives a <A01B,DataA1>% chance to reduce the damage of an attack by <A01B,DataC1>. An attack still deals at least <A01B,DataB1> damage.'],
  Awar: ['Pulverize', 'Gives a <Awar,DataA1>% chance on attack to deal <Awar,DataB1> damage to enemy land units within <Awar,DataC1> range.'],
  A0B2: ['Thick Hide', 'Reduces the damage of every attack against this Hero by <A0B2,DataC1>. An attack still deals at least <A0B2,DataB1> damage.'],
  A1I3: ['Tornado', 'Summons a Tornado for <A1I3,Dur1> seconds that deals <A1HX,DataA1> damage per second to enemy units within <A1HX,Area1> range and slows their movement by 50%.'],
  A1HX: ['Tornado Damage', 'Deals <A1HX,DataA1> damage per second to enemy units within <A1HX,Area1> range.'],
  A1HY: ['Tornado Damage', 'Deals <A1HY,DataA1> damage per second to enemy units within <A1HY,Area1> range.'],
  A1HZ: ['Tornado Damage', 'Deals <A1HZ,DataA1> damage per second to enemy units within <A1HZ,Area1> range.'],
  A1I0: ['Tornado Damage', 'Deals <A1I0,DataA1> damage per second to enemy units within <A1I0,Area1> range.'],
  A1I1: ['Charrrrrrge', 'Charges at a random enemy Hero within 900 range (not a Special Unit), dealing <A25E,DataA1> damage to enemy land units within <A25E,Area1> range and stunning them for <A25E,Dur1> seconds.'],
  A1I2: ['Lightning Shield', 'Surrounds this Hero with lightning: enemy units within 450 range take 16 damage per second. Does not affect buildings.'],
  // Venthyr: the Screamer Bat, the Stone Legion Veteran, Sire Denathrius, the Blood Champion.
  A1ET: ['Deafening Shriek', 'Reduces the damage of enemy non-Hero units within <A1ET,Area1> range by <A1ET,DataA1,%>% for <A1ET,Dur1> seconds.'],
  A1FZ: ['Deafening Shriek', 'Reduces the damage of enemy non-Hero units within <A1FZ,Area1> range by <A1FZ,DataA1,%>% and applies <A1FZ,DataC1> HP per second to them for <A1FZ,Dur1> seconds.'],
  A1FF: ['Soul Drain', "Drains a part of the target's maximum HP and heals this Hero by as much. Affects organic Heroes only."],
  A1HJ: ['War Stomp', 'Deals <A1HJ,DataA1> damage to enemy units within <A1HJ,Area1> range and stuns them for <A1HJ,Dur1> seconds (<A1HJ,HeroDur1> seconds on Heroes).'],
};
// One more, inside a text: the murlocs' bonus Coral Rebellion tells of the Golem's Bash by it. By the
// object: [the words, the ability's name in the maps' data, which the authors put there after 1.59c].
const WORDS = { e010: ['Deep Fisting', 'Heavy Bash'] };

// The wiki read an earlier build of 1.59a than the map it is compared with, and the ids the
// map's compiler gives out move from build to build: the vulpera mage's Shockwave.
const MOVED = { 'web/kb': { 'AMe{': 'AMf4' } };

// <id,Field level[,%]>: an id may hold signs too (AMd!, AM5{); a unit's attack has its number
// where an ability has its level (mindmg1).
export const CODE = /<([!-;=?-~]{4}),([A-Za-z]+)(\d*)(,%)?>/g;
const FIELD = { Dur: 'adur', HeroDur: 'ahdu', Cool: 'acdn', Cost: 'amcs', Area: 'aare', Rng: 'aran', Cast: 'acas' };
// The first level's text of several run together.
export const firstLevel = (text) => text.split('","')[0];
// A number as the game writes it in a text: no zeros after it, a stored 0.1000000015 is 0.1.
export const written = (v, percent) => String(+(percent ? v * 100 : v).toFixed(2));

// The abilities of one version, from its map or from the build's list in a commit of the map's
// repository, over the game's own tables: an ability's field at level 1, its kind, a unit's numbers.
export function abilitiesOf({ objects, table, units }, game) {
  const baseOf = (id) => objects[id]?.base ?? id, stock = (id) => game.ability[id];
  const own = (id, field) => {
    const o = objects[id], v = o && (FIELD[field] ? o.mods[FIELD[field]] : o.data?.[field.slice(4)]);
    return (Array.isArray(v) ? v[0] : v) ?? table[id]?.[field + 1] ?? stock(id)?.[field + 1] ?? stock(baseOf(id))?.[field + 1] ?? null;
  };
  const summoned = (id) => objects[id]?.mods.Osf1?.[0] ?? table[id]?.UnitID1 ?? stock(baseOf(id))?.UnitID1 ?? null;
  const unit = (id, field) => {
    const m = units[id]?.mods ?? {}, g = game.unit[id] ?? game.unit[units[id]?.base] ?? {};
    const base = m.ua1b ?? g.dmgplus1, dice = m.ua1d ?? g.dice1, sides = m.ua1s ?? g.sides1;
    if (field === 'realHP') return m.uhpm ?? g.realHP ?? null;
    if (field === 'mindmg') return base == null ? g.mindmg1 ?? null : base + dice;
    if (field === 'maxdmg') return base == null ? g.maxdmg1 ?? null : base + dice * sides;
    return null;
  };
  return {
    has: (id) => !!(objects[id] || table[id] || stock(id)),
    kind: (id) => table[id]?.code ?? stock(baseOf(id))?.code ?? stock(id)?.code ?? null,
    isUnit: (id) => !!(game.unit[id] || units[id]) && !stock(id),
    own, summoned, unit,
  };
}

// The number a code stands for in the text of ability `id`; null when nothing says it.
export function numberOf(map, id, [, named, field]) {
  if (map.isUnit(named)) return map.unit(map.summoned(id) ?? named, field);
  // The ability itself, or another it was copied from: its own number.
  const at = map.has(id) && map.kind(id) === map.kind(named) ? id : named;
  const v = map.own(at, field), [blank, number] = SCRIPT[at]?.[field] ?? [];
  if (typeof v !== 'number') return null;
  if (blank === v) return number;
  // No time at all is no time to tell: the unit stays, or a script counts the seconds.
  return /Dur$/.test(field) && v === 0 ? null : v;
}

// A text with its numbers in.
export function withNumbers(map, id, text) {
  const numbers = [...firstLevel(text).matchAll(CODE)].map((m) => numberOf(map, id, m));
  if (!numbers.some((v) => v)) return firstLevel(text);
  return firstLevel(text).replace(CODE, (code, ...m) => { const v = numbers.shift(); return v == null ? code : written(v, m[3]); });
}

// Is this name or text of ability `id` a placeholder? The packs show the proper one there, so a tool
// that knows an object of a map by them (tools/kb-map-versions.mjs) has to ask.
export const isPlaceholder = (id, text) => id in PROPER && PLACEHOLDER.test(text);
// An object of a pack with its proper words where the map has a placeholder. The wiki leaves out a
// text that only repeats the name, so there the text is missing for the same reason.
export function proper(map, o) {
  const [name, text] = PROPER[o.id] ?? [], [words, instead] = WORDS[o.id] ?? [], unnamed = isPlaceholder(o.id, o.name);
  if (isPlaceholder(o.id, o.description) || (unnamed && !o.description)) o.description = withNumbers(map, o.id, text);
  if (unnamed) o.name = name;
  if (words) o.description = o.description.replaceAll(words, instead);
  return o;
}

// Every object with a text in a pack, each place it stands in.
function nodes(pack) {
  const out = [], walk = (o) => {
    if (Array.isArray(o)) return o.forEach(walk);
    if (!o || typeof o !== 'object') return;
    if (typeof o.id === 'string' && typeof o.description === 'string') out.push(o);
    Object.values(o).forEach(walk);
  };
  walk(pack.data);
  return out;
}
const kept = () => fs.existsSync(CODES) ? JSON.parse(fs.readFileSync(CODES, 'utf8')) : { texts: [], versions: {} };
const literal = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Is `text` what `coded` became: the same words with something in place of each code?
const madeOf = (coded, text) => new RegExp('^' + firstLevel(coded).split(new RegExp(CODE.source)).filter((_, i) => i % 5 === 0).map(literal).join('(?:<[^<>]+>|-?[\\d.]+)') + '$').test(text);
// A pack of a version with the codes back in its texts, as they were parsed.
export function withCodes(dir, pack, codes = kept()) {
  const byId = codes.versions[dir] ?? {};
  for (const o of nodes(pack)) for (const n of byId[o.id] ?? []) if (madeOf(codes.texts[n], o.description)) { o.description = codes.texts[n]; break; }
  return pack;
}
// Forgets the texts of a version that is gone (tools/kb-new-version.mjs builds one to compare with).
export function forgetCodes(dir) {
  const codes = kept();
  if (codes.versions[dir]) delete codes.versions[dir], keep(codes);
}
function keep({ texts, versions }) {
  const out = { texts: [], versions: {} };
  for (const [dir, ids] of Object.entries(versions)) for (const [id, list] of Object.entries(ids)) (out.versions[dir] ||= {})[id] = list.map((n) => {
    if (!out.texts.includes(texts[n])) out.texts.push(texts[n]);
    return out.texts.indexOf(texts[n]);
  });
  // A line for each text and each version, to read in a diff.
  fs.writeFileSync(CODES, `{\n "texts": [\n${out.texts.map((t) => '  ' + JSON.stringify(t)).join(',\n')}\n ],\n "versions": {\n${Object.entries(out.versions)
    .map(([dir, ids]) => `  ${JSON.stringify(dir)}: ${JSON.stringify(ids)}`).join(',\n')}\n }\n}\n`);
}

function readMap(file) {
  const mpq = openMpq(file);
  try {
    const strings = parseStrings(mpq.get('war3map.wts')), slk = mpq.get('Units\\AbilityData.slk');
    return { objects: parseObjects(mpq.get('war3map.w3a'), true, strings), units: parseObjects(mpq.get('war3map.w3u'), false, strings), table: slk ? slkTable(slk.toString('utf8')) : {} };
  } finally {
    mpq.close();
  }
}
// The object data the map's compiler wrote out, kept with a release's commit: in _build/cache
// since 1.57, whose older copy beside it is no longer renewed.
function readCommit(repo, commit) {
  const git = (...a) => execFileSync('git', ['-C', repo, ...a], { encoding: 'utf8', maxBuffer: 1 << 28 });
  const files = git('ls-tree', '-r', '--name-only', commit, '--', '_build').split('\n').filter((f) => /objectEditingOutput\/WurstExportedObjects_w3a\.wurst\.txt$/.test(f));
  const objects = {};
  for (const block of git('show', `${commit}:${files.find((f) => f.includes('/cache/')) ?? files[0]}`).split('createObjectDefinition("w3a", ').slice(1)) {
    const [, id, base] = /^'(.{4})', '(.{4})'\)/.exec(block), o = objects[id] = { id, base: base === id ? null : base, mods: {}, data: {} };
    for (const [, field, level, column, v] of block.matchAll(/\.\.setLvlData(?:Int|Real|Unreal)\("(\w{4})", (\d+), (\d+), (-?[\d.]+)\)/g))
      (+column ? o.data['ABCDEFGHI'[column - 1]] ||= [] : o.mods[field] ||= [])[Math.max(+level, 1) - 1] = +v;
  }
  return { objects, units: {}, table: {} };
}
// The game's own tables, as a custom map gets them: the balance set of custom games over the common one.
export function readGame(dir) {
  const casc = openCasc(dir), table = (name) => ['war3.w3mod:', 'war3.w3mod:_balance/custom_v1.w3mod:'].map((p) => casc.get(`${p}units/${name}.slk`)).filter(Boolean).map((b) => slkTable(b.toString('utf8')));
  const over = (list) => list.reduce((a, t) => { for (const [id, r] of Object.entries(t)) a[id] = { ...a[id], ...r }; return a; }, {});
  return { ability: over(table('abilitydata')), unit: over([...table('unitbalance'), ...table('unitweapons')]) };
}
export const openVersion = (source, game, mapDir, repo) => abilitiesOf(source.commit ? readCommit(repo, source.commit) : readMap(path.join(mapDir, source)), game);

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2), dry = args.includes('--dry') && args.splice(args.indexOf('--dry'), 1).length > 0;
  const at = args.indexOf('--only'), only = at < 0 ? null : args.splice(at, 3).slice(1);
  const [mapDir, gameDir, repo] = args;
  if (!mapDir || !gameDir) throw new Error('usage: node tools/kb-text-numbers.mjs <map dir> <Warcraft III dir> [<map repository>] [--dry] [--only <version folder> <map file>]');
  const game = readGame(gameDir), codes = kept();
  for (const [dir, source] of only ? [only] : VERSIONS) {
    if (source.commit && !repo) { console.log(`${dir}: its map is not kept, and no map repository is given`); continue; }
    const map = openVersion(source, game, mapDir, repo), byId = {}, unknown = new Set();
    let places = 0;
    for (const f of fs.readdirSync(path.join(root, dir)).filter((f) => f.endsWith('.json'))) {
      const file = path.join(root, dir, f), pack = JSON.parse(fs.readFileSync(file, 'utf8'));
      if (!pack.data) continue;
      const before = JSON.stringify(pack);
      for (const o of nodes(withCodes(dir, pack, codes))) {
        if (!proper(map, o).description.match(CODE)) continue;
        let n = codes.texts.indexOf(o.description);
        if (n < 0) n = codes.texts.push(o.description) - 1;
        (byId[o.id] ||= []).includes(n) || byId[o.id].push(n);
        o.description = withNumbers(map, MOVED[dir]?.[o.id] ?? o.id, o.description), places++;
        for (const [code] of o.description.matchAll(CODE)) unknown.add(`${o.id} ${code}`);
      }
      const after = JSON.stringify(pack);
      if (!dry && after !== before) fs.writeFileSync(file, after);
    }
    if (places) codes.versions[dir] = byId; else delete codes.versions[dir];
    console.log(`${dir}: ${places} texts with their numbers${unknown.size ? `; without one: ${[...unknown].join(', ')}` : ''}`);
  }
  if (!dry) keep(codes);
}
