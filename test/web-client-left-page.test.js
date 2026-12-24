import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { client } from './web-client-helpers.js';

// A visitor often opens the next page before the data of the one before it has come. What a page that was left does
// then must not show on the page opened after it: neither its failure nor its own content, address or title.

// The module of the router starts the whole site when it is loaded, so the router alone is taken from its text.
const boot = await fs.readFile(new URL('../web/modules/99-boot-00.js', import.meta.url), 'utf8');
const start = boot.indexOf('\nfunction route('), end = boot.indexOf('\nroute.current = ', start);

async function site(fetcher) {
  assert.ok(start >= 0 && end > start, 'the router stands where the test looks for it');
  const at = new URL('https://w3battle.net/');
  const location = { origin: at.origin, hostname: at.hostname, protocol: at.protocol };
  for (const part of ['href', 'pathname', 'search', 'hash']) Object.defineProperty(location, part, { get: () => at[part] });
  const go = (state, title, url) => { at.href = new URL(url, at).href; };
  const c = await client({ location, history: { state: null, pushState: go, replaceState: go }, dispatchEvent() {}, ...(fetcher ? { fetcher } : {}) });
  c.context.document.documentElement.setAttribute = () => {};
  c.run('mobileMenuClose = hostPanelRoute = navigationPool = markNav = homeCarried = () => {};' + boot.slice(start, end));
  // Every selector of this harness finds the same node, so what any page writes is seen in it.
  const app = c.context.document.querySelector('#app');
  return { c, app, location, open(path) { at.href = new URL(path, at).href; return c.get('route')(); } };
}
const settle = async () => { for (let i = 0; i < 40; i++) await new Promise(setImmediate); };
const failure = /class="[^"]*\berr\b/;

test('the failure of a page that was left does not replace the page opened after it, though both have one name', async () => {
  const { c, app, open } = await site();
  c.run(`let fail; const late = new Promise((_, no) => { fail = no; });
    pages.lab = async kind => { app.innerHTML = 'The page ' + kind; if (kind === 'stats') await late; };`);
  const left = open('/lab/stats');
  await open('/lab/race/gnoll');
  c.run('fail(new Error("an element of the page left is gone"))');
  await left;
  assert.equal(app.innerHTML, 'The page race');
});

test('of a page drawn twice as the site opens, only the last drawing shows its failure', async () => {
  const { c, app, open } = await site();
  c.run(`let drawn = 0; const ends = [];
    pages.lab = () => { const n = ++drawn; app.innerHTML = 'Drawing ' + n; return new Promise((ok, no) => ends.push({ ok, no })); };`);
  const first = open('/lab/stats'), second = open('/lab/stats');
  c.run('ends[0].no(new Error("late"))');
  await first;
  assert.equal(app.innerHTML, 'Drawing 2', 'the second drawing goes on');
  c.run('ends[1].no(new Error("no data"))');
  await second;
  assert.match(app.innerHTML, failure, 'and says when its own data did not come');
});

test('a page still open says that its data did not come', async () => {
  const { c, app, open } = await site();
  c.run('pages.stats = async () => { app.innerHTML = "Statistics"; throw new Error("no data"); }');
  await open('/lab/changelog'), await open('/stats');
  assert.match(app.innerHTML, failure);
});
