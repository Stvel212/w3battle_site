import fs from 'node:fs/promises';
import vm from 'node:vm';
import { GAMES, gameFromSearch, createGameFetch, createStartAnswers } from '../web/game-context.js';
import { createCountryHydrator, playerLabelHtml } from '../web/player-countries.js';
import { applyCatalogBuild } from '../web/catalog-build.js';
import { buildBonuses, countBuild } from '../web/build-numbers.js';
import { countRaces } from '../web/race-numbers.js';
import * as statsNumbers from '../web/stats-numbers.js';
import { timelineDisplayCode } from '../web/catalog-display.js';
import {catalogPacks, createLanguages, createLocalizer} from '../web/localization.js';
const interfaceCatalog=JSON.parse(await fs.readFile(new URL('../web/translations/interface.json',import.meta.url)));
export const languagePacks=catalogPacks(interfaceCatalog);
const localizer=createLocalizer(languagePacks);
const moduleRoot = new URL('../web/modules/', import.meta.url);
export async function modules(names, globals = {}) {
  const context = vm.createContext({ console, URL, URLSearchParams, Intl, ...globals });
  if(!context.uiText)context.uiText=(russian,english)=>localizer.text(vm.runInContext('typeof lang === "string" ? lang : "en"',context),russian,english);
  for (const name of names) vm.runInContext(await fs.readFile(new URL(name, moduleRoot), 'utf8'), context, { filename: name });
  return { context, get: name => vm.runInContext(name, context), run: code => vm.runInContext(code, context) };
}
async function data(directory) {
  const result = {};
  for (const name of (await fs.readdir(directory)).filter(name => name.endsWith('.json')).sort()) {
    const key = name.replace(/-\d+\.json$/, ''), value = JSON.parse(await fs.readFile(new URL(name, directory)));
    result[key] = value && typeof value === 'object' && !Array.isArray(value) ? { ...result[key], ...value } : value;
  }
  return result;
}
export async function client(extra = {}) {
  // This minimal DOM harness exercises the classic client; modern bootstrap has dedicated tests.
  const node = { innerHTML: '', hidden: false, dataset: {designDefault:'classic'}, style: {}, isConnected: true,
    setAttribute() {}, removeAttribute() {}, classList: {toggle() {}, add() {}, remove() {}, contains: () => false},
    querySelectorAll: () => [], addEventListener() {} };
  const document = { querySelector: () => node, querySelectorAll: () => [], addEventListener() {},
    documentElement: node, body: node, hidden: false };
  const window = { GAMEDATA: await data(new URL('../web/games/survival-chaos/', import.meta.url)),
    I18N: await data(new URL('../web/translations/', import.meta.url)),
    fetch: async () => ({ ok: false, status: 503, json: async () => ({error:'unavailable'}) }),
    addEventListener() {}, scrollTo() {}, matchMedia: () => ({ matches: false, addEventListener() {} }) };
  window.GUIDE = {en: await fs.readFile(new URL('../web/games/survival-chaos/guide-en.html', import.meta.url), 'utf8')};
  // extra.languagePacks: the packs there when the page starts (all of them unless given), as in web/client-data.js
  // and web/client-text.js.
  const packs=extra.languagePacks??languagePacks, pageLocalizer=createLocalizer(packs);
  window.UI_TEXT=pageLocalizer.text;
  const navigation=window.I18N['navigation.json'];
  delete window.I18N['interface.json'];delete window.I18N['navigation.json'];
  window.W3_INTERFACE={localizer:pageLocalizer,navigation,guide:window.GUIDE.en,packs,packFiles:{}};
  window.W3_INTERFACE.adopt=createLanguages({localizer:pageLocalizer,packs,navigation,english:window.I18N.en,guide:window.GUIDE.en,
    dictionaries:window.I18N,guides:window.GUIDE}).adopt;
  window.GAMEDATA.catalogBuilds = JSON.parse(await fs.readFile(new URL('../web/games/survival-chaos/catalog-builds.json', import.meta.url)));
  if (extra.fetcher) window.fetch = extra.fetcher;
  const names = (await fs.readdir(moduleRoot)).filter(n => n.endsWith('.js') && !n.startsWith('99-')).sort();
  return modules(names, { window, document, localStorage: {getItem: () => null, setItem() {}},
    location: {origin:'https://w3battle.net', search:'', hostname:'w3battle.net', hash:'#/', protocol:'https:'},
    setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {},
    requestAnimationFrame: () => 0, matchMedia: () => ({matches: false, addEventListener() {}}),
    GAMES, gameFromSearch, createGameFetch, createStartAnswers, createCountryHydrator, playerLabelHtml, applyCatalogBuild, buildBonuses, countBuild, countRaces, ...statsNumbers, timelineDisplayCode,
    route: Object.assign(() => {}, {current:'home'}), ...extra });
}
export const plain = value => JSON.parse(JSON.stringify(value));
export const settle = async () => { for (let i = 0; i < 12; i++) await new Promise(setImmediate); };
// A document as far as the pages need one: every selector finds an element of its own, always the same one, so that the
// handler of any button can be called. Of the elements looked for only a form not yet opened (.tresf) is missing.
export function elements() {
  const found = new Map(), one = name => name === '.tresf' ? null : found.get(name) ?? found.set(name, make()).get(name);
  const all = name => [one(name)], make = () => ({ innerHTML: '', textContent: '', value: '004', checked: true, hidden: false, isConnected: true, files: [], style: {},
    dataset: new Proxy({}, { get: (own, key) => own[key] ?? '1' }), elements: new Proxy({}, { get: (_, key) => one(`[name=${String(key)}]`) }),
    parentNode: { querySelector: one }, classList: { add() {}, remove() {}, toggle() {}, contains: () => false }, querySelector: one, querySelectorAll: all, closest: one,
    contains: () => true, addEventListener() {}, setAttribute() {}, removeAttribute() {}, append() {}, appendChild() {}, insertBefore() {}, insertAdjacentHTML() {}, remove() {}, focus() {}, reportValidity: () => true });
  return { found, one, all, make };
}
// The site with its router and a document of such elements. The module of the router starts the whole site when it is
// loaded, so the router alone is taken from its text. `gone(name)`: whether that element is not on the page now.
export async function routed(fetcher, gone = () => false) {
  const boot = await fs.readFile(new URL('99-boot-00.js', moduleRoot), 'utf8'), start = boot.indexOf('\nfunction route('), end = boot.indexOf('\nroute.current = ', start);
  if (start < 0 || end < start) throw new Error('the router is not where the tests look for it');
  const at = new URL('https://w3battle.net/'), location = { origin: at.origin, hostname: at.hostname, protocol: at.protocol };
  for (const part of ['href', 'pathname', 'search', 'hash']) Object.defineProperty(location, part, { get: () => at[part] });
  const dom = elements(), root = dom.make(), find = name => gone(name) ? null : dom.one(name), go = (state, title, url) => { at.href = new URL(url, at).href; };
  root.dataset.designDefault = 'classic';
  const c = await client({ location, history: { state: null, pushState: go, replaceState: go }, dispatchEvent() {}, confirm: () => true, Event: class { constructor(type) { this.type = type; } },
    document: { querySelector: find, getElementById: id => find('#' + id), querySelectorAll: dom.all, createElement: dom.make, addEventListener() {}, documentElement: root, body: dom.make(), hidden: false },
    ...(fetcher ? { fetcher } : {}) });
  c.run('mobileMenuClose = hostPanelRoute = navigationPool = markNav = homeCarried = () => {};' + boot.slice(start, end));
  c.context.window.dispatchEvent = () => c.get('route')();
  return { c, app: c.get('app'), dom, location, open(path) { at.href = new URL(path, at).href; return c.get('route')(); } };
}
