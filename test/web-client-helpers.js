import fs from 'node:fs/promises';
import vm from 'node:vm';
import { GAMES, gameFromSearch, createGameFetch, createStartAnswers } from '../web/game-context.js';
import { createCountryHydrator, playerLabelHtml } from '../web/player-countries.js';
import { applyCatalogBuild } from '../web/catalog-build.js';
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
    setAttribute() {}, removeAttribute() {}, classList: {toggle() {}, add() {}, remove() {}},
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
    GAMES, gameFromSearch, createGameFetch, createStartAnswers, createCountryHydrator, playerLabelHtml, applyCatalogBuild, timelineDisplayCode,
    route: Object.assign(() => {}, {current:'home'}), ...extra });
}
export const plain = value => JSON.parse(JSON.stringify(value));
