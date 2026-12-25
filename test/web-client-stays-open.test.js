import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { client } from './web-client-helpers.js';
import { smallDocument } from './small-dom.js';

// A page opened by its address is drawn a second time when the start's answers have come, 1-2 s after the first one, and a
// third time for a language pack that is late (web/modules/99-boot-00.js). What the visitor has opened meanwhile - the
// phone's menu, the list of the hosts, the window of who plays now, the bell - closed by itself then. It stays open now,
// with its new words; going to a page, the closing button and Escape close it as before.

const boot = await fs.readFile(new URL('../web/modules/99-boot-00.js', import.meta.url), 'utf8');
const body = /<body>([\s\S]*)<\/body>/.exec(await fs.readFile(new URL('../web/index.html', import.meta.url), 'utf8'))[1];
const alice = { id: '104', battletag: 'Alice#1234', role: 'player', country: 'DE' }, room = '[MMR>1000]SurvChaos #101', soon = ms => new Date(Date.now() + ms).toISOString();
const hosts = () => ({ source: 'host', updated_at: soon(0), bots: [{ id: 'bot1', nickname: 'Coral', region: 'EU', mmr: 1000, state: 'lobby', seen_at: soon(0), host_lobby: room, players: 1, nicknames: ['Bob'], roster_until: soon(20000), map_title: 'Survival Chaos Reborn 1.59c' }] });

// The site opened at `path` and drawn once. `known`: whom its page names; `told`: who has opened it, as the server says later.
async function open({ phone = false, path = '/ladder', known = { signedOut: '' }, told = null } = {}) {
  const page = smallDocument(body), events = new EventTarget(), place = new URL('https://w3battle.net' + path), frames = [];
  Object.assign(page.documentElement.dataset, { designDefault: 'classic', ...known });
  let come;
  const players = new Promise(ok => { come = ok; }), reply = (status, value) => ({ ok: status === 200, status, headers: new Headers(), json: async () => value });
  const answers = { '/auth/me': () => told ? reply(200, told) : reply(401, { error: 'unauthorized' }), '/chat/users': () => players, '/v1/bots': () => reply(200, hosts()),
    '/v1/activity': () => reply(200, { players: 41, lobby_players: 1, updated_at: soon(0) }), '/notify/list': () => reply(200, { unseen: 0, items: [{ kind: 'useful', by: 'Bob#2345', at: 1, build: { id: 5, title: 'Gnolls' } }] }) };
  const goes = (_, __, url) => { place.href = new URL(url, place).href; }, media = query => ({ matches: phone && query.includes('max-width: 760px'), addEventListener() {} });
  const c = await client({ document: page, location: place, history: { state: null, pushState: goes, replaceState: goes }, Event, AbortController, matchMedia: media, scrollX: 0, scrollY: 0, innerWidth: 390, innerHeight: 800, performance, getComputedStyle: () => ({ zoom: '1' }),
    fetcher: async url => answers[new URL(url, place).pathname]?.() ?? reply(503, { error: 'unavailable' }), requestAnimationFrame: done => frames.push(done) });
  for (const target of [c.context, c.context.window]) Object.assign(target, { matchMedia: media, scrollY: 340, addEventListener: (...told) => events.addEventListener(...told), dispatchEvent: event => events.dispatchEvent(event) });
  c.context.MutationObserver = class { observe() {} };
  c.run('route = undefined; for (const name of Object.keys(pages)) pages[name] = () => { app.innerHTML = `<main class="page">${name}</main>`; };'), c.run(boot);
  const settled = async () => { for (let i = 0; i < 30; i++) await new Promise(setImmediate), frames.splice(0).forEach(done => done()); };
  await settled();
  return { c, page, settled, one: selector => page.querySelector(selector), has: () => page.activeElement,
    rest: async () => { come(reply(200, { users: [] })), await settled(); }, language: async code => { await c.get('langSet')(code, true), await settled(); },
    async press(selector) { page.querySelector(selector).press(), await settled(); }, key: name => page.activeElement.dispatch('keydown', { key: name }), back: () => (events.dispatchEvent(new Event('popstate')), settled()),
    opened: () => page.body.children.filter(el => el.inert).length };
}
// That it is this very element. Not `assert.equal`: to tell how two elements differ it would write out the whole page.
const is = (one, other, message = 'another element') => assert.ok(one === other, message);
// The three drawings a page may get after the visitor has used it: nothing new, another account, another language.
const again = { 'the rest of the start\'s answers': [{}, 'Profile|Sign in'], 'an account that was not known': [{ known: {}, told: alice }, 'Profile'], 'a language pack that was late': [{}, 'Войти', 'ru'] };

