import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { criticalCss, mayApply, pageNames, readCss } from '../tools/critical-css.mjs';

const page = '<html class="d2 red"><body><header class="top"><div class="wrap"><a class="brand" href="/"><b>W3<span>Battle</span></b></a><button id="lang" class="chipbtn"></button><nav id="nav" class="nav"></nav></div></header><div id="app"></div><footer><div class="wrap" id="foot"></div></footer></body></html>';

test('the first part of the styles holds every rule that can apply to an element the page itself writes', () => {
  const names = pageNames(page, "root.classList.add('new-design','new-design-loading')");
  assert.ok(names.classes.has('top') && names.classes.has('new-design-loading') && names.ids.has('app') && names.tags.has('footer'));
  const applies = selector => mayApply(selector, names);
  // Its own elements, in any state, with what stands before or after them.
  for (const selector of ['.top', 'header.top .wrap', 'html.d2 .top .wrap > .brand', '.brand b span', '#app', 'footer .wrap', 'a:hover', '.chipbtn:focus-visible',
    '.nav::before', '*', 'body', 'html.railmin body', ':root', 'html[data-theme=dark]', '.d2 .top', 'html.new-design-loading body', '.new-design-loading #app',
    'body:has(#app > [data-shell]) header.top', 'body :is(a[href], button)', '#lang:not([hidden])', '.top .wrap > *', 'html.mobile-menu-open .top'])
    assert.equal(applies(selector), true, selector);
  // What only the code writes.
  for (const selector of ['.strpanel', '.top .userbadge', '#nav .ngroup', 'main.page', '.chat .cm', 'table.lt td', 'html.d2 .d2home #h-streams', '.wrap > .panel', '#mfound'])
    assert.equal(applies(selector), false, selector);
});

test('the first part keeps the order, the media conditions and the animations of the rules it takes', () => {
  const css = `@charset "utf-8";
.top { color: red; }
.strpanel { color: blue; }
.top, .strpanel .x { margin: 0; }
@media (max-width: 600px) { .top { padding: 1px; } .cm { padding: 2px; } }
@media (min-width: 900px) { .cm { padding: 3px; } }
@font-face { font-family: "A"; src: url(a.woff2); }
@keyframes spin { to { transform: rotate(1turn); } }
@keyframes pulse { to { opacity: 0; } }
.brand { animation: spin 1s linear infinite; }
.top::after { content: "}"; }
/* .chat { } */
#app { min-height: 100vh; }`;
  const first = criticalCss(css, page);
  const at = text => first.indexOf(text);
  assert.ok(at('.top{ color: red; }') >= 0 && at('.top{ color: red; }') < at('.top{ margin: 0; }'), 'in the order of the whole sheet');
  assert.ok(at('.top{ margin: 0; }') < at('@media (max-width: 600px){') && at('@media (max-width: 600px){') < at('#app{'));
  assert.match(first, /@media \(max-width: 600px\)\{\n\.top\{ padding: 1px; \}\n\}/);
  assert.doesNotMatch(first, /strpanel|\.cm|min-width: 900px|pulse/);
  assert.match(first, /@font-face\{ font-family: "A"/);
  assert.match(first, /@keyframes spin\{/, 'an animation a taken rule names');
  assert.match(first, /\.top::after\{ content: "\}"; \}/, 'a brace inside a string is not the end of a rule');
  assert.match(first, /^@charset "utf-8";/);
  assert.equal(readCss('a{b:c}/* x{ */d{e:f}').length, 2);
});

test("the built page waits for the first part alone, and asks for the whole sheet beside it", async () => {
  const html = await fs.readFile(new URL('../public/index.html', import.meta.url), 'utf8');
  const sheets = [...html.matchAll(/<link rel="stylesheet" href="(\/assets\/site-v1\/[^"]+)"/g)].map(m => m[1]);
  assert.equal(sheets.length, 1, 'one style sheet of the site holds the first frame');
  assert.match(sheets[0], /\/critical-[a-f0-9]{16}\.css$/);
  const whole = html.match(/<link rel="preload" as="style" href="(\/assets\/site-v1\/style-[a-f0-9]{16}\.css)" data-styles>/);
  assert.ok(whole, 'the whole sheet is asked for by a line that holds nothing back');
  assert.ok(html.indexOf(sheets[0]) < html.indexOf(whole[1]) && html.indexOf(whole[1]) < html.indexOf('/design-mode-'), 'before the script of the head, which puts it to use');
  const first = await fs.readFile(new URL('../public' + sheets[0], import.meta.url), 'utf8');
  const all = await fs.readFile(new URL('../public' + whole[1], import.meta.url), 'utf8');
  assert.ok(first.length < all.length / 8, `the first part is a small one: ${first.length} of ${all.length}`);
  assert.match(first, /#app\{min-height:100vh\}/);
  assert.match(first, /\.top/);
  assert.match(first, /new-design-loading/);
  assert.match(first, /@font-face/);
  assert.equal(/\.strcover|\.strpanel\{|\.mfilter|__SITE_ASSETS__/.test(first), false, 'none of what only the code draws');
  const head = await fs.readFile(new URL('../web/new-design/bootstrap.js', import.meta.url), 'utf8');
  assert.match(head, /link\[data-styles\]/);
});
