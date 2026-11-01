// Splits a knowledge-base package (data parsed from the map, as published by the
// Survival Chaos wiki) into the static files the site loads on demand:
//   web/kb/<key>.json      race, artifacts, ultimates, misc and races data with icon rectangles
//   web/kb/img/<key>.webp  the icon sprite for each of them
// Usage: node tools/kb-import.mjs <package.json>
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { addBaseAttack } from './kb-hero-attack.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'web/kb');

// Width and height of a WebP image from its RIFF header (VP8, VP8L or VP8X).
export function webpSize(buf) {
  if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') throw new Error('not a webp image');
  const kind = buf.toString('ascii', 12, 16);
  if (kind === 'VP8X') return { w: 1 + buf.readUIntLE(24, 3), h: 1 + buf.readUIntLE(27, 3) };
  if (kind === 'VP8L') {
    const b = buf.readUInt32LE(21);
    return { w: 1 + (b & 0x3fff), h: 1 + ((b >> 14) & 0x3fff) };
  }
  if (kind === 'VP8 ') return { w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff };
  throw new Error('unknown webp chunk ' + kind);
}

const KEY = /^[a-z_]{2,20}$/;

export async function importKnowledgeBase(file) {
  const pack = JSON.parse(await fs.readFile(file, 'utf8'));
  if (!pack.data || !pack.images || !pack.version) throw new Error('not a knowledge-base package');
  await fs.mkdir(path.join(out, 'img'), { recursive: true });
  const races = {}, heroes = Object.values(pack.data).flatMap((d) => d?.heroes || []);
  addBaseAttack(heroes);
  for (const [key, data] of Object.entries(pack.data)) {
    if (!KEY.test(key)) throw new Error('bad key ' + key);
    const uri = pack.images[key] || '';
    const m = /^data:image\/webp;base64,(.+)$/.exec(uri);
    if (!m) throw new Error('missing sprite for ' + key);
    const img = Buffer.from(m[1], 'base64');
    const sprite = webpSize(img);
    await fs.writeFile(path.join(out, 'img', key + '.webp'), img);
    await fs.writeFile(path.join(out, key + '.json'), JSON.stringify({ key, version: pack.version, sprite, icons: pack.icons[key] || {}, data }));
    if (data && data.key === key && data.id) races[data.id] = key;
  }
  await fs.writeFile(path.join(out, 'index.json'), JSON.stringify({ version: pack.version, races }, null, 1) + '\n');
  return { version: pack.version, files: Object.keys(pack.data).length, races: Object.keys(races).length };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (!process.argv[2]) throw new Error('usage: node tools/kb-import.mjs <package.json>');
  console.log(JSON.stringify(await importKnowledgeBase(process.argv[2])));
}
