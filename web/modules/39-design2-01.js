const NAV_ICO = {
  home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',
  ladder: '<path d="M5 20V10M12 20V4M19 20v-7"/>',
  tournaments: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5v1.5A3.5 3.5 0 0 0 8 11M16 6h3v1.5A3.5 3.5 0 0 1 16 11M12 13v4M8.5 20h7"/>',
  matches: '<path d="M4 5h16v14H4zM4 9h16M9 13h6"/>',
  races: '<path d="M12 3 4 7v6c0 4 3.5 7 8 8 4.5-1 8-4 8-8V7z"/>',
  stats: '<path d="M4 19h16M7 16v-5M12 16V6M17 16v-8"/>',
  labstats: '<path d="M4 19h16M7 16v-5M12 16V6M17 16v-8"/><circle cx="18" cy="5" r="2"/>',
  lab: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3M7.5 14h9"/>',
  guide: '<path d="M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM17 7h2v13"/>',
  forum: '<path d="M4 5h12v9H8l-4 3zM20 9v10l-3-2h-6"/>',
  tiers: '<path d="M3 4h5v5H3zM10 6.5h11M3 10h5v5H3zM10 12.5h8M3 16h5v5H3zM10 18.5h5"/>',
  builds: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/><circle cx="4" cy="7" r="2"/><circle cx="16" cy="10" r="2"/>',
  balance: '<path d="M12 4v16M5 20h14M4 8h16M4 8l-2.5 6h5zM20 8l-2.5 6h5z"/>',
  artifacts: '<path d="M12 3 4 7v6c0 4 3.5 7 8 8 4.5-1 8-4 8-8V7zM12 8l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4z"/>',
  misc: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  patreon: '<circle cx="15" cy="9" r="5"/><path d="M5 4v16"/>',
  boosty: '<path d="M13 3 6 13h5l-2 8 9-11h-5z"/>',
  paypal: '<path d="M8 21 10 4h5.5a4 4 0 0 1 .4 8H11.5M6 21l1-6"/>',
  discord: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4h0A2.5 2.5 0 0 1 4 13.5z"/><circle cx="8.5" cy="10" r="1"/><circle cx="12" cy="10" r="1"/><circle cx="15.5" cy="10" r="1"/>'
// The forum stays reachable at /forum; the menu points the community to Discord.
}, DISCORD_URL = "https://discord.gg/y9JuVjhJZA", NAV_GROUPS = [["play", ["home", "ladder", "tournaments", "matches"]], ["know", ["guide", "lab", "artifacts", "misc"]], ["meta", ["labstats", "tiers", "builds", "balance"]], ["community", ["discord", "patreon", "boosty", "paypal"]]],
  // Ways to support the map, opened outside the site.
  SUPPORT_LINKS = { patreon: ["Patreon", "https://www.patreon.com/c/SurvivalChaosReborn"], boosty: ["Boosty", "https://boosty.to/thepuppetmaster"],
    paypal: ["PayPal", "https://www.paypal.com/donate/?business=lyapareyko%40gmail.com&currency_code=USD"] };
// The old knowledge base and statistics stay in the menu for admins only; the
// pages themselves still open by address. Balance is in the menu for its helpers only.
const NAV_ADMIN = ["races", "stats"], navShown = (k) => k === "balance" ? !!(AUTH.user && AUTH.user.balance) : !NAV_ADMIN.includes(k) || (AUTH.user && (ROLE_RANK[AUTH.user.role] || 0) >= 2);
function navHtml(keys) {
  keys = keys.filter(navShown);
  // The community links are icons only, in one row.
  const out = (k, url, name) => `<a href="${url}" class="ndiscord nico" target="_blank" rel="noopener" aria-label="${esc(name)}" title="${esc(name)}">${D2.on ? `<svg viewBox="0 0 24 24" aria-hidden="true">${NAV_ICO[k]}</svg>` : `<span>${esc(name)}</span>`}</a>`;
  const a = (k) => SUPPORT_LINKS[k] ? out(k, SUPPORT_LINKS[k][1], SUPPORT_LINKS[k][0]) : k === "discord" ? out(k, DISCORD_URL, t("nav.discord")) : `<a href="/${{ home: "", labstats: "lab/stats", artifacts: "lab/artifacts", misc: "lab/misc" }[k] ?? k}" data-k="${k}">${D2.on ? `<svg viewBox="0 0 24 24" aria-hidden="true">${NAV_ICO[k] || ""}</svg>` : ""}<span>${t("nav." + k)}</span></a>`;
  return D2.on ? NAV_GROUPS.map(([g, ks]) => `<div class="ngroup${g === "community" ? " nsocial" : ""}"><span class="nglabel">${t("d2.ng." + g)}</span>${ks.filter(navShown).map(a).join("")}</div>`).join("") : keys.map(a).join("");
}
// On wide screens the menu rail hides behind its button and comes back by it; the
// choice is kept for the visitor. Drawn again with the shell, in its language.
function railSync() {
  let btn = $("#railbtn");
  btn || (btn = document.createElement("button"), btn.id = "railbtn", btn.className = "railbtn", btn.type = "button", document.body.append(btn), btn.onclick = () => {
    store.set("railmin", document.documentElement.classList.contains("railmin") ? "0" : "1"), railSync();
  });
  const min = store.get("railmin") === "1", label = t(min ? "nav.railShow" : "nav.railHide");
  document.documentElement.classList.toggle("railmin", min), btn.setAttribute("aria-expanded", String(!min)), btn.setAttribute("aria-label", label), btn.title = label;
  btn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${min ? "M4 6h16M4 12h16M4 18h16" : "M15 5l-7 7 7 7"}"/></svg>`;
}
