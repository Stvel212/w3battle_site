const D2 = { on: !1 }, D2_SKINS = ["red", "white", "map"];
(function() {
  try {
    const q = new URLSearchParams(location.search).get("design");
    (q === "new" || q === "old") && store.set("design", q);
  } catch {
  }
  D2.on = store.get("design") !== "old", D2.skin = D2_SKINS.includes(store.get("skin")) ? store.get("skin") : "red", document.documentElement.classList.toggle("d2", D2.on), applySkin();
})();
function applySkin() {
  const h = document.documentElement;
  ["red", "white"].forEach((c) => h.classList.toggle(c, D2.on && D2.skin === c)), D2.on ? h.setAttribute("data-theme", D2.skin === "white" ? "light" : "dark") : applyTheme();
}
const reducedMotion = () => {
  try {
    return matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
};
function setDesign(on) {
  store.set("design", on ? "new" : "old"), D2.on = on;
  const go = () => {
    document.documentElement.classList.toggle("d2", on), applySkin(), shell(), route();
  };
  document.startViewTransition && !reducedMotion() ? document.startViewTransition(go) : go();
}
function setSkin(sk) {
  store.set("skin", sk), D2.skin = sk;
  const go = () => {
    applySkin(), shell(), route();
  };
  document.startViewTransition && !reducedMotion() ? document.startViewTransition(go) : go();
}
