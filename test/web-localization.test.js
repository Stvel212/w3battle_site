import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {catalogPacks, createLanguages, createLocalizer} from '../web/localization.js';
import {client, languagePacks, plain} from './web-client-helpers.js';

const catalog = JSON.parse(fs.readFileSync(new URL('../web/translations/interface.json', import.meta.url)));
const packs = catalogPacks(catalog), localizer = createLocalizer(packs);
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
      // A list in one row, and the three forms of a phrase with a number (uiForm, web/modules/20-ui-00.js).
      assert.equal(translated.split('|').length, source.split('|').length, `${locale}: ${source}`);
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

test('a word with a second meaning keeps the one the game uses', () => {
  const locales = ['de','fr','pl','uk','pt-BR','sr','ko','zh'];
  const words = {
    'Matches': ['Spiele','Matchs','Mecze','Матчі','Partidas','Утакмице','경기','比赛'],
    'Race': ['Volk','Race','Rasa','Раса','Raça','Раса','종족','种族'],
    'Race ban': ['Volk gebannt','Bannissement de race','Ban rasy','Бан раси','Banimento de raça','Бан расе','종족 밴','禁用种族'],
    'Picks': ['Picks','Sélections','Picki','Піки','Escolhas','Пикови','픽','选取次数'],
    'Draw of the first round': ['Auslosung der ersten Runde','Tirage au sort du premier tour','Losowanie pierwszej rundy','Жеребкування першого раунду',
      'Sorteio da primeira rodada','Жреб прве рунде','첫 번째 라운드 추첨','第一轮抽签'],
    'Units': ['Einheiten','Unités','Jednostki','Юніти','Unidades','Јединице','유닛','单位'],
    'Time unit': ['Zeiteinheit','Unité de temps','Jednostka czasu','Одиниця часу','Unidade de tempo','Јединица времена','시간 단위','时间单位'],
    'Spells': ['Zauber','Sorts','Zaklęcia','Заклинання','Feitiços','Чаролије','주문','法术'],
    'Trello board': ['Trello-Board','Tableau Trello','Tablica Trello','Дошка Trello','Quadro Trello','Trello табла','Trello 보드','Trello 看板'],
    'Recount MMR': ['MMR neu berechnen','Recalculer le MMR','Przelicz MMR','Перерахувати MMR','Recalcular MMR','Прерачунај MMR','MMR 재계산','重新计算 MMR'],
    'Complete record': ['Vollständige Aufzeichnung','Enregistrement complet','Kompletny zapis','Повний запис','Registro completo','Комплетан запис','완전한 기록','完整记录'],
    // The mode's name in the game stays as it is, the page of the ratings is translated.
    'Ladder': ['Ladder','Ladder','Ladder','Ladder','Ladder','Ladder','Ladder','Ladder'],
    'Full ladder': ['Ganze Rangliste','Classement complet','Pełny ranking','Весь рейтинг','Ranking completo','Цела ранг-листа','전체 순위','完整排行榜'],
    'Lobby': ['Lobby','Lobby','Lobby','Лобі','Lobby','Лоби','로비','房间'],
    'Bracket': ['Turnierbaum','Arbre','Drabinka','Сітка','Chaveamento','Костур','대진표','对阵表'],
    'Make a build': ['Build erstellen','Créer un build','Stwórz build','Зібрати білд','Criar build','Направи билд','빌드 만들기','创建攻略'],
    'Remove stage': ['Phase entfernen','Supprimer l\'étape','Usuń etap','Прибрати етап','Remover fase','Уклони фазу','단계 제거','移除阶段'],
    'Mute': ['Stummschalten','Mute','Wycisz','Мут','Silenciar','Мут','채팅 금지','禁言'],
    'Balance': ['Balance','Équilibrage','Balans','Баланс','Balanceamento','Баланс','밸런스','平衡'],
    'History': ['Verlauf','Historique','Historia','Історія','Histórico','Историја','기록','历史'],
    'Remove double': ['Doppelbonus entfernen','Supprimer le double bonus','Usuń podwójny bonus','Видалити дабл','Remover bônus duplo','Уклони дупли бонус','더블 보너스 제거','删除双加成'],
    'Place': ['Platz','Place','Miejsce','Місце','Colocação','Место','순위','名次'],
    'Bonus': ['Bonus','Bonus','Bonus','Бонус','Bônus','Бонус','보너스','加成'],
    'My tier list': ['Meine Tierliste','Ma tier list','Moja lista tierów','Мій тір-лист','Minha lista de tiers','Моја тир-листа','내 티어 리스트','我的强度榜'],
    'Replay': ['Wiederholung','Rediffusion','Powtórka','Повтор','Replay','Реплеј','리플레이','录像'],
    'Streamers': ['Streamer','Streamers','Streamerzy','Стримери','Streamers','Стримери','스트리머','主播'],
    'Ongoing': ['Laufend','En cours','W toku','Триває','Em andamento','У току','진행 중','进行中'],
    'Upgrades': ['Upgrades','Améliorations','Ulepszenia','Покращення','Melhorias','Надоградње','업그레이드','升级'],
    'Changelog': ['Changelog','Journal des modifications','Dziennik zmian','Журнал змін','Changelog','Дневник промена','변경 로그','变更日志'],
  };
  for (const [source, translated] of Object.entries(words))
    locales.forEach((locale, index) => assert.equal(localizer.phrase(locale, source), translated[index], `${locale}: ${source}`));
  // A match is a played game everywhere but in these two phrases, where it is the verb.
  const verbs = ['No tier lists match these filters yet.', 'Map size or SHA-256 did not match. The map was not changed.'];
  const game = {de:/Spiel/i,fr:/match/i,pl:/mecz/i,uk:/матч/i,'pt-BR':/partida/i,sr:/утакмиц/i,ko:/경기/,zh:/比赛/};
  for (const verb of verbs) assert.ok(catalog.sources.includes(verb), verb);
  catalog.sources.forEach((source, index) => {
    if (verbs.includes(source) || !/\bmatch(es)?\b/i.test(source)) return;
    for (const locale of locales) assert.match(catalog.locales[locale][index], game[locale], `${locale}: ${source}`);
  });
});

