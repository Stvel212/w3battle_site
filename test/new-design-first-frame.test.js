import test from 'node:test';
import assert from 'node:assert/strict';
import { palette, read, styles } from './new-design-theme-helpers.js';

// The new design shows its ground and its header before its code is here (the end of the header's rules in design.css).
// What the code will put in their place later has to look the same, or the header is seen to change.
const SHEET = 'web/new-design/design.css', LOADING = 'html.d2.new-design-loading';
const rules = async path => [...(await styles(path)).matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, selector, body]) => [selector.trim(), body]);
const body = async (path, selector) => (await rules(path)).filter(([one]) => one === selector).map(([, text]) => text).join(';') || assert.fail(selector);

test('the header of the first frame has the palette\'s colours, as they are before anything is chosen', async () => {
  const dark = await palette({ theme: 'dark' }), given = Object.fromEntries([...(await body(SHEET, LOADING)).matchAll(/(--[\w-]+):([^;]+);/g)].map(([, name, value]) => [name, value.trim()]));
  for (const name of ['--fg', '--muted', '--bg', '--rail', '--line', '--preview-bg', '--preview-accent']) assert.equal(given[name], dark[name], name);
  assert.deepEqual(Object.keys(given).filter(name => given[name] !== dark[name]), []);
  // Before the sheet is here the window is of the same colour.
  assert.match(await body('web/styles/style-design-switch.css', 'html.new-design-loading'), new RegExp(`background:var\\(--preview-bg,${dark['--preview-bg']}\\)`));
});

test('a choice in the palette is kept with its colours, for the next page\'s first frame', async () => {
  const stored = {}, given = await palette({ theme: 'light', accent: '#3b82f6', tone: 100, depth: 100 }, stored), kept = JSON.parse(stored['w3battle:palette:v1']);
  assert.ok(Object.keys(given).length > 15);
  assert.deepEqual(kept.look, given);
  assert.deepEqual([kept.theme, kept.accent, kept.tone], ['light', '#3b82f6', 100], 'and is still the choice');
  // What is kept is read as before, and written again only when it has changed.
  const again = {};
  assert.deepEqual(await palette(kept, again), given);
  assert.deepEqual(again, {});
  // Who has chosen nothing is not given a choice.
  const nothing = {};
  await palette(null, nothing);
  assert.deepEqual(nothing, {});
});

test('the logo of the first frame is the logo that the code draws', async () => {
  const drawn = (await read('web/new-design/design.js')).match(/logo='(<svg[^']+)'/)[1], sheet = decodeURIComponent(await body(SHEET, LOADING + ' .top .brand b::after'));
  const [shield, line] = [...drawn.matchAll(/<path d="([^"]+)"/g)].map(([, path]) => path);
  assert.equal(sheet.split(`<path d='${shield}'/>`).length, 3, 'the shield, cut out with the prefix and without it');
  assert.ok(sheet.includes(`d='${line}'`), 'the line inside it');
  assert.deepEqual([...new Set([...sheet.matchAll(/viewBox='([^']+)'/g)].map(([, box]) => box))], [drawn.match(/viewBox="([^"]+)"/)[1]]);
  const written = text => Object.fromEntries([...text.match(/<text ([^>]+)>W3<\/text>/)[1].matchAll(/([\w-]+)=["']([^"']+)["']/g)].map(([, name, value]) => [name, value]));
  assert.deepEqual(written(sheet), written(drawn), 'the letters');
  const size = text => [text.match(/(?:^|[;\s])width:(\d+px)/)[1], text.match(/(?:^|[;\s])height:(\d+px)/)[1]];
  assert.deepEqual(size(sheet), size(await body(SHEET, '.preview-monogram')));
});

test('until its code is here the new design shows nothing but its ground and what is ready of its header', async () => {
  assert.match(await body(SHEET, LOADING + ' body'), /visibility:visible/);
  const hidden = (await rules(SHEET)).find(([selector, text]) => selector.startsWith(LOADING + ' body > :not(.top)') && /visibility:hidden/.test(text));
  assert.equal(hidden[0], `${LOADING} body > :not(.top),${LOADING} .top :is(#lang,#nav,.tools)`);
  // Everything the page itself carries in its header is either hidden or meant to be seen: the name, and on a phone the search.
  const header = (await read('web/index.html')).match(/<header class="top">[\s\S]*?<\/header>/)[0], parts = [...header.matchAll(/<(?:a|button|nav|div)\b[^>]*>/g)].map(([tag]) => (tag.match(/\bid="([^"]+)"/) || tag.match(/\bclass="([^"]+)"/))[1]);
  assert.deepEqual(parts, ['wrap', 'brandrow', 'brand', 'lang', 'd2search', 'nav', 'tools', 'login', 'userchip']);
  // The bar at the top is drawn by the rule of the bar that will stand there.
  assert.ok((await rules(SHEET)).some(([selector, text]) => selector === `${LOADING} .top::after,html.d2.rail-preview .preview-topbar` && /position:fixed; left:112px; top:0; right:0;/.test(text) && /height:76px/.test(text)));
});
