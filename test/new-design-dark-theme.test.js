import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { accents, contrast, mix, palette, styles } from './new-design-theme-helpers.js';

// The dark theme of the new design. Its sheets are the classic design's too, which keeps its look: what is faint in them
// is put right at the end of design.css, and the accent by two names the palette's script gives.
test('a word in the accent and a white word on it are read on a dark page, whatever is chosen in the palette', async () => {
  for (const accent of await accents()) for (const brightness of [65, 100, 125]) for (const tone of [0, 100]) for (const depth of [0, 100]) for (const cards of [0, 100]) {
    const colors = await palette({ theme: 'dark', accent, brightness, tone, depth, cards }), said = JSON.stringify({ accent, brightness, tone, depth, cards });
    // The last ground is a chosen tab: the accent on its own tint.
    for (const ground of [colors['--preview-bg'], colors['--preview-card'], colors['--surface-2'], mix(colors['--preview-card'], colors['--preview-accent'], .12)])
      assert.ok(contrast(colors['--accent-ink'], ground) >= 4.5, `--accent-ink on ${ground}: ${said}`);
    assert.ok(contrast('#ffffff', colors['--accent-deep']) >= 4.5, 'white on --accent-deep: ' + said);
  }
  const light = await palette({ theme: 'light' });
  for (const name of ['--accent-ink', '--accent-deep']) assert.equal(light[name], light['--preview-accent'], name + ' is the accent itself on a light page');
});

test('no word is written in the accent itself', async () => {
  // An icon needs 3:1, the logo and the home page's headline are large, and :not(.red) is the classic design's alone.
  const spared = /svg|\.thead-i$|\.fico$|\.mgsi$|\.tlgearb\b|> i$|palette-button\b|\.adminbtn\[aria-current\]$|\.newsbell\.has$|\.drop-lives$|\.brand b span$|\.d2t2$|:not\(\.red\)/;
  const sheets = (await fs.readdir(new URL('../web/styles/', import.meta.url))).filter(name => name.endsWith('.css')).map(name => 'web/styles/' + name), bare = [];
  let inked = 0;
  for (const sheet of [...sheets, 'web/new-design/design.css']) for (const [, selectors, body] of (await styles(sheet)).matchAll(/([^{}]+)\{([^{}]*)\}/g)) for (const [, color] of body.matchAll(/(?:^|[;\s])color:\s*([^;]+)/g)) {
    if (color.startsWith('var(--accent-ink,')) inked++;
    else if (/^var\(--(?:ember|orange|preview-accent|drop-accent|shop-accent)\b/.test(color)) bare.push(...selectors.split(/,(?![^(]*\))/).map(one => one.trim()).filter(one => !spared.test(one)).map(one => `${sheet} ${one}`));
  }
  assert.deepEqual(bare, [], 'a word takes color:var(--accent-ink,var(--ember))');
  assert.ok(inked > 90, inked + ' words in the accent');
});

test('the colours written out for words of the dark page are read on its cards', async () => {
  const { '--preview-card': card, '--surface-2': raised } = await palette({ theme: 'dark' }), sheet = await styles('web/new-design/design.css');
  const body = selector => sheet.split('\n').map(line => line.trim()).findLast(line => line.startsWith(`html.d2.new-design ${selector} {`)) || assert.fail(selector);
  for (const selector of ['.regline.yes', '.nfx-gold']) for (const color of body(selector).match(/#[0-9a-f]{6}/g)) for (const ground of [card, raised]) assert.ok(contrast(color, ground) >= 4.5, `${selector}: ${color} on ${ground}`);
});
