// One design, always dark, in one of two styles: red or map. An old stored "white" falls back to red.
const D2 = { on: true }, D2_SKINS = ["red", "map"];
D2.skin = D2_SKINS.includes(store.get("skin")) ? store.get("skin") : "red";
document.documentElement.classList.add("d2"), applySkin();
function applySkin() {
  const h = document.documentElement;
  h.classList.toggle("red", D2.skin === "red"), h.classList.remove("white", "fan-design"), h.setAttribute("data-theme", "dark");
}
const reducedMotion = () => {
  try {
    return matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return !1;
  }
};
function setSkin(sk) {
  store.set("skin", sk), D2.skin = sk;
  const go = () => {
    applySkin(), shell(), route();
  };
  document.startViewTransition && !reducedMotion() ? document.startViewTransition(go) : go();
}
