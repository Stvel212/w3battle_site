// Only trusted interface copy belongs in this catalog. Player names, posts and
// other user content are deliberately never passed through this translator.
export function createLocalizer(catalog) {
  const indexes = new Map(catalog.sources.map((text, index) => [text, index]));
  function phrase(locale, source) {
    const index = indexes.get(source);
    return index === undefined ? source : catalog.locales[locale]?.[index] ?? source;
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
