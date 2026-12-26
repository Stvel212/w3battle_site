import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';
import { call, fixture, sessionCookie, webRequest } from './web-auth-helpers.js';
import { webPage } from '../src/web-page.js';
import { client } from './web-client-helpers.js';

test('the page tells a visitor who is not signed in, and only the home page asks for its pictures', async t => {
  const env = await fixture(t);
  const template = await fs.readFile(new URL('../web/index.html', import.meta.url), 'utf8');
  env.ASSETS = { fetch: async () => new Response(template) };
  const page = async (path, user) => (await webPage(webRequest(path, {user}), env)).text();
  const home = await page('/'), ladder = await page('/ladder');
  assert.match(home, /<html data-design-default="classic" data-design-scope="guest" data-signed-out /);
  assert.doesNotMatch(await page('/', 'alice'), /data-signed-out/);
  // A lookup that failed says nothing: the page then asks /auth/me itself.
  assert.doesNotMatch(await (await webPage(webRequest('/', {user:'alice'}), {...env, DB:{prepare(){throw Error('down');}}})).text(), /data-signed-out/);
  assert.doesNotMatch(home, /imagesrcset=/, 'the tournament banner is gone, and nothing asks for it');
  assert.match(home, /data-home-only/, 'the home page asks for its top with the page');
  assert.doesNotMatch(ladder, /data-home-only/);
  assert.doesNotMatch(ladder, /rel="preload"/, 'another page asks for none of the home page\'s pictures');
  assert.match(ladder, /tab-icon-v1\.ico/, 'the rest of the head is left as it is');
  // The picture asked for is the one the home page draws at its top, and no other.
  // The background of the top, the wide one or the phone's by the width of the screen, as the styles draw it.
  // Exactly one at every width: with 760.01px as the least width of the wide one, a window of 760 px asked for both.
  const tops = [...home.matchAll(/<link rel="preload" as="image" data-home-only data-old-top href="([^"]+)" media="([^"]+)" fetchpriority="high">/g)];
  assert.deepEqual(tops.map(top => top[2]), ['not all and (max-width: 760px)', '(max-width: 760px)'], 'the one is asked for where the other is not');
  const styles = await fs.readFile(new URL('../web/styles/integration.css', import.meta.url), 'utf8');
  assert.ok(styles.match(/html\.d2 \.hero\.d2hero::before \{[^}]*\}/)[0].includes('url(' + tops[0][1] + ')'));
  assert.ok(styles.includes('@media (max-width: 760px) { html.d2 .hero.d2hero::before { background-image: url(' + tops[1][1] + '); } }'));
  await fs.access(new URL('../public' + tops[1][1], import.meta.url));
  assert.equal(home.match(/rel="preload"/g).length, 3);
  assert.doesNotMatch(home, /href="[^"]*\/hero\.webp"/, 'not the background of the earlier home page, which is drawn nowhere');
});

test('the page names the account that has opened it, as /auth/me does, whatever signs the names are made of', async t => {
  const env = await fixture(t), template = await fs.readFile(new URL('../web/index.html', import.meta.url), 'utf8');
  env.ASSETS = { fetch: async () => new Response(template) };
  env.db.prepare('INSERT INTO players(id,battletag) VALUES(?,?)').run('p1', 'moderator#1234');
  env.db.prepare('INSERT INTO player_countries VALUES(?,?,?,?)').run('p1', 'DE', 'w3champions', 1);
  // The signs that end an attribute or a tag, and those a replacement would take for a command.
  const hostile = '$&$1"\'><script>&quot;</script>Щ';
  env.db.prepare('UPDATE web_users SET battletag=?,discord_id=?,discord_name=? WHERE id=?').run(hostile + '#1', '7', hostile, '104');
  const page = async (user, changed = env) => (await webPage(webRequest('/ladder', {user}), changed)).text();
  const word = html => html.match(/<html\b[^>]*? data-account="([^"]*)"[^<>]*>/)?.[1].replace(/&(quot|lt|gt|amp);/g, (_, name) => ({quot:'"', lt:'<', gt:'>', amp:'&'})[name]);
  for (const user of ['alice', 'moderator', 'owner']) {
    const html = await page(user), { id, ...account } = await (await call(env, '/auth/me', {user})).json();
    assert.deepEqual(JSON.parse(word(html)), account, user);
    assert.equal(html.replace(/ data-account="[^"]*"/, '').replace(/data-design-scope="\w+"/, 'data-design-scope="guest" data-signed-out'), await page(), 'the rest of the page is a guest\'s: ' + user);
    assert.ok(!word(html).includes('"id"'), 'the number of the Battle.net account stays out of the page');
  }
  assert.equal(JSON.parse(word(await page('moderator'))).country, 'DE');
  assert.equal(word(await page()), undefined, 'a guest');
  assert.equal(word(await page('alice', {...env, DB:{prepare(){throw Error('down');}}})), undefined, 'a lookup that failed');
});

