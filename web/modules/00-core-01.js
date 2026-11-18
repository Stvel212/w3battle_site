const store = {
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
