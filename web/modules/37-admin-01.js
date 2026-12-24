const ATABS = ["overview", "data", "tours", "season", "streams", "store", "map", "staff", "users", "moderation", "chat", "log"];
// The Map tab (changelogs) is for admins only.
const adTabShown = (k) => !["map","store"].includes(k) || (ROLE_RANK[AUTH.user && AUTH.user.role] || 0) >= 2;
pages.admin = async function(tab, sub) {
  if (tab === "forum") tab = "overview";
  if (ATABS.includes(tab) && (AD.tab = tab), AD.sub = sub || "", !AUTH.user) {
    app.innerHTML = `<div class="wrap"><main class="page narrow"><header><h1>${t("adm.title")}</h1><p>${t("adm.needLogin")}</p></header>${bnetButton(!0)}</main></div>`;
    return;
  }
  if (!isStaff()) {
    app.innerHTML = `<div class="wrap"><main class="page narrow"><header><h1>${t("adm.title")}</h1><p>${t("adm.noAccess")}</p></header></main></div>`;
    return;
  }
  app.innerHTML = `<div class="wrap"><main class="page admin">
    <header class="mghead"><div><span class="eyebrow">${t("adm.eyebrow")}</span><h1>${t("adm.title")}</h1></div>
      <span class="mgme">${`${playerLabel(me())} ${rolePill(AUTH.user.role)}`}</span></header>

    <nav class="mgtabs" role="tablist">${ATABS.filter(adTabShown).map((k) => `<a role="tab" href="/admin/${k}" aria-selected="${AD.tab === k}" data-at="${k}">${adIcon(k)}<span>${t("adm.tabs." + k)}</span></a>`).join("")}</nav>
    <div id="mgbody">${loadingBox()}</div></main></div>`, document.title = `${t("adm.title")} — W3Battle`;
  // What waits in the Moderation tab, on its corner (web/modules/47-moderation-04.js).
  modTabCount();
  const body = $("#mgbody");
  try {
    await { overview: adOverview, data: adData, tours: adTours, season: adSeason, store: adStore, streams: adStreams, map: adMap, staff: adStaff, users: adUsers, moderation: adModeration, chat: adChat, log: adLog }[AD.tab](body);
  } catch (e) {
    // Into this tab's own place: the visitor may have another tab open by now.
    body && (body.innerHTML = e.message === "no_service" ? `<div class="panel empty">${t("adm.noService")}</div>` : e.status === 403 ? `<div class="panel empty">${t("adm.noAccess")}</div>` : errorBox());
  }
};
function adIcon(k) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${{ store: '<path d="M3 3h2l2.5 12h11l2-8H6M9 20h.01M17 20h.01"/>', moderation: '<path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/><path d="M12 8v5M12 16h.01"/>', data: '<path d="M3 12h4l3-8 4 16 3-8h4"/>', map: '<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>', overview: '<path d="M4 13h6V4H4zM14 20h6v-9h-6zM4 20h6v-4H4zM14 4v4h6V4z"/>', staff: '<path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/>', users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>', chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/>', log: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7"/>', season: '<circle cx="12" cy="9" r="5"/><path d="M9 13.5 7.5 21l4.5-2.5 4.5 2.5-1.5-7.5"/>', streams: '<path d="M4 4h16v11h-5l-3 3-3-3H4z"/><path d="M10 8v4M14 8v4"/>', tours: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5v1.5A3.5 3.5 0 0 0 8 11M16 6h3v1.5A3.5 3.5 0 0 1 16 11M12 13v4M8.5 20h7"/>' }[k]}</svg>`;
}
const adTime = (ms) => ms ? `<span title="${esc(fdateFull(ms))}">${fdate(ms)}</span>` : '<span class="muted">—</span>', adWho = (bt) => bt ? `<a href="${href("player", bt)}" class="fwho">${playerLabel(bt)}</a><span class="muted small">${esc(tagNum(bt))}</span>` : '<span class="muted">—</span>';
const adPerms = { p: null };
