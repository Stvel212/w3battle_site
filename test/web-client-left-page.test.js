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

test('what each drawing of a page adds to it when it comes stands there once', async () => {
  for (const [path, filter] of [['/builds', '#bdvf'], ['/tiers', '#tlverf']]) {
    const { c, open } = await site(), node = c.context.document.querySelector('#app');
    let select;
    c.context.document.querySelector = name => name === filter ? select : node;
    Object.assign(node, { insertAdjacentHTML() {}, querySelector: () => null });
    c.run('const waiting = []; tlVersions = () => new Promise(ok => waiting.push(ok));');
    const drawn = () => select = { added: '', insertAdjacentHTML(_, html) { this.added += html; } };
    drawn(), open(path), await settle();
    drawn(), open(path), await settle();
    c.run('waiting.forEach(come => come(["1.59c", "1.58d"]));');
    await settle();
    assert.deepEqual(select.added.match(/<option value="[^"]+"/g), ['<option value="1.59c"', '<option value="1.58d"'], path);
  }
});

test('a page still open says that its data did not come', async () => {
  const { c, app, open } = await site();
  c.run('pages.stats = async () => { app.innerHTML = "Statistics"; throw new Error("no data"); }');
  await open('/lab/changelog'), await open('/stats');
  assert.match(app.innerHTML, failure);
});

test('the failure of a management tab that was left stays out of the tab open now', async () => {
  const { c, open } = await site(), node = c.context.document.querySelector('#app');
  let place;
  c.context.document.querySelector = name => name === '#mgbody' ? place : node;
  c.run(`AUTH.user = { role: 'owner', battletag: 'Alice#1234' }; let fail; modTabCount = () => {};
    adUsers = () => new Promise((_, no) => { fail = no; }); adLog = async box => { box.innerHTML = 'The log'; };`);
  const users = place = { innerHTML: '' }, left = open('/admin/users');
  const log = place = { innerHTML: '' };
  await open('/admin/log');
  c.run('fail(new Error("internal"))');
  await left;
  assert.equal(log.innerHTML, 'The log');
  assert.match(users.innerHTML, failure, 'it stays in its own place');
});

// The pages that wait, each with another address of the same page: the visitor goes there after every answer in turn.
const kb = async name => JSON.parse(await fs.readFile(new URL(`../web/kb/${name}.json`, import.meta.url)));
const who = 'Alice#1234', me = { battletag: who, admin: true }, section = { id: 'talk', title: 'Community talk', icon: 'talk', desc: '' };
const topic = { id: 1, sec: 'talk', title: 'The first topic', bt: who, at: 1, replies: 0, first: 1 };
const answers = {
  '/forum/index': { cats: [{ title: 'Main', sections: [{ ...section, topics: 1, posts: 1 }] }], latest: [], stats: { topics: 1, posts: 1, members: 1 }, me },
  '/forum/section': { section, topics: [topic], page: 1, pages: 1, me },
  '/forum/topic': { topic, section, posts: [{ id: 1, bt: who, at: 1, text: 'Hello' }], authors: {}, total: 1, page: 1, pages: 1, me },
  '/forum/search': { results: [] },
  '/tournaments/get': { id: 1, title: 'The spring cup', status: 'registration', size: 16, format: 'se', lobbySize: 4, advance: 1, points: [3, 2, 1, 0],
    progress: { done: 0, total: 5 }, prizes: [], sponsors: [], players: [], rounds: [], plan: [], standings: [], groups: [], subs: [], bench: [], field: [], log: [], me: {} },
  '/versions.json': { current: '1.59a fix5', latest: '1.59c', history: ['1.59c', '1.58d fix7'], changelogs: ['1.59a_fix5-1.59b'] },
  '/index.json': await kb('index'), '/gnoll.json': await kb('gnoll'), '/misc.json': await kb('misc'),
  '/changelog/1.59a_fix5-1.59b.json': { from: '1.59a fix5', to: '1.59b', changes: {} },
};
const WAITING = { '/match/m1': '/match/m2', '/lab/race/gnoll': '/lab/stats', '/lab/race/gnoll?v=1.58d%20fix7': '/lab/race/gnoll', '/lab/changelog': '/lab/race/gnoll', '/lab/misc': '/lab/stats',
  '/forum': '/forum/t/2', '/forum/s/talk': '/forum', '/forum/t/1': '/forum', '/forum/new/talk': '/forum', '/forum/search/one': '/forum/search/two',
  '/tournament/1': '/tournament/2' };

for (const failing of [false, true]) test(`a page left at any moment writes nothing over the next one, its data ${failing ? 'failing' : 'coming'}`, async () => {
  const held = [], wrong = [];
  const hold = value => new Promise((ok, no) => held.push(() => failing ? no(new Error('internal')) : ok(value)));
  const { c, app, location, open } = await site(url => new Promise(ok => held.push(() => {
    const name = Object.keys(answers).find(key => new URL(url, 'https://w3battle.net').pathname.endsWith(key));
    ok(failing || !name ? { ok: false, status: 500, json: async () => ({ error: 'internal' }) } : { ok: true, status: 200, json: async () => answers[name] });
  })));
  c.context.hold = hold;
  c.run(`const game = { id: 'm1', name: 'The first game', num: 1, start: '2026-12-20T10:00:00Z', dur: 1800, ver: '1.59a', status: 'validated', players: [] };
    loadMatches = () => hold().then(() => MS.list = [game]); loadLadder = () => hold([]); loadRating = () => hold(null); labArchive = () => hold([]);`);
  const visit = path => { held.length = 0, c.run('KB.files = {}; MS.list = []; MS.done = true;'), open(path); return settle(); };
  const answer = async count => { for (; count && held.length; count--) held.shift()(), await settle(); };
  for (const [path, next] of Object.entries(WAITING)) {
    const page = path.split('/')[1], own = c.get(`pages.${page}`);
    await visit(path), await answer(Infinity);
    const kept = app.innerHTML;
    assert.doesNotMatch(kept, /class="loading"/, `${path} kept open shows what came of its data`);
    for (let answered = 0; ; answered++) {
      // As the site opens, the page is drawn again before all of its data has come: it ends the same.
      await visit(path), await answer(answered), open(path), await settle(), await answer(Infinity);
      assert.equal(app.innerHTML, kept, `${path} drawn again after ${answered} answers`);
      await visit(path), await answer(answered);
      // Everything has come; or, without the list of versions, the address of an older one became that of the newest.
      if (!held.length || location.pathname + location.search === next) break;
      c.run(`pages.${page} = () => { app.innerHTML = 'The next page'; }`), open(next), c.context.own = own, c.run(`pages.${page} = own`);
      const shown = () => [app.innerHTML, location.href, c.context.document.title].join(' | '), before = shown();
      await answer(Infinity);
      if (shown() !== before) wrong.push(`${path} after ${answered} answers: ${shown().replace(/\s+/g, ' ').slice(0, 160)}`);
    }
  }
  assert.deepEqual(wrong, []);
});
