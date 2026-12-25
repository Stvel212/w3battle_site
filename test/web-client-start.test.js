// How the site opens for a visitor whose page names the account: the header, the menu and the page itself are drawn for it
// at once (web/modules/20-ui-05.js), and the page is drawn twice but asks for its data once (web/modules/99-boot-00.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { client, plain } from './web-client-helpers.js';

const boot = await fs.readFile(new URL('../web/modules/99-boot-00.js', import.meta.url), 'utf8');
const account = { battletag: 'Alice#1234', role: 'moderator', balance: 'developer', country: 'DE', discord: null, discordLink: false };

// A page being opened: the parts of the header the start draws, and an answer about the players that comes when told to.
async function open(dataset, path = '/ladder', { reads } = {}) {
  const parts = new Map(), clicks = [], inputs = [], asked = [], watched = [], timers = [], events = new EventTarget();
  const node = () => ({ innerHTML: '', textContent: '', hidden: false, dataset: {}, style: {}, isConnected: true, setAttribute() {}, removeAttribute() {}, remove() {}, append() {}, insertBefore() {},
    classList: { toggle() {}, add() {}, remove() {}, contains: () => false }, querySelector: () => node(), querySelectorAll: () => [], addEventListener() {}, getAttribute: () => null });
  const footer = new Set(['data-waits']);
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
      querySelector: selector => ['#app', '#nav', '#login', '#userchip', '#bellbtn', '#lang', '#foot', '#app + footer'].includes(selector) ? part(selector) : null,
      getElementById: id => id === 'mobile-navigation' ? part('#' + id) : null,
      addEventListener: (name, listener) => ({ click: clicks, input: inputs })[name]?.push(listener) },
    fetcher: async url => {
      const { pathname } = new URL(url, 'https://w3battle.net');
      asked.push(pathname);
      if (pathname === '/chat/users') return players;
      if (pathname.startsWith('/read/')) return reply(200, {});
      if (pathname === '/notify/list') return reply(200, { unseen: 0, items: [] });
      return pathname === '/auth/me' ? reply(200, { id: '104', ...account }) : reply(503, { error: 'unavailable' });
    },
    location: place, Event, scrollX: 0, scrollY: 0, setTimeout: (told, wait) => { timers.push([told, wait]); },
    history: { state: null, pushState: (_, __, url) => { place.href = new URL(url, place).href; }, replaceState: (_, __, url) => { place.href = new URL(url, place).href; } },
  });
  for (const target of [c.context, c.context.window])
    Object.assign(target, { addEventListener: (...told) => events.addEventListener(...told), dispatchEvent: event => events.dispatchEvent(event) });
  c.context.MutationObserver = class { constructor(told) { this.told = told; } observe(...what) { watched.push([this.told, ...what]); } };
  part('#app + footer').toggleAttribute = (name, on) => { on ? footer.add(name) : footer.delete(name); };
  // Whom each drawing of a page was made for.
  c.context.drawn = [];
  c.context.enter = () => { stood.push({ style: {} }); entrances.push(marks.has('drawn-again') ? 'at once' : 'rises'); };
  c.run('route=undefined;for(const name of ["ladder","me","admin"])pages[name]=()=>{drawn.push([name,me()]);enter();};');
  // A page that shows what it has read: the list, and then a thing of the list.
  c.context.shown = [];
  if (reads) c.run('pages.ladder=async()=>{const drawing=route.generation;for(const at of ["/read/list","/read/one"])await(await fetch(at)).json();shown.push(drawing);};');
  c.run(boot);
  const settled = async () => { for (let i = 0; i < 30; i++) await new Promise(setImmediate); };
  return { c, settled, asked, header: () => ({ name: !part('#userchip').hidden && /Alice/.test(part('#userchip').innerHTML), flag: /flags-v1\/de\.svg/.test(part('#userchip').innerHTML),
    bell: !part('#bellbtn').hidden, signIn: !part('#login').hidden, staff: /data-k="admin"/.test(part('#nav').innerHTML), board: /data-k="devboard"/.test(part('#nav').innerHTML),
    phone: part('#mobile-navigation').innerHTML.match(/data-mobile-route="me".*?<span>(.*?)<\/span>/s)[1] }),
    drawn: () => plain(c.context.drawn), entrances, stood, shown: () => plain(c.context.shown), writes: (place, isTrusted = true) => inputs.forEach(listener => listener({ isTrusted, target: { closest: selector => selector === place ? {} : null } })),
    opens: () => clicks.forEach(listener => listener({ isTrusted: true, target: { closest: selector => selector === '#app summary' ? {} : null } })),
    // Something in the page has changed, and it holds these boxes now: whether the footer is marked, and what is watched for it.
    marked(...boxes) {
      Object.assign(part('#app'), { firstElementChild: {}, querySelectorAll: () => boxes });
      for (const [told, target] of watched) if (target === part('#app')) told();
      return footer.has('data-waits');
    },
    after(wait) { for (const [told, ms] of timers) if (ms === wait) told(); },
    footer: () => footer.has('data-waits'), watched: () => plain(watched.filter(([, target]) => target === part('#app')).map(([,, how]) => how)),
    async rest() { answer(reply(200, { users: [] })); await settled(); },
    click(href) {
      const link = { target: '', hasAttribute: () => false, getAttribute: () => href };
      for (const listener of clicks) listener({ button: 0, preventDefault() {}, target: { closest: selector => selector === 'a[href]' ? link : null } });
    } };
}
const signedIn = { name: true, flag: true, bell: true, signIn: false, staff: true, board: true, phone: 'Profile' };
const nobody = { name: false, flag: false, bell: false, signIn: true, staff: false, board: false, phone: 'Sign in' };