test('the home page carries the top that the code will draw, and no other page does', async t => {
  const env = await fixture(t);
  const template = await fs.readFile(new URL('../web/index.html', import.meta.url), 'utf8');
  env.ASSETS = { fetch: async () => new Response(template) };
  const page = async path => (await webPage(webRequest(path), env)).text();
  const home = await page('/'), carried = home.match(/<div id="app" aria-live="polite">(.*?)<\/div>\n<footer data-waits>/s)[1];
  assert.match(carried, /^<section class="hero d2hero" data-shell>.*<\/section>$/s);
  assert.doesNotMatch(home, /<!--\/?home-->/, 'the marks around it are for the server');
  for (const path of ['/ladder', '/matches', '/player/A%231', '/guide']) {
    const other = await page(path);
    assert.match(other, /<div id="app" aria-live="polite"><\/div>/, path);
    assert.doesNotMatch(other, /data-shell|<!--\/?home-->|as="font"/, path);
  }
  // The title carried is the title drawn, in every language: the code puts the same words in the same place.
  const c = await client();
  const drawn = c.run('d2ModernHomeShell()').match(/<h1 class="d2title">.*?<\/h1>/s)[0];
  assert.ok(carried.includes('<div class="wrap"><div class="d2intro"><div class="d2brand">' + drawn + '</div></div></div>'));
  for (const [locale, dictionary] of Object.entries(c.context.window.I18N))
    assert.equal(dictionary.d2.heroTitle, 'Survival Chaos Reborn', locale);
  // Shown on a phone only, never in the other design or for an old /#/ link, with the header as tall as the code
  // makes it; and the title's font is asked for with the page there.
  const styles = await fs.readFile(new URL('../web/styles/integration.css', import.meta.url), 'utf8');
  assert.ok(styles.includes('html.d2 .hero.d2hero[data-shell] { display: none; }'));
  assert.match(styles, /@media \(max-width: 600px\) \{\s*html\.d2:not\(\.new-design\):not\(\.no-home-shell\) \.hero\.d2hero\[data-shell\] \{ display: block; \}/);
  assert.match(styles, /@media \(max-width: 760px\) \{\s*html\.d2:not\(\.new-design\) header\.top \{ height: 61px; min-height: 61px; box-sizing: border-box; \}/);
  assert.match(home, /<link rel="preload" as="font" type="font\/otf" data-home-only href="[^"]+friz-quadrata-bold\.otf" media="\(max-width: 600px\)" crossorigin>/);
  const head = await fs.readFile(new URL('../web/new-design/bootstrap.js', import.meta.url), 'utf8');
  assert.ok(head.includes("root.classList.add('no-home-shell')"));
});

test('where the old design is drawn smaller, the scroll bar has its place, and a page that waits shows no footer anywhere', async () => {
  // 100vh shrinks with the scale, so there #app's height alone does not keep the page still (docs/performance.md, section 1).
  const read = name => fs.readFile(new URL('../web/styles/' + name, import.meta.url), 'utf8');
  const scale = (await read('style-d2-3.css')).match(/@supports (\([^{]*\)) \{\s*@media \(min-width: (\d+)px\) \{\s*html\.d2:not\(\.new-design\) \{\s*--z: clamp\([^;]*?(\d+)px\), 1\);/);
  const sheet = await read('integration.css');
  const still = sheet.match(/@supports (\([^{]*\)) \{\s*@media \(min-width: (\d+)px\) and \(max-width: ([\d.]+)px\) \{\s*html\.d2:not\(\.new-design\) body \{ overflow-y: scroll; \}/);
  assert.deepEqual(still.slice(1, 3), scale.slice(1, 3), 'in the same browsers and from the same width as the scale');
  assert.equal(Math.ceil(still[3]), Number(scale[3]), 'up to the width that is drawn at its own size');
  // In both designs and at every width: whoever has scrolled to the end of a page that waits sees the footer elsewhere too.
  const [before, after] = sheet.replace(/\/\*[\s\S]*?\*\//g, '').split(/\n *html\.d2 footer\[data-waits\] \{ animation: footer-waits 20s !important; \}/);
  assert.ok(after, 'one rule for all of them');
  assert.equal(before.split('{').length, before.split('}').length, 'inside no block that asks for a width');
  assert.match(sheet, /@keyframes footer-waits \{ from, to \{ visibility: hidden; \} \}/);
  // The page comes with the mark, and the code keeps it (markWaits(), test/web-client-start.test.js).
  assert.match(await read('../index.html'), /<\/div>\n<footer data-waits>/);
});

test('no rule styles something through a :has() on the block that holds the page', async () => {
  // Each made the browser go through the whole page after every small change in it (docs/performance.md, section 5).
  // The block goes by its own name, by a class or a mark that only the root has, or by no name: every block is meant then.
  // `¶` stands for brackets that name it, `§` for a :has(). The header and the footer have a .wrap of their own, a small one.
  const named = /^(?:html|body|main)(?![\w-])|¶|:root|#app(?![\w-])|\.(?:page|wrap|d2|new-design|no-home-shell|railmin|mobile-menu-open|drawn-again)(?![\w-])|^\[(?:data-(?:page|design-theme|signed-out)|lang)(?![\w-])/;
  const page = part => named.test(part) || !part.replace(/::?[\w-]+|[*§]/g, '');
  // The last part of a selector is what gets the style: a :has() there costs nothing.
  const wide = list => list.split(',').some(one => one.replace(/((?:^|[\s>])(?:header|footer|\.top)(?![\w-])\S*?\s*[\s>]\s*)\.wrap/g, '$1.bar').trim()
    .split(/\s*[>+~]\s*|\s+/).slice(0, -1).some(part => part.includes('§') && page(part)));
  // Brackets are read from the inside.
  const refused = selector => {
    let now = selector.replaceAll(':has(', '§('), before, found = false;
    do {
      before = now;
      now = now.replace(/(§|:[\w-]+)?\(([^()]*)\)/, (_, what = '', inside) => {
        found ||= wide(inside);
        if (what === '§' || inside.includes('§')) return what.replace('§', '') + '§';
        return !/^:(?:is|where)$/.test(what) ? what : inside.split(',').some(one => named.test(one.trim().split(/[\s>+~]+/).at(-1))) ? '¶' : '.small';
      });
    } while (now !== before);
    return found || wide(now);
  };
  for (const bad of ['html.d2:not(.new-design) #app:is(:empty, :has(> [data-shell], .loading:not(.chat *))) + footer', '#app:has(> [data-shell]) + footer',
    'html.d2 body:has(#app > [data-shell]) header.top', 'body:has(.mobile-keyboard) .host-panel', 'main.page:has(.loading)>.panel', 'div#app:has(.loading) + footer', '#app > .wrap:has(.loading) .panel',
    '.new-design:has(.loading) .panel', '.drawn-again:has(.loading) .panel', '[data-page=ladder]:has(.loading) .panel', '.panel, html:not(:has(.loading)) .page b', 'body:where(:has(.loading) b)', ':is(html, body):has(.loading) .panel',
    ':where(html.d2) :is(#app:has(.loading)) + footer', ':has(.loading) b', '*:has(.loading) b', ':not(.new-design):has(.loading) .panel', '.panel :has(.loading) b'])
    assert.ok(refused(bad), bad);
  for (const small of ['#app:has(.loading)', '.labtop:has(> #labmmr:empty) > .labmmh', 'html.d2 .kbchip:not(:has(.kbi)) b', 'html.d2 #ml > .panel:has(.hbig) td', '.tfo:is(.on, :has(input)) b',
    'html.d2 .top .wrap:has(input:focus) b', 'footer > .wrap:has(a) span', 'button[data-page="2"]:has(i) b', '.tabs > :is(.on, .now):has(input:checked) b'])
    assert.ok(!refused(small), small);
  for (const folder of ['styles', 'new-design'])
    for (const name of await fs.readdir(new URL('../web/' + folder, import.meta.url))) {
      if (!name.endsWith('.css')) continue;
      const sheet = (await fs.readFile(new URL('../web/' + folder + '/' + name, import.meta.url), 'utf8')).replace(/\/\*[\s\S]*?\*\//g, '');
      for (const [selector] of sheet.matchAll(/[^{};]*:has\([^{};]*(?=\{)/g)) assert.ok(!refused(selector), name + ': ' + selector.trim());
    }
});

test('a page waits while a box in it says so, and not for the chat, a closed tab or a list read anew', async () => {
  // What the page holds: each element with the blocks it stands in.
  const box = (...inside) => ({ closest: selector => inside.find(block => selector.split(',').includes(block)) ?? null });
  let first, held = [], asked;
  const app = { get firstElementChild() { return first; }, querySelectorAll: selector => (asked = selector, held) };
  const root = { dataset: {}, style: {}, classList: { toggle() {}, add() {}, remove() {}, contains: () => false }, setAttribute() {}, removeAttribute() {} };
  const c = await client({ document: { querySelector: selector => selector === '#app' ? app : null, querySelectorAll: () => [], getElementById: () => null,
    addEventListener() {}, documentElement: root, body: root } }), waits = () => c.run('pageWaits()');
  first = null;
  assert.equal(waits(), true, 'nothing is drawn yet');
  first = {};
  assert.equal(waits(), false);
  assert.deepEqual(asked.split(','), ['[data-shell]', '.loading', '[aria-busy=true]:empty'], 'a list read anew under its old content is not empty');
  held = [box()];
  assert.equal(waits(), true);
  held = [box('.chat'), box('[hidden]')];
  assert.equal(waits(), false, 'the chat waits on its own, and nobody sees a closed tab');
  held = [box('.chat'), box()];
  assert.equal(waits(), true);
});

test('whatever waits on a page says so with the box that is looked for', async () => {
  const c = await client();
  assert.match(c.run('loadingBox()'), /^<div class="loading">.*<\/span>Loading…<\/div>$/);
  assert.match(c.run('loadingBox("The map")'), /^<div class="loading">.*<\/span>The map<\/div>$/);
  // No page tells it in words of its own: the race pages did, and the footer was shown and thrown far down.
  const folder = new URL('../web/modules/', import.meta.url);
  for (const name of await fs.readdir(folder))
    for (const [before] of (await fs.readFile(new URL(name, folder), 'utf8')).matchAll(/.{0,30}t\("\w+\.loading"\)/g))
      assert.match(before, /loadingBox(?:\(| = \(text = )t\("\w+\.loading"\)$/, name);
});

test('the home page is sent its data and code as two lines to start from, every other page as deferred scripts', async t => {
  const env = await fixture(t);
  const scripts = '<script src="/assets/site-v1/data-0123456789abcdef.js" defer></script>\n<script src="/assets/site-v1/app-fedcba9876543210.js" defer></script>';
  const template = (await fs.readFile(new URL('../web/index.html', import.meta.url), 'utf8')).replace('<!--SCRIPTS-->', scripts);
  env.ASSETS = { fetch: async () => new Response(template) };
  const page = async path => (await webPage(webRequest(path), env)).text();
  const home = await page('/');
  assert.deepEqual([...home.matchAll(/<link rel="preload" as="script" href="([^"]+)" fetchpriority="low" data-start>/g)].map(m => m[1]),
    ['/assets/site-v1/data-0123456789abcdef.js', '/assets/site-v1/app-fedcba9876543210.js'], 'the data before the code');
  assert.doesNotMatch(home, /<script[^>]*(?:data|app)-[a-f0-9]{16}\.js/);
  for (const path of ['/ladder', '/matches', '/guide']) {
    const other = await page(path);
    assert.ok(other.includes(scripts), path);
    assert.doesNotMatch(other, /data-start/, path);
  }
});

test("the head's script starts the home page's data and code: after the first frame when the carried top is shown, at once otherwise", async () => {
  const bootstrap = (await fs.readFile(new URL('../web/new-design/bootstrap.js', import.meta.url), 'utf8'))
    .replaceAll('__LANGUAGE_PACKS__', '{}').replaceAll('__LANGUAGES__', '["ru","en"]');
  // A page as the head's script meets it: still being read, with or without the two lines and the carried top.
  const open = ({ lines = 2, top = 'shown', visible = true, observer = true, pictures = false } = {}) => {
    const started = [], on = {}, timers = [], watching = [], carried = top === 'none' ? null : { offsetParent: top === 'shown' ? {} : null };
    const links = ['/data.js', '/app.js'].slice(0, lines).map(href => ({ href }));
    const document = { readyState: 'loading', visibilityState: visible ? 'visible' : 'hidden',
      documentElement: { dataset: {}, classList: { add() {} } }, head: { append() {} },
      body: { append(node) { started.push([node.src, node.async]); } },
      createElement: () => ({ dataset: {}, addEventListener() {} }),
      addEventListener(type, fn) { on[type] = fn; },
      querySelector: selector => selector === 'link[data-start]' ? links[0] ?? null
        : selector === '#app > [data-shell]' ? carried : null,
      querySelectorAll: selector => selector === 'link[data-start]' ? links : [] };
    class Observer { constructor(fn) { this.fn = fn; } observe(options) { watching.push([this, options]); } disconnect() { this.gone = true; } }
    if (pictures) Observer.supportedEntryTypes = ['paint', 'largest-contentful-paint'];
    vm.runInContext(bootstrap, vm.createContext({ window: {}, document, localStorage: { getItem: () => null },
      setTimeout: (fn, ms) => timers.push([fn, ms]), ...(observer ? { PerformanceObserver: Observer } : {}) }));
    on.DOMContentLoaded();
    const paint = name => watching[0][0].fn({ getEntriesByName: asked => asked === name ? [{}] : [] }, watching[0][0]);
    const largest = entry => watching[1][0].fn({ getEntries: () => [entry] }, watching[1][0]);
    return { started, on, timers, watching, paint, largest, carried };
  };
  const both = [['/data.js', false], ['/app.js', false]];
  // Another page: nothing to start.
  assert.deepEqual(open({ lines: 0 }).started, []);
  // The home page with no top shown (a wide screen, the other design), or not visible, or no way to learn of the frame: at once.
  for (const page of [{ top: 'none' }, { top: 'hidden' }, { visible: false }, { observer: false }])
    assert.deepEqual(open(page).started, both, JSON.stringify(page));
  // The carried top is shown: the first frame is waited for.
  const waiting = open();
  assert.deepEqual(waiting.started, []);
  assert.deepEqual({ ...waiting.watching[0][1] }, { type: 'paint', buffered: true });
  waiting.paint('first-paint');
  assert.deepEqual(waiting.started, [], 'a paint with nothing in it is not the frame');
  waiting.paint('first-contentful-paint');
  assert.deepEqual(waiting.started, both, 'in their order, each run when it has arrived');
  assert.equal(waiting.watching[0][0].gone, true);
  // Started once, whatever else comes after.
  waiting.timers[0][0](); waiting.on.visibilitychange();
  assert.deepEqual(waiting.started, both);
  // No frame comes (a window that draws nothing): never held longer than a second; nor once the page is hidden.
  const capped = open();
  assert.equal(capped.timers[0][1], 1000);
  capped.timers[0][0]();
  assert.deepEqual(capped.started, both);
  const hidden = open();
  hidden.on.visibilitychange();
  assert.deepEqual(hidden.started, both);
  // Where the browser tells when the page's largest picture is shown, the top's background is waited for as well:
  // it may reach the screen a frame after the title.
  const picture = open({ pictures: true });
  assert.deepEqual({ ...picture.watching[1][1] }, { type: 'largest-contentful-paint', buffered: true });
  picture.paint('first-contentful-paint');
  picture.largest({ url: '', element: picture.carried });
  picture.largest({ url: '/other.webp', element: {} });
  assert.deepEqual(picture.started, [], 'the title alone, or a picture of something else, is not it');
  picture.largest({ url: '/hero-bg.webp', element: picture.carried });
  assert.deepEqual(picture.started, both);
  // And a third of a second past the first frame at most.
  const late = open({ pictures: true });
  late.paint('first-contentful-paint');
  assert.deepEqual(late.started, []);
  assert.equal(late.timers.at(-1)[1], 300);
  late.timers.at(-1)[0]();
  assert.deepEqual(late.started, both);
});

test('initial page defaults every visitor to classic design and isolates account preferences', async t => {
  const env = await fixture(t);
  env.ASSETS = { fetch: async () => new Response('<!doctype html><html lang="en"><head></head><body></body></html>', {headers:{ETag:'shared', 'Content-Length':'88'}}) };
  env.db.prepare('UPDATE web_users SET battletag=? WHERE id=?').run('Balkron#21136', '104');
  env.db.prepare('UPDATE web_users SET battletag=? WHERE id=?').run('Crow#2208', '105');
  const scopes = new Set();
  for (const [user, design] of [[undefined,'classic'],['alice','classic'],['bob','classic'],['owner','classic']]) {
    // Viewing an exception's profile must not change the visitor's own design.
    const response = await webPage(webRequest('/player/Balkron%2321136', {user}), env);
    const html = await response.text();
    assert.match(html, new RegExp(`data-design-default="${design}"`));
    const scope = html.match(/data-design-scope="([^"]+)"/)[1];
    assert.equal(scopes.has(scope), false); scopes.add(scope);
    assert.equal(response.headers.get('Cache-Control'), 'private, no-store');
    assert.equal(response.headers.get('Vary'), 'Cookie');
    assert.equal(response.headers.has('ETag'), false);
    assert.equal(response.headers.has('Content-Length'), false);
    // The page names the account that has opened it, once, and never another: it is not kept by anyone between (no-store above).
    const own = { alice: 'Balkron', bob: 'Crow' }[user];
    assert.deepEqual(html.match(/Balkron|Crow|web_sessions/g) ?? [], own ? [own] : [], user);
  }
  env.db.prepare('UPDATE web_users SET battletag=? WHERE id=?').run('Balkron#9999', '104');
  assert.match(await (await webPage(webRequest('/', {user:'alice'}), env)).text(), /data-design-default="classic"/);
  env.db.prepare('UPDATE web_sessions SET expires_at=0 WHERE user_id=?').run('105');
  assert.match(await (await webPage(webRequest('/', {user:'bob'}), env)).text(), /data-design-default="classic"/);
});

test('bootstrap defaults to classic and preserves explicit design choices on hard reload', async () => {
  const bootstrap = await fs.readFile(new URL('../web/new-design/bootstrap.js', import.meta.url), 'utf8');
  const mode = await fs.readFile(new URL('../web/modules/45-new-design-mode.js', import.meta.url), 'utf8');
  function load(dataset = {}, saved = {}, blocked = false) {
    const classes = new Set();
    const context = vm.createContext({window:{}, document:{documentElement:{dataset, classList:{add(...names){names.forEach(name=>classes.add(name));}}},
      createElement:()=>({addEventListener(){}}),head:{append(){}}},
      localStorage:{getItem(key){if(blocked)throw Error('blocked');return saved[key]??null;}},setTimeout(){}});
    vm.runInContext(bootstrap.replaceAll('__LANGUAGE_PACKS__','{}').replaceAll('__LANGUAGES__','["ru","en"]'), context);
    vm.runInContext(mode, context); // No MutationObserver in this harness: only initial selection runs.
    assert.equal(context.window.W3_NEW_DESIGN, classes.has('new-design'));
    return context.window.__w3DesignSelection.selected;
  }
  assert.equal(load(), 'classic');
  assert.equal(load({}, {'w3battle:design':'classic'}), 'classic');
  assert.equal(load({designDefault:'classic',designScope:'balkron'}), 'classic');
  assert.equal(load({designDefault:'classic',designScope:'crow'}, {'w3battle:design':'new'}), 'classic');
  const choices = {'w3battle:design:v2:alice':'classic', 'w3battle:design:v2:crow':'new'};
  assert.equal(load({designScope:'alice'}, choices), 'classic');
  assert.equal(load({designScope:'bob'}, choices), 'classic');
  assert.equal(load({designDefault:'classic',designScope:'crow'}, choices), 'new');
  assert.equal(load({designDefault:'classic'}, {}, true), 'classic');
  assert.equal(load({}, {}, true), 'classic');
  assert.equal(load({}, {'w3battle:design:v2:guest':'new'}), 'new');
});

// A browser as far as the design's choice goes: what it stores, its cookies, and a page that is opened, asked whose it
// is, and whose switch is pressed.
function browser(saved = {}) {
  const jar = new Map(), happened = [], cookies = () => [...jar].map(([name, value]) => name + '=' + value).join('; ');
  const sources = Promise.all(['new-design/bootstrap.js', 'modules/45-new-design-mode.js'].map(name => fs.readFile(new URL('../web/' + name, import.meta.url), 'utf8')));
  return { saved, happened, cookies, async open(scope, { storage = true, cookie = true } = {}) {
    let press; const classes = new Set(), made = [], timers = [], own = {}, node = tag => { const heard = {}, one = { tag, heard, dataset: {}, addEventListener(type, listener) { heard[type] = listener; }, append() {} }; made.push(one); return one; };
    const classList = { add: (...names) => names.forEach(name => classes.add(name)), remove: (...names) => names.forEach(name => classes.delete(name)), contains: name => classes.has(name), toggle: (name, on) => on ? classes.add(name) : classes.delete(name) };
    const context = vm.createContext({ window: { addEventListener() {} }, setTimeout(action, ms) { timers.push([action, ms]); }, matchMedia: () => ({ matches: false }), MutationObserver: class { observe() {} },
      location: { hash: '', reload() { happened.push('reload with ' + (cookies() || 'nothing')); } },
      localStorage: { getItem(key) { if (!storage) throw Error('blocked'); return saved[key] ?? null; }, setItem(key, value) { if (!storage) throw Error('blocked'); saved[key] = value; } },
      document: { documentElement: { classList, dataset: { designDefault: 'classic', designScope: scope }, lang: 'en', style: { setProperty(name, value, rank) { own[name] = [value, rank]; } } }, head: node(), body: node(), readyState: 'complete', createElement: node,
        querySelector: () => null, querySelectorAll: () => [], addEventListener(type, listener) { if (type === 'click') press = listener; },
        set cookie(line) {
          if (!cookie) throw Error('blocked');
          const [pair, ...rest] = line.split('; '), [name, value] = pair.split('='), age = rest.find(word => word.startsWith('max-age=')).slice(8);
          assert.deepEqual(rest.filter(word => !word.startsWith('max-age=')), ['path=/', 'secure', 'samesite=lax']);
          if (Number(age) > 0) jar.set(name, value); else jar.delete(name);
        } } });
    const [bootstrap, mode] = await sources;
    vm.runInContext(bootstrap.replaceAll('__LANGUAGE_PACKS__', '{}').replaceAll('__LANGUAGES__', '["ru","en"]'), context);
    vm.runInContext(mode, context);
    // One of the files the page has asked for arrives, or does not.
    const file = async (tag, event) => { made.findLast(one => one.tag === tag && one.rel !== 'preload').heard[event](); await new Promise(setImmediate); };
    return { modern: context.window.W3_NEW_DESIGN, classes, made, timers, own, window: context.window, root: context.document.documentElement, file, press: () => press({ target: { closest: () => ({}) } }) };
  } };
}

test('the home page does not ask for the old design\'s background when the visitor has chosen the new one', async t => {
  const env = await fixture(t), template = await fs.readFile(new URL('../web/index.html', import.meta.url), 'utf8');
  env.ASSETS = { fetch: async () => new Response(template) };
  const page = async (path, user, said) => (await webPage(webRequest(path, { cookie: [user && sessionCookie(user), said].filter(Boolean).join('; ') }), env)).text();
  const scopes = {};
  for (const user of [undefined, 'alice', 'bob']) {
    const plain = await page('/', user), scope = scopes[user] = plain.match(/data-design-scope="([^"]+)"/)[1], cookie = 'w3battle_design=' + scope;
    const modern = await page('/', user, cookie);
    assert.doesNotMatch(modern, /<link[^>]*hero-bg/, user);
    // In their place it asks for the new design's own sheet and code, which nobody else's page does.
    const own = modern.match(/<link [^>]*\bdata-new-design\b[^>]*>\n/g);
    assert.deepEqual(own, ['<link rel="preload" as="style" data-new-design href="__NEW_DESIGN_CSS__">\n', '<link rel="preload" as="script" data-new-design href="__NEW_DESIGN_JS__" fetchpriority="low">\n'], user);
    const without = html => own.reduce((left, line) => left.replace(line, ''), html);
    assert.doesNotMatch(plain, /<link[^>]*data-new-design/, user);
    assert.equal(without(modern), plain.replace(/<link [^>]*hero-bg[^>]*>\n/g, ''), 'nothing else is left out: ' + user);
    assert.equal(plain.split('\n').length, modern.split('\n').length);
    // The new design writes the site's name in the header of a phone in this font.
    assert.match(modern, /<link rel="preload" as="font"/);
    // Whoever has not said so, or not for this account, has the old design, and its page asks for its background.
    for (const said of ['w3battle_design=', 'w3battle_design=new', cookie + '0', 'x' + cookie, cookie + '; ' + cookie, cookie + '; w3battle_design=classic', cookie.replace('=', ' ='), 'w3battle:design:v2:' + scope + '=new'])
      assert.equal(await page('/', user, said), plain, said);
    const other = await page('/ladder', user, cookie);
    assert.deepEqual(own.map(line => other.split(line).length), [2, 2], 'every page of the new design asks for its files');
    assert.equal(without(other), await page('/ladder', user), 'and for none of the home page\'s top, as any other');
    // The code is asked for after the page's own, which comes first then, and is run first.
    for (const html of [modern, other]) assert.ok(html.indexOf(own[1]) > html.indexOf('</footer>') && html.indexOf(own[0]) < html.indexOf('</head>'), user);
  }
  assert.equal(new Set(Object.values(scopes)).size, 3);
  assert.equal(await page('/', 'alice', 'w3battle_design=' + scopes.bob), await page('/', 'alice'), 'one account\'s choice says nothing of another\'s');
  assert.equal(await page('/', 'alice', 'w3battle_design=guest'), await page('/', 'alice'), 'nor a guest\'s');
  // The styles would ask for it as well, while the new design's own sheet and code are on their way.
  const read = name => fs.readFile(new URL('../web/' + name, import.meta.url), 'utf8'), styles = await read('styles/integration.css');
  const guard = styles.indexOf('\nhtml.d2.new-design:not(.new-design-load-error) .hero.d2hero::before { background-image: none; }\n');
  assert.ok(guard > styles.lastIndexOf('/hero-bg'), 'after both of the rules that draw it');
  assert.doesNotMatch(await read('new-design/design.css'), /hero-bg/);
});

test('the page tells the server which design is chosen, at every page and before the switch reloads it', async t => {
  const env = await fixture(t), template = await fs.readFile(new URL('../web/index.html', import.meta.url), 'utf8');
  env.ASSETS = { fetch: async () => new Response(template) };
  const asked = async cookie => /hero-bg\.webp/.test((await (await webPage(webRequest('/', { cookie }), env)).text()).match(/<head>[\s\S]*<\/head>/)[0]);
  const visitor = browser();
  // Everybody starts with the old design, and nothing is stored for it.
  let page = await visitor.open('guest');
  assert.deepEqual([page.modern, visitor.cookies()], [false, '']);
  assert.equal(await asked(visitor.cookies()), true);
  // The switch: the server knows before the page is asked for again, so that the very next one is right, both ways.
  page.press();
  assert.deepEqual(visitor.happened, ['reload with w3battle_design=guest']);
  assert.equal(await asked(visitor.cookies()), false);
  page = await visitor.open('guest');
  assert.deepEqual([page.modern, visitor.cookies()], [true, 'w3battle_design=guest']);
  page.press();
  assert.deepEqual(visitor.happened.slice(1), ['reload with nothing']);
  assert.equal(await asked(visitor.cookies()), true);
  assert.equal((await visitor.open('guest')).modern, false);
  // A choice made before the site had this cookie, and a cookie that has outlived its choice: right from the next page on.
  const earlier = browser({ 'w3battle:design:v2:guest': 'new' });
  await earlier.open('guest');
  assert.equal(earlier.cookies(), 'w3battle_design=guest');
  delete earlier.saved['w3battle:design:v2:guest'];
  assert.equal((await earlier.open('guest')).modern, false);
  assert.equal(earlier.cookies(), '');
  // Signed in, it is the account's own choice that counts.
  const signedIn = browser({ 'w3battle:design:v2:guest': 'new', 'w3battle:design:v2:0123456789abcdef01234567': 'classic' });
  await signedIn.open('guest');
  await signedIn.open('0123456789abcdef01234567');
  assert.equal(signedIn.cookies(), '');
  // A browser that stores nothing, or takes no cookies, opens the site all the same.
  assert.equal((await browser().open('guest', { storage: false, cookie: false })).modern, false);
  const without = browser({ 'w3battle:design:v2:guest': 'new' });
  page = await without.open('guest', { cookie: false });
  assert.equal(page.modern, true);
  page.press();
  assert.deepEqual([without.saved['w3battle:design:v2:guest'], without.happened], ['classic', ['reload with nothing']]);
});

test('a new design that could not be fetched leaves the old top with its background', async () => {
  const open = () => browser({ 'w3battle:design:v2:guest': 'new' }).open('guest');
  const page = await open();
  assert.deepEqual([...page.classes], ['new-design', 'new-design-loading', 'rail-preview', 'preview-palette-active']);
  await page.file('link', 'load');
  await page.file('script', 'load');
  assert.deepEqual([...page.classes], ['new-design', 'rail-preview', 'preview-palette-active']);
  // By this class the styles give the background back (html.d2.new-design:not(.new-design-load-error), web/styles/integration.css).
  // The class of the new design's header goes: without its code the old header would stand in the new one's places.
  const noSheet = await open();
  await noSheet.file('link', 'error');
  assert.deepEqual([...noSheet.classes], ['new-design', 'preview-palette-active', 'new-design-load-error']);
  const noCode = await open();
  await noCode.file('link', 'load');
  await noCode.file('script', 'error');
  assert.deepEqual([...noCode.classes], ['new-design', 'preview-palette-active', 'new-design-load-error']);
});

test('the new design\'s code is asked for in the head, once, and run after the page\'s own', async () => {
  const page = await browser({ 'w3battle:design:v2:guest': 'new' }).open('guest'), sheet = page.made.find(one => one.rel === 'stylesheet'), early = page.made.filter(one => one.rel === 'preload');
  assert.deepEqual(early.map(one => [one.tag, one.as, one.href, one.fetchPriority]), [['link', 'script', '__NEW_DESIGN_JS__', 'low']]);
  assert.equal(sheet.href, '__NEW_DESIGN_CSS__');
  // Asked for is not run: the file is started when the sheet is here, which the page's own code looks at when it has run.
  assert.equal(page.made.filter(one => one.tag === 'script' && one.src === '__NEW_DESIGN_JS__').length, 0);
  await page.file('link', 'load');
  assert.equal(page.made.filter(one => one.tag === 'script' && one.src === '__NEW_DESIGN_JS__').length, 1, 'from the same address');
  // Whoever has the old design asks for neither.
  assert.deepEqual((await browser().open('guest')).made.filter(one => /NEW_DESIGN/.test(one.href || one.src)), []);
});

test('a page whose code does not come is shown after a while, without the new design\'s header', async () => {
  const open = async () => { const page = await browser({ 'w3battle:design:v2:guest': 'new' }).open('guest'), [late, ms] = page.timers.at(-1); assert.equal(ms, 15000); return { ...page, late }; };
  const waiting = await open();
  waiting.late();
  assert.deepEqual([...waiting.classes], ['new-design', 'preview-palette-active']);
  // When it is the page's own code that has not come, the palette's colours are not here either.
  const bare = await open();
  delete bare.window.W3_NEW_DESIGN;
  bare.late();
  assert.deepEqual([...bare.classes], ['new-design']);
  // When everything has come in time nothing changes any more.
  const drawn = await open();
  await drawn.file('link', 'load');
  await drawn.file('script', 'load');
  drawn.late();
  assert.deepEqual([...drawn.classes], ['new-design', 'rail-preview', 'preview-palette-active']);
});

test('the first frame has the theme and the colours chosen in the palette', async () => {
  const open = async palette => { const page = await browser({ 'w3battle:design:v2:guest': 'new', ...(palette === undefined ? {} : { 'w3battle:palette:v1': palette }) }).open('guest'); return [page.root.dataset.designTheme, { ...page.own }]; };
  assert.deepEqual(await open(JSON.stringify({ theme: 'light', accent: '#3b82f6', look: { '--preview-bg': '#f7eee7', '--preview-accent-vivid': '#3b82f6' } })),
    ['light', { '--preview-bg': ['#f7eee7', 'important'], '--preview-accent-vivid': ['#3b82f6', 'important'] }]);
  // Nothing chosen, a choice kept before the site kept its colours, and a storage that holds something else.
  assert.deepEqual(await open(), ['dark', {}]);
  assert.deepEqual(await open(JSON.stringify({ theme: 'light' })), ['light', {}]);
  assert.deepEqual((await open('{'))[1], {});
});
