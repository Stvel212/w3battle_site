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
const loadingBox = (text = t("common.loading")) => `<div class="loading"><span class="spin" aria-hidden="true"></span>${text}</div>`, errorBox = () => `<div class="empty err">${t("common.error")}</div>`;
// Whether the page still waits for its data: nothing is drawn yet, a box says so, or a block is read that is empty so far.
// The chat waits on its own, in a box of a set height, and the wait of a closed tab is not seen.
const pageWaits = () => !app.firstElementChild || [...app.querySelectorAll("[data-shell],.loading,[aria-busy=true]:empty")].some((el) => !el.closest(".chat,[hidden]"));
// A value still on its way: the place of one like it (`like`, never shown) as a faint bar. The bar has the value's own
// width, so the lines and the columns around it break where they will with the value in its place.
const toCome = (like) => `<i class="tocome" aria-hidden="true"><i>${esc(like)}</i></i>`;
// A phrase with a number, in the form the number asks for. A row of the catalogue holds three of them, for one, for a few
// and for the rest: 'day|days|days'. The browser knows which numbers of a language take which; a language with fewer forms
// repeats the last, and a number not known yet takes it too. Until a language's pack has come its text is English, and so
// are its forms.
const uiForm = (n, russian, english) => {
  const text = uiText(russian, english), kind = new Intl.PluralRules(text === english ? "en" : lang).select(n);
  return text.split("|")[{ one: 0, few: 1 }[kind] ?? 2];
};
// All of them, a line each, with `widest` for the number: under `white-space: pre-line` that is a place as wide as the widest
// of the forms in whatever font the visitor has (data-widest, web/styles/integration.css).
const uiForms = (russian, english, widest) => esc(uiText(russian, english).replaceAll("{n}", widest).replaceAll("|", "\n"));
function snapNote() {
  return "";
}
// While the days are still read, that is told in the line of the count (pages.matches), and nothing is said of a
// failure before the reading has ended. MS.stale is also true from the page's start to the end of the first
// reading, so every visit to the match history began with "Some match data could not be refreshed" above the
// filters, a line that left when the days were in: the whole page moved by its height and back, 0.05-0.07 of a
// shift on a wide window and 0.11-0.14 on a narrow one.
function loadingNote() {
  return MS.done || !MS.refreshing || !MS.daysTotal ? "" : ` · <span class="muted" id="loadnote">${t("common.loadingDays", { a: MS.daysLoaded, b: MS.daysTotal })}</span>`;
}
function loadNote() {
  return MS.stale && !MS.refreshing ? `<p class="note">${esc(uiText('Не удалось обновить часть истории матчей. Показаны доступные записи.','Some match data could not be refreshed. Showing available records.'))}</p>` : "";
}
