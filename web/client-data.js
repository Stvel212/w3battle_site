// The data of the site that rarely changes: the game's catalogue, the guide and the English language pack
// (the other languages are files of their own, asked for when shown). It is built into a file of its own
// (data-<hash>.js), so a visitor who has it keeps it across the site's updates, which change the code and
// the two hand-written dictionaries of web/client-text.js several times a day.
import game17 from './games/survival-chaos/diff_ru-0.json';
import game16 from './games/survival-chaos/factions_ru-0.json';
import game15 from './games/survival-chaos/lines_ru-0.json';
import game14 from './games/survival-chaos/races-1.json';
import game13 from './games/survival-chaos/races-0.json';
import game12 from './games/survival-chaos/codes-9.json';
import game11 from './games/survival-chaos/codes-8.json';
import game10 from './games/survival-chaos/codes-7.json';
import game9 from './games/survival-chaos/codes-6.json';
import game8 from './games/survival-chaos/codes-5.json';
import game7 from './games/survival-chaos/codes-4.json';
import game6 from './games/survival-chaos/codes-3.json';
import game5 from './games/survival-chaos/codes-2.json';
import game4 from './games/survival-chaos/codes-1.json';
import game3 from './games/survival-chaos/codes-0.json';
import game2 from './games/survival-chaos/cell-0.json';
import game1 from './games/survival-chaos/cols-0.json';
import game0 from './games/survival-chaos/raceHeroes-0.json';
import raceObjects from './games/survival-chaos/raceObjects-0.json';
import catalogBuilds from './games/survival-chaos/catalog-builds.json';
window.GAMEDATA = {};
window.GAMEDATA.raceObjects = raceObjects;
window.GAMEDATA.catalogBuilds = catalogBuilds;
window.GAMEDATA["raceHeroes"] = Object.assign({}, game0);
window.GAMEDATA["cols"] = game1;
window.GAMEDATA["cell"] = game2;
window.GAMEDATA["codes"] = Object.assign({}, game3, game4, game5, game6, game7, game8, game9, game10, game11, game12);
window.GAMEDATA["races"] = Object.assign({}, game13, game14);
window.GAMEDATA["lines_ru"] = Object.assign({}, game15);
window.GAMEDATA["factions_ru"] = Object.assign({}, game16);
window.GAMEDATA["diff_ru"] = Object.assign({}, game17);

import guideEn from './games/survival-chaos/guide-en.html';
import guideRu from './games/survival-chaos/guide-ru.html';
window.GUIDE = { en: guideEn, ru: guideRu };

import navigation from './translations/navigation.json';
import {createLocalizer} from './localization.js';
// The language packs (web/localization.js). The build adds the English one to this file, 2 KB, and the
// names of the others' files (`packFiles`); each of those puts itself here when it is loaded, which may be
// before this file runs.
const packs = window.W3_PACKS = window.W3_PACKS || {};
const localizer = createLocalizer(packs);
window.UI_TEXT = localizer.text;
// web/client-text.js, which carries the two dictionaries written by hand, makes the other languages from these.
window.W3_INTERFACE = { localizer, navigation, guide: guideEn, packs, packFiles: {} };
