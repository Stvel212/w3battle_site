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
