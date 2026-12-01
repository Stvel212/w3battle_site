// Icons fixed by hand on the Races pages, kept through the knowledge base's rebuilds.
// A rebuild (kb-new-version, kb-game-icons) can put another picture on an icon, and a merge
// can take a rebuilt sprite over a fixed one; both happened (the Draconid aspects, 2026-12).
// Each fixed picture is a PNG in tools/kb-icon-pins/, listed in tools/kb-icon-pins.json with
// its race, the object's name and its id in each version. The test (web-client-kb) fails when
// a sprite no longer shows a pinned picture; `apply` puts them back.
//
//   node tools/kb-icon-pins.mjs pin <version> <race> <id> [picture]
//       pin the icon as the sprite shows it now (or the picture given, a PNG/WebP/JPG)
//   node tools/kb-icon-pins.mjs apply [version]      put the pinned pictures on the sprites
//   node tools/kb-icon-pins.mjs check [version]      list the pinned icons a sprite lost
//   node tools/kb-icon-pins.mjs carry <from> <to>    pin the same objects (by race and name) in a new version
//   node tools/kb-icon-pins.mjs changed <version> [git ref]
//       the icons whose picture differs from the ref's (HEAD by default), by race and name:
//       what to look at on the Races pages before a deploy
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sharp = createRequire(path.join(root, 'package.json'))('sharp');
const LIST = path.join(root, 'tools/kb-icon-pins.json'), PICS = path.join(root, 'tools/kb-icon-pins');
const dirOf = (v) => path.join(root, 'public/assets/kb-v1', v);
// Mean difference per channel of two pictures at 32x32; WebP's re-encoding stays well below LOST.
export const LOST = 20, CHANGED = 30;

export const readPins = async () => existsSync(LIST) ? JSON.parse(await fs.readFile(LIST, 'utf8')) : [];
const writePins = (pins) => fs.writeFile(LIST, JSON.stringify(pins, null, 2) + '\n');
const readPack = async (v, race) => JSON.parse(await fs.readFile(path.join(dirOf(v), race + '.json'), 'utf8'));
const small = (input) => sharp(input).resize(32, 32, { fit: 'fill' }).removeAlpha().raw().toBuffer();
const mean = (a, b) => a.reduce((s, v, i) => s + Math.abs(v - b[i]), 0) / a.length;
const crop = (sprite, [left, top, width, height]) => sharp(sprite).extract({ left, top, width, height }).png().toBuffer();

// Each object's names by id (an icon key may carry a "-1" suffix).
function namesOf(pack) {
  const out = {};
  const walk = (o) => {
    if (Array.isArray(o)) return o.forEach(walk);
    if (!o || typeof o !== 'object') return;
    if (o.id && o.name) out[o.id] ||= String(o.name).replace(/<[^>]+>/g, '').trim();
    Object.values(o).forEach(walk);
  };
  walk(pack.data);
  return out;
}
const nameOf = (names, key) => names[key] || names[key.replace(/-\d+$/, '')] || '';

// The pinned icons of a version and how far each sprite is from its picture.
export async function checkPins(version) {
  const out = [];
  for (const p of await readPins()) for (const [v, key] of Object.entries(p.ids)) {
    if (version && v !== version) continue;
    const pack = await readPack(v, p.race), rect = pack.icons[key];
    if (!rect) { out.push({ ...p, version: v, key, diff: Infinity, why: 'no icon' }); continue; }
    const sprite = await fs.readFile(path.join(dirOf(v), 'img', pack.key + '.webp'));
    const diff = mean(await small(await crop(sprite, rect)), await small(path.join(PICS, p.file)));
    out.push({ ...p, version: v, key, diff });
  }
  return out;
}

async function pin(version, race, key, picture) {
  const pack = await readPack(version, race), rect = pack.icons[key];
  if (!rect) throw new Error(`${race} ${version} has no icon ${key}`);
  const name = nameOf(namesOf(pack), key), file = `${race}/${name.replace(/[^\w ]+/g, '').replace(/ +/g, '_') || key}.png`;
  const input = picture ? await fs.readFile(picture) : await crop(await fs.readFile(path.join(dirOf(version), 'img', pack.key + '.webp')), rect);
  await fs.mkdir(path.dirname(path.join(PICS, file)), { recursive: true });
  await sharp(input).resize(rect[2], rect[3], { fit: 'fill' }).png().toFile(path.join(PICS, file));
  const pins = await readPins(), had = pins.find((p) => p.race === race && p.name === name);
  had ? Object.assign(had.ids, { [version]: key }, { file }) : pins.push({ race, name, file, ids: { [version]: key } });
  await writePins(pins);
  console.log(`pinned ${race} ${name} (${key}) in ${version}: tools/kb-icon-pins/${file}`);
  if (picture) await apply(version);
}

