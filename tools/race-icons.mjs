// The icons of the races alone: public/assets/races/icons-v1.webp, one row in the order of the catalogue
// (web/games/survival-chaos/races-*.json), for a page that shows no other icons of the game (raceIcon,
// web/modules/00-core-03.js). They are cut out of the sheet of all 1,900 icons (web/img/icons.webp, 1.25 MB) at its own
// size, 48 px: enough for an icon of 24 px on a screen of density 2, and what a denser one has been shown so far.
// Browsers keep everything under /assets/ for a year: changed icons need a new number in the name, here and there. A new
// race, or another icon of one, is told by test/race-icons.test.js.
// Usage: node tools/race-icons.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), catalogue = path.join(root, 'web/games/survival-chaos');
const read = (name) => Object.assign({}, ...fs.readdirSync(catalogue).filter((file) => new RegExp(`^${name}-\\d+\\.json$`).test(file)).sort()
  .map((file) => JSON.parse(fs.readFileSync(path.join(catalogue, file), 'utf8'))));
const codes = read('codes'), races = Object.keys(read('races')), cols = JSON.parse(fs.readFileSync(path.join(catalogue, 'cols-0.json'), 'utf8'));
const all = fs.readFileSync(path.join(root, 'web/img/icons.webp')), size = (await sharp(all).metadata()).width / cols;
const cells = await Promise.all(races.map(async (race, at) => ({ left: at * size, top: 0,
  input: await sharp(all).extract({ left: codes[race].i % cols * size, top: Math.floor(codes[race].i / cols) * size, width: size, height: size }).png().toBuffer() })));
const folder = path.join(root, 'public/assets/races');
fs.mkdirSync(folder, { recursive: true });
const { width, height, size: weight } = await sharp({ create: { width: races.length * size, height: size, channels: 3, background: '#000' } }).composite(cells)
  .webp({ quality: 90, smartSubsample: true, effort: 6 }).toFile(path.join(folder, 'icons-v1.webp'));
console.log(`icons-v1.webp: ${races.length} races, ${width}x${height}, ${(weight / 1000).toFixed(1)} KB`);
