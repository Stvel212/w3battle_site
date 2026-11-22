import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';
import { fixture, webRequest } from './web-auth-helpers.js';
import { webPage } from '../src/web-page.js';
import { client } from './web-client-helpers.js';

test('the page tells a visitor who is not signed in, and only the home page asks for its banner', async t => {
  const env = await fixture(t);
  const template = await fs.readFile(new URL('../web/index.html', import.meta.url), 'utf8');
  env.ASSETS = { fetch: async () => new Response(template) };
  const page = async (path, user) => (await webPage(webRequest(path, {user}), env)).text();
  const home = await page('/'), ladder = await page('/ladder');
  assert.match(home, /<html data-design-default="classic" data-design-scope="guest" data-signed-out /);
  assert.doesNotMatch(await page('/', 'alice'), /data-signed-out/);
  // A lookup that failed says nothing: the page then asks /auth/me itself.
  assert.doesNotMatch(await (await webPage(webRequest('/', {user:'alice'}), {...env, DB:{prepare(){throw Error('down');}}})).text(), /data-signed-out/);
  const preload = home.match(/<link rel="preload" as="image" data-home-only href="([^"]+)" imagesrcset="([^"]+)" imagesizes="([^"]+)"/);
  assert.ok(preload, 'the home page asks for its banner with the page');
  assert.doesNotMatch(ladder, /data-home-only/);
  assert.doesNotMatch(ladder, /rel="preload"/, 'another page asks for none of the home page\'s pictures');
  assert.match(ladder, /w3battle_favicon\.ico/, 'the rest of the head is left as it is');
  // The picture asked for is the one the home page draws at its top, and no other.
  // The background of the top, the wide one or the phone's by the width of the screen, as the styles draw it.
  const tops = [...home.matchAll(/<link rel="preload" as="image" data-home-only href="([^"]+)" media="\(([a-z-]+): ([\d.]+)px\)" fetchpriority="high">/g)];
  assert.deepEqual(tops.map(top => [top[2], top[3]]), [['min-width', '760.01'], ['max-width', '760']], 'between them every width has one');
  const styles = await fs.readFile(new URL('../web/styles/integration.css', import.meta.url), 'utf8');
  assert.ok(styles.match(/html\.d2 \.hero\.d2hero::before \{[^}]*\}/)[0].includes('url(' + tops[0][1] + ')'));
  assert.ok(styles.includes('@media (max-width: 760px) { html.d2 .hero.d2hero::before { background-image: url(' + tops[1][1] + '); } }'));
  await fs.access(new URL('../public' + tops[1][1], import.meta.url));
  assert.equal(home.match(/rel="preload"/g).length, 4);
  assert.doesNotMatch(home, /href="[^"]*\/hero\.webp"/, 'not the background of the earlier home page, which is drawn nowhere');
  // The banner drawn by the page is the one asked for: a banner changed in one place only would be downloaded twice.
  const banner = await fs.readFile(new URL('../web/modules/29-home-banner.js', import.meta.url), 'utf8');
  assert.ok(banner.includes(`src="${preload[1]}" srcset="${preload[2]}" sizes="${preload[3]}"`));
  for (const file of preload[2].split(', ').map(part => part.split(' ')[0]))
    await fs.access(new URL('../public' + file, import.meta.url));
});

test('the home page carries the top that the code will draw, and no other page does', async t => {
  const env = await fixture(t);
  const template = await fs.readFile(new URL('../web/index.html', import.meta.url), 'utf8');
  env.ASSETS = { fetch: async () => new Response(template) };
  const page = async path => (await webPage(webRequest(path), env)).text();
  const home = await page('/'), carried = home.match(/<div id="app" aria-live="polite">(.*?)<\/div>\n<footer>/s)[1];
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
  assert.match(home, /<link rel="preload" as="font" type="font\/otf" data-home-only href="[^"]+friz-quadrata-bold\.otf" media="\(max-width: 600px\)" crossorigin>/);
  const head = await fs.readFile(new URL('../web/new-design/bootstrap.js', import.meta.url), 'utf8');
  assert.ok(head.includes("root.classList.add('no-home-shell')"));
});

