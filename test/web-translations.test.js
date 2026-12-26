import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { interfaceTexts } from './interface-texts.js';

// A text the catalogue has no row for is shown in English to eight languages, and nothing but this test says so.
const web = new URL('../web/', import.meta.url);
const read = file => fs.readFileSync(new URL(file, web), 'utf8'), json = file => JSON.parse(read(file));
const catalog = json('translations/interface.json'), rows = new Set(catalog.sources);
const LANGUAGES = ['ru', ...Object.keys(catalog.locales)], TRANSLATED = LANGUAGES.filter(language => !['ru', 'en'].includes(language));

// Every script of the page. web/web is a copy that got there by mistake, the site is not built from it.
const scripts = fs.readdirSync(web, { recursive: true }).map(file => file.replaceAll('\\', '/'))
  .filter(file => file.endsWith('.js') && !file.startsWith('web/')).sort();
const found = interfaceTexts(scripts.map(file => [file, read(file)]), LANGUAGES);

const none = (items, line, what, advice) =>
  assert.ok(!items.length, [`${what}:`, ...items.map(item => `  web/${item.file}:${item.line}  ${line(item)}`), advice].join('\n'));

// The line of a text in a file that is not a script.
const lineOf = (file, text) => read(file).split('\n')
  .findIndex(line => line.includes(JSON.stringify(text).slice(1, -1)) || line.includes(text.trim().split('\n')[0])) + 1;
// What the game's races say: `say` picks it from a race.
const races = say => ['games/survival-chaos/races-0.json', 'games/survival-chaos/races-1.json']
  .flatMap(file => Object.values(json(file)).flatMap(say).map(text => ({ file, text })));

// The calls whose text is not written in them, by the file and by the code that stands in the text's place: the texts it
// can come to, which are looked for in the catalogue as the rest, or why there is nothing to look for.
const PAIR = 'a pair from a table in the code, found where it is written';
const ELSEWHERE = {
  'modules/00-core-01.js': { english: 'uiText itself' },
  'modules/00-core-03.js': { 'r.en': races(race => race.en) },
  'modules/10-data-00.js': { line: races(race => Object.values(race.sec).flat()) },
  // uiForm: a word in the form its number asks for. Its rows hold the three forms, "one|few|the rest".
  'modules/20-ui-00.js': { english: ['{n} ornament|{n} ornaments|{n} ornaments', 'ornament|ornaments|ornaments',
    '{n} day until New Year|{n} days until New Year|{n} days until New Year', 'day to decorate|days to decorate|days to decorate']
    .map(text => ({ file: 'modules/38-community.js', text })) },
  'modules/32-pages-races-00.js': {
    'r.en': races(race => race.en), 'r.diff': races(race => race.diff), 'r.tr.en': races(race => race.tr.en),
    k: races(race => Object.keys(race.sec)),
  },
  'modules/32-pages-races-01.js': { '...pair': PAIR },
  'modules/36-forum-02.js': { 'x[k]': "the names of the forum's sections, kept in the database" },
  'modules/36-store-00.js': { '...SHOP_COPY[key]': PAIR },
  'modules/37-admin-07-log.js': { 'c[1]': PAIR, s: 'an action from the dictionary or from MOD_ACTS, found where they are written' },
  'modules/39-lab-04.js': { 'r.en': races(race => race.en), 'r.diff': races(race => race.diff) },
  'modules/47-moderation-00.js': { 'c[1]': PAIR },
  'modules/47-moderation-04.js': { 'MOD_TERMS[days][1]': PAIR, '...ever': PAIR, '...term': PAIR, 'MOD_STEP[i][1]': PAIR },
  'modules/47-moderation-05.js': { 'MOD_TPL[k][1]': PAIR },
};
// Not looked for, because they are only in Russian and English and are chosen without uiText: the words the chat's emoji
// are found by (emojiName in modules/21-chat-01.js), and the rules the moderators write (modRulesText in 47-moderation-00.js).

function* dictionary(value, path = []) {
  if (typeof value === 'string') yield [path, value];
  else for (const [key, item] of Object.entries(value)) yield* dictionary(item, [...path, key]);
}

test('every text of the interface has its row in the catalogue of translations', () => {
  const texts = [...found.texts, ...Object.values(ELSEWHERE).flatMap(calls => Object.values(calls)).filter(Array.isArray).flat()];
  // The dictionaries, shown by t("tour.title"). The names of the sections are translated in navigation.json, or by a row.
  const navigation = json('translations/navigation.json');
  for (const file of ['en-0', 'en-1', 'en-2'].map(name => `translations/${name}.json`)) for (const [[section, key], text] of dictionary(json(file)))
    if (section !== 'nav' || !TRANSLATED.every(language => navigation[language][key])) texts.push({ file, text });
  // The guide is translated piece by piece, from tag to tag.
  const guide = 'games/survival-chaos/guide-en.html';
  for (const [, text] of read(guide).matchAll(/>([^<>]+)</g)) texts.push({ file: guide, text });

  assert.ok(texts.length > 3000 && found.texts.length > 700, `only ${texts.length} texts are found, ${found.texts.length} of them in the scripts`);
  const missing = new Map(texts.filter(({ text }) => /\p{L}/u.test(text) && !rows.has(text)).map(item => [item.text, item]));
  none([...missing.values()].map(item => ({ line: lineOf(item.file, item.text), ...item })),
    ({ text, russian }) => JSON.stringify(text) + (russian && russian !== text ? ` (in Russian: ${JSON.stringify(russian)})` : ''),
    'These texts have no row in the catalogue, the other languages would show them as they are',
    `Give each its row in web/translations/interface.json: the text at the end of "sources", what each language says at the end of every\n`
    + `list of "locales": eight translations (${TRANSLATED.join(', ')}) and the English text itself (en).`);
});

