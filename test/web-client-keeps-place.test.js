import test from 'node:test';
import assert from 'node:assert/strict';
import { open } from './small-site.js';
import { modules } from './web-client-helpers.js';

// Opened by its address, a page is drawn a second time when the start's answers have come, and a third time for a language
// pack that is late (web/modules/99-boot-00.js). A visitor who had scrolled it by then stood at the top again: the router
// scrolled there, and a page that is low until its data is in it takes the scroll along. It stays where they have it now.

// The small document has no layout, so the page is given what the browser would make of it: a header of 60 px, a page at
// least one window high, a footer of 100 px, a window of 800 px, and a scroll that cannot go below the page's end. `high`
// says how high the content is, in the page's own pixels; `scale`: how small the classic design draws them.
const HEAD = 60, FOOT = 100, WINDOW = 800;
async function sized({ scale = 1, draws, game = '', inside = '', ...how }) {
  const at = { y: 0 };
  const site = await open({ ...how, before(c, page) {
    const app = page.querySelector('#app'), own = () => app.children.reduce((sum, part) => sum + (+part.dataset.high || 0), 0);
    const height = () => Math.max(own(), parseFloat(app.style.minHeight) || WINDOW), end = () => HEAD + height() * scale + FOOT - WINDOW;
    const scroll = () => at.y = Math.max(0, Math.min(at.y, end()));
    Object.assign(at, { app, scroll, own, foot: () => HEAD + height() * scale - scroll() });
    Object.defineProperty(app, 'offsetHeight', { get: () => (scroll(), Math.round(height())) });
    const box = app.constructor.prototype.getBoundingClientRect;
    app.constructor.prototype.getBoundingClientRect = function () {
      const top = HEAD - scroll();
      return this === app ? { top, bottom: top + height() * scale, height: height() * scale } : this.parentNode === app ? { top, bottom: top + own() * scale, height: own() * scale } : box.call(this);
    };
    for (const target of [c.context, c.context.window]) {
      Object.defineProperty(target, 'scrollY', { get: scroll, configurable: true });
      target.scrollTo = (x, y) => { at.y = typeof x === 'object' ? x.top : y, scroll(); };
    }
    // Each drawing of the ladder: how high it is at once, and how high when its data has come. That is when the test says so
    // (`comes`), and so is the end of what the page waits for (`ends`).
    let nth = 0;
    const put = high => { app.innerHTML = `<main class="page" data-high="${high}">${nth}${inside}</main>` + game; };
    c.context.draw = () => {
      const [low, full] = draws[Math.min(nth++, draws.length - 1)];
      put(low);
      return full === undefined ? undefined : new Promise(done => { at.comes = () => (put(full), site.settled()), at.ends = () => (done(), site.settled()); });
    };
    c.run('pages.ladder = async () => draw(); pages.races = () => { app.innerHTML = `<main class="page" data-high="500"></main>`; return new Promise(() => {}); };');
  } });
  return Object.assign(at, { site, held: () => at.app.style.minHeight || '',
    wheel(by) { at.y += by, at.scroll(), site.c.context.dispatchEvent(new Event('scroll')); } });
}
const later = { 'the start\'s answers': site => site.rest(), 'a language pack that was late': site => { site.language('ru'); return site.settled(); } };

for (const [name, again] of Object.entries(later)) for (const scale of [1, 0.71]) test(`a scrolled page stays through the drawing for ${name}, drawn at a scale of ${scale}`, async () => {
  const at = await sized({ scale, draws: [[3000], [200, 3000]] });
  at.wheel(900);
  const foot = at.foot();
  await again(at.site);
  assert.equal(at.own(), 200, 'the page waits for its data');
  assert.deepEqual([at.scroll(), at.foot(), at.held()], [900, foot, '3000px']);
  await at.comes();
  // It is as high again by itself, and nothing is held, whatever else the page still waits for.
  assert.deepEqual([at.scroll(), at.foot(), at.held()], [900, foot, '']);
});

test('a page that ends higher than it was holds nothing', async () => {
  const at = await sized({ draws: [[3000], [200, 3400]] });
  at.wheel(900), await at.site.rest(), await at.comes();
  assert.deepEqual([at.scroll(), at.held()], [900, '']);
});

test('a page that ends lower is held as far as the window shows it, and less as the visitor scrolls up', async () => {
  const at = await sized({ draws: [[3000], [200, 1500]] });
  at.wheel(900), await at.site.rest(), await at.comes();
  assert.deepEqual([at.scroll(), at.held()], [900, '3000px'], 'it may still grow');
  await at.ends();
  // The window's lower edge: 900 + 800 without the header.
  assert.deepEqual([at.scroll(), at.held(), at.foot()], [900, '1640px', WINDOW]);
  at.wheel(-60);
  assert.deepEqual([at.scroll(), at.held()], [840, '1580px']);
  at.wheel(200);
  assert.deepEqual([at.scroll(), at.held()], [940, '1580px'], 'it is not made higher again: the end of the page is its end');
  at.wheel(-300);
  assert.deepEqual([at.scroll(), at.held()], [640, '']);
});

