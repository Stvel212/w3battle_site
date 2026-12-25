import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
import { client } from './web-client-helpers.js';

// The ladder shows the icons of the races and no others of the game. They have a sheet of their own (tools/race-icons.mjs):
// the one of all the icons, 1.25 MB, would be more than half of what the page weighs.
let sharp = null;
try { sharp = createRequire(import.meta.url)('sharp'); } catch {}
const read = (name) => fs.readFile(new URL('../' + name, import.meta.url));
const place = (html) => { const [, x, y] = html.match(/background-position:-(\d+)px (?:-(\d+)px|0)/), [, width] = html.match(/background-size:(\d+)px/); return { x: +x, y: +(y ?? 0), width: +width }; };

test('a race\'s icon comes from the sheet of the races, one the sheet does not have yet from the sheet of them all', async () => {
  const c = await client(), races = c.run('Object.keys(G.races)'), icon = c.get('raceIcon');
  assert.equal(races.length, 22);
  races.forEach((race, at) => {
    const html = icon(race, 24);
    assert.match(html, /^<span class="ic s24" role="img" aria-label="([^"]+)" title="\1" style="background-image:url\(\/assets\/races\/icons-v1\.webp\);/);
    assert.deepEqual(place(html), { x: at * 24, y: 0, width: 22 * 24 });
    assert.equal(html.match(/title="([^"]+)"/)[1], c.get('icon')(race, 24).match(/title="([^"]+)"/)[1]);
  });
  assert.equal(icon('A000', 24), c.get('icon')('A000', 24));
  const file = await read('public/assets/races/icons-v1.webp');
  assert.ok(file.length < 40000, `${file.length} bytes`);
});

test('the sheet of the races shows what the sheet of all the icons does', { skip: !sharp && 'sharp is not installed' }, async () => {
  const c = await client(), races = c.run('Object.keys(G.races)'), cell = 48;
  const all = await sharp(await read('web/img/icons.webp')).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const own = await sharp(await read('public/assets/races/icons-v1.webp')).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  assert.deepEqual([own.info.width, own.info.height], [races.length * cell, cell]);
  // Every icon where the page looks for it in either sheet, and how far two of them are apart, of 255.
  const pixels = ({ data, info }, { x, y }) => Array.from({ length: cell }, (_, row) => data.subarray(((y + row) * info.width + x) * 3, ((y + row) * info.width + x + cell) * 3));
  const apart = (a, b) => a.reduce((sum, row, y) => sum + row.reduce((s, value, x) => s + Math.abs(value - b[y][x]), 0), 0) / (cell * cell * 3);
  const theirs = races.map(race => pixels(all, place(c.get('icon')(race, cell)))), ours = races.map(race => pixels(own, place(c.get('raceIcon')(race, cell))));
  races.forEach((race, i) => races.forEach((other, k) => {
    const difference = apart(ours[i], theirs[k]);
    assert.ok(i === k ? difference < 4 : difference > 12, `${race} against ${other}: ${difference.toFixed(1)}; run tools/race-icons.mjs and give the file a new number`);
  }));
});