test('the header, the menu and the page are drawn for the account the page names, before anything has answered', async () => {
  const page = await open({ account: JSON.stringify(account) });
  assert.deepEqual(page.header(), signedIn);
  assert.deepEqual(page.drawn(), [['ladder', 'Alice#1234']]);
  await page.rest();
  assert.deepEqual(page.drawn(), [['ladder', 'Alice#1234'], ['ladder', 'Alice#1234']]);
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

test('a page opened by a click, or by an address that forwards, while the site opens is drawn for the account too', async () => {
  const clicked = await open({ account: JSON.stringify(account) });
  clicked.click('/me');
  assert.deepEqual(clicked.drawn(), [['ladder', 'Alice#1234'], ['me', 'Alice#1234']]);
  const forwarded = await open({ account: JSON.stringify(account) }, '/tournament/new');
  await forwarded.rest();
  assert.deepEqual(forwarded.drawn(), [['admin', 'Alice#1234'], ['admin', 'Alice#1234']]);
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

test('a page opened directly asks for its data once, though it is drawn twice', async () => {
  const page = await open({ signedOut: '' }, '/ladder', { reads: true }), times = path => page.asked.filter(at => at === path).length;
  await page.rest();
  assert.deepEqual(page.shown(), [1, 2], 'both drawings have shown the data');
  assert.deepEqual([times('/read/list'), times('/read/one')], [1, 1]);
});

test('the page asks for its own data before the bell in the header does', async () => {
  const page = await open({ account: JSON.stringify(account) }, '/ladder', { reads: true });
  await page.rest();
  const [own, bell] = ['/read/list', '/notify/list'].map(path => page.asked.indexOf(path));
  assert.ok(own >= 0 && own < bell, `asked as number ${own} and ${bell}`);
  assert.equal(page.asked.filter(path => path === '/notify/list').length, 1);
});

test('a page the visitor has written on, or opened a block of, is not drawn again', async () => {
  const page = await open({ signedOut: '' });
  page.writes('#app');
  await page.rest();
  assert.deepEqual(page.drawn(), [['ladder', null]]);
  const opened = await open({ signedOut: '' });
  opened.opens();
  await opened.rest();
  assert.deepEqual(opened.drawn(), [['ladder', null]]);
  const searched = await open({ signedOut: '' });
  searched.writes('.top');
  await searched.rest();
  assert.equal(searched.drawn().length, 2, 'the search in the header is not of the page');
  const filled = await open({ signedOut: '' });
  filled.writes('#app', false);
  await filled.rest();
  assert.equal(filled.drawn().length, 2, 'what the code puts into a field is not the visitor\'s');
  // One written on before another was opened is no reason to leave that other one without its second drawing.
  const next = await open({ signedOut: '' });
  next.writes('#app'), next.click('/me');
  await next.rest();
  assert.deepEqual(next.drawn(), [['ladder', null], ['me', null], ['me', null]]);
});

test('a page drawn anew for a language that came late still gets its second drawing, unless the visitor has written on it', async () => {
  for (const [writes, drawings] of [[false, 3], [true, 2]]) {
    const page = await open({ signedOut: '' }, '/ladder', { reads: true });
    await page.settled();
    if (writes) page.writes('#app');
    await page.c.run('langSet(lang, true)');
    await page.rest();
    assert.equal(page.c.run('route.generation'), drawings);
    assert.deepEqual(['/read/list', '/read/one'].map(path => page.asked.filter(at => at === path).length), [1, 1], 'and its data is asked for once');
  }
});

test('the footer comes once: when the page has been drawn with the start\'s answers and nothing in it waits', async () => {
  const box = { closest: () => null };
  for (const who of [{ signedOut: '' }, { account: JSON.stringify(account) }]) {
    const page = await open(who);
    assert.equal(page.footer(), true, 'the page comes with the mark');
    assert.equal(page.marked(), true, 'drawn at once, and to be drawn once more: the footer went and came again');
    await page.rest();
    assert.equal(page.footer(), false, 'also when the second drawing has changed nothing in the page');
    assert.equal(page.marked(box), true, 'another page');
    assert.equal(page.marked(), false, 'its data has come');
    assert.deepEqual(page.watched(), [{ childList: true, subtree: true, attributes: true, attributeFilter: ['aria-busy', 'hidden'] }],
      'a block that starts to wait and a tab that opens change nothing else');
    // An answer that hangs keeps the footer away for three seconds, not until the request is given up.
    const slow = await open(who);
    slow.marked(box), slow.after(3000);
    assert.equal(slow.footer(), true, 'the page waits for its own data');
    assert.equal(slow.marked(), false);
  }
});
