function statusPill(s) {
  const cls = { validated: "ok", reported: "ok", pending: "wait", void: "bad", disputed: "bad", untracked: "off" }[s] || "off", label = t("status." + s);
  return `<span class="pill ${cls}">${esc(label === "status." + s ? s : label)}</span>`;
}
function placeBadge(p) {
  return p ? `<span class="place p${p}" aria-label="${t("match.place")} ${p}">${p}</span>` : "";
}
function rankBadge(rank) {
  return rank && rank <= 3 ? `<span class="medal m${rank}" title="#${rank}">${rank}</span>` : "";
}
const loadingBox = () => `<div class="loading"><span class="spin" aria-hidden="true"></span>${t("common.loading")}</div>`, errorBox = () => `<div class="empty err">${t("common.error")}</div>`;
function snapNote() {
  return "";
}
function loadNote() {
  if (MS.stale) return `<p class="note">${esc(uiText('Не удалось обновить часть истории матчей. Показаны доступные записи.','Some match data could not be refreshed. Showing available records.'))}</p>`;
  return MS.done || !MS.daysTotal ? "" : `<p class="note" id="loadnote">${t("common.loadingDays", { a: MS.daysLoaded, b: MS.daysTotal })}</p>`;
}
