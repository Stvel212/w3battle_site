const MOBILE_LABELS = {
  en: ["Menu", "Matches", "Sign in", "Profile", "All sections", "Close menu"],
  ru: ["Меню", "Матчи", "Войти", "Профиль", "Все разделы", "Закрыть меню"],
  uk: ["Меню", "Матчі", "Увійти", "Профіль", "Усі розділи", "Закрити меню"],
  de: ["Menü", "Spiele", "Anmelden", "Profil", "Alle Bereiche", "Menü schließen"],
  fr: ["Menu", "Matchs", "Connexion", "Profil", "Toutes les rubriques", "Fermer le menu"],
  pl: ["Menu", "Mecze", "Zaloguj", "Profil", "Wszystkie sekcje", "Zamknij menu"],
  "pt-BR": ["Menu", "Partidas", "Entrar", "Perfil", "Todas as seções", "Fechar menu"],
  sr: ["Мени", "Утакмице", "Пријава", "Профил", "Сви одељци", "Затвори мени"],
  ko: ["메뉴", "경기", "로그인", "프로필", "전체 메뉴", "메뉴 닫기"],
  zh: ["菜单", "比赛", "登录", "个人资料", "全部栏目", "关闭菜单"]
};
const MOBILE_NAV = { open: false, background: [], focus: null, scroll: 0, bodyStyle: null, drawn: null };
function mobileIcon(key) {
  const path = key === "account" ? '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>' : key === "menu" ? '<path d="M12 5v14M5 12h14"/>' : NAV_ICO[key] || NAV_ICO.home;
  return `<svg viewBox="0 0 24 24" aria-hidden="true"${SUPPORT_LINKS[key] || key === "discord" ? ' class="mobile-brand-icon"' : ""}>${path}</svg>`;
}
function mobileNavigationHtml() {
  const [menu, matches, signIn, profile, sections, close] = MOBILE_LABELS[lang] || MOBILE_LABELS.en;
  const link = (key, url, text, icon = key) => `<a class="mobile-dock-item" href="${esc(url)}" data-mobile-route="${key}">${mobileIcon(icon)}<span>${esc(text)}</span></a>`;
  const groups = NAV_GROUPS.filter(([, keys]) => keys.some(navShown)).map(([group, keys]) => `<section class="mobile-menu-group"><h3>${t("d2.ng." + group)}</h3><div class="mobile-menu-grid">${keys.filter(navShown).map(key => {
    const external = !!SUPPORT_LINKS[key] || key === "discord", name = SUPPORT_LINKS[key]?.[0] || t("nav." + key);
    return `<a class="mobile-menu-tile${key === "discord" ? " mobile-discord" : ""}" href="${esc(navHref(key))}"${external ? ' target="_blank" rel="noopener"' : ` data-mobile-route="${key}"`}>${mobileIcon(key)}<span>${esc(name)}${NAV_BETA.includes(key) ? `<small>${t("common.beta")}</small>` : ""}</span></a>`;
  }).join("")}</div>${group === "community" ? gameActivityHtml() : ""}</section>`).join("");
  return `<div id="mobile-menu" class="mobile-menu" hidden>
    <div class="mobile-menu-shade" data-mobile-close></div>
    <section class="mobile-menu-panel" tabindex="-1">
      <header class="mobile-menu-heading"><div><span>W3BATTLE</span><h2 id="mobile-menu-title">${esc(sections)}</h2></div><button type="button" class="mobile-menu-close" data-mobile-close aria-label="${esc(close)}">×</button></header>
      <nav aria-label="${esc(sections)}">${groups}</nav>
    </section>
  </div>
  <nav class="mobile-dock" aria-label="${esc(menu)}">
    ${link("home", "/", t("nav.home"))}${link("ladder", "/ladder", t("nav.ladder"))}
    <button type="button" class="mobile-dock-item mobile-menu-toggle" id="mobile-menu-toggle" aria-expanded="false" aria-controls="mobile-menu" aria-haspopup="dialog">${mobileIcon("menu")}<span>${esc(menu)}</span></button>
    ${link("matches", "/matches", matches)}${link("me", !AUTH.user && AUTH.available ? loginUrl() : "/me", AUTH.user ? profile : signIn, "account")}
  </nav>`;
}
function mobileNavMark(key) {
  document.querySelectorAll("#mobile-navigation [data-mobile-route]").forEach(a => {
    a.dataset.mobileRoute === key ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  });
  const account = document.querySelector('.mobile-dock [data-mobile-route="me"]');
  if (account && !AUTH.user) account.href = AUTH.available ? loginUrl() : "/me";
}
function mobileMenuClose(restoreFocus = true) {
  if (!MOBILE_NAV.open) return;
  MOBILE_NAV.open = false;
  // The window of who plays goes with the menu whose counter opened it.
  if (GAME_ACTIVITY.anchor && GAME_ACTIVITY.phone) gameActivityClose();
  const root = document.getElementById("mobile-navigation"), menu = document.getElementById("mobile-menu");
  if (menu) menu.hidden = true;
  root?.removeAttribute("role");root?.removeAttribute("aria-modal");root?.removeAttribute("aria-labelledby");
  document.getElementById("mobile-menu-toggle")?.setAttribute("aria-expanded", "false");
  for (const [element, inert] of MOBILE_NAV.background) element.inert = inert;
  MOBILE_NAV.background = [];
  Object.assign(document.body.style, MOBILE_NAV.bodyStyle);
  document.documentElement.classList.remove("mobile-menu-open");
  window.scrollTo(0, MOBILE_NAV.scroll);
  if (restoreFocus && MOBILE_NAV.focus?.isConnected) MOBILE_NAV.focus.focus({ preventScroll: true });
}
function mobileMenuOpen() {
  if (MOBILE_NAV.open || !matchMedia("(max-width: 760px)").matches) return;
  const root = document.getElementById("mobile-navigation");
  if (!root || !document.getElementById("mobile-menu")) return;
  MOBILE_NAV.open = true;
  MOBILE_NAV.focus = document.activeElement;
  MOBILE_NAV.scroll = window.scrollY;
  MOBILE_NAV.bodyStyle = Object.fromEntries(["position", "top", "width"].map(key => [key, document.body.style[key]]));
  MOBILE_NAV.background = [...document.body.children].filter(el => el !== root).map(el => [el, el.inert]);
  for (const [element] of MOBILE_NAV.background) element.inert = true;
  Object.assign(document.body.style, { position: "fixed", top: -MOBILE_NAV.scroll + "px", width: "100%" });
  document.documentElement.classList.add("mobile-menu-open");
  root.setAttribute("role", "dialog");root.setAttribute("aria-modal", "true");root.setAttribute("aria-labelledby", "mobile-menu-title");
  mobileMenuShow();
  root.querySelector(".mobile-menu-close").focus({ preventScroll: true });
}
function mobileMenuShow() {
  document.getElementById("mobile-menu").hidden = false;
  document.getElementById("mobile-menu-toggle").setAttribute("aria-expanded", "true");
}
// A control of the navigation as it is found again in one drawn anew: by its own name or by where it leads.
function mobileControl(el) {
  const own = [".mobile-menu-close", "#mobile-menu-toggle", "[data-game-activity]", ".mobile-menu-panel"].find((name) => el.matches(name)), { mobileRoute } = el.dataset;
  return own || (el.closest(".mobile-dock") ? ".mobile-dock " : ".mobile-menu ") + (mobileRoute ? `[data-mobile-route="${mobileRoute}"]` : `[href="${el.getAttribute("href")}"]`);
}
// The navigation is written again only when it says something else: another name on its button, another language. The
// counter of the players in it is kept up to date where it stands (gameActivityDraw). A menu that is open stays open, with
// the visitor's place in it and what had the focus.
function mobileNavDraw(root) {
  const html = mobileNavigationHtml(), drawn = html.replace(gameActivityHtml(), "");
  if (drawn === MOBILE_NAV.drawn) return;
  MOBILE_NAV.drawn = drawn;
  const { open, focus } = MOBILE_NAV, active = document.activeElement;
  const held = active && root.contains(active) ? mobileControl(active) : null, back = open && focus && root.contains(focus) ? mobileControl(focus) : null;
  const top = open ? root.querySelector(".mobile-menu-panel").scrollTop : 0;
  root.innerHTML = html;
  if (open) {
    mobileMenuShow();
    root.querySelector(".mobile-menu-panel").scrollTop = top;
    if (back) MOBILE_NAV.focus = root.querySelector(back);
  }
  if (held) (root.querySelector(held) || open && root.querySelector(".mobile-menu-close"))?.focus({ preventScroll: true });
}
function mobileNavSync() {
  let root = document.getElementById("mobile-navigation");
  if (!root) {
    root = document.createElement("div");root.id = "mobile-navigation";document.body.append(root);
    root.addEventListener("click", event => {
      if (event.target.closest("#mobile-menu-toggle")) MOBILE_NAV.open ? mobileMenuClose() : mobileMenuOpen();
      else if (event.target.closest("[data-mobile-close]")) mobileMenuClose();
      else if (event.target.closest("a[href]")) mobileMenuClose(false);
    });
    root.addEventListener("keydown", event => {
      if (!MOBILE_NAV.open) return;
      if (event.key === "Escape") { event.preventDefault();event.stopPropagation();mobileMenuClose();return; }
      if (event.key !== "Tab") return;
      const controls = [...root.querySelectorAll("a[href],button:not([disabled])")].filter(el => el.getClientRects().length), first = controls[0], last = controls.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault();last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault();first?.focus(); }
    });
    matchMedia("(max-width: 760px)").addEventListener("change", event => { if (!event.matches) mobileMenuClose(false); });
    const keyboard = () => root.classList.toggle("mobile-keyboard", !MOBILE_NAV.open && !!window.visualViewport && window.visualViewport.height < innerHeight * .75 && /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || ""));
    window.visualViewport?.addEventListener("resize", keyboard);
    document.addEventListener("focusin", keyboard);document.addEventListener("focusout", keyboard);
  }
  mobileNavDraw(root);
}