for (const [name, [who, words, code]] of Object.entries(again)) test(`the phone's menu stays open through the drawing for ${name}`, async () => {
  const site = await open({ phone: true, ...who }), { one, has, page } = site;
  await site.press('#mobile-menu-toggle');
  assert.equal(one('#mobile-menu').hidden, false);
  is(has(), one('.mobile-menu-close'));
  const behind = site.opened();
  assert.ok(behind && page.body.style.position === 'fixed', 'the page behind the menu is switched off');
  // The visitor has gone down the menu and stands at a link.
  one('.mobile-menu-panel').scrollTop = 120, one('.mobile-menu [data-mobile-route="tournaments"]').focus();
  await site.rest(), code && await site.language(code);
  assert.equal(one('#mobile-menu').hidden, false);
  assert.equal(one('#mobile-menu-toggle').getAttribute('aria-expanded'), 'true');
  assert.equal(one('.mobile-menu-panel').scrollTop, 120);
  is(has(), one('.mobile-menu [data-mobile-route="tournaments"]'));
  assert.match(one('.mobile-dock [data-mobile-route="me"]').textContent, new RegExp(`^(${words})$`));
  assert.equal(one('.mobile-dock [data-mobile-route="ladder"]').getAttribute('aria-current'), 'page');
  assert.ok(site.opened() >= behind && page.body.style.position === 'fixed');
  // Closed, it gives everything back: the page behind it, its scroll and the focus of the button that opened it.
  await site.press('.mobile-menu-close');
  assert.equal(one('#mobile-menu').hidden, true);
  assert.deepEqual([site.opened(), page.body.style.position ?? '', one('#mobile-menu-toggle').getAttribute('aria-expanded')], [0, '', 'false']);
});

test('the focus goes back to the button that opened the menu, drawn anew meanwhile', async () => {
  const site = await open({ phone: true });
  site.one('#mobile-menu-toggle').focus();
  const first = site.one('#mobile-menu-toggle');
  await site.press('#mobile-menu-toggle'), await site.language('ru');
  assert.ok(site.one('#mobile-menu-toggle') !== first);
  site.key('Escape');
  assert.equal(site.one('#mobile-menu').hidden, true);
  is(site.has(), site.one('#mobile-menu-toggle'));
});

test('a menu that says the same is not written again', async () => {
  const site = await open({ phone: true }), tile = site.one('.mobile-menu-tile');
  await site.rest();
  is(site.one('.mobile-menu-tile'), tile);
  // Nor when the count of the players in it has changed: that is written where it stands.
  assert.match(site.one('.mobile-menu [data-game-activity]').textContent, /41/);
});

for (const phone of [true, false]) test(`the list of the hosts stays open through every drawing, on a ${phone ? 'phone' : 'computer'}`, async () => {
  const site = await open({ phone }), { one, has } = site;
  await site.press('.host-trigger');
  const list = one('#host-list'), copy = () => one('[data-host-copy]');
  assert.ok(!list.hidden && copy(), 'the rooms have come');
  copy().focus();
  await site.rest();
  assert.equal(list.hidden, false);
  is(has(), copy());
  await site.language('ru');
  // The list is the same element: put in anew it would come up from below once more.
  is(one('#host-list'), list);
  assert.ok(!list.hidden && !one('.host-panel').hidden);
  assert.match(one('#host-heading').textContent, /Статус ботов/);
  assert.match(one('.host-trigger').textContent, /Хост-боты/);
  assert.equal(one('.host-trigger').getAttribute('aria-expanded'), 'true');
  is(has(), copy(), 'the focus is on the same button');
  assert.equal(copy().dataset.hostCopy, room);
  site.key('Escape');
  assert.equal(list.hidden, true);
  is(has(), one('.host-trigger'));
});

