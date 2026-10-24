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
let lang = store.get("lang") || "en";
window.I18N[lang] || (lang = "en");
const L = () => window.I18N[lang];
function t(path, vars) {
  let v = path.split(".").reduce((o, k) => o == null ? o : o[k], L());
  return typeof v != "string" ? path : (vars && (v = v.replace(/\{(\w+)\}/g, (_, k) => vars[k] != null ? vars[k] : "")), v);
}
const THEMES = ["system", "light", "dark"];
let theme = store.get("theme") || "system";
function applyTheme() {
  theme === "system" ? document.documentElement.removeAttribute("data-theme") : document.documentElement.setAttribute("data-theme", theme);
}
applyTheme();
