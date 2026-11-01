const D2 = { on: !1 }, D2_SKINS = ["red", "white", "map"];
(function() {
  try {
    const q = new URLSearchParams(location.search).get("design");
    (q === "new" || q === "old") && store.set("design", q);
  } catch {
  }
  D2.fan = store.get("design") === "old", document.documentElement.classList.toggle("fan-design", D2.fan), D2.on = true, D2.skin = D2_SKINS.includes(store.get("skin")) ? store.get("skin") : "red", document.documentElement.classList.toggle("d2", D2.on), applySkin();
})();
function applySkin() {
  const h = document.documentElement;
  ["red", "white"].forEach((c) => h.classList.toggle(c, D2.on && (D2.fan ? c === "red" : D2.skin === c))), D2.on ? h.setAttribute("data-theme", D2.skin === "white" ? "light" : "dark") : applyTheme();
}
const reducedMotion = () => {
  try {
    return matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
};
function setDesign(on) {
  store.set("design", on ? "new" : "old"), D2.fan = !on, D2.on = true;
  const go = () => {
    document.documentElement.classList.add("d2"), document.documentElement.classList.toggle("fan-design", D2.fan), applySkin(), shell(), route();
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
