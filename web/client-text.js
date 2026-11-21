// The interface dictionaries written by hand, Russian and English, and the other languages made from the
// English one with the language packs (web/localization.js). They change with the code, so they are
// built into the code's file; the data file is loaded before it.
import translations5 from './translations/en-2.json';
import translations4 from './translations/en-1.json';
import translations3 from './translations/en-0.json';
import translations2 from './translations/ru-2.json';
import translations1 from './translations/ru-1.json';
import translations0 from './translations/ru-0.json';
import {createLanguages} from './localization.js';
window.I18N = {};
window.I18N["ru"] = Object.assign({}, translations0, translations1, translations2);
window.I18N["en"] = Object.assign({}, translations3, translations4, translations5);
const { localizer, navigation, guide, packs } = window.W3_INTERFACE;
// A language whose pack is here is made now; another is English until its pack arrives and
// web/modules/06-language-pack.js has it adopted.
window.W3_INTERFACE.adopt = createLanguages({ localizer, packs, navigation, english: window.I18N.en, guide,
  dictionaries: window.I18N, guides: window.GUIDE }).adopt;
