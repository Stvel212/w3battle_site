import test from 'node:test';
import assert from 'node:assert/strict';
import { accents, contrast, mix, palette, styles } from './new-design-theme-helpers.js';

// The light theme of the new design: a light page under a dark header. That every light rule stands in light.css with
// its whole prefix, and that its named colours are readable, is held by test/web-client-build.test.js.
const LIGHT = 'html.d2.new-design[data-design-theme=light]', APPEARANCE = 'web/styles/style-appearance.css', SHEET = 'web/new-design/light.css';
const declared = async (path, selector) => {
  const body = (await styles(path)).split('\n').map(line => line.trim()).find(line => line.startsWith(selector + ' {'));
  assert.ok(body, selector);
  return Object.fromEntries(body.slice(body.indexOf('{') + 1, body.lastIndexOf('}')).split(';').filter(part => part.includes(':')).map(part => [part.slice(0, part.indexOf(':')).trim(), part.slice(part.indexOf(':') + 1).trim()]));
};

test('the accent is read on the light page and in the dark header, whatever is chosen in the palette', async () => {
  const all = await accents();
  assert.ok(all.length >= 12);
  for (const accent of all) for (const brightness of [65, 100, 125]) for (const tone of [0, 100]) for (const depth of [0, 100]) for (const cards of [0, 100]) {
    const colors = await palette({ theme: 'light', accent, brightness, tone, depth, cards }), said = JSON.stringify({ accent, brightness, tone, depth, cards });
    for (const ground of [colors['--preview-bg'], colors['--preview-card']]) for (const name of ['--fg', '--muted', '--preview-accent']) assert.ok(contrast(colors[name], ground) >= 4.5, `${name} on ${ground}: ${said}`);
    // A pressed tab is written in the accent on a tenth of the accent.
    assert.ok(contrast(colors['--preview-accent'], mix(colors['--preview-card'], colors['--preview-accent'], .1)) >= 4.5, 'the accent on its tint: ' + said);
    assert.ok(contrast(colors['--preview-accent-vivid'], '#19191f') >= 4.5, 'the accent in the header: ' + said);
  }
});

test('the header stays dark in the light theme, and nothing in it is left with a colour of the light page', async () => {
  const header = await declared(SHEET, LIGHT + ' .top'), dark = await palette({ theme: 'dark' }), light = await palette({ theme: 'light' });
  const names = [...Object.keys(await declared(APPEARANCE, LIGHT)).filter(name => name.startsWith('--')), ...Object.keys(light)].filter(name => !['--r', '--preview-radius', '--preview-accent-vivid'].includes(name));
  assert.ok(names.includes('--fg') && names.includes('--gold') && names.includes('--ember'));
  for (const name of names) assert.ok(header[name], name + ' is given to the header too');
  // The same surfaces and inks as the dark theme has before anything is chosen in the palette.
  for (const [name, color] of Object.entries(dark)) if (/^#[0-9a-f]{6}$/.test(header[name] || '')) assert.equal(header[name], color, name);
  for (const name of ['--fg', '--muted']) for (const ground of [header['--rail'], header['--preview-card'], header['--surface-2']]) assert.ok(contrast(header[name], ground) >= 4.5, `${name} on ${ground}`);
});

test('every colour written out for a word of the light page is read on it', async () => {
  const ground = (await palette({ theme: 'light' }))['--preview-bg'], full = color => color.length === 4 ? '#' + [...color.slice(1)].map(c => c + c).join('') : color;
  const rules = [...(await styles(SHEET)).matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, selector, body]) => [selector.trim(), body]).filter(([selector]) => selector.startsWith(LIGHT) && !selector.startsWith(LIGHT + ' .top'));
  // White is for words on a painted ground; the badge of a confirmed account is an icon, 3:1 is enough for it.
  const words = rules.flatMap(([selector, body]) => [...body.matchAll(/(?:^|[;\s])color:(#[0-9a-f]{3,6})/g)].map(([, color]) => [selector, full(color)])).filter(([selector, color]) => color !== '#ffffff' && !selector.endsWith(' .vb.ok'));
  const names = rules.filter(([selector]) => /\.nfx-\w+$/.test(selector)).flatMap(([selector, body]) => (body.match(/background-image:[^;]*/)?.[0].match(/#[0-9a-f]{6}/g) || []).map(color => [selector, color]));
  assert.ok(words.length > 8 && names.length > 25, words.length + ' words, ' + names.length + ' colours of names');
  for (const [selector, color] of [...words, ...names]) assert.ok(contrast(color, ground) >= 4.5, color + selector.slice(LIGHT.length, 160));
});

test('the window is light from its first frame, in the colour the page will have', async () => {
  const ground = (await palette({ theme: 'light' }))['--preview-bg'];
  assert.equal((await declared('web/styles/style-design-switch.css', 'html.new-design-loading[data-design-theme=light]')).background, `var(--preview-bg,${ground})`);
  assert.equal((await declared(SHEET, LIGHT))['--preview-bg'], ground, 'and with its sheet, before its code');
  assert.equal((await declared(APPEARANCE, LIGHT + ' body')).background, `var(--preview-bg,${ground})`);
});
