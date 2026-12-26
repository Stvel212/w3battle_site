// The four numbers at the top of the home page have their places from the first frame (homeFactsHtml(),
// web/modules/30-pages-main-00.js). In the old design a narrow window put them in two rows, three or four by what was in
// them, and in one more when they came; in the new one the last word grew by its unit and took a second line. The tree's
// banner under them is tested in test/community-live-refresh.test.js and test/tree-banner-fit.test.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { client } from './web-client-helpers.js';
import { smallDocument } from './small-dom.js';

const LANGUAGES = ['en', 'ru', 'ko', 'zh', 'de', 'pl', 'uk', 'pt-BR', 'fr', 'sr'];

test('the home page names its four numbers at once, and each has the place of the widest there can be', async () => {
  const site = smallDocument('<div id="app"></div>'), app = site.querySelector('#app');
  site.documentElement.dataset.designDefault = 'classic';
  const c = await client({ document: site });
  const read = () => site.querySelector('#facts').children.map(({ children: [number, word] }) => ({ now: number.textContent, widest: number.getAttribute('data-widest'), word: word.textContent }));
  const write = facts => { c.get('homeFactsWrite')({ visitors: facts, staff: {} }); return read(); }, kept = all => all.map(({ widest, word }) => [widest, word]);
  for (const lang of LANGUAGES) {
    c.run(`lang = '${lang}'`);
    app.innerHTML = c.get('d2HomeShell')();
    const waiting = read(), number = c.get('fmtInt');
    assert.deepEqual(waiting.map(({ now }) => now), ['—', '—', '—', '—'], lang);
    assert.match(waiting[3].word, /^\S.*, \S+$/, `${lang}: the unit of the last one is named without it`);
    // The old design's font for them, Friz Quadrata, has digits of many widths, and the four is the widest.
    assert.ok(waiting.every(({ widest }) => /4/.test(widest) && !/[0-35-9]/.test(widest)), lang);
    const today = write({ patch: '1.59c', players: 3477, games: 13150, average_ms: 2999777 });
    assert.deepEqual(today.map(({ now }) => now), ['1.59c', number(3477), number(13150), '50'], lang);
    assert.deepEqual(kept(today), kept(waiting), lang);
    for (const facts of [{ patch: '2.10d', players: 98765, games: 98765, average_ms: 99 * 6e4 }, { patch: '1.6', players: 0, games: 0, average_ms: null }]) {
      const there = write(facts);
      assert.deepEqual(kept(there), kept(waiting), lang);
      assert.ok(there.every(({ now, widest }) => now.length <= widest.length), `${lang}: ${JSON.stringify(there)}`);
    }
    assert.deepEqual(read().map(({ now }) => now), ['1.6', '0', '0', '—'], `${lang}: no game has a length yet`);
  }
});

test('the widest number holds its place unseen and without a height, and the rows of the four do not depend on them', async () => {
  const css = await fs.readFile(new URL('../web/styles/integration.css', import.meta.url), 'utf8');
  assert.match(css, /\[data-widest\] \{ display: inline-grid; \}\s*\[data-widest\]::after \{ content: attr\(data-widest\); display: block; height: 0; overflow: hidden; visibility: hidden; \}/);
  // One row in a window that has room for it, two by two in a narrower one: never as many in a row as happen to fit.
  const rules = [...css.matchAll(/html\.d2 \.d2hero \.d2intro > \.facts \{ ([^}]*) \}/g)].map(rule => rule[1]).filter(rule => rule.includes('display:'));
  assert.equal(rules.length, 2);
  assert.match(rules[0], /display: flex; flex-wrap: nowrap;/);
  assert.match(css.slice(css.indexOf(rules[0])), /^[^@]*@media \(max-width: 600px\) \{\s*html\.d2 \.d2hero \.d2intro > \.facts \{ display: grid; grid-template-columns: repeat\(2, minmax\(0, 1fr\)\);/);
  assert.doesNotMatch(css, /\.facts \{[^}]*flex-wrap: wrap/);
  // The longest words fit into half of a narrow phone, in the main font and in its stand-in: a line more came with the font.
  assert.match(css, /@media \(max-width: 380px\) \{ html\.d2 \.d2hero \.d2intro > \.facts span \{ letter-spacing: 0; \} \}/);
  assert.match(css, /@media \(max-width: 340px\) \{ html\.d2 \.d2hero \.d2intro > \.facts span \{ font-size: \.82rem; \} \}/);
  // The words under the streamers' list have one line or two there: room for two.
  assert.match(css, /@media \(max-width: 550px\) \{ \.d2hero \.strjoin \{ min-height: 2lh; \} \}/);
});
