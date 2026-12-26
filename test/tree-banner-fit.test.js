import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const css = await fs.readFile(new URL('../web/styles/community.css', import.meta.url), 'utf8');
const numbers = (text, pattern) => (text.match(pattern) ?? assert.fail(`no ${pattern}`)).slice(1).map(Number);
const upTo = (width) => css.match(new RegExp(`@media\\(max-width:${width}px\\)\\{((?:[^{}]*\\{[^{}]*\\})*)\\}`))[1];

// The banner is one line: the tree, the text, the button. The line breaks only when its parts ask for more than it has,
// and a text without a width of its own asks for nothing: the button stayed, and of a 768 px tablet the text got what was
// left, 112 px in Russian and 72 in Ukrainian, with the heading out of its column in six languages.
test('the tree\'s banner under 1000 px: the text takes the line beside the tree and the button goes under it', () => {
  const [tree] = numbers(css, /\.tree-banner-art\{flex:0 0 (\d+)px/), tablet = upTo(1000), phone = upTo(650);
  const [gap] = numbers(tablet, /\.community-tree-banner\{flex-wrap:wrap;gap:(\d+)px\}/), [phoneGap] = numbers(phone, /\.community-tree-banner\{[^}]*gap:(\d+)px\}/);
  const [phoneTree] = numbers(phone, /\.tree-banner-art\{flex-basis:(\d+)px\}/);
  for (const [name, rules, beside, space] of [['tablet', tablet, tree + gap, gap], ['phone', phone, phoneTree + phoneGap, phoneGap]]) {
    const [kept] = numbers(rules, /\.tree-banner-copy\{flex-basis:calc\(100% - (\d+)px\)\}/);
    assert.ok(kept >= beside, `${name}: the tree and the text are in one line, ${kept} px for the ${beside} of the tree`);
    assert.ok(kept - beside < space, `${name}: and there is no room in it for the button`);
  }
  assert.deepEqual(numbers(tablet, /\.tree-join\{margin-left:(\d+)px\}/), [tree + gap], 'the button begins where the text does');
});

// The heading at the edge of a line has another number of lines in the main font than in the one that stands in for it.
test('on a phone the heading of the banner has the size at which both fonts break it alike', () => {
  assert.deepEqual(numbers(upTo(650), /\.community-tree-banner h2\{font-size:([\d.]+)px!important\}/), [20.6]);
  assert.match(css, /\}\.community-tree-banner h2\{[^}]*font:850 clamp\(21px,/, 'the size of the other windows is set as important too');
  assert.ok(css.indexOf('font:850 clamp(21px,') < css.indexOf('font-size:20.6px!important'), 'and before the phones\' one');
});

// With the last names in it as wide as they are, the line took one row or two by the names alone, at nearly every width.
test('the last names have a place of one width and one line in the banner, with nobody in it too', () => {
  const [border, padding] = numbers(css, /\.tree-banner-meta>span:not\(\.tree-last\),\.tree-last>span\{border:(\d+)px [^}]*padding:(\d+)px [^}]*white-space:nowrap\}/);
  assert.match(css, /\.tree-banner-meta\{display:flex;[^}]*flex-wrap:wrap[;}]/);
  assert.deepEqual(numbers(css, /\.tree-last\{flex:1 1 (?:\d+)px;min-width:0;display:flex;min-height:calc\(1lh \+ (\d+)px\)\}/), [2 * (border + padding)], 'as tall as a name');
  assert.match(css, /\.tree-last>span\{overflow:hidden;text-overflow:ellipsis\}/);
});

// "Ornaments" is wider than "ornament" and in Russian no form is the widest in every font: with one of them for a measure the
// parts beside it would move when the number asks for another.
test('the words after the banner\'s numbers and the tree page\'s have a place as wide as the widest of their forms', () => {
  // The forms lie in the attribute a line each (uiForms, web/modules/20-ui-00.js): with the lines kept, the box is as wide as the widest.
  assert.match(css, /\.tree-banner-meta>\[data-widest\]::after,\.tree-header-stats \[data-widest\]::after\{white-space:pre-line\}/);
  assert.match(css, /\.tree-banner-meta b\{[^}]*text-align:right;font-variant-numeric:tabular-nums\}/);
  assert.match(css, /\.tree-banner-meta>:first-child::after\{font-weight:700\}/, 'the number is bold in it, so its measure is too');
});

// On the tree's page the greeting comes under a number of its own, in a box of half the width on a phone. In Polish and Korean it
// is wider than the days it takes the place of, and with their room only it would need a line more: +15 px in the header at 390 px.
test('the greeting of the closed tree has more of its box on a phone than the days had', () => {
  const [side] = numbers(css, /\.tree-header-stats>div\{min-width:\d+px;padding:\d+px (\d+)px;text-align:center/);
  const [more] = numbers(upTo(760), /\.tree-page\[data-open=false\] \[data-tree-deadline\]\{margin-inline:-(\d+)px\}/);
  assert.ok(more < side, 'and stays inside it');
});
