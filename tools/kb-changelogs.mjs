// Changelogs between neighbouring versions the wiki does not compare (through the
// 1.58 versions tools/kb-map-versions.mjs builds), in the wiki's changelog layout:
//   public/assets/kb-v1/changelog/<from>-<to>.json and img/<from>-<to>.webp
// (a space in a version is "_" in the name). Only what changed is listed: text
// compared without markup, the stats the changelog page shows, the icon; a
// description marks its removed and added words.
// Usage: node tools/kb-changelogs.mjs
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { addChangelogs } from './kb-versions-list.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHAIN = ['1.57f', '1.58', '1.58a', '1.58b fix2', '1.58c fix8', '1.58d fix7', '1.59'];
// Versions the wiki parsed itself, the others tools/kb-map-versions.mjs built.
const WIKI = new Set(['1.57f', '1.59']);
const STATS = ['hp', 'atk', 'def', 'cost', 'bounty'];
const SIZE = 64, GAP = 2;
// The current version lives in web/kb, the earlier ones under their names.
const current = JSON.parse(await fs.readFile(path.join(root, 'web/kb/versions.json'), 'utf8')).current;
const dirOf = (v) => v === current ? path.join(root, 'web/kb') : path.join(root, 'public/assets/kb-v1', v.replace(/ /g, '-'));
const P = (s) => String(s ?? '').replace(/<[^>]+>/g, '').replace(/\|[cC][0-9a-fA-F]{8}|\|[rR]/g, '').replace(/\s+/g, ' ').trim();
const same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);

// Word-level diff of two descriptions: tags stay as they are, removed and added
// runs of words are wrapped in <span class="diff removed|added">.
function marked(a, b) {
  const tok = (s) => String(s ?? '').match(/<[^>]+>|[^<\s]+|\s+/g) || [];
  const x = tok(a), y = tok(b), n = x.length, m = y.length;
  const L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = x[i] === y[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const before = [], after = [];
  let i = 0, j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && x[i] === y[j]) before.push([x[i++], 0]), after.push([y[j++], 0]);
    else if (j < m && (i >= n || L[i][j + 1] >= L[i + 1][j])) after.push([y[j++], 1]);
    else before.push([x[i++], 1]);
  }
  const join = (list, cls) => {
    let out = '', open = false;
    for (const [t, ch] of list) {
      const word = ch && !t.startsWith('<') && t.trim();
      if (word && !open) out += `<span class="diff ${cls}">`, open = true;
      if (!word && open && (t.startsWith('<') || !ch)) out += '</span>', open = false;
      out += t;
    }
    return out + (open ? '</span>' : '');
  };
  return [join(before, 'removed'), join(after, 'added')];
}

// Each version's sprites as raw pixels, to tell pictures apart.
async function load(v) {
  const dir = dirOf(v), index = JSON.parse(await fs.readFile(path.join(dir, 'index.json'), 'utf8')), packs = {}, raw = {};
  for (const [code, key] of Object.entries(index.races)) {
    packs[code] = JSON.parse(await fs.readFile(path.join(dir, key + '.json'), 'utf8'));
    const { data, info } = await sharp(await fs.readFile(path.join(dir, 'img', key + '.webp'))).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    raw[key] = { data, w: info.width };
  }
  return { dir, packs, raw };
}
// A picture's fingerprint: its colours averaged over an 8x8 grid. Sprites are
// re-encoded, so the same picture never matches pixel for pixel.
function print({ data, w }, [x0, y0, rw, rh]) {
  const out = [];
  for (let gy = 0; gy < 8; gy++) for (let gx = 0; gx < 8; gx++) {
    const s = [0, 0, 0];
    let n = 0;
    for (let y = y0 + Math.floor(gy * rh / 8); y < y0 + Math.floor((gy + 1) * rh / 8); y++)
      for (let x = x0 + Math.floor(gx * rw / 8); x < x0 + Math.floor((gx + 1) * rw / 8); x++, n++)
        for (let k = 0; k < 3; k++) s[k] += data[(y * w + x) * 4 + k];
    out.push(...s.map((v) => v / (n || 1)));
  }
  return out;
}
const alike = (a, b) => a.reduce((d, v, i) => d + Math.abs(v - b[i]), 0) / a.length < 10;

