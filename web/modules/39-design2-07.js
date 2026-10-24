const KEYS = { h: "", l: "ladder", t: "tournaments", m: "matches", r: "races", s: "stats", f: "forum" };
let gPending = 0;
document.addEventListener("keydown", (e) => {
  if (!D2.on) return;
  const typing = /INPUT|TEXTAREA|SELECT/.test(e.target && e.target.tagName || "") || e.target && e.target.isContentEditable;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault(), palette();
    return;
  }
  if (!(typing || e.ctrlKey || e.metaKey || e.altKey)) {
    if (e.key === "/") {
      e.preventDefault(), palette();
      return;
    }
    if (e.key === "?") {
      e.preventDefault(), keysHelp();
      return;
    }
    if (e.key === "g") {
      gPending = Date.now();
      return;
    }
    gPending && Date.now() - gPending < 1200 && KEYS[e.key] != null && (gPending = 0, location.hash = "#/" + KEYS[e.key]);
  }
});
function keysHelp() {
  if ($(".keys-wrap")) return;
  const previousFocus = document.activeElement;
  const w = document.createElement("div");
  w.className = "pal-wrap keys-wrap", w.innerHTML = `<div class="pal keys" role="dialog" aria-modal="true" aria-label="${esc(t("d2.keys"))}"><h2>${t("d2.keys")}</h2><dl>
    <div><dt><kbd>Ctrl</kbd> <kbd>K</kbd> ${t("d2.or")} <kbd>/</kbd></dt><dd>${t("d2.search")}</dd></div>
    ${Object.entries(KEYS).map(([k, v]) => `<div><dt><kbd>g</kbd> <kbd>${k}</kbd></dt><dd>${t("nav." + (v || "home"))}</dd></div>`).join("")}
    <div><dt><kbd>?</kbd></dt><dd>${t("d2.keys")}</dd></div></dl><button type="button" class="btn ghost2">${t("d2.close")}</button></div>`, document.body.appendChild(w);
  const close = () => { w.remove(); previousFocus?.focus?.(); };
  w.querySelector("button").onclick = close, w.querySelector("button").focus(), w.addEventListener("mousedown", (e) => {
    e.target === w && close();
  }), w.addEventListener("keydown", (e) => {
    if (e.key === "Tab") { e.preventDefault(); w.querySelector("button").focus(); }
    if (e.key === "Escape" || e.key === "?") close();
  });
}
