import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createLocalizer} from '../web/localization.js';

const catalog = JSON.parse(fs.readFileSync(new URL('../web/translations/interface.json', import.meta.url)));
const localizer = createLocalizer(catalog);
const variables = text => [...text.matchAll(/\{(\w+)\}/g)].map(match => match[1]).sort();
const markup = text => [...text.matchAll(/<\/?[a-z][^>]*>/gi)].map(match => match[0]);

test('every supported interface locale has complete copy and preserves template variables and markup', () => {
  for (const locale of ['en','de','fr','pl','uk','pt-BR','sr','ko','zh']) {
    assert.equal(catalog.locales[locale].length, catalog.sources.length, locale);
    catalog.sources.forEach((source, index) => {
      const translated = catalog.locales[locale][index];
      assert.equal(typeof translated, 'string', `${locale}: ${source}`);
      assert.ok(translated.trim(), `${locale}: ${source}`);
      assert.deepEqual(variables(translated), variables(source), `${locale}: ${source}`);
      assert.deepEqual(markup(translated), markup(source), `${locale}: ${source}`);
    });
  }
});

test('profile and store copy resolves in the selected language, including Russian-only legacy labels', () => {
  assert.equal(localizer.text('ru','Друзья','Friends'),'Друзья');
  assert.equal(localizer.text('de','Друзья','Friends'),'Freunde');
  assert.equal(localizer.text('fr','Друзья','Friends'),'Amis');
  assert.equal(localizer.text('en','Не показывать флаг'),'Hide country flag');
  assert.equal(localizer.text('de','Магазин','Store'),'Shop');
  assert.equal(localizer.text('de','Расы','Races'),'Völker');
  assert.equal(localizer.text('de','Гости профиля','Profile visitors'),'Profilbesucher');
  for (const locale of ['de','fr','pl','uk','pt-BR','sr','ko','zh']) {
    assert.notEqual(localizer.text(locale,'Мои услуги','My services'),'My services',locale);
    assert.notEqual(localizer.text(locale,'Расскажите о себе'),'Расскажите о себе',locale);
  }
});

test('localization preserves dictionary shape, unknown data, and guide links', () => {
  const source = {profile:{friends:'Friends'},steps:['Friends'],number:5};
  assert.deepEqual(localizer.dictionary('de',source),{profile:{friends:'Freunde'},steps:['Freunde'],number:5});
  assert.equal(source.profile.friends,'Friends');
  assert.equal(localizer.text('de','UnlistedPlayer#1234'),'UnlistedPlayer#1234');
  assert.equal(localizer.guide('de','<a href="/player/Friends">Friends</a>'),'<a href="/player/Friends">Freunde</a>');
});
