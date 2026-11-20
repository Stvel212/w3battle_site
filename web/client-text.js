// The interface dictionaries written by hand, Russian and English, and the other languages made from the
// English one with the catalogue that web/client-data.js brings. They change with the code, so they are
// built into the code's file; the data file is loaded before it.
import translations5 from './translations/en-2.json';
import translations4 from './translations/en-1.json';
import translations3 from './translations/en-0.json';
import translations2 from './translations/ru-2.json';
import translations1 from './translations/ru-1.json';
import translations0 from './translations/ru-0.json';
window.I18N = {};
window.I18N["ru"] = Object.assign({}, translations0, translations1, translations2);
window.I18N["en"] = Object.assign({}, translations3, translations4, translations5);
const { localizer, navigation, guide } = window.W3_INTERFACE;
for (const [locale, nav] of Object.entries(navigation)) {
  const dictionary = localizer.dictionary(locale, window.I18N.en);
  window.I18N[locale] = {...dictionary, nav: {...dictionary.nav, ...nav}};
  window.GUIDE[locale] = localizer.guide(locale, guide);
}
