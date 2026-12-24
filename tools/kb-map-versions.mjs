// Map versions the Survival Chaos wiki never published (1.58 to 1.58d), built from
// the maps themselves in the wiki's layout, like tools/kb-versions.mjs writes them:
//   public/assets/kb-v1/<version>/<key>.json, img/<key>.webp and index.json.
// The races' structure (which objects make up a race) is the wiki's own list for
// 1.58 from screborn's database dump (WikiData, oz_1.58); every object comes from
// the version's map. A field the map leaves at the game's default is taken from a
// wiki version that has the same object, and icons from the wiki sprites by art path.
// Usage: node tools/kb-map-versions.mjs <WikiData.tsv> <map dir>
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { loadMap } from './w3map.mjs';
import { openMpq } from './mpq.mjs';
import { FIELDS, fmt, plain } from './kb-from-map.mjs';
import { decodeBlp } from './blp.mjs';
import { addVersions } from './kb-versions-list.mjs';
import { isPlaceholder, withCodes } from './kb-text-numbers.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// Each version from its last build.
const VERSIONS = [
  ['1.58', 'SurvivalChaosReborn v1.58_w3p.w3x'],
  ['1.58a', '5473_SurvivalChaosReborn v1.58a_w3p.w3x'],
  ['1.58b fix2', 'SurvivalChaosReborn v1.58b_fix2_w3p.w3x'],
  ['1.58c fix8', 'SurvivalChaosReborn v1.58c_fix8_w3p.w3x'],
  ['1.58d fix7', 'SurvivalChaosReborn_v1.58d_fix7_w3p.w3x'],
];
// Wiki versions with the map they were parsed from, to trust a wiki object by id and to cut icons by art path.
export const REFERENCES = [
  ['1.59', 'SurvivalChaosReborn_v1.59.w3x', 'public/assets/kb-v1/1.59'],
  ['1.59a fix5', '5473_SurvivalChaosReborn_v1.59a_fix5.w3x', 'web/kb'],
  ['1.57f', 'SurvivalChaosReborn v1.57h.w3x', 'public/assets/kb-v1/1.57f'],
];
const KEYS = ['Q', 'W', 'E', 'R', 'A', 'S', 'D', 'F', 'Z', 'X', 'C', 'V'];
const SIZE = 64, GAP = 2;

