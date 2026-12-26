// The avatar in the profile button: the player's own photo when the account has one, else the colour circle with the initials.
const USER_AVA = new Map();
function userAvatar(uc, tag) {
  let h = 0;
  for (const ch of String(tag)) h = (h * 31 + ch.charCodeAt(0)) % 360;
  const own = USER_AVA.get(tag);
  const html = (src) => src || window.W3_NEW_DESIGN ? `<span class="uava"><img src="${esc(src || '/assets/chaos/w3-avatar-v1.svg')}" alt=""></span>` : `<span class="uava ini" style="--h:${h}">${esc(initials(String(tag).split("#")[0]))}</span>`;
  if (own !== undefined) return html(own);
  USER_AVA.set(tag, null);
  askProfile("/account-profile", tag).then((d) => {
    const src = d && d.avatar && safeWebUrl(d.avatar);
    if (!src) return;
    USER_AVA.set(tag, src);
    const el = $("#userchip .uava");
    el && el.replaceWith(Object.assign(document.createElement("span"), { innerHTML: html(src) }).firstChild);
  }).catch(() => {});
  return html(null);
}
function shell() {
  document.documentElement.lang = lang;
  railSync();
  gameSelector();
  const m = me(), onCounter = !!document.activeElement?.matches?.("[data-game-activity]");
  $("#nav").innerHTML = navHtml(["home", "store", "ladder", "matches", "tournaments", "map", "lab", "labstats", "tiers", "builds", "balance", "members", "tree", "moderation", "discord"]), designButtons();
  $("#nav").setAttribute("aria-label", uiText("Навигация", "Navigation"));
  mobileNavSync();
  gameActivitySync(onCounter);
  const lb = $("#login"), uc = $("#userchip"), who = AUTH.user;
  if (lb) {
    const show = !who && (AUTH.available || !1);
    lb.hidden = !show, lb.textContent = t("cab.bnetShort"), lb.href = loginUrl();
  }
  let ab = $("#adminbtn");
  ab && ab.remove(), ab = null, uc && (uc.hidden = !who, who && (uc.href = "/me", uc.innerHTML = `${userAvatar(uc, who.battletag)}<span class="unm">${playerLabel(who.battletag, who.country)}</span>`, uc.title = t("cab.myProfile"))), $("#lang").textContent = t("langBtn"), $("#lang").title = t("langTitle"), $("#lang").setAttribute("aria-label", t("langTitle")), d2Lang(), $("#foot").innerHTML = `<span>${t("common.footer")}</span><span class="links">
    <a href="/guide">${t("nav.guide")}</a>
    <a href="${DISCORD_URL}" target="_blank" rel="noopener">${t("common.ourDiscord")}</a>
    <a href="https://discord.gg/y9JuVjhJZA" target="_blank" rel="noopener">${t("common.discord")}</a>
    <a href="https://w3battle.net/exports/daily/" target="_blank" rel="noopener">${t("common.exports")}</a></span>`, notifyBell(uc), markNav();
}
window.addEventListener('w3l:layout',shell);
function markNav() {
  const navKey = route.current === "admin" && curPath().startsWith("/admin/map") ? "admin" : route.current === "balance" && curPath().startsWith("/balance/board") ? "devboard" : route.current === "balance" && curPath().startsWith("/balance/diff") ? "datadiff" : route.current === "balance" && curPath().startsWith("/balance/time") ? "balance" : route.current === "lab" && curPath().startsWith("/lab/stats") ? "labstats" : route.current === "lab" && /^\/lab\/(misc|artifacts|ultimates)/.test(curPath()) ? "misc" : route.current === "lab" && curPath().startsWith("/lab/changelog") ? "changelog" : { match: "matches", player: "player", race: "races", tournament: "tournaments", prices: "balance" }[route.current] || route.current, ab = $("#adminbtn");
  ab && (route.current === "admin" ? ab.setAttribute("aria-current", "page") : ab.removeAttribute("aria-current")), document.querySelectorAll("#nav a").forEach((a) => {
    a.dataset.k === navKey ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  });
  mobileNavMark(navKey);
}
// The top of the home page that the page carried and shows (web/index.html, a phone only): the code draws the
// same title in the same place, so the page is not faded in over it.
function homeCarried() {
  const carried = app.querySelector("[data-shell]");
  return !!carried && carried.offsetParent !== null;
}
// `still`: the page is drawn again as it stands, without the fade of a page that is opened. When it stands there already
// it does not rise into its place once more either (.page, web/styles/style-1.css): it went dim before the visitor's eyes.
function route(options = {}) {
  const drawing=route.generation=(route.generation||0)+1;
  const cleanUrl=cleanPageUrl(new URL(location.href));
  if(cleanUrl.search!==location.search)history.replaceState(history.state,'',cleanUrl.pathname+cleanUrl.search+cleanUrl.hash);
  route.captureLanguageState=null;
  // The same page drawn once more (the start's second drawing, a language pack that came late) leaves open what the
  // visitor has opened over it, the phone's menu and the list of the hosts: both closed by themselves 1-2 s after the
  // page had opened. Going to a page closes them, to the same one too.
  const again = !!(options.still || options.preserveScroll);
  again || mobileMenuClose(false);
  const h = location.pathname.replace(/^\/+/, "");
  const [name, ...rest] = h.split("/").map((s) => {
    try {
      return decodeURIComponent(s);
    } catch {
      return s;
    }
  }), p = { "": "home", store: "store", members: "members", tree: "tree", ladder: "ladder", matches: "matches", match: "match", player: "player", races: "races", race: "race", stats: "stats", guide: "guide", me: "me", forum: "forum", admin: "admin", tournaments: "tournaments", tournament: "tournament", lab: "lab", tiers: "tiers", builds: "builds", balance: "balance", map: "map", prices: "prices", moderation: "moderation" }[name] || "home";
  navigationPool(p);
  hostPanelRoute(p, again);
  const standing = app.querySelector(".page");
  // The page that is left does not move when the mark is taken off for the next one.
  if (standing) standing.style.animation = "none";
  app.classList.toggle("drawn-again", !!(options.still && standing));
  route.current = p, MS.onUpdate = null, markNav();document.documentElement.setAttribute('data-page',p);if(!options.preserveScroll&&!options.still&&!homeCarried()&&app.animate&&!reducedMotion())app.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:350,easing:'ease-out'});
  const titles = { store: t("nav.store"), members: t("nav.members"), tree: t("nav.tree"), ladder: t("nav.ladder"), matches: t("nav.matches"), match: t("nav.matches"), player: rest[0] || "", races: t("nav.races"), race: rest[0] && G.races[rest[0]] ? codeName(rest[0]) : t("nav.races"), stats: t("nav.stats"), guide: t("nav.guide"), me: t("nav.me"), forum: t("nav.forum"), admin: t("adm.title"), tournaments: t("nav.tournaments"), tournament: t("nav.tournaments"), lab: rest[0] === "stats" ? t("nav.labstats") : t("nav.lab"), tiers: t("nav.tiers"), builds: t("nav.builds"), balance: t("nav.balance"), map: t("nav.map"), prices: t("nav.prices"), moderation: t("nav.moderation") };
  document.title = p === "home" ? "W3Battle — Survival Chaos Reborn" : `${titles[p]} — W3Battle`;
  if (again && standing) holdPage();
  else holdHeight(0), options.preserveScroll || window.scrollTo(0, 0);
  return Promise.resolve(pages[p](...rest)).catch(() => {
    // A page that was left fails when its data comes, for its elements are gone. The page opened after it may have the same
    // name (/lab/stats and /lab/race/gnoll), so the drawings are compared: the last one alone shows its failure.
    if (route.generation === drawing) app.innerHTML = '<div class="wrap"><main class="page">' + errorBox() + '</main></div>';
  }).then(() => {
    if (route.generation === drawing) held.over = !0, requestAnimationFrame(heldPage);
  });
}
// A page that is drawn once more stays where its visitor has scrolled it. Its new markup is low until the data is in it,
// and a browser takes whoever stands below the new end up to it: so the page keeps the height it had. The height is let go
// where nobody sees it. While the page waits, that is when it is as high again by itself. When it has ended lower, down to
// the lower edge of the window, and on as the visitor scrolls up: a footer in sight stays where it is.
// It has ended when its function has and no part of it says that it waits (pageWaits(), web/modules/20-ui-00.js).
const held = { height: 0, over: !1 };
function holdPage() {
  held.over = !1, holdHeight(app.offsetHeight);
}
function holdHeight(height) {
  held.height = height, app.style.minHeight = height ? height + "px" : "";
}
function heldPage() {
  if (!held.height) return;
  // The classic design is drawn at a scale, and only heights in the page's own pixels can be given back to it.
  const { top, height } = app.getBoundingClientRect(), scale = height / app.offsetHeight, own = (Math.max(...Array.from(app.children, (part) => part.getBoundingClientRect().bottom)) - top) / scale;
  const above = -top / scale, below = Math.ceil(above + innerHeight / scale);
  const over = held.over && !pageWaits();
  // Of a page that has ended above the window nothing is left to see there: the browser takes the visitor to its end.
  if (own > held.height - 1 || over && (own >= below || own <= above)) holdHeight(0);
  else if (over && below < held.height) holdHeight(below);
}
route.current = "home", document.addEventListener("click", (e) => {
  const tr = e.target.closest("tr[data-go]");
  tr && !e.target.closest("a,button") && nav(tr.dataset.go);
}), document.addEventListener("keydown", (e) => {
  const tr = e.target.closest && e.target.closest("tr[data-go]");
  tr && e.key === "Enter" && nav(tr.dataset.go);
});
const onRoute = () => {
  if (!(D2.on && document.startViewTransition && !reducedMotion())) return route();
  // A transition keeps the old picture frozen until what its callback returns has settled. Given the page's own
  // promise, every click stayed frozen until the page's requests had answered (two seconds on the matches page),
  // and the loading state the page draws at once was never seen. It gets the page's first drawing only: the page
  // shows straight away and fills in as its data arrives.
  const vt = document.startViewTransition(() => { route(); });
  vt.ready.catch(() => {}), vt.finished.catch(() => {});
};
function legacyHash() {
  if (!/^#\//.test(location.hash)) return !1;
  return history.replaceState(null, "", location.hash.slice(1).replace(/[?#].*$/, "") + location.search), !0;
}
legacyHash(), window.addEventListener("w3l:route", onRoute), window.addEventListener("popstate", onRoute), window.addEventListener("hashchange", () => {
  legacyHash() && onRoute();
}), document.addEventListener("click", (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest && e.target.closest("a[href]");
  if (!a || a.target && a.target !== "_self" || a.hasAttribute("download")) return;
  const raw = a.getAttribute("href");
  if (!isPagePath(raw)) return;
  e.preventDefault(), nav(raw);
});
// The visitor's language pack, when one is on its way (web/modules/06-language-pack.js).
const languageHold = languageAtStart();
let hydRaf = 0;
new MutationObserver(() => {
  hydRaf || (hydRaf = requestAnimationFrame(() => {
    hydRaf = 0, hydrate(app), countries.hydrate(document), nfxWatch(document), heldPage();
  }));
}).observe(document.body, { childList: !0, subtree: !0 });
window.addEventListener("scroll", heldPage, { passive: !0 });
// The mark of a page that waits: there is no footer under it (web/styles/integration.css). The page is drawn once more when
// the start's answers are in, and its footer came, went and came again: it waits until then, but no more than three seconds,
// for an answer can take fifteen. The styles could find all this by themselves, with :has(), but then the browser went
// through the whole page after every small change in it: 5-8 ms on the ladder, 11-25 ms on the upgrade prices.
let opening = !0;
const footer = $("#app + footer"), markWaits = () => footer && footer.toggleAttribute("data-waits", opening || pageWaits());
const opened = () => { opening = !1, markWaits(); };
new MutationObserver(markWaits).observe(app, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["aria-busy", "hidden"] });
setTimeout(opened, 3e3);
setInterval(() => {
  if (loadReplays(), !document.hidden && ["home", "matches"].includes(route.current) && !(document.activeElement && /INPUT|SELECT/.test(document.activeElement.tagName))) {
    // The match history is read for the matches page only: the home page shows nothing of it.
    if (route.current === "matches") {
      MS.loading && !MS.done || (MS.loading = null, loadMatches().catch(() => {}));
      return;
    }
    // The ladder held stays for the visitor's next click: dropping it here made that click wait for a new
    // one. On the home page a new one is read first, so that its numbers are drawn once.
    // The numbers are drawn into the page as it stands: building the page again restarted the chat and the stream's player.
    readLadders().catch(() => null).then(() => {
      route.current === "home" && pages.home(true);
    }).catch(() => {
    });
  }
}, 12e4), Promise.allSettled([checkAuth(), loadRegistered(), loadReplays(), loadSeasonPrizes(), languageHold]).then(() => {
  // The page is drawn again with what has come, from the answers its first drawing was given (web/game-context.js). A
  // page the visitor writes on, or has already used, stays as it is: what was typed, chosen or opened would be lost.
  startAnswers.give(), shell(), newsInit();
  if (route.touched !== route.generation && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) route({ still: true });
  else startAnswers.end();
  opened();
}).finally(mainFont), setTimeout(() => {
  loadLadder().catch(() => {
  });
}, 300);

document.addEventListener('error', event => {
  const image = event.target;
  if (image?.matches?.('img.cflag')) image.hidden = true;
}, true);
// The last drawing of the page in which the visitor has filled something in or opened a closed block. The search in the
// header is not of the page, and what the code itself puts into a field (langSet, web/modules/39-design2-02.js) is not
// the visitor's.
const touch = (what) => (e) => { if (e.isTrusted && e.target.closest(what)) route.touched = route.generation; };
document.addEventListener("input", touch("#app"), true), document.addEventListener("click", touch("#app summary"), true);
startAnswers.keep();
shell();
// The first draw is not faded in: there is no page before it to fade from, and what is first drawn
// unseen is not counted as shown - the home page's top counted half a second after the first frame.
languageHold ? languageHold.then(() => { shell(), route({ still: true }); }) : route({ still: true });
newsInit();
