const NAV_ICO = {
  store: '<path d="M3 3h2l2.5 12h11l2-8H6M9 20h.01M17 20h.01"/>',
  members: '<circle cx="9" cy="7" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5v2"/>',
  tree: '<path d="m12 2-6 8h3l-5 6h5v5h6v-5h5l-5-6h3z"/>',
  home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',
  ladder: '<path d="M5 20V10M12 20V4M19 20v-7"/>',
  tournaments: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5v1.5A3.5 3.5 0 0 0 8 11M16 6h3v1.5A3.5 3.5 0 0 1 16 11M12 13v4M8.5 20h7"/>',
  matches: '<path d="M4 5h16v14H4zM4 9h16M9 13h6"/>',
  map: '<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
  races: '<path d="M12 3 4 7v6c0 4 3.5 7 8 8 4.5-1 8-4 8-8V7z"/>',
  stats: '<path d="M4 19h16M7 16v-5M12 16V6M17 16v-8"/>',
  labstats: '<path d="M4 19h16M7 16v-5M12 16V6M17 16v-8"/><circle cx="18" cy="5" r="2"/>',
  lab: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/> <path d="M12 22V2"/>',
  guide: '<path d="M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM17 7h2v13"/>',
  forum: '<path d="M4 5h12v9H8l-4 3zM20 9v10l-3-2h-6"/>',
  tiers: '<path d="M3 4h5v5H3zM10 6.5h11M3 10h5v5H3zM10 12.5h8M3 16h5v5H3zM10 18.5h5"/>',
  builds: '<path d="m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9"/> <path d="m18 15 4-4"/> <path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"/>',
  datadiff: '<path d="M6 3v12M3 12l3 3 3-3M18 21V9M15 12l3-3 3 3"/>',
  prices: '<path d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  gametime: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
  devboard: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16M5.5 8h1.5M11 8h2M11 11h2M17 8h1.5"/>',
  balance: '<path d="M12 4v16M5 20h14M4 8h16M4 8l-2.5 6h5zM20 8l-2.5 6h5z"/>',
  admin: '<path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/>',
  mapadmin: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  artifacts: '<path d="M6 3h12l4 6-10 13L2 9Z"/> <path d="M11 3 8 9l4 13 4-13-3-6"/> <path d="M2 9h20"/>',
  ultimates: '<path d="M13 2 4 14h7l-1 8 9-12h-7Z"/>',
  misc: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  changelog: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5M12 7v5l4 2"/>',
  patreon: '<path d="M22.957 7.21c-.004-3.064-2.391-5.576-5.191-6.482-3.478-1.125-8.064-.962-11.384.604C2.357 3.231 1.093 7.391 1.046 11.54c-.039 3.411.302 12.396 5.369 12.46 3.765.047 4.326-4.804 6.068-7.141 1.24-1.662 2.836-2.132 4.801-2.618 3.376-.836 5.678-3.501 5.673-7.031Z"/>',
  boosty: '<path d="M2.661 14.337 6.801 0h6.362L11.88 4.444l-.038.077-3.378 11.733h3.15c-1.321 3.289-2.35 5.867-3.086 7.733-5.816-.063-7.442-4.228-6.02-9.155M8.554 24l7.67-11.035h-3.25l2.83-7.073c4.852.508 7.137 4.33 5.791 8.952C20.16 19.81 14.344 24 8.68 24h-.127z"/>',
  paypal: '<path d="M7.016 19.198h-4.2a.562.562 0 0 1-.555-.65L5.093.584A.692.692 0 0 1 5.776 0h7.222c3.417 0 5.904 2.488 5.846 5.5-.006.25-.027.5-.066.747A6.794 6.794 0 0 1 12.071 12H8.743a.69.69 0 0 0-.682.583l-.325 2.056-.013.083-.692 4.39-.015.087zM19.79 6.142c-.01.087-.01.175-.023.261a7.76 7.76 0 0 1-7.695 6.598H9.007l-.283 1.795-.013.083-.692 4.39-.134.843-.014.088H6.86l-.497 3.15a.562.562 0 0 0 .555.65h3.612c.34 0 .63-.249.683-.585l.952-6.031a.692.692 0 0 1 .683-.584h2.126a6.793 6.793 0 0 0 6.707-5.752c.306-1.95-.466-3.744-1.89-4.906z"/>',
  moderation: '<path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/><path d="M12 8v5M12 16h.01"/>',
  discord: '<path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/>'
// The forum stays reachable at /forum; the menu points the community to Discord.
}, DISCORD_URL = "https://discord.gg/y9JuVjhJZA", NAV_GROUPS = [["play", ["home", "store", "ladder", "tournaments", "matches", "map"]], ["know", ["guide", "lab", "misc", "changelog"]], ["meta", ["labstats", "tiers", "builds"]], ["staff", ["admin", "mapadmin", "balance", "devboard", "datadiff", "gametime", "prices"]], ["community", ["members", "tree", "moderation", "discord", "patreon", "boosty", "paypal"]]],
  // Ways to support the map, opened outside the site.
  SUPPORT_LINKS = { patreon: ["Patreon", "https://www.patreon.com/c/SurvivalChaosReborn"], boosty: ["Boosty", "https://boosty.to/thepuppetmaster"],
    paypal: ["PayPal", "https://www.paypal.com/donate/?business=lyapareyko%40gmail.com&currency_code=USD"] };