const P = (s) => plain(String(s ?? '').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
const list = (s) => typeof s === 'string' && s ? s.split(',').map((x) => x.trim()).filter(Boolean) : [];
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const KIND = { unit: 'unit', hero: 'unit', bonus: 'unit', spell: 'ability', aura: 'ability', upgrade: 'upgrade' };
// A research's time per level the map leaves at the game's own (no gtim): the stock value of its base
// upgrade in the balance set custom games use (_balance/custom_v1: bal_upgradedata.slk, in the map
// repo's tools/slkpack/base/objects), not the classic table.
const STOCK_GTIM = { Rune: 15, Redc: 15, Rnsw: 15, Rowt: 15, Rhpt: 15, Rowd: 15, Ruba: 15 };
const ART = { unit:(m) => m.uico, ability: (m, i) => [].concat(m.aart ?? [])[0], upgrade: (m, i) => Array.isArray(m.gar1) ? m.gar1[i] ?? m.gar1[0] : m.gar1 };

// Is a wiki node the map's object? Its name or tooltip text agrees, or the map's text is a
// placeholder, which the node shows with its proper text.
function identical(kind, o, n) {
  const m = o.mods;
  if (kind === 'unit') return m.unam == null || P(m.unam) === P(n.name) || P(m.utip) === P(n.name) || P(m.utub) === P(n.description);
  const d = [].concat(m.aub1 ?? m.gub1 ?? []).map(P), t = [].concat(m.atp1 ?? m.gtp1 ?? []).map(P), a = P(m.anam ?? m.gnam);
  return !(m.aub1 ?? m.gub1 ?? m.atp1 ?? m.gtp1 ?? m.anam ?? m.gnam) || d.includes(P(n.description)) || t.includes(P(n.name)) || a === P(n.name) || d.some((s) => isPlaceholder(n.id, s));
}

// Wiki nodes by id from each reference, kept only where the reference map has the same object.
// Their texts are read as they were parsed, with the codes of the numbers: a new version that
// leaves a text at the game's own has its own numbers in it.
export async function loadRefs(mapDir) {
const refs = [];
for (const [label, file, dir] of REFERENCES) {
  const map = loadMap(path.join(mapDir, file)), nodes = {}, all = {}, icons = {}, byId = {};
  for (const f of (await fs.readdir(path.join(root, dir))).filter((f) => f.endsWith('.json') && !['index.json', 'versions.json', 'archive.json'].includes(f))) {
    const pack = JSON.parse(await fs.readFile(path.join(root, dir, f), 'utf8'));
    if (!pack.icons || !pack.sprite) continue;
    withCodes(dir, pack);
    const img = path.join(root, dir, 'img', pack.key + '.webp');
    const walk = (v) => {
      if (Array.isArray(v)) return v.forEach(walk);
      if (!v || typeof v !== 'object') return;
      const kind = KIND[v.type];
      if (v.id && kind) {
        // An object the reference map leaves alone is the game's own, as the wiki shows it.
        const o = map[kind][v.id] ?? { base: null, mods: {} };
        all[kind + ':' + v.id] ||= v;
        if (identical(kind, o, v)) {
          nodes[kind + ':' + v.id] ||= v;
          // The node's icon is the picture of the reference map's art for it.
          for (const [key, rect] of Object.entries(pack.icons)) if (key === v.id || key.startsWith(v.id + '-')) {
            const lvl = key.includes('-') ? +key.split('-').pop() - 1 : 0, art = ART[kind](o.mods, lvl);
            if (art) icons[art.toLowerCase()] ||= [img, rect];
            byId[kind + ':' + key] ||= [img, rect];
          }
        }
      }
      for (const k in v) walk(v[k]);
    };
    walk(pack.data);
  }
  refs.push({ label, map, nodes, all, icons, byId });
  console.log(`reference ${label}: ${Object.keys(nodes).length} objects, ${Object.keys(icons).length} icons`);
}
return refs;
}
const misc = (map) => {
  const out = {};
  for (const m of (map || '').matchAll(/^(\w+)=([-\d.]+)/gm)) out[m[1]] = +m[2];
  return out;
};

// One version from its map, into public/assets/kb-v1/<version>: each race made of the
// objects `races` lists (the wiki's structure, or an earlier version's own, see
// tools/kb-new-version.mjs), each object from the map.
export async function buildVersion(version, mapFile, races, refs) {
  const artIcons = Object.assign({}, ...refs.map((r) => r.icons).reverse());
  const T = loadMap(mapFile);
  // Since 1.59b a race is picked with a unit, not an ability: its tooltip ("The Horde -
  // Vulpera [A]") and text are on the unit. By the race's key, for a race whose ability is gone.
  const pickUnits = {};
  for (const u of Object.values(T.unit)) {
    const m = u.mods ?? {}, tip = /^.+? - (.+?)(?: \[.\])?$/.exec(P(m.utip));
    if (tip && /Units:/.test(m.utub ?? '')) pickUnits[tip[1].replace(/^Admiralty of /i, '').toLowerCase().replace(/[^a-z]+/g, '_')] ??= { atp1: [m.utip], aub1: [m.utub] };
  }
  const mpq = openMpq(mapFile), C = misc(mpq.get('war3mapMisc.txt')?.toString());
  const dir = path.join(root, 'public/assets/kb-v1', version.replace(/ /g, '-'));
  await fs.mkdir(path.join(dir, 'img'), { recursive: true });
  const missing = new Set(), index = {};
  // One field: from the map where it sets every source field; otherwise the
  // default the wiki shows for the same object, when the map did not change it.
  const allRefs = refs, field = (kind, id, f, lvl = 0) => {
    const [src, get] = FIELDS[kind][f], t = T[kind][id]?.mods ?? {};
    const compute = (m) => { try { return get(m, lvl); } catch { return undefined; } };
    if (src.every((s) => s in t)) return compute(t);
    // A build renumbers generated objects: a reference's object under this id counts only
    // when it is the same object (the same name), or a field comes from another unit.
    const NAME = { unit: 'unam', item: 'unam', ability: 'atp1', upgrade: 'gtp1' }[kind];
    const own = T[kind][id], nameOf = (o) => { const v = o?.mods?.[NAME]; return P(Array.isArray(v) ? v[0] : v); };
    const refs = allRefs.filter((r) => { const o = r.map[kind][id]; return !o || !own || !nameOf(own) || !nameOf(o) || nameOf(o) === nameOf(own); });
    for (const r of refs) {
      const n = r.nodes[kind + ':' + id], o = r.map[kind][id];
      if (n && f in n && o && o.base === (T[kind][id]?.base ?? null) && src.every((s) => same(t[s], o.mods[s]))) return n[f];
    }
    if (src.some((s) => s in t)) {
      for (const r of refs) {
        const o = r.map[kind][id];
        if (o && src.every((s) => s in t || s in o.mods)) return compute({ ...o.mods, ...t });
      }
    }
    // The game's default: what a wiki version shows where its map does not set the field either.
    for (const r of refs) {
      const n = r.all[kind + ':' + id], m = r.map[kind][id]?.mods ?? {};
      if (n && f in n && !src.some((s) => s in m)) return n[f];
    }
    for (const r of refs) { const n = r.nodes[kind + ':' + id]; if (n && f in n) return n[f]; }
    return undefined;
  };
  const icons = new Map(), blp = new Map();
  // A picture the map imports itself.
  const imported = (art) => {
    if (!blp.has(art)) { const b = mpq.get(art); blp.set(art, b && b.toString('latin1', 0, 4) === 'BLP1' ? { blp: b } : null); }
    return blp.get(art);
  };
  const iconOf = (key, kind, id, lvl = 0) => {
    const t = T[kind][id]?.mods ?? {}, base = T[kind][id]?.base;
    // A reference map's object of the id is this one only when it is made from the same
    // object: 1.59b's AM9m is a stock Mana Shield, fix5's AM9m another ability with a ring.
    const same = (r) => !T[kind][id] || !r.map[kind][id] || r.map[kind][id].base === base;
    let art = ART[kind](t, lvl);
    if (!art) for (const r of refs.filter(same)) { const o = r.map[kind][id]; if (o && ART[kind](o.mods, lvl)) { art = ART[kind](o.mods, lvl); break; } }
    // The game's default icon: the same object's icon in a wiki sprite. Else it stays
    // missing here, and tools/kb-game-icons.mjs adds the game's own art for its base.
    // A picture the map imports is the one it shows: a wiki sprite's icon of that art path
    // can be another object's (Rogue's Mortar showed a panda).
    const src = art ? imported(art) ?? artIcons[art.toLowerCase()] :refs.filter(same).map((r) => r.byId[kind + ':' + key] ?? r.byId[kind + ':' + id]).find(Boolean);
    if (src) icons.set(key, src);
    else missing.add(art || id);
  };
  const pick = (kind, id, fields, lvl) => {
    const o = {};
    for (const f of fields) { const v = field(kind, id, f, lvl); if (v !== undefined) o[f] = v; }
    return o;
  };
  const spell = (id, type = 'spell', hotkey) => {
    if (!T.ability[id] && !refs.some((r) => r.nodes['ability:' + id])) return null;
    // An item's ability the map gives no name of its own (ULVL, the "Item Damage Bonus" on
    // every barracks) is a hidden counter without a button: no skill to show.
    if (/^AI/.test(T.ability[id]?.base ?? '') && T.ability[id].mods.anam == null) return null;
    const o = { type, id, ...pick('ability', id, ['name', 'hotkey', 'description', 'area', 'range', 'cooldown', 'cost', 'targets']), duration: [], summonUnit: [] };
    if (type === 'spell' && o.name) o.name = P(o.name);
    // Hidden helpers (an upgrade's level counter) have no text to show.
    if (!o.name && !o.description) return null;
    if (hotkey) o.hotkey = hotkey;
    iconOf(id, 'ability', id);
    return o;
  };
  const unit = (id, type = 'unit', hotkey) => {
    const m = T.unit[id]?.mods ?? {};
    const o = { type, id, ...pick('unit', id, ['name', 'hotkey', 'description', 'cost', 'hp', 'hpReg', 'mp', 'mpReg', 'def', 'defType', 'atk', 'atkType', 'atkRange', 'atkSpeed', 'weaponType', 'upgrades', 'bounty']) };
    o.tags = list(m.utyp ?? '');
    const abil = type === 'hero' ? 'uhab' : 'uabi';
    o.skills = list(m[abil] ?? refs.map((r) => r.map.unit[id]?.mods[abil]).find((v) => v != null)).map((a) => spell(a)).filter(Boolean);
    if (type === 'hero') {
      Object.assign(o, pick('unit', id, ['fullName', 'stat', 'agi', 'str', 'int', 'agiLvl', 'strLvl', 'intLvl']));
      o.stat = String(o.stat || 'str').toLowerCase();
      // What the hero card shows at level 1: the attributes' bonuses added.
      if (m.uhpm != null) {
        const [b, d, s] = [m.ua1b, m.ua1d ?? 1, m.ua1s ?? 1].map(Number), prime = o[o.stat] ?? 0;
        o.hp = m.uhpm + o.str * C.StrHitPointBonus;
        o.hpReg = Math.round((m.uhpr + o.str * C.StrRegenBonus) * 1000) / 1000;
        o.mp = m.umpm + o.int * C.IntManaBonus;
        o.mpReg = Math.round((m.umpr + o.int * C.IntRegenBonus) * 1000) / 1000;
        o.def = m.udef + C.AgiDefenseBase;
        if (!isNaN(b)) o.atk = `${b + d + prime * C.StrAttackBonus}-${b + d * s + prime * C.StrAttackBonus}`;
        if (m.ua1c) o.atkSpeed = m.ua1c / (1 + o.agi * C.AgiAttackSpeedBonus), o.atkBase = Math.round(m.ua1c * 100) / 100;
      }
      // A hero keeps the key the wiki gives it; a new one takes its place in the list. An id
      // the map gave another hero (1.59b's Pandaren: HM0g was Brewer, is Hong) is a new one.
      const same = (n) => n && (!n.name || !o.name || P(n.name).toLowerCase() === P(o.name).toLowerCase());
      o.hotkey = refs.map((r) => r.all['unit:' + id]).filter(same).map((n) => n.hotkey).find(Boolean) || hotkey || o.hotkey;
    }
    iconOf(id, 'unit', id);
    return o;
  };
  const upgrade = (id, lvl) => {
    const leveled = lvl != null, m = T.upgrade[id]?.mods ?? {};
    const o = { type: 'upgrade', id, ...pick('upgrade', id, ['hotkey', 'description', 'cost', 'timers'], lvl ?? 0) };
    // Names are stored per level: the first one set.
    const gnam = [].concat(m.gnam ?? []).find(Boolean);
    o.name = leveled ? fmt([].concat(m.gtp1 ?? [])[lvl]) || field('upgrade', id, 'name', lvl) : P(gnam) || P(field('upgrade', id, 'name') ?? id);
    if (leveled) {
      o.cost = [m.gglb + (m.gglm ?? 0) * lvl].filter((v) => !isNaN(v));
      o.timers = [m.gtib + (m.gtim ?? STOCK_GTIM[T.upgrade[id]?.base || id] ?? 0) * lvl].filter((v) => !isNaN(v));
      if (!o.cost.length) delete o.cost; if (!o.timers.length) delete o.timers;
    } else if (m.glvl > 1) o.iconsCount = m.glvl;
    o.spells = [];
    const n = leveled ? 1 : m.glvl || 1;
    if (n > 1) for (let i = 0; i < n; i++) iconOf(`${id}-${i + 1}`, 'upgrade', id, i);
    else iconOf(leveled ? `${id}-${lvl + 1}` : id, 'upgrade', id, lvl ?? 0);
    if (leveled && !icons.has(`${id}-${lvl + 1}`)) iconOf(`${id}-${lvl + 1}`, 'upgrade', id, 0);
    return o;
  };
  for (const r of races) {
    const key = r.key, race = T.ability[r.id]?.mods ?? pickUnits[key] ?? {};
    // Bonuses as the version's picker lists them.
    const bonusIds = list(T.unit[r.bonusPicker]?.mods.uupt) .length ? list(T.unit[r.bonusPicker].mods.uupt) : r.bonuses;
    const related = {};
    for (const [item, bonus] of Object.entries(r.bonusByItemId || {})) if (T.upgrade[item]) (related[bonus] ||= []).push(item);
    const data = {
      // A race without its pick ability keeps the name it had ("Kul Tiras", not the unit's
      // "Admiralty of Kul'Tiras"), and its text when the map has none for it either.
      id: r.id, key, name: (!T.ability[r.id] && r.name) || P([].concat(race.atp1 ?? [])[0]).replace(/^.*-\s*/, '').replace(/\s*\[.*$/, '') || key,
      description: [P([].concat(race.atp1 ?? [])[0]), fmt([].concat(race.aub1 ?? [])[0])].filter(Boolean).join('<br/>') || r.description || '',
      bonusBuildings: [],
      auras: r.auras.map((a, i) => spell(a, 'aura', KEYS[i])).filter(Boolean),
      bonuses: bonusIds.filter((b) => T.unit[b]).map((b) => {
        const m = T.unit[b].mods, name = fmt(m.utip ?? m.unam);
        const hk = /\[\s*(?:<[^>]+>)?([A-Z])(?:<[^>]+>)?\s*\]/.exec(name)?.[1] || m.uhot || '';
        const node = { type: 'bonus', id: b, name, hotkey: hk, description: fmt(m.utub), relatedID: related[b] || [] };
        if (m.ubpx != null && m.ubpy != null) node.pos = [m.ubpx, m.ubpy];
        iconOf(b, 'unit', b);
        return node;
      }),
      towerUpgrades: r.towerUpgrades.map((u) => upgrade(u)),
      t1spell: spell(r.t1spell), t2spell: spell(r.t2spell),
      buildings: { fort: r.buildings.fort.map((u) => unit(u)), tower: unit(r.buildings.tower), barrack: r.buildings.barrack.map((u) => unit(u)) },
      heroes: r.heroes.filter((h) => T.unit[h]).map((h, i) => unit(h, 'hero', KEYS[i])),
      magic: r.magic.map((u, i) => upgrade(u, i)),
      baseUpgrades: Object.fromEntries(Object.entries(r.baseUpgrades).map(([k, u]) => [k, upgrade(u)])),
      units: Object.fromEntries(Object.entries(r.units).map(([k, u]) => [k, unit(u)])),
      bonusPickerId: r.bonusPicker,
    };
    // The sprite: every icon once, in rows of 64 px with a 2 px gap.
    const keys = [...icons.keys()], per = Math.ceil(Math.sqrt(keys.length)) || 1, rects = {}, layers = [], bySrc = new Map();
    for (const k of keys) {
      const src = icons.get(k), id = src.blp ? src : src[0] + '@' + src[1];
      if (!bySrc.has(id)) {
        const n = bySrc.size, at = [(n % per) * (SIZE + GAP), Math.floor(n / per) * (SIZE + GAP)];
        bySrc.set(id, at);
        let input;
        if (src.blp) {
          const { width, height, data } = await decodeBlp(src.blp);
          input = await sharp(data, { raw: { width, height, channels: 4 } }).resize(SIZE, SIZE).png().toBuffer();
        } else {
          const [img, [x, y, w, h]] = src;
          input = await sharp(await fs.readFile(img)).extract({ left: x, top: y, width: w, height: h }).resize(SIZE, SIZE).toBuffer();
        }
        layers.push({ input, left: at[0], top: at[1] });
      }
      rects[k] = [...bySrc.get(id), SIZE, SIZE];
    }
    const cols = Math.min(per, bySrc.size), rowsN = Math.ceil(bySrc.size / per);
    const w = Math.max(1, cols * (SIZE + GAP) - GAP), h = Math.max(1, rowsN * (SIZE + GAP) - GAP);
    const webp = await sharp({ create: { width: w, height: h, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(layers).webp({ quality: 82 }).toBuffer();
    await fs.writeFile(path.join(dir, 'img', key + '.webp'), webp);
    await fs.writeFile(path.join(dir, key + '.json'), JSON.stringify({ key, version, sprite: { w, h }, icons: rects, data }));
    index[r.id] = key;
    icons.clear();
  }
  await fs.writeFile(path.join(dir, 'index.json'), JSON.stringify({ version, races: index }, null, 1) + '\n');
  mpq.close();
  console.log(`${version}: ${Object.keys(index).length} races, ${missing.size} icons without a picture`);
  return { races: Object.keys(index).length, missing: [...missing] };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [wikiTsv, mapDir] = process.argv.slice(2);
  const refs = await loadRefs(mapDir);
  const rows = (await fs.readFile(wikiTsv, 'utf8')).split('\n').map((l) => l.split('\t')).filter((r) => r[0] === 'oz_1.58');
  const names = JSON.parse(await fs.readFile(path.join(root, 'public/assets/kb-v1/1.57f/index.json'), 'utf8')).races;
  const races = rows.filter((r) => r[2]?.includes('"units"')).map((r) => JSON.parse(r[2])).map((r) => ({ ...r, key: names[r.id] || r.key }));
  for (const [version, file] of VERSIONS) await buildVersion(version, path.join(mapDir, file), races, refs);
  await addVersions(VERSIONS.map(([v]) => v));
}