test('names, addresses and chat commands stand in every language as they are typed', () => {
  // A command is typed into the game's chat, a name is looked for on other sites: neither has a translation.
  const names = /\b(?:W3Battle|w3battle\.net|W3Champions|Battle\.net|BattleTag|Discord|GitHub|Trello|YouTube|Twitch|TikTok|Warcraft III|Survival Chaos|MMR)\b|^-[a-z]+$/gi;
  for (const locale of ['de','fr','pl','uk','pt-BR','sr','ko','zh'])
    catalog.locales.en.forEach((text, index) => {
      for (const name of text.match(names) ?? []) assert.ok(catalog.locales[locale][index].includes(name), `${locale}: ${name} in “${text}” is “${catalog.locales[locale][index]}”`);
    });
});

test('localization preserves dictionary shape, unknown data, and guide links', () => {
  const source = {profile:{friends:'Friends'},steps:['Friends'],number:5};
  assert.deepEqual(localizer.dictionary('de',source),{profile:{friends:'Freunde'},steps:['Freunde'],number:5});
  assert.equal(source.profile.friends,'Friends');
  assert.equal(localizer.text('de','UnlistedPlayer#1234'),'UnlistedPlayer#1234');
  assert.equal(localizer.guide('de','<a href="/player/Friends">Friends</a>'),'<a href="/player/Friends">Freunde</a>');
});

test('a language pack answers every phrase as the catalogue did, also after the trip through its file', () => {
  const indexes = new Map(catalog.sources.map((text, index) => [text, index]));
  const before = (locale, source) => { const index = indexes.get(source); return index === undefined ? source : catalog.locales[locale]?.[index] ?? source; };
  // A pack reaches the page as JSON inside its file (tools/build-web.mjs).
  const sent = createLocalizer(Object.fromEntries(Object.entries(packs).map(([locale, pack]) => [locale, JSON.parse(JSON.stringify(pack))])));
  for (const locale of ['ru', ...Object.keys(catalog.locales)])
    for (const source of [...catalog.sources, 'constructor', 'toString', '__proto__', 'hasOwnProperty', 'Not in the catalogue']) {
      assert.equal(localizer.phrase(locale, source), before(locale, source), locale + ': ' + source);
      assert.equal(sent.phrase(locale, source), before(locale, source), locale + ': ' + source);
    }
  // English differs from its source only where the source is Russian: that pack goes into the data file.
  assert.ok(Object.keys(packs.en).length < 200);
  assert.ok(Object.keys(packs.en).every(source => /[А-Яа-яЁё]/.test(source)));
  assert.ok(Object.keys(packs.de).length > 2000);
});