for (const [inside, held] of [['<div class="loading"></div>', '3000px'], ['<ul aria-busy="true"></ul>', '3000px'], ['<div class="chat"><div class="loading"></div></div>', '1640px'], ['<ul aria-busy="false"></ul>', '1640px']])
  test('a page has not ended while a part of it says that it waits: ' + inside, async () => {
    const at = await sized({ inside, draws: [[3000], [200, 1500]] });
    at.wheel(900), await at.site.rest(), await at.comes(), await at.ends();
    assert.deepEqual([at.scroll(), at.held()], [900, held]);
  });

test('drawn smaller, it is held in its own pixels', async () => {
  const at = await sized({ scale: 0.8, draws: [[4000], [200, 1500]] });
  at.wheel(900), await at.site.rest(), await at.comes(), await at.ends();
  assert.deepEqual([at.scroll(), at.held(), at.foot()], [900, '2050px', WINDOW]);
});

test('nobody who stands at the top is left with a page held higher than it is', async () => {
  const at = await sized({ draws: [[3000], [200, 1500]] });
  await at.site.rest();
  assert.equal(at.held(), '3000px');
  await at.comes(), await at.ends();
  assert.deepEqual([at.scroll(), at.held()], [0, '']);
});

test('a footer in sight stays where it is', async () => {
  const at = await sized({ draws: [[3000], [200, 2960]] });
  at.wheel(9999);
  const foot = at.foot();
  assert.equal(foot, WINDOW - FOOT);
  await at.site.rest(), await at.comes(), await at.ends();
  assert.deepEqual([at.foot(), at.held()], [foot, '3000px']);
  at.wheel(-101);
  assert.deepEqual([at.foot(), at.held()], [WINDOW, '2999px'], 'and is let go out of sight');
});

test('of a page that has ended above the window its end is shown', async () => {
  const at = await sized({ draws: [[3000], [200, 300]] });
  at.wheel(900), await at.site.rest(), await at.comes();
  assert.equal(at.scroll(), 900);
  await at.ends();
  assert.deepEqual([at.held(), at.scroll()], ['', HEAD + FOOT]);
});

test('going to another page and back begins at the top, and nothing is held of the page that was left', async () => {
  const at = await sized({ draws: [[3000], [200, 3000]] });
  at.wheel(900), await at.site.rest();
  assert.equal(at.held(), '3000px');
  // The page gone to is still waiting for its data.
  at.site.c.get('nav')('/races'), await at.site.settled();
  assert.deepEqual([at.scroll(), at.held(), at.own()], [0, '', 500]);
  at.wheel(100), await at.site.back();
  assert.deepEqual([at.scroll(), at.held()], [0, '']);
});

test('the game taken out of the page while its language changes does not take the scroll along', async () => {
  const at = await sized({ game: '<section id="newyear-drop" data-high="2000"></section>', draws: [[1000], [200, 1000]] });
  assert.equal(at.own(), 3000);
  at.wheel(1500), at.site.language('ru'), await at.site.settled();
  assert.deepEqual([at.scroll(), at.held()], [1500, '3000px']);
});

// The main font comes a moment after the second drawing, and the lines above the window are other ones then.
const sight = {
  'a paragraph': [{ p: 300 }, 'p', [-24]],
  // The page is put back by where the chat begins, not by what has moved in it.
  'a line of the chat': [{ li: 310, chat: 200 }, 'li', [-24]],
  'a gap between two paragraphs, and the next one': [{ p: 300 }, 'article', 'p', [-24]],
  'nothing that begins in the window': [{}, 'article', 'article', 'article', 'article', []],
};
for (const [name, [tops, ...rest]] of Object.entries(sight)) for (const scrollY of [900, 0]) test(`the main font leaves in its place ${name}, ${scrollY ? 'scrolled' : 'at the top nothing is looked for'}`, async () => {
  const back = rest.pop(), at = { app: -840, article: -700, chat: -500, p: -10, li: -10, ...tops }, by = [], looked = [];
  const part = (name, parentElement = null) => ({ name, parentElement, getBoundingClientRect: () => ({ top: at[name] }) });
  const app = part('app'), article = part('article', app), chat = part('chat', app), parts = { article, p: part('p', article), li: part('li', chat) };
  const root = { dataset: { fonts: 'wait' }, classList: { contains: () => false } };
  // The text above gets lower by 24 px, and the chat's own lines by 40 px more.
  const dataset = new Proxy(root.dataset, { deleteProperty: (own, key) => { for (const name of Object.keys(at)) at[name] -= name === 'li' ? 64 : 24; return delete own[key]; } });
  const page = await modules(['00-font-loading.js'], { lang: 'en', store: { get: () => null, set() {} }, matchMedia: () => ({ matches: true }), setTimeout() {}, scrollY, innerWidth: 390, innerHeight: 800, scrollBy: ({ top, behavior }) => by.push([top, behavior]),
    document: { documentElement: { ...root, dataset }, fonts: { load: async () => {} }, elementFromPoint: (x, y) => (looked.push(y), parts[rest[Math.min(looked.length, rest.length) - 1]]) } });
  page.get('mainFont')(), await new Promise(setImmediate);
  assert.equal('fonts' in root.dataset, false);
  assert.deepEqual(by, scrollY ? back.map(top => [top, 'instant']) : []);
  assert.equal(looked.length, scrollY ? rest.length : 0);
});

test('the first drawing begins at the top', async () => {
  const at = await sized({ draws: [[3000]] });
  assert.deepEqual([at.scroll(), at.held()], [0, '']);
});
