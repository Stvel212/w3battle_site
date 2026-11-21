// A language's phrases are a file of its own (tools/build-web.mjs, web/localization.js), asked for when
// that language is shown: every visitor used to download all nine. Russian needs none and the English ones
// are in the data file. The page's head asks for the visitor's pack as the page starts
// (web/new-design/bootstrap.js); this asks for it when the head did not, guessed another language or failed.
// Until a pack arrives its language is shown in English, and the page is drawn again when it does.
const LANGUAGE_PACK_WAIT = 4000, languagePackAsked = new Map();
const languagePackHere = (code) => Object.hasOwn(window.W3_INTERFACE.packs, code);
function languagePack(code) {
  const face = window.W3_INTERFACE, file = face && face.packFiles && face.packFiles[code];
  if (!file) return Promise.resolve(false);
  if (languagePackHere(code)) return Promise.resolve(languagePackAdopt(code));
  if (!languagePackAsked.has(code)) languagePackAsked.set(code, new Promise((resolve) => {
    let script = document.querySelector('script[data-language-pack="' + code + '"]');
    if (!script || script.dataset.failed) {
      script = document.createElement("script"), script.src = file, script.async = true, script.dataset.languagePack = code;
      document.head.append(script);
    }
    // A pack that does not come must not hold the language switch: it goes on in English.
    const done = () => resolve(languagePackHere(code));
    // A request that failed is marked, so that the next try makes a new one.
    script.addEventListener("load", done), script.addEventListener("error", () => { script.dataset.failed = "1", done(); }), setTimeout(done, LANGUAGE_PACK_WAIT);
  }).then((here) => (languagePackAsked.delete(code), here && languagePackAdopt(code), here)));
  return languagePackAsked.get(code);
}
// True when the language is made from its pack, now or before.
function languagePackAdopt(code) {
  return window.W3_INTERFACE.adopt(code), true;
}
// The first draw of the page waits a moment for a pack that is on its way (web/modules/99-boot-00.js): drawn
// at once the page would be in English and then drawn again. Nothing to wait for (Russian, English, a pack
// that is here) answers null, and the page is drawn at once, as before.
const LANGUAGE_FIRST_WAIT = 1500;
let languageDrawn = false;
function languageAtStart() {
  const face = window.W3_INTERFACE, drawn = () => { languageDrawn = true; };
  if (!face || !face.packFiles || !face.packFiles[lang] || languagePackHere(lang)) return drawn(), null;
  return Promise.race([languagePack(lang), new Promise((resolve) => setTimeout(resolve, LANGUAGE_FIRST_WAIT))]).then(drawn, drawn);
}
// A pack that arrived after the page was drawn in its language: the page is drawn again, as on a change
// of language. Every pack's file ends with this event.
typeof addEventListener === "function" && addEventListener("w3-language-pack", () => {
  const face = window.W3_INTERFACE;
  for (const code of Object.keys(face.packFiles || {}))
    languagePackHere(code) && face.adopt(code) && code === lang && languageDrawn && typeof langSet === "function" && langSet(code, true);
});
window.W3_INTERFACE && languagePack(lang);