// One changelog, public/assets/kb-v1/changelog/<from>-<to>.json; its name. `edge`:
// one side is the wiki's own parse, whose names and keys differ from a map's.
export async function buildChangelog(from, to, edge = WIKI.has(from) || WIKI.has(to)) {
  const A = await load(from), B = await load(to);
  const name = `${from}-${to}`.replace(/ /g, '_');
  const icons = [], changes = {};
  // An icon of one side, cut from its version's sprite; the same picture is one icon.
  const iconOf = (side, pack, id) => {
    const key = pack.icons[id] ? id : pack.icons[id + '-1'] ? id + '-1' : null;
    if (!key) return undefined;
    const rect = pack.icons[key], fp = print(side.raw[pack.key], rect);
    let hit = icons.find((v) => alike(v.fp, fp));
    if (!hit) icons.push(hit = { src: path.join(side.dir, 'img', pack.key + '.webp'), rect, fp, id: 'i' + icons.length });
    return hit.id;
  };
  const head = (o, side, pack) => ({ id: o.id, name: o.name, type: o.type, ...(o.hotkey ? { hotkey: o.hotkey } : {}), iconId: iconOf(side, pack, o.id) });
  const full = (o, side, pack) => o && { ...head(o, side, pack), ...(o.description ? { description: o.description } : {}), ...Object.fromEntries(STATS.filter((k) => o[k] != null).map((k) => [k, o[k]])) };
  // One object in both versions: only the fields that changed, or nothing.
  const change = (a, b, pa, pb) => {
    if (!a || !b) return a || b ? ['change', full(a, A, pa), full(b, B, pb)] : null;
    // A build renumbers generated objects: under the same name it is the same object.
    if (a.id !== b.id && P(a.name) !== P(b.name)) return ['replace', full(a, A, pa), full(b, B, pb)];
    const x = head(a, A, pa), y = head(b, B, pb);
    let changed = false;
    // Against a wiki version, names and keys differ between the two parsers: they
    // count only between versions built from the maps.
    if (!edge && (P(a.name) !== P(b.name) || P(a.hotkey) !== P(b.hotkey))) changed = true;
    if (P(a.description) !== P(b.description)) [x.description, y.description] = marked(a.description, b.description), changed = true;
    // Level costs are left out: the wiki counts an upgrade's levels its own way.
    for (const k of STATS) if (!same(a[k], b[k]) && a[k] != null && b[k] != null && !Array.isArray(a[k]) && !Array.isArray(b[k]))
      x[k] = a[k], y[k] = b[k], changed = true;
    // A new picture alone is a change too.
    if (x.iconId && y.iconId && x.iconId !== y.iconId) changed = true;
    return changed ? ['change', x, y] : null;
  };
  const lists = (a = [], b = [], pa, pb) => {
    // An object listed twice (one upgrade in two slots) pairs with its second listing.
    // Pairs by name first: a build renumbers generated ids, so one id can hold another
    // object in the next version, and pairing by it shows the icons as swapped.
    const out = [], used = new Set();
    const gone = [];
    a.forEach((o) => {
      let j = b.findIndex((x, k) => P(x.name) === P(o.name) && !used.has(k));
      if (j < 0) j = b.findIndex((x, k) => x.id === o.id && !used.has(k) && !a.some((y) => P(y.name) === P(x.name)));
      if (j >= 0) { used.add(j); const ch = change(o, b[j], pa, pb); ch && out.push(ch); } else gone.push(o);
    });
    // Left over: the same name under a new id first, then what replaced what in order.
    let fresh = b.filter((o, k) => !used.has(k));
    gone.splice(0, gone.length, ...gone.filter((o) => {
      const m = fresh.find((f) => P(f.name) === P(o.name));
      if (!m) return true;
      fresh = fresh.filter((f) => f !== m);
      out.push(change(o, m, pa, pb));
      return false;
    }));
    for (let i = 0; i < Math.max(gone.length, fresh.length); i++) out.push(change(gone[i], fresh[i], pa, pb));
    return out.filter(Boolean);
  };
  // Magic is one upgrade per level: compared level by level.
  const levels = (a = [], b = [], pa, pb) => Array.from({ length: Math.max(a.length, b.length) }, (_, i) => change(a[i], b[i], pa, pb)).filter(Boolean);
  for (const [code, pb] of Object.entries(B.packs)) {
    const pa = A.packs[code];
    if (!pa) continue;
    const a = pa.data, b = pb.data, r = { name: b.name || a.name };
    if (P(a.description) !== P(b.description)) r.description = ['change', ...marked(a.description, b.description)];
    const put = (k, v) => { if (v && (Array.isArray(v) ? v.length : Object.keys(v).length)) r[k] = v; };
    put('auras', lists(a.auras, b.auras, pa, pb));
    put('magic', levels(a.magic, b.magic, pa, pb));
    put('upgrades', lists(Object.values(a.baseUpgrades || {}), Object.values(b.baseUpgrades || {}), pa, pb));
    for (const k of ['t1spell', 't2spell']) { const ch = change(a[k], b[k], pa, pb); ch && (r[k] = ch); }
    put('towerUpgrades', lists(a.towerUpgrades, b.towerUpgrades, pa, pb));
    put('bonuses', lists(a.bonuses, b.bonuses, pa, pb));
    const units = {};
    for (const role of Object.keys({ ...a.units, ...b.units })) { const ch = change(a.units?.[role], b.units?.[role], pa, pb); ch && (units[role] = ch); }
    put('units', units);
    put('heroes', lists(a.heroes, b.heroes, pa, pb));
    changes[pb.key] = r;
  }
  // The sprite: every icon a change shows, once.
  const shown = new Set([...JSON.stringify(changes).matchAll(/"iconId":"(i\d+)"/g)].map((m) => m[1]));
  const used = icons.filter((v) => shown.has(v.id)), per = Math.ceil(Math.sqrt(used.length)) || 1, rects = {}, layers = [];
  for (const [n, v] of used.entries()) {
    const at = [(n % per) * (SIZE + GAP), Math.floor(n / per) * (SIZE + GAP)], [x, y, w, h] = v.rect;
    layers.push({ input: await sharp(await fs.readFile(v.src)).extract({ left: x, top: y, width: w, height: h }).resize(SIZE, SIZE).toBuffer(), left: at[0], top: at[1] });
    rects[v.id] = [...at, SIZE, SIZE];
  }
  const w = Math.max(1, Math.min(per, used.length) * (SIZE + GAP) - GAP), h = Math.max(1, Math.ceil(used.length / per) * (SIZE + GAP) - GAP);
  const webp = await sharp({ create: { width: w, height: h, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(layers).webp({ quality: 82 }).toBuffer();
  await fs.writeFile(path.join(root, 'public/assets/kb-v1/changelog/img', name + '.webp'), webp);
  await fs.writeFile(path.join(root, 'public/assets/kb-v1/changelog', name + '.json'), JSON.stringify({ from, to, type: 'oz', changes, sprite: { w, h }, icons: rects }));
  const count = Object.values(changes).reduce((s, r) => s + Object.entries(r).filter(([k]) => k !== 'name').reduce((t, [, v]) => t + (Array.isArray(v) ? (typeof v[0] === 'string' ? 1 : v.length) : Object.keys(v).length), 0), 0);
  console.log(`${name}: ${count} changes, ${used.length} icons`);
  return { name, count };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (let c = 0; c + 1 < CHAIN.length; c++) await buildChangelog(CHAIN[c], CHAIN[c + 1]);
  await addChangelogs(CHAIN.slice(1).map((to, i) => `${CHAIN[i]}-${to}`.replace(/ /g, '_')));
}
