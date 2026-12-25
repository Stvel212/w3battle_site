// How the site opens for a visitor whose page names the account: the header and the menu are drawn for it at once,
// the page itself only the second time (web/modules/20-ui-05.js, web/modules/99-boot-00.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { client, plain } from './web-client-helpers.js';

const boot = await fs.readFile(new URL('../web/modules/99-boot-00.js', import.meta.url), 'utf8');
const account = { battletag: 'Alice#1234', role: 'moderator', balance: 'developer', country: 'DE', discord: null, discordLink: false };

// A page being opened: the parts of the header the start draws, and an answer about the players that comes when told to.
async function open(dataset, path = '/ladder') {
  const parts = new Map(), clicks = [], asked = [], events = new EventTarget();
  const node = () => ({ innerHTML: '', textContent: '', hidden: false, dataset: {}, style: {}, isConnected: true, setAttribute() {}, removeAttribute() {}, remove() {}, append() {},
    classList: { toggle() {}, add() {}, remove() {}, contains: () => false }, querySelector: () => node(), querySelectorAll: () => [], addEventListener() {}, getAttribute: () => null });
  const part = selector => parts.get(selector) ?? parts.set(selector, node()).get(selector);
  const root = Object.assign(node(), { dataset: { designDefault: 'classic', ...dataset } });
  // The page that stands in its holder, and how each drawing brought its own in: rising into its place or at once.
  const marks = new Set(), stood = [], entrances = [];
  Object.assign(part('#app'), { querySelector: selector => selector === '.page' ? stood.at(-1) ?? null : node(), classList: { toggle: (name, on) => on ? marks.add(name) : marks.delete(name) } });
  let answer;
  const players = new Promise(resolve => { answer = resolve; });
  const reply = (status, body) => ({ ok: status === 200, status, headers: new Headers(), json: async () => body });
  const place = new URL('https://w3battle.net' + path);
  const c = await client({
    document: { documentElement: root, body: node(), hidden: false, querySelectorAll: () => [], createElement: node,
      querySelector: selector => ['#app', '#nav', '#login', '#userchip', '#bellbtn', '#lang', '#foot'].includes(selector) ? part(selector) : null,
      getElementById: id => id === 'mobile-navigation' ? part('#' + id) : null,
      addEventListener: (name, listener) => name === 'click' && clicks.push(listener) },
    fetcher: async url => {
      const { pathname } = new URL(url, 'https://w3battle.net');
      asked.push(pathname);
      if (pathname === '/chat/users') return players;
      return pathname === '/auth/me' ? reply(200, { id: '104', ...account }) : reply(503, { error: 'unavailable' });
    },
    location: place, Event,
    history: { state: null, pushState: (_, __, url) => { place.href = new URL(url, place).href; }, replaceState: (_, __, url) => { place.href = new URL(url, place).href; } },
  });
  for (const target of [c.context, c.context.window])
    Object.assign(target, { addEventListener: (...told) => events.addEventListener(...told), dispatchEvent: event => events.dispatchEvent(event) });
  c.context.MutationObserver = class { observe() {} };
  // Whom each drawing of a page was made for.
  c.context.drawn = [];
  c.context.enter = () => { stood.push({ style: {} }); entrances.push(marks.has('drawn-again') ? 'at once' : 'rises'); };
  c.run('route=undefined;for(const name of ["ladder","me","admin"])pages[name]=()=>{drawn.push([name,me()]);enter();};');
  c.run(boot);
  return { c, asked, header: () => ({ name: !part('#userchip').hidden && /Alice/.test(part('#userchip').innerHTML), flag: /flags-v1\/de\.svg/.test(part('#userchip').innerHTML),
    bell: !part('#bellbtn').hidden, signIn: !part('#login').hidden, staff: /data-k="admin"/.test(part('#nav').innerHTML), board: /data-k="devboard"/.test(part('#nav').innerHTML),
    phone: part('#mobile-navigation').innerHTML.match(/data-mobile-route="me".*?<span>(.*?)<\/span>/s)[1] }),
    drawn: () => plain(c.context.drawn), entrances, stood,
    async rest() { answer(reply(200, { users: [] })); for (let i = 0; i < 30; i++) await new Promise(setImmediate); },
    click(href) {
      const link = { target: '', hasAttribute: () => false, getAttribute: () => href };
      for (const listener of clicks) listener({ button: 0, preventDefault() {}, target: { closest: selector => selector === 'a[href]' ? link : null } });
    } };
}
const signedIn = { name: true, flag: true, bell: true, signIn: false, staff: true, board: true, phone: 'Profile' };
const nobody = { name: false, flag: false, bell: false, signIn: true, staff: false, board: false, phone: 'Sign in' };

test('the header and the menu are drawn for the account the page names, before anything has answered', async () => {
  const page = await open({ account: JSON.stringify(account) });
  assert.deepEqual(page.header(), signedIn);
  assert.deepEqual(page.drawn(), [['ladder', null]], 'the page itself is not drawn for the account yet: it is drawn twice, and would ask for the account\'s data twice');
  await page.rest();
  assert.deepEqual(page.drawn(), [['ladder', null], ['ladder', 'Alice#1234']]);
  assert.deepEqual(page.header(), signedIn, 'nothing in the header has changed');
  assert.ok(!page.asked.includes('/auth/me'));
});

test('the second drawing of the page that is open does not bring it in anew', async () => {
  const page = await open({ signedOut: '' });
  assert.deepEqual(page.entrances, ['rises']);
  await page.rest();
  assert.deepEqual(page.entrances, ['rises', 'at once']);
  // The next page comes in as ever, and the one that is left keeps still when the mark goes.
  page.click('/me');
  assert.deepEqual(page.entrances, ['rises', 'at once', 'rises']);
  assert.deepEqual(page.stood.map(one => one.style.animation), ['none', 'none', undefined]);
  const css = await fs.readFile(new URL('../web/styles/style-1.css', import.meta.url), 'utf8');
  assert.match(css, /\n  \.page \{\s*animation: rise [^}]*\}\s*\.drawn-again \.page \{\s*animation: none;\s*\}/);
});

test('a click on a link before the site has opened whole draws its page for the account at once', async () => {
  const page = await open({ account: JSON.stringify(account) });
  page.click('/me');
  assert.deepEqual(page.drawn(), [['ladder', null], ['me', 'Alice#1234']]);
});

test('an address that forwards by itself while the site opens does not draw for the account twice', async () => {
  const page = await open({ account: JSON.stringify(account) }, '/tournament/new');
  assert.deepEqual(page.drawn(), [['admin', null]]);
  await page.rest();
  assert.deepEqual(page.drawn(), [['admin', null], ['admin', 'Alice#1234']]);
});

test('a page that names nobody asks who has opened it, and one opened by a guest does not', async () => {
  const unknown = await open({});
  assert.deepEqual(unknown.header(), { ...nobody, signIn: false }, 'neither the account nor the way to sign in is shown yet');
  await unknown.rest();
  assert.deepEqual(unknown.header(), signedIn);
  assert.equal(unknown.asked.filter(path => path === '/auth/me').length, 1);
  const guest = await open({ signedOut: '' });
  assert.deepEqual(guest.header(), nobody);
  await guest.rest();
  assert.deepEqual(guest.drawn(), [['ladder', null], ['ladder', null]]);
  assert.ok(!guest.asked.includes('/auth/me'));
});
