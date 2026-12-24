// The standard Game Settings picture of a tournament, as the page is sent it: public/assets/tournament/settings-v1.webp
// (tourSettingsPic, web/modules/38-tournaments-03.js). The original, a PNG of 626 KB that no page asks for, stays in web/img:
// any change of that folder gives all its pictures new addresses, and every visitor loads them again.
// The picture keeps its 558 pixels of width: it is drawn up to 360 px wide, so a dense screen uses them all. At quality 85
// its words, the thin red and green ones too, read as they do in the PNG on a phone of density 3.
// Browsers keep everything under /assets/ for a year: a changed picture needs a new number in its name, here and in the
// page's code, and its size there too.
// Usage: node tools/tournament-art.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), folder = path.join(root, 'public/assets/tournament');
fs.mkdirSync(folder, { recursive: true });
const { width, height, size } = await sharp(path.join(root, 'web/img/tournament_settings.png')).removeAlpha()
  .webp({ quality: 85, smartSubsample: true, effort: 6 }).toFile(path.join(folder, 'settings-v1.webp'));
console.log(`settings-v1.webp: ${width}x${height}, ${Math.round(size / 1000)} KB`);
