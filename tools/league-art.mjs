// The sheet of the eight league emblems as the pages are sent it: public/assets/league/emblems-v1.webp (leagueBadge,
// web/modules/30-pages-main-00.js). The original, a PNG of 2.6 MB that no page asks for, stays in web/img: any change of
// that folder gives all its pictures new addresses, and every visitor loads them again.
// The largest emblem is 52 px high, on a player's card, and the smallest art of the sheet 341 px: at half the size it still
// has a pixel for every one of a phone of density 3. The half keeps the sheet's proportions, which the shares in
// leagueBadge are counted from.
// Browsers keep everything under /assets/ for a year: a changed picture needs a new number in its name, here and there.
// Usage: node tools/league-art.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), folder = path.join(root, 'public/assets/league');
fs.mkdirSync(folder, { recursive: true });
const { width, height, size } = await sharp(path.join(root, 'web/img/league-emblems.png')).resize({ width: 768 })
  .webp({ quality: 85, alphaQuality: 70, smartSubsample: true, effort: 6 }).toFile(path.join(folder, 'emblems-v1.webp'));
console.log(`emblems-v1.webp: ${width}x${height}, ${Math.round(size / 1000)} KB`);
