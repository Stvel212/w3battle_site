function shell() {
  document.documentElement.lang = lang;
  railSync();
  gameSelector();
  const m = me();
  $("#nav").innerHTML = navHtml(["home", "ladder", "matches", "tournaments", "map", "lab", "labstats", "tiers", "builds", "balance", "discord"]), (()=>{if(!D2.fan)return;const n=$("#nav");const allLinks=[...n.querySelectorAll('a')];const primary=['home','ladder','tournaments','matches','map','lab','labstats','tiers','builds','balance','guide'].map(k=>allLinks.find(a=>a.dataset.k===k)).filter(Boolean);const community=document.createElement('details');community.className='fan-community';const label=lang==='ru'?'Сообщество':'Community';community.innerHTML='<summary>'+label+' <span aria-hidden="true">⌄</span></summary><div class="fan-community-menu">'+['discord','patreon','boosty','paypal'].map(k=>allLinks.find(a=>k==='discord'?a.href===DISCORD_URL:SUPPORT_LINKS[k]&&a.href===new URL(SUPPORT_LINKS[k][1],location.origin).href)?.outerHTML||'').join('')+'</div>';primary.push(community);n.replaceChildren(...primary);const links=[...n.children];const emblem=document.createElement('a');emblem.className='fan-nav-emblem';emblem.href='/';emblem.setAttribute('aria-label','W3Battle — главная');emblem.innerHTML='<img src="/assets/chaos/survival-chaos-emblem-v2.svg" alt="Survival Chaos" width="64" height="64">';n.insertBefore(emblem,links[Math.floor(links.length/2)]||null);})(), designButtons();
  const lb = $("#login"), uc = $("#userchip");
  if (lb) {
    const show = !AUTH.user && (AUTH.available || !1);
    lb.hidden = !show, lb.textContent = t("cab.bnetShort"), lb.href = loginUrl();
  }
  let ab = $("#adminbtn");
  !ab && uc && (ab = document.createElement("a"), ab.id = "adminbtn", ab.className = "chipbtn adminbtn", ab.href = "/admin", uc.parentNode.insertBefore(ab, uc)), ab && (ab.hidden = !isStaff(), ab.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/></svg><span>${t("adm.short")}</span>`, ab.title = t("adm.title")), uc && (uc.hidden = !AUTH.user, AUTH.user && (uc.href = "/me", uc.innerHTML = D2.fan ? `<img class="header-profile-avatar" src="/assets/chaos/survival-chaos-emblem-v2.svg" alt="" width="34" height="34"><span class="header-profile-copy"><small>${lang === "ru" ? "Личный профиль" : "My profile"}</small><b>${esc(AUTH.user.battletag.split("#")[0])}</b></span><span aria-hidden="true">↗</span>` : `<span class="dot-me on"></span>${playerLabel(AUTH.user.battletag)}`, uc.title = t("cab.myProfile"))), $("#lang").textContent = t("langBtn"), $("#lang").title = t("langTitle"), $("#lang").setAttribute("aria-label", t("langTitle")), $("#theme").innerHTML = { system: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>', light: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>', dark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>' }[theme], $("#theme").title = t("theme." + theme), $("#theme").setAttribute("aria-label", t("theme." + theme)), d2Lang(), $("#foot").innerHTML = `<span>${t("common.footer")}</span><span class="links">
    <a href="/guide">${t("nav.guide")}</a>
    <a href="${DISCORD_URL}" target="_blank" rel="noopener">${t("common.ourDiscord")}</a>
    <a href="https://discord.gg/y9JuVjhJZA" target="_blank" rel="noopener">${t("common.discord")}</a>
    <a href="https://w3battle.net/exports/daily/" target="_blank" rel="noopener">${t("common.exports")}</a></span>`, markNav();
}
function markNav() {
  const navKey = route.current === "admin" && curPath().startsWith("/admin/map") ? "mapadmin" : route.current === "lab" && curPath().startsWith("/lab/stats") ? "labstats" : route.current === "lab" && curPath().startsWith("/lab/artifacts") ? "artifacts" : route.current === "lab" && curPath().startsWith("/lab/ultimates") ? "ultimates" : route.current === "lab" && curPath().startsWith("/lab/misc") ? "misc" : route.current === "lab" && curPath().startsWith("/lab/changelog") ? "changelog" : { match: "matches", player: "player", race: "races", tournament: "tournaments" }[route.current] || route.current, ab = $("#adminbtn");
  ab && (route.current === "admin" ? ab.setAttribute("aria-current", "page") : ab.removeAttribute("aria-current")), document.querySelectorAll("#nav a").forEach((a) => {
    a.dataset.k === navKey ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  });
}
function route(options = {}) {
  const h = location.pathname.replace(/^\/+/, "");
  const [name, ...rest] = h.split("/").map((s) => {
    try {
      return decodeURIComponent(s);
    } catch {
      return s;
    }
  }), p = { "": "home", ladder: "ladder", matches: "matches", match: "match", player: "player", races: "races", race: "race", stats: "stats", guide: "guide", me: "me", forum: "forum", admin: "admin", tournaments: "tournaments", tournament: "tournament", lab: "lab", tiers: "tiers", builds: "builds", balance: "balance", map: "map" }[name] || "home";
  route.current = p, MS.onUpdate = null, markNav();document.documentElement.setAttribute('data-page',p);if(!options.preserveScroll&&app.animate&&!reducedMotion())app.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:350,easing:'ease-out'});
  const titles = { ladder: t("nav.ladder"), matches: t("nav.matches"), match: t("nav.matches"), player: rest[0] || "", races: t("nav.races"), race: rest[0] && G.races[rest[0]] ? codeName(rest[0]) : t("nav.races"), stats: t("nav.stats"), guide: t("nav.guide"), me: t("nav.me"), forum: t("nav.forum"), admin: t("adm.title"), tournaments: t("nav.tournaments"), tournament: t("nav.tournaments"), lab: rest[0] === "stats" ? t("nav.labstats") : t("nav.lab"), tiers: t("nav.tiers"), builds: t("nav.builds"), balance: t("nav.balance"), map: t("nav.map") };
  document.title = p === "home" ? "W3Battle — Survival Chaos Reborn" : `${titles[p]} — W3Battle`, (!options.preserveScroll && window.scrollTo(0, 0)), Promise.resolve(pages[p](...rest)).catch(() => {
    if (route.current === p) app.innerHTML = '<div class="wrap"><main class="page">' + errorBox() + '</main></div>';
  });
}
route.current = "home", document.addEventListener("click", (e) => {
  const tr = e.target.closest("tr[data-go]");
  tr && !e.target.closest("a,button") && nav(tr.dataset.go);
}), document.addEventListener("keydown", (e) => {
  const tr = e.target.closest && e.target.closest("tr[data-go]");
  tr && e.key === "Enter" && nav(tr.dataset.go);
}), $("#theme").onclick = () => {
  theme = THEMES[(THEMES.indexOf(theme) + 1) % 3], store.set("theme", theme), applyTheme(), shell();
};
const onRoute = () => {
  if (!(D2.on && document.startViewTransition && !reducedMotion())) return route();
  const vt = document.startViewTransition(route);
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
let hydRaf = 0;
new MutationObserver(() => {
  hydRaf || (hydRaf = requestAnimationFrame(() => {
    hydRaf = 0, hydrate(app), countries.hydrate(document);
  }));
}).observe(document.body, { childList: !0, subtree: !0 }), setInterval(() => {
  if (loadReplays(), !document.hidden && ["home", "matches"].includes(route.current) && !(document.activeElement && /INPUT|SELECT/.test(document.activeElement.tagName))) {
    if (MS.loading && !MS.done) return;
    MS.loading = null, LB = null;
    try {
      sessionStorage.removeItem("lb");
    } catch {
    }
    loadMatches().then(() => {
      route.current === "home" && pages.home();
    }).catch(() => {
    });
  }
}, 12e4), Promise.allSettled([checkAuth(), loadRegistered(), loadReplays(), loadSeasonPrizes()]).then(() => {
  shell(), newsInit(); if (!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "")) route();
}), setTimeout(() => {
  loadLadder().catch(() => {
  }), loadMatches().catch(() => {
  });
}, 300);

document.addEventListener('error', event => {
  const image = event.target;
  if (image?.matches?.('img.cflag')) image.hidden = true;
}, true);
shell();
route();
newsInit();
