// The whole site opened in a small document (small-dom.js), for the tests of what its later drawings do to a page that the
// visitor has already used. The pages themselves are one line each unless the test gives others.
import fs from 'node:fs/promises';
import { client } from './web-client-helpers.js';
import { smallDocument } from './small-dom.js';

const boot = await fs.readFile(new URL('../web/modules/99-boot-00.js', import.meta.url), 'utf8');
const body = /<body>([\s\S]*)<\/body>/.exec(await fs.readFile(new URL('../web/index.html', import.meta.url), 'utf8'))[1];
export const alice = { id: '104', battletag: 'Alice#1234', role: 'player', country: 'DE' }, room = '[MMR>1000]SurvChaos #101';
const soon = ms => new Date(Date.now() + ms).toISOString();
const hosts = () => ({ source: 'host', updated_at: soon(0), bots: [{ id: 'bot1', nickname: 'Coral', region: 'EU', mmr: 1000, state: 'lobby', seen_at: soon(0), host_lobby: room, players: 1, nicknames: ['Bob'], roster_until: soon(20000), map_title: 'Survival Chaos Reborn 1.59c' }] });

// The site opened at `path` and drawn once. `known`: whom its page names; `told`: who has opened it, as the server says later;
// `before`: called with the site before its code runs, to give it pages or sizes.
export async function open({ phone = false, path = '/ladder', known = { signedOut: '' }, told = null, before = () => {} } = {}) {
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
  const changed = [];
  let seen;
  c.context.MutationObserver = class { constructor(told) { changed.push(told); } observe() {} };
  c.run('route = undefined; for (const name of Object.keys(pages)) pages[name] = () => { app.innerHTML = `<main class="page">${name}</main>`; };'), before(c, page), c.run(boot);
  const settled = async () => { for (let i = 0; i < 30; i++) {
    await new Promise(setImmediate);
    if (seen !== page.changes) seen = page.changes, changed.forEach(tell => tell([]));
    frames.splice(0).forEach(done => done());
  } };
  await settled();
  return { c, page, settled, one: selector => page.querySelector(selector), has: () => page.activeElement,
    rest: async () => { come(reply(200, { users: [] })), await settled(); }, language: async code => { await c.get('langSet')(code, true), await settled(); },
    async press(selector) { page.querySelector(selector).press(), await settled(); }, key: name => page.activeElement.dispatch('keydown', { key: name }), back: () => (events.dispatchEvent(new Event('popstate')), settled()),
    opened: () => page.body.children.filter(el => el.inert).length };
}