test('a phrase with a number is in the forms of the language that is shown, in the English ones until that language has come', async () => {
  const eager = await client(), late = await client({languagePacks: {en: languagePacks.en}}), word = ['игрушка|игрушки|игрушек', 'ornament|ornaments|ornaments'];
  const forms = (page, lang) => (page.run(`lang = ${JSON.stringify(lang)}`), [21, 22, 25, 1, undefined].map(n => page.get('uiForm')(n, ...word)));
  assert.deepEqual(forms(eager, 'uk'), ['іграшка', 'іграшки', 'іграшок', 'іграшка', 'іграшок']);
  assert.deepEqual(forms(late, 'uk'), ['ornaments', 'ornaments', 'ornaments', 'ornament', 'ornaments'], 'not "21 ornament", which is the Ukrainian rule');
  assert.deepEqual(forms(late, 'ru'), ['игрушка', 'игрушки', 'игрушек', 'игрушка', 'игрушек'], 'the Russian texts are in the code');
});

test('a language without its pack is English until the pack is adopted, and what the code changed stays', () => {
  const held = {}, dictionaries = {en: {nav: {home: 'Friends', store: 'Store'}, steps: ['Friends', 'Races'], n: 5}}, guides = {};
  const languages = createLanguages({localizer: createLocalizer(held), packs: held, navigation: {de: {home: 'Start'}},
    english: dictionaries.en, guide: '<p>Friends</p>', dictionaries, guides});
  assert.deepEqual(dictionaries.de, {nav: {home: 'Start', store: 'Store'}, steps: ['Friends', 'Races'], n: 5});
  assert.equal(guides.de, '<p>Friends</p>');
  assert.equal(languages.adopt('de'), false, 'nothing to adopt yet');
  // The page's code adds to every language as it loads, to English too.
  dictionaries.en.nav.store = 'Shop!';
  dictionaries.de.nav = {...dictionaries.de.nav, store: 'Laden', members: 'Spieler'};
  dictionaries.de.steps[1] = 'Eigenes';
  const nav = dictionaries.de.nav;
  held.de = {Friends: 'Freunde', Races: 'Völker', Store: 'Geschäft', Start: 'Anfang'};
  assert.equal(languages.adopt('de'), true);
  assert.deepEqual(dictionaries.de, {nav: {home: 'Start', store: 'Laden', members: 'Spieler'}, steps: ['Freunde', 'Eigenes'], n: 5});
  assert.ok(dictionaries.de.nav === nav, 'translated in place: what the code holds of it stays valid');
  assert.equal(guides.de, '<p>Freunde</p>');
  assert.equal(languages.adopt('de'), false, 'once');
  assert.equal(languages.adopt('en'), false);
});

test('a pack that arrives after the page has loaded gives the dictionary it would have given from the start', async () => {
  const eager = await client(), late = await client({languagePacks: {en: languagePacks.en}});
  const face = late.context.window.W3_INTERFACE, locales = Object.keys(face.navigation);
  assert.equal(locales.length, 8);
  for (const locale of locales) {
    const there = plain(eager.context.window.I18N[locale]);
    assert.notDeepEqual(plain(late.context.window.I18N[locale]), there, locale + ' starts in English');
    assert.equal(late.context.window.UI_TEXT(locale, 'Друзья', 'Friends'), 'Friends');
    face.packs[locale] = JSON.parse(JSON.stringify(languagePacks[locale]));
    assert.equal(face.adopt(locale), true);
    assert.deepEqual(plain(late.context.window.I18N[locale]), there, locale);
    assert.equal(late.context.window.GUIDE[locale], eager.context.window.GUIDE[locale], locale);
    assert.notEqual(late.context.window.UI_TEXT(locale, 'Друзья', 'Friends'), 'Friends');
  }
  for (const locale of ['ru', 'en'])
    assert.deepEqual(plain(late.context.window.I18N[locale]), plain(eager.context.window.I18N[locale]), locale);
});
