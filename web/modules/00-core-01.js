// The page may be drawn zoomed (style-d2-3.css: computer screens at the scale of a 2560 px screen). Positions
// read from the window (getBoundingClientRect, innerWidth/innerHeight, clientWidth) are on the screen's scale,
// while left/top/width written into a style are on the page's own: these give the window's values on the page's.
const pageZoom = () => +getComputedStyle(document.documentElement).zoom || 1;
const zRect = (el) => {
  const r = el.getBoundingClientRect(), z = pageZoom();
  return { left: r.left / z, right: r.right / z, top: r.top / z, bottom: r.bottom / z, width: r.width / z, height: r.height / z };
};
const zW = () => innerWidth / pageZoom(), zH = () => innerHeight / pageZoom(), zCW = () => document.documentElement.clientWidth / pageZoom();const store = {
  get(k) {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, v);
    } catch {
    }
  }
};
function initialLanguage() {
  const supported = Object.keys(window.I18N);
  const saved = store.get('lang');
  if (supported.includes(saved)) return saved;
  const browser = typeof navigator === 'undefined' ? {} : navigator;
  const preferred = [...(browser.languages || []), browser.language].filter(Boolean);
  for (const locale of preferred) {
    const normalized = locale.toLowerCase().replace(/_/g, '-');
    const exact = supported.find(code => code.toLowerCase() === normalized);
    if (exact) return exact;
    const base = normalized.split('-')[0];
    const match = supported.find(code => code.toLowerCase().split('-')[0] === base);
    if (match) return match;
  }
  return 'en';
}
let lang = initialLanguage();
function uiText(russian, english) { return window.UI_TEXT(lang, russian, english); }
const L = () => window.I18N[lang];
function t(path, vars) {
  let v = path.split(".").reduce((o, k) => o == null ? o : o[k], L());
  return typeof v != "string" ? path : (vars && (v = v.replace(/\{(\w+)\}/g, (_, k) => vars[k] != null ? vars[k] : "")), v);
}
