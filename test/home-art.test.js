import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { client } from './web-client-helpers.js';
import { smallDocument } from './small-dom.js';

const read = (name) => fs.readFile(new URL('../' + name, import.meta.url));
// Width and height from the file's head: a PNG, a WebP with transparency (VP8X) or without it (VP8).
const png = (b) => [b.readUInt32BE(16), b.readUInt32BE(20)];
const webp = (b, name) => {
  assert.equal(b.toString('latin1', 0, 4) + b.toString('latin1', 8, 12), 'RIFFWEBP', name + ' is a WebP');
  if (b.toString('latin1', 12, 16) === 'VP8X') return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  assert.equal(b.toString('latin1', 12, 16), 'VP8 ', name);
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
};
// The originals weigh 2.9 and 1.6 MB, and every visitor of the new design was sent both.
const picture = async (url) => {
  const b = await read('public' + url);
  assert.ok(b.length < 160 * 1024, `${url}: ${Math.round(b.length / 1024)} KB`);
  return webp(b, url);
};

test('the landscape behind the new design\'s top: each width is sent the part of it that is shown', async () => {
  const styles = (await read('web/styles/integration.css')).toString(), design = (await read('web/new-design/design.css')).toString();
  const [width, height] = png(await read('public/assets/chaos/chaos-keyart.png'));
  const rules = [...styles.matchAll(/(?:@media\(max-width:(\d+)px\)\{)?html\.d2\.new-design \.d2intro\{--home-art:url\('([^']+)'\)(?:;--home-art-part:calc\((\d+)\/(\d+)\))?\}/g)];
  assert.deepEqual(rules.map((rule) => rule[1]), [undefined, '760', '480'], 'the narrower a window, the later its rule');
  const [wide, tablet, phone] = await Promise.all(rules.map((rule) => picture(rule[2])));
  for (const part of [wide, tablet, phone]) assert.equal(part[1], height, 'cut in width alone: the block shows another band of the height in every language');
  // A computer draws the whole picture 155% as wide as the block, and the file has to reach the block's right border.
  assert.deepEqual(rules[0].slice(3).map(Number), [wide[0], width], 'the share named is the file\'s own');
  assert.ok(design.includes('var(--home-art) left 28%/calc(155% * var(--home-art-part,1)) auto no-repeat'));
  assert.ok(wide[0] / width * 1.55 > 1.01);
  // Under 760 px it is as tall as the block and covers it, however short the text gets.
  assert.match(design, /@media\(max-width:760px\) \{[^@]*\.d2intro \{[^}]*background-size:auto,cover; \}/);
  assert.ok(phone[0] < wide[0] && wide[0] < tablet[0]);
});

test('the archer of the new design\'s top: a file for each density, and none for the classic design', async () => {
  const page = smallDocument('<div id="app"></div>');
  page.documentElement.dataset.designDefault = 'classic';
  const c = await client({ document: page }), top = (modern) => { c.context.window.W3_NEW_DESIGN = modern; return c.run('d2ModernHomeShell()'); };
  assert.doesNotMatch(top(false), /newyear|assets\/(?:home|chaos)/);
  const [img] = top(true).match(/<img class="newyear-hero-character"[^>]*>/), of = (name) => img.match(new RegExp(` ${name}="([^"]*)"`))[1];
  const files = of('srcset').split(',').map((line) => line.trim().split(' ')), [width, height] = png(await read('public/assets/chaos/newyear-archer-v1.png'));
  assert.ok(files.length > 1);
  for (const [url, said] of files) {
    const [w, h] = await picture(url);
    assert.equal(said, w + 'w', url);
    assert.equal(w * height, h * width, url + ' keeps the proportions');
  }
  assert.ok(files.some(([url]) => url === of('src')));
  assert.deepEqual([of('width'), of('height')].map(Number), await picture(of('src')), 'the place kept for it has its proportions');
});