// The old knowledge base and statistics stay in the menu for admins only; the
// pages themselves still open by address. Balance is in the menu for its helpers only, its developers' board for its developers.
// Pages still in beta: a badge after their name.
const NAV_BETA = ["builds"];
// Staff: the admin panel for every staff role, the map changelog's tools for admins.
// The store is still being built: admins only for now (the server holds its catalog to them too).
const NAV_ADMIN = ["races", "stats", "mapadmin", "store"], navShown = (k) => k === "balance" ? !!(AUTH.user && AUTH.user.balance) : k === "devboard" ? !!(AUTH.user && AUTH.user.balance === "developer") : k === "datadiff" ? !!(AUTH.user && AUTH.user.balance === "developer") : k === "gametime" || k === "prices" ? !!(AUTH.user && AUTH.user.balance) : k === "admin" ? isStaff()
  : !NAV_ADMIN.includes(k) || (AUTH.user && (ROLE_RANK[AUTH.user.role] || 0) >= 2);
const NAV_PATHS = { home: "", labstats: "lab/stats", artifacts: "lab/artifacts", ultimates: "lab/ultimates", misc: "lab/misc", changelog: "lab/changelog/", mapadmin: "admin/map", devboard: "balance/board", datadiff: "balance/diff", gametime: "balance/time" };
function navHref(k) { return SUPPORT_LINKS[k]?.[1] || (k === "discord" ? DISCORD_URL : "/" + (NAV_PATHS[k] ?? k)); }
function navHtml(keys) {
  keys = keys.filter(navShown);
  // The community links are icons only, in one row.
  const out = (k, url, name) => `<a href="${url}" class="ndiscord nico" target="_blank" rel="noopener" aria-label="${esc(name)}" title="${esc(name)}">${D2.on ? `<svg viewBox="0 0 24 24" aria-hidden="true" class="brand-${k}">${NAV_ICO[k]}</svg>` : `<span>${esc(name)}</span>`}</a>`;
  const a = (k) => SUPPORT_LINKS[k] ? out(k, SUPPORT_LINKS[k][1], SUPPORT_LINKS[k][0]) : k === "discord" ? out(k, DISCORD_URL, t("nav.discord")) : `<a href="${navHref(k)}" data-k="${k}">${D2.on ? `<svg viewBox="0 0 24 24" aria-hidden="true">${NAV_ICO[k] || ""}</svg>` : ""}<span>${t("nav." + k)}</span>${NAV_BETA.includes(k) ? `<b class="nbeta">${t("common.beta")}</b>` : ""}</a>`;
  // A group with nothing to show this visitor (Staff for players) is left out.
  return D2.on ? NAV_GROUPS.filter(([, ks]) => ks.some(navShown)).map(([g, ks]) => `<div class="ngroup${g === "community" ? " nsocial" : ""}"><span class="nglabel">${t("d2.ng." + g)}</span>${ks.filter(navShown).map(a).join("")}${g === "community" ? gameActivityHtml() : ""}</div>`).join("") : keys.map(a).join("");
}
// On wide screens the menu rail hides behind its button and comes back by it; the
// choice is kept for the visitor. Drawn again with the shell, in its language.
// The collapse button stands in the top row of the side menu, beside the language selector (CSS places it).
function railAlign() {
  const btn = $("#railbtn");
  btn && (btn.style.top = "");
}
function railSync() {
  let btn = $("#railbtn");
  btn || (btn = document.createElement("button"), btn.id = "railbtn", btn.className = "railbtn", btn.type = "button", document.body.append(btn), btn.onclick = () => {
    store.set("railmin", document.documentElement.classList.contains("railmin") ? "0" : "1"), railSync();
  });
  const min = store.get("railmin") === "1", label = t(min ? "nav.railShow" : "nav.railHide");
  document.documentElement.classList.toggle("railmin", min), btn.setAttribute("aria-expanded", String(!min)), btn.setAttribute("aria-label", label), btn.title = label;
  btn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${min ? "M4 6h16M4 12h16M4 18h16" : "M15 5l-7 7 7 7"}"/></svg>`;
  railAlign();
  if (!railSync.seen) {
    railSync.seen = !0;
    const wrap = document.querySelector(".top .wrap");
    wrap && typeof ResizeObserver == "function" && new ResizeObserver(railAlign).observe(wrap);
    addEventListener("resize", railAlign), document.querySelector(".top") && document.querySelector(".top").addEventListener("scroll", railAlign, { passive: !0 });
  }
}