export async function apply(version) {
  const lost = (await checkPins(version)).filter((c) => c.diff > LOST && c.why !== 'no icon');
  const byPack = Map.groupBy(lost, (c) => c.version + '/' + c.race);
  for (const [, list] of byPack) {
    const { version: v, race } = list[0], pack = await readPack(v, race), img = path.join(dirOf(v), 'img', pack.key + '.webp');
    const layers = await Promise.all(list.map(async (c) => {
      const [left, top, w, h] = pack.icons[c.key];
      return { input: await sharp(path.join(PICS, c.file)).resize(w, h, { fit: 'fill' }).png().toBuffer(), left, top };
    }));
    // Read into memory first: sharp could not write over a file it holds open.
    const webp = await sharp(await fs.readFile(img)).composite(layers).webp({ quality: 85 }).toBuffer();
    await fs.writeFile(img, webp);
    console.log(`${v} ${race}: put back ${list.map((c) => c.name).join(', ')}`);
  }
  lost.length || console.log('pinned icons: all in place');
  return lost.length;
}

// The same objects in a new version, found by race and name.
async function carry(from, to) {
  const pins = await readPins();
  for (const p of pins.filter((p) => p.ids[from] && !p.ids[to])) {
    if (!existsSync(path.join(dirOf(to), p.race + '.json'))) continue;
    const pack = await readPack(to, p.race), names = namesOf(pack), old = p.ids[from];
    const key = [old, ...Object.keys(pack.icons)].find((k) => pack.icons[k] && nameOf(names, k) === p.name);
    key ? (p.ids[to] = key) : console.log(`${to} ${p.race}: no "${p.name}" any more, its pin stays on ${from}`);
  }
  await writePins(pins);
  return apply(to);
}

// The icons that look different from the ref's, matched by race and name (ids move between builds).
export async function changed(version, ref = 'HEAD') {
  const dir = path.relative(root, dirOf(version)).split(path.sep).join('/'), out = [];
  const git = (p) => { try { return execFileSync('git', ['show', `${ref}:${dir}/${p}`], { cwd: root, maxBuffer: 1 << 28 }); } catch { return null; } };
  for (const f of (await fs.readdir(dirOf(version))).filter((f) => f.endsWith('.json') && f !== 'index.json')) {
    const now = JSON.parse(await fs.readFile(path.join(dirOf(version), f), 'utf8')), was = git(f) && JSON.parse(git(f));
    if (!now.icons || !was?.icons) continue;
    const spriteNow = await fs.readFile(path.join(dirOf(version), 'img', now.key + '.webp')), spriteWas = git(`img/${was.key}.webp`);
    if (!spriteWas) continue;
    const nNow = namesOf(now), nWas = namesOf(was), wasBy = new Map();
    for (const k of Object.keys(was.icons)) nameOf(nWas, k) && !wasBy.has(nameOf(nWas, k)) && wasBy.set(nameOf(nWas, k), k);
    for (const [k, rect] of Object.entries(now.icons)) {
      const name = nameOf(nNow, k), old = was.icons[k] && nameOf(nWas, k) === name ? k : wasBy.get(name);
      if (!name || !old) continue;
      const d = mean(await small(await crop(spriteNow, rect)), await small(await crop(spriteWas, was.icons[old])));
      d > CHANGED && out.push({ race: now.key, name, key: k, diff: Math.round(d) });
    }
  }
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [cmd, ...a] = process.argv.slice(2);
  if (cmd === 'pin') await pin(...a);
  else if (cmd === 'apply') await apply(a[0]);
  else if (cmd === 'carry') await carry(a[0], a[1]);
  else if (cmd === 'check') {
    const lost = (await checkPins(a[0])).filter((c) => c.diff > LOST);
    lost.forEach((c) => console.log(`${c.version} ${c.race} ${c.name} (${c.key}): ${c.why || 'another picture'}`));
    console.log(lost.length ? `${lost.length} pinned icons lost: node tools/kb-icon-pins.mjs apply` : 'pinned icons: all in place');
    process.exitCode = lost.length ? 1 : 0;
  } else if (cmd === 'changed') {
    const list = await changed(a[0], a[1]);
    list.forEach((c) => console.log(`  ${c.race} | ${c.name} (${c.key}) | ${c.diff}`));
    console.log(list.length ? `${list.length} icons look different from ${a[1] || 'HEAD'}: check them on the Races pages` : `no icon changed against ${a[1] || 'HEAD'}`);
  } else console.log('usage: pin | apply | check | carry | changed (see the top of tools/kb-icon-pins.mjs)');
}
