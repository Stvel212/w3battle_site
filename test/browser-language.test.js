import test from 'node:test';
import assert from 'node:assert/strict';
import { modules } from './web-client-helpers.js';

async function language(browser, saved = null, blocked = false, switching = false) {
  const values = new Map(saved ? [['lang', saved]] : []);
  const result = await modules(['00-core-01.js', ...(switching ? ['39-design2-02.js'] : [])], {
    window: {
      I18N: Object.fromEntries(['en','ru','ko','zh','de','pl','uk','pt-BR','fr','sr'].map(code => [code, {}])),
      matchMedia: () => ({ addEventListener() {} })
    },
    ...(browser ? { navigator: browser } : {}),
    localStorage: {
      getItem(key) { if (blocked) throw new Error('Storage blocked'); return values.get(key) ?? null; },
      setItem(key, value) { if (blocked) throw new Error('Storage blocked'); values.set(key, value); }
    }
  });
  return { ...result, values };
}

test('first visit follows the ordered browser preferences and regional language variants', async () => {
  for (const [languages, expected] of [
    [['ru-RU','en-US'], 'ru'], [['es-ES','de-DE','ru'], 'de'],
    [['pt-PT'], 'pt-BR'], [['PT-br'], 'pt-BR'], [['zh-Hant-TW'], 'zh'],
    [['uk-UA'], 'uk'], [['ko-KR'], 'ko'], [['sr-Latn-RS'], 'sr'],
    [['es-ES'], 'en']
  ]) {
    const page = await language({ languages });
    assert.equal(page.get('lang'), expected);
    assert.equal(page.values.has('lang'), false, 'automatic detection must not become a manual preference');
  }
  assert.equal((await language({ language: 'fr-FR' })).get('lang'), 'fr');
  assert.equal((await language()).get('lang'), 'en');
});

test('saved manual choice overrides browser language, invalid or blocked storage falls back to detection', async () => {
  assert.equal((await language({ languages: ['ru'] }, 'en')).get('lang'), 'en');
  assert.equal((await language({ languages: ['en'] }, 'ru')).get('lang'), 'ru');
  assert.equal((await language({ languages: ['ru'] }, 'invalid')).get('lang'), 'ru');
  assert.equal((await language({ languages: ['ru'] }, null, true)).get('lang'), 'ru');
});

test('explicitly choosing the already detected language saves it for future visits', async () => {
  const page = await language({ languages: ['ru-RU'] }, null, false, true);
  await page.run("langSet('ru')");
  assert.equal(page.values.get('lang'), 'ru');
  const nextVisit = await language({ languages: ['en-US'] }, page.values.get('lang'));
  assert.equal(nextVisit.get('lang'), 'ru');
});

test("the page's head asks for the pack of the language the page will choose, and for none in Russian or English", async () => {
  const fs = await import('node:fs/promises'), vm = await import('node:vm');
  const files = Object.fromEntries(['ko','zh','de','pl','uk','pt-BR','fr','sr'].map(code => [code, '/i18n-' + code + '.js']));
  const bootstrap = (await fs.readFile(new URL('../web/new-design/bootstrap.js', import.meta.url), 'utf8'))
    .replaceAll('__LANGUAGE_PACKS__', JSON.stringify(files)).replaceAll('__LANGUAGES__', JSON.stringify(['ru','en',...Object.keys(files)]));
  const head = (browser, saved, blocked) => {
    const asked = [];
    vm.runInContext(bootstrap, vm.createContext({ window: {}, ...(browser ? { navigator: browser } : {}), setTimeout() {},
      localStorage: { getItem(key) { if (blocked) throw new Error('Storage blocked'); return key === 'lang' ? saved ?? null : null; } },
      document: { documentElement: { dataset: {}, classList: { add() {} } }, head: { append(node) { asked.push(node); } },
        createElement: () => ({ dataset: {}, addEventListener() {} }) } }));
    return asked;
  };
  for (const [browser, saved, blocked] of [
    [{ languages: ['ru-RU','en-US'] }], [{ languages: ['es-ES','de-DE','ru'] }], [{ languages: ['pt-PT'] }], [{ languages: ['PT-br'] }],
    [{ languages: ['zh-Hant-TW'] }], [{ languages: ['uk-UA'] }], [{ languages: ['ko-KR'] }], [{ languages: ['sr-Latn-RS'] }],
    [{ languages: ['es-ES'] }], [{ language: 'fr-FR' }], [null], [{ languages: ['ru'] }, 'en'], [{ languages: ['en'] }, 'de'],
    [{ languages: ['de'] }, 'ru'], [{ languages: ['pl'] }, 'invalid'], [{ languages: ['fr'] }, null, true]
  ]) {
    const chosen = (await language(browser, saved, blocked)).get('lang'), asked = head(browser, saved, blocked);
    assert.deepEqual(asked.map(script => script.src), files[chosen] ? [files[chosen]] : [], JSON.stringify([browser, saved, chosen]));
    asked.forEach(script => { assert.equal(script.async, true); assert.equal(script.dataset.languagePack, chosen); });
  }
});