test('a call whose text is not written in it is known, with the texts it can come to', () => {
  none(found.elsewhere.filter(call => !ELSEWHERE[call.file]?.[call.code]), call => call.code,
    'The texts of these calls are not written in them, so nothing says whether they are translated',
    'Write both texts in the call, a number in them as {n}: uiText("{n} дней", "{n} days").replace("{n}", n).\n'
    + 'If they do come from elsewhere, add the call to ELSEWHERE in test/web-translations.test.js, with the texts it can come to.');
  const used = new Set(found.elsewhere.map(call => `${call.file}: ${call.code}`));
  for (const [file, calls] of Object.entries(ELSEWHERE)) for (const code of Object.keys(calls))
    assert.ok(used.has(`${file}: ${code}`), `web/${file} has no call with "${code}" any more: take it out of ELSEWHERE`);
});

test('a text chosen by the language itself is written in all ten languages', () => {
  none(found.tables.filter(table => table.lacks.length), table => `lacks ${table.lacks.join(', ')}`,
    'These tables do not have as many texts in every language as in English', 'Add the texts, or show the pair with uiText(russian, english).');
  none(found.choices, choice => JSON.stringify(choice.text),
    'A condition chooses between a Russian and an English text here, the other languages get the wrong one',
    'Show the pair with uiText(russian, english), and give the English text its row in web/translations/interface.json.');
});

test('the search reads the code as the page runs it', () => {
  const look = source => interfaceTexts([['page.js', source]], ['ru', 'en', 'de']);
  const texts = {
    'uiText("Да", "Yes") + uiText("Гость")': ['Yes', 'Гость'],
    'uiText(n ? "Да" : "Нет", n ? "Yes" : m ? \'Don\\\'t\' : "No")': ['Yes', "Don't", 'No'],
    'const WORDS = { yes: ["Да", "Yes"], no: ["Нет", n ? "No" : "Never"] };': ['Yes', 'No', 'Never'],
    'window.UI_TEXT(lang, "Да", "Yes")': ['Yes'],
    'function page() { const say = uiText, tell = (a, b) => say(a, b); return `<b>${on ? `${tell("Гость")}` : say("Да", "Yes")}</b>`; }': ['Yes', 'Гость'],
    'const half = n / 2; /["\'`/]/.test(name) ? uiText("Да", "Yes") : light?.5:1 / 2; // "`': ['Yes'],
    '/* uiText("Да", "Yes") */ // uiText("Да", "Yes")': [],
  };
  for (const [source, expected] of Object.entries(texts)) {
    const seen = look(source);
    assert.deepEqual([seen.texts.map(text => text.text), seen.elsewhere], [expected, []], source);
  }
  const elsewhere = {
    'uiText("Дни", `last ${n} days`)': '`last ${n} days`', 'const DAYS = [["Дни", `last ${n} days`]];': '`last ${n} days`',
    'const row = (ru, en) => "<b>" + uiText(ru, en);': 'en', 'words.map(uiText)': 'uiText', 'page.say = uiText;': 'uiText', 'uiText()': '',
  };
  for (const [source, code] of Object.entries(elsewhere)) assert.deepEqual(look(source).elsewhere, [{ file: 'page.js', line: 1, code }], source);
  const tables = {
    '{ ru: "Да", en: "Yes", de: "Ja" }': [], '{ ru: "Да", en: "Yes" }': ['de'], '{ ru: ["Да", "Нет"], en: "Yes|No".split("|"), de: ["Ja"] }': ['de'],
  };
  for (const [source, lacks] of Object.entries(tables))
    assert.deepEqual(look(`show(${source}[lang])`).tables, [{ file: 'page.js', line: 1, lacks }], source);
  assert.deepEqual(look('\nlang === "ru" ? "Да" : "Yes"').choices, [{ file: 'page.js', line: 2, text: 'Yes' }]);
  // What it cannot read it does not pass over.
  for (const source of ['f("Да', 'f(`Да', 'f("Да"', 'f("Да"))', 'if (n) /`/.test(name); uiText("Да", "Yes")', 'f("onclick=uiText(1)")'])
    assert.throws(() => look(source), /^Error: page\.js, line 1: /, source);
});
