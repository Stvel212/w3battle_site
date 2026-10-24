function d2Lang() {
  const b = $("#lang");
  !b || !D2.on || (b.innerHTML = `<span class="lseg"><b class="${lang === "ru" ? "on" : ""}">Русский</b><b class="${lang === "en" ? "on" : ""}">English</b></span>`);
}
function designButtons() {
  const tools = document.querySelector(".top .tools");
  if (!tools) return;
  let b = $("#design");
  b || (b = document.createElement("button"), b.id = "design", b.type = "button", b.onclick = () => setDesign(!D2.on)), D2.on ? (b.className = "chipbtn designbtn", tools.insertBefore(b, $("#lang"))) : (b.className = "designfab", document.body.appendChild(b)), b.innerHTML = D2.on ? `<span class="db-l">${t("d2.back")}</span><span class="db-s">${t("d2.backShort")}</span>` : `<span class="spark" aria-hidden="true">✦</span><span>${t("d2.try")}</span>`, b.title = D2.on ? t("d2.backHint") : t("d2.tryHint");
  let k = $("#skin");
  D2.on ? (k || (k = document.createElement("button"), k.id = "skin", k.type = "button", k.className = "chipbtn skinbtn", k.onclick = () => {
    const order = ["red", "white", "map"];
    setSkin(order[(order.indexOf(D2.skin) + 1) % order.length]);
  }), tools.insertBefore(k, b), k.innerHTML = `${t("d2.skin")}: <b>${t("d2.skins." + D2.skin)}</b>`, k.title = t("d2.skinHint")) : k && k.remove();
  let s = $("#d2search");
  D2.on ? (s || (s = document.createElement("button"), s.id = "d2search", s.type = "button", s.className = "d2search", document.querySelector(".top .wrap").insertBefore(s, $("#nav")), s.onclick = () => palette()), s.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg><span>${t("d2.search")}</span><kbd>Ctrl K</kbd>`) : s && s.remove();
}