test('every page is sent its data and code as two lines to start from, the home page behind its pictures', async t => {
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
    assert.deepEqual([...other.matchAll(/<link rel="preload" as="script" href="([^"]+)" data-start>/g)].map(m => m[1]),
      ['/assets/site-v1/data-0123456789abcdef.js', '/assets/site-v1/app-fedcba9876543210.js'], path);
    assert.doesNotMatch(other, /<script[^>]*(?:data|app)-[a-f0-9]{16}\.js/, path);
  }
});

test("the head's script starts the home page's data and code: after the first frame when the carried top is shown, at once otherwise", async () => {
  const bootstrap = (await fs.readFile(new URL('../web/new-design/bootstrap.js', import.meta.url), 'utf8'))
    .replaceAll('__LANGUAGE_PACKS__', '{}').replaceAll('__LANGUAGES__', '["ru","en"]');
  // A page as the head's script meets it: still being read, with or without the two lines and the carried top.
  const open = ({ lines = 2, top = 'shown', visible = true, observer = true, pictures = false, styles = false } = {}) => {
    const started = [], on = {}, timers = [], watching = [], made = [], carried = top === 'none' ? null : { offsetParent: top === 'shown' ? {} : null };
    const links = ['/data.js', '/app.js'].slice(0, lines).map(href => ({ href }));
    const document = { readyState: 'loading', visibilityState: visible ? 'visible' : 'hidden',
      documentElement: { dataset: {}, classList: { add() {} } }, head: { append() {} },
      body: { append(node) { started.push([node.src, node.async]); } },
      createElement: () => { const node = { dataset: {}, on: {}, addEventListener(type, fn) { node.on[type] = fn; } }; made.push(node); return node; },
      addEventListener(type, fn) { on[type] = fn; },
      querySelector: selector => selector === 'link[data-start]' ? links[0] ?? null
        : selector === 'link[data-styles]' ? (styles ? { href: '/style.css' } : null)
        : selector === '#app > [data-shell]' ? carried : null,
      querySelectorAll: selector => selector === 'link[data-start]' ? links : [] };
    class Observer { constructor(fn) { this.fn = fn; } observe(options) { watching.push([this, options]); } disconnect() { this.gone = true; } }
    if (pictures) Observer.supportedEntryTypes = ['paint', 'largest-contentful-paint'];
    vm.runInContext(bootstrap, vm.createContext({ window: {}, document, localStorage: { getItem: () => null },
      setTimeout: (fn, ms) => timers.push([fn, ms]), ...(observer ? { PerformanceObserver: Observer } : {}) }));
    on.DOMContentLoaded();
    const paint = name => watching[0][0].fn({ getEntriesByName: asked => asked === name ? [{}] : [] }, watching[0][0]);
    const largest = entry => watching[1][0].fn({ getEntries: () => [entry] }, watching[1][0]);
    return { started, on, timers, watching, paint, largest, carried, sheet: made.find(node => node.rel === 'stylesheet') };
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
  // The whole style sheet is put to use by this script and waited for by the code, on any page.
  const plain = open({ top: 'none', styles: true });
  assert.equal(plain.sheet.href, '/style.css');
  assert.deepEqual(plain.started, [], 'the code would draw the page unstyled');
  plain.sheet.on.load();
  assert.deepEqual(plain.started, both);
  const shown = open({ styles: true });
  shown.sheet.on.load();
  assert.deepEqual(shown.started, [], 'the styles are in, the first frame is not');
  shown.paint('first-contentful-paint');
  assert.deepEqual(shown.started, both);
  // A sheet that could not be had does not leave the page without its code.
  const failed = open({ top: 'none', styles: true });
  failed.sheet.on.error();
  assert.deepEqual(failed.started, both);
  // Nor does one whose arrival is never told: after fifteen seconds the code is started without it.
  const silent = open({ top: 'none', styles: true });
  assert.deepEqual(silent.started, []);
  silent.timers.find(([, ms]) => ms === 15000)[0]();
  assert.deepEqual(silent.started, both);
  silent.sheet.on.load();
  assert.deepEqual(silent.started, both, 'started once');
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
    assert.doesNotMatch(html, /Balkron|Crow|web_sessions/);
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
