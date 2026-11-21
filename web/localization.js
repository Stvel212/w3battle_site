// Only trusted interface copy belongs in this catalog. Player names, posts and
// other user content are deliberately never passed through this translator.

// A pack is one language's phrases by their source text, only those that differ from it. The catalogue
// (web/translations/interface.json) holds every language side by side; the site is built with one pack a
// language, a file of its own asked for when that language is shown (tools/build-web.mjs): every visitor
// used to download all nine languages, about 255 KB of the 330 KB data file.
export function catalogPacks(catalog) {
  // A source listed twice answers with its last entry, as the catalogue's index did.
  const indexes = new Map(catalog.sources.map((text, index) => [text, index])), packs = {};
  for (const [locale, phrases] of Object.entries(catalog.locales)) {
    const pack = packs[locale] = Object.create(null);
    for (const [source, index] of indexes) {
      const phrase = phrases[index];
      if (phrase != null && phrase !== source) pack[source] = phrase;
    }
  }
  return packs;
}

// `packs` is read at every lookup: a language whose pack has not arrived answers with the source.
export function createLocalizer(packs) {
  function phrase(locale, source) {
    const pack = packs[locale];
    return pack && Object.hasOwn(pack, source) ? pack[source] : source;
  }
  function text(locale, russian, english) {
    if (locale === 'ru') return russian;
    const source = english ?? russian;
    return phrase(locale, source);
  }
  function dictionary(locale, value) {
    if (typeof value === 'string') return phrase(locale, value);
    if (Array.isArray(value)) return value.map(item => dictionary(locale, item));
    if (value && typeof value === 'object') return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, dictionary(locale, item)])
    );
    return value;
  }
  // Used exclusively with the bundled guide, never with server/user HTML.
  function guide(locale, html) {
    return html.replace(/>([^<>]+)</g, (match, source) => '>' + phrase(locale, source) + '<');
  }
  return {phrase, text, dictionary, guide};
}

// The dictionary of every language made from the English one. Each exists from the start, because the
// page's code adds its own entries to every language as it loads; a language whose pack has not arrived
// is the English one until `adopt` translates it in place. Only what still holds what the English put
// there is translated: what the code has changed since stays as the code left it, which is what it would
// be had the pack been there from the start.
export function createLanguages({localizer, packs, navigation, english, guide, dictionaries, guides}) {
  const copy = value => JSON.parse(JSON.stringify(value));
  // English as written, before the page's code adds to it.
  const base = copy(english), made = new Set();
  const withNavigation = (dictionary, locale) => ({...dictionary, nav: {...dictionary.nav, ...navigation[locale]}});
  function translate(current, was, now) {
    for (const key of Object.keys(now)) {
      const next = now[key];
      if (next && typeof next === 'object') {
        if (current[key] && typeof current[key] === 'object') translate(current[key], was?.[key] ?? {}, next);
      } else if (current[key] === was?.[key]) current[key] = next;
    }
  }
  function adopt(locale) {
    if (made.has(locale) || !navigation[locale] || !Object.hasOwn(packs, locale)) return false;
    const translated = withNavigation(localizer.dictionary(locale, base), locale);
    if (dictionaries[locale]) translate(dictionaries[locale], withNavigation(base, locale), translated);
    else dictionaries[locale] = translated;
    guides[locale] = localizer.guide(locale, guide);
    made.add(locale);
    return true;
  }
  for (const locale of Object.keys(navigation)) {
    if (adopt(locale)) continue;
    dictionaries[locale] = withNavigation(copy(base), locale);
    guides[locale] = guide;
  }
  return {adopt};
}
