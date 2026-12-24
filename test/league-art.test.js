import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { client } from './web-client-helpers.js';

test('the league emblems are cut from a light sheet of the proportions their places are counted from', async () => {
  // It was a PNG of 2.6 MB, and the ladder sent it to every visitor for emblems 24-52 px high.
  const c = await client(), badge = c.get('leagueBadge'), leagues = c.get('MMR_LEAGUES'), drawn = [];
  for (const [league, , from, to] of leagues) {
    const [, url, width, height, across, down] = badge({ mmr: Number.isFinite(from) ? from : to - 1 }).match(
      /style="(?=[^"]*background-image:url\(([^)]+)\))aspect-ratio:(\d+)\/(\d+);[^"]*background-size:([\d.]+)% ([\d.]+)%/);
    drawn.push([league, url, width * across / (height * down)]);
  }
  assert.equal(drawn.length, 8);
  const url = drawn[0][1], sheet = await fs.readFile(new URL('../public' + url, import.meta.url));
  assert.equal(sheet.toString('latin1', 0, 4) + sheet.toString('latin1', 8, 16), 'RIFFWEBPVP8X', 'a WebP that may be transparent');
  assert.ok(sheet.length < 160 * 1024, `${url}: ${Math.round(sheet.length / 1024)} KB`);
  const proportions = (sheet.readUIntLE(24, 3) + 1) / (sheet.readUIntLE(27, 3) + 1);
  for (const [league, from, drawnAs] of drawn) {
    assert.equal(from, url, league + ': one sheet for all');
    assert.ok(Math.abs(drawnAs - proportions) < .001, `${league}: drawn as ${drawnAs}, the file is ${proportions}`);
  }
});