test('the page asks for a pack once, adopts it when it arrives, and is not held by one that does not', async () => {
  const scripts = [], timers = [], adopted = [], packs = {};
  const page = await modules(['00-core-01.js', '06-language-pack.js'], {
    window: { I18N: { en: {}, ru: {}, de: {}, fr: {} }, matchMedia: () => ({ addEventListener() {} }),
      W3_INTERFACE: { packs, packFiles: { de: '/i18n-de.js', fr: '/i18n-fr.js' }, adopt: code => (adopted.push(code), true) } },
    navigator: { languages: ['en'] }, localStorage: { getItem: () => null, setItem() {} }, setTimeout: fn => timers.push(fn),
    document: { querySelector: selector => scripts.findLast(script => selector.includes('"' + script.dataset.languagePack + '"')) ?? null,
      head: { append(node) { scripts.push(node); } },
      createElement: () => { const on = {}; return { dataset: {}, on, addEventListener(type, fn) { on[type] = fn; } }; } } });
  const pack = page.get('languagePack');
  assert.equal(await pack('ru'), false);
  assert.equal(await pack('en'), false);
  assert.equal(scripts.length, 0, 'Russian and English ask for nothing');
  const first = pack('de'), second = pack('de');
  assert.equal(scripts.length, 1, 'two callers share one request');
  assert.equal(scripts[0].src, '/i18n-de.js');
  packs.de = {}; scripts[0].on.load();
  assert.deepEqual([await first, await second], [true, true]);
  assert.deepEqual(adopted, ['de']);
  assert.equal(await pack('de'), true);
  assert.equal(scripts.length, 1, 'a pack that is here is not asked for again');
  // A request that fails, and one that never answers: the change of language goes on in English.
  const failed = pack('fr'); scripts[1].on.error();
  assert.equal(await failed, false);
  assert.equal(scripts[1].dataset.failed, '1');
  const silent = pack('fr');
  assert.equal(scripts.length, 3, 'asked for again on the next try');
  timers.at(-1)();
  assert.equal(await silent, false);
  assert.deepEqual(adopted, ['de', 'de']);
});

test('the first draw waits for a pack on its way, for a moment only, and Russian and English wait for nothing', async () => {
  const start = async (browserLanguage, packs = {}) => {
    const scripts = [], timers = [];
    const page = await modules(['00-core-01.js', '06-language-pack.js'], {
      window: { I18N: { en: {}, ru: {}, de: {} }, matchMedia: () => ({ addEventListener() {} }),
        W3_INTERFACE: { packs, packFiles: { de: '/i18n-de.js' }, adopt: () => true } },
      navigator: { languages: [browserLanguage] }, localStorage: { getItem: () => null, setItem() {} }, setTimeout: fn => timers.push(fn),
      document: { querySelector: () => null, head: { append(node) { scripts.push(node); } },
        createElement: () => { const on = {}; return { dataset: {}, on, addEventListener(type, fn) { on[type] = fn; } }; } } });
    return { page, scripts, timers, packs, hold: page.get('languageAtStart')() };
  };
  for (const language of ['ru', 'en']) {
    const { page, hold, scripts } = await start(language);
    assert.equal(hold, null, language);
    assert.equal(scripts.length, 0);
    assert.equal(page.get('languageDrawn'), true);
  }
  assert.equal((await start('de', { de: {} })).hold, null, 'a pack that is here');
  // The pack arrives: the page is drawn then.
  const arriving = await start('de');
  assert.equal(arriving.scripts.length, 1, 'asked for once, by the module itself');
  assert.equal(arriving.page.get('languageDrawn'), false);
  arriving.packs.de = {}; arriving.scripts[0].on.load();
  await arriving.hold;
  assert.equal(arriving.page.get('languageDrawn'), true);
  // The pack is slow: the page is drawn in English after the wait.
  const slow = await start('de');
  slow.timers.forEach(fire => fire());
  await slow.hold;
  assert.equal(slow.page.get('languageDrawn'), true);
});

test("drawing the page again for a pack that arrived late saves nothing: the language may be the browser's, not a choice", async () => {
  const values = new Map(), drawn = [], given = [];
  const classList = { add() {}, remove() {} };
  const page = await modules(['00-core-01.js', '39-design2-02.js'], {
    window: { I18N: { en: {}, ru: {}, de: {} }, matchMedia: () => ({ addEventListener() {} }), scrollTo() {} },
    navigator: { languages: ['de-DE'] },
    localStorage: { getItem: key => values.get(key) ?? null, setItem(key, value) { values.set(key, value); } },
    app: { style: {}, offsetHeight: 10, querySelectorAll: () => [], querySelector: () => null, contains: () => false },
    document: { documentElement: { classList } }, location: { pathname: '/' }, scrollX: 0, scrollY: 0,
    shell: () => drawn.push('shell'), route: Object.assign(async () => { drawn.push('route'); }, {}), startAnswers: { give: more => given.push([more, drawn.length]) } });
  assert.equal(page.get('lang'), 'de');
  await page.run("langSet('de', true)");
  assert.deepEqual(drawn, ['shell', 'route'], 'the page is drawn again');
  assert.equal(values.has('lang'), false, 'and nothing is saved');
  assert.deepEqual(given, [[true, 0]], 'it is given what the page was answered (web/game-context.js), as it begins');
  await page.run("langSet('de')");
  assert.equal(values.get('lang'), 'de', 'choosing it is saved, as before');
  assert.equal(given.length, 1);
  await page.run("langSet('ru')");
  assert.equal(page.get('lang'), 'ru');
  assert.equal(values.get('lang'), 'ru');
});