test('a list opened on a page that has no button for it stays as well', async () => {
  const site = await open({ path: '/forum' }), panel = site.one('.host-panel');
  assert.equal(panel.hidden, true);
  site.c.get('openHostPanel')();
  await site.rest(), await site.language('ru');
  assert.ok(!panel.hidden && !site.one('#host-list').hidden);
  await site.press('.host-dismiss');
  assert.equal(panel.hidden, true);
});

for (const phone of [true, false]) test(`the window of who plays stands by the counter drawn anew, ${phone ? 'in the phone\'s menu' : 'in the header'}`, async () => {
  const site = await open({ phone }), { one, has } = site, place = phone ? '.mobile-menu' : '#nav';
  phone && await site.press('#mobile-menu-toggle');
  // In a browser the header's own menu is hidden on a phone.
  one('#nav').hidden = phone;
  const counter = () => one(place + ' [data-game-activity]'), first = counter();
  first.focus(), await site.press(place + ' [data-game-activity]');
  assert.equal(one('#game-activity-popover').hidden, false);
  await site.rest(), await site.language('ru');
  assert.ok(counter() !== first);
  assert.equal(one('#game-activity-popover').hidden, false);
  is(site.c.run('GAME_ACTIVITY.anchor'), counter());
  assert.equal(counter().getAttribute('aria-expanded'), 'true');
  is(has(), counter());
  // Escape in the phone's menu is the menu's own; there a press beside the window closes it.
  phone ? await site.press('.mobile-menu-heading') : site.key('Escape');
  assert.equal(one('#game-activity-popover').hidden, true);
  is(has(), counter());
  // Without its counter it has no place to stand at.
  await site.press(place + ' [data-game-activity]');
  counter().hidden = true, counter().remove(), site.c.run('gameActivityPosition()');
  assert.equal(one('#game-activity-popover').hidden, true);
});

test('the window of who plays goes with the phone\'s menu it was opened from, and works when that is opened again', async () => {
  const site = await open({ phone: true }), { one } = site, counter = '.mobile-menu [data-game-activity]';
  await site.rest();
  for (const close of [() => site.key('Escape'), () => one('.mobile-menu-close').press(), () => site.back()]) {
    await site.press('#mobile-menu-toggle');
    one(counter).focus(), await site.press(counter);
    const panel = one('#game-activity-popover');
    assert.deepEqual([panel.hidden, !!panel.inert, one(counter).getAttribute('aria-expanded')], [false, false, 'true']);
    await close();
    assert.deepEqual([one('#mobile-menu').hidden, panel.hidden, !!panel.inert, one(counter).getAttribute('aria-expanded')], [true, true, false, 'false']);
    assert.equal(site.opened(), 0);
  }
});

test('the bell\'s window stays open', async () => {
  const site = await open({ known: { account: JSON.stringify(alice) } });
  await site.press('#bellbtn');
  assert.match(site.one('#bellpop').textContent, /Gnolls/);
  await site.rest(), await site.language('ru');
  assert.match(site.one('#bellpop').textContent, /Gnolls/);
  assert.equal(site.one('#bellbtn').getAttribute('aria-expanded'), 'true');
});

test('going to a page closes the menu and the list, to the same page too', async () => {
  for (const [opens, box, links] of [['#mobile-menu-toggle', '#mobile-menu', ['.mobile-menu [data-mobile-route="matches"]', '.mobile-menu [data-mobile-route="ladder"]']], ['.host-trigger', '#host-list', ['.host-guide', '.host-map']]]) {
    for (const link of [...links, null]) {
      const site = await open({ phone: true });
      await site.rest(), await site.press(opens);
      assert.equal(site.one(box).hidden, false);
      // Without a link: the browser's own button.
      link ? await site.press(link) : await site.back();
      assert.equal(site.one(box).hidden, true, `${box} by ${link || 'the way back'}`);
      assert.equal(site.opened(), 0);
    }
  }
});
