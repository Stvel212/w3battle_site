const SPZ = { data: null };
async function loadSeasonPrizes() {
  try {
    const r = await fetch("/season/prizes", { headers: { Accept: "application/json" }, cache: "no-cache" });
    if (r.ok) { const result = await r.json(); SPZ.data = result.prizes || {}; rememberRevision('season-prizes', result); }
  } catch {
  }
}
// Season 0's prizes were set while it was the calendar quarter 2026-Q4.
const SEASON_PRIZE_KEYS = { 0: ["S0", "2026-Q4"] };
function prizeInfo(place, no) {
  const d = SPZ.data || {}, keys = no == null ? [] : SEASON_PRIZE_KEYS[no] || [seasonKey(no)];
  const k = keys.find((x) => Object.hasOwn(d, x)), places = k ? d[k] : d.default;
  return places?.[place - 1] || { text: "", skin: "", note: "" };
}
const skinItem = (id) => id ? { title: id, rarity: "", hero: "" } : null, prize = (place, no) => {
  const p = prizeInfo(place, no ?? SV.no), sk = skinItem(p.skin);
  return [p.text, sk ? sk.title : ""].filter(Boolean).join(" + ") || "—";
}, prizeShort = (place) => {
  const p = prizeInfo(place, SV.no), sk = skinItem(p.skin);
  return p.text || (sk ? sk.title : "—");
};
function prizeBody(place, no) {
  const p = prizeInfo(place, no), sk = skinItem(p.skin);
  return `${p.text ? `<b>${esc(p.text)}</b>` : ""}${sk ? `<span class="pskin ${sk.rarity}">${icon(sk.hero, 24)}<span>${esc(sk.title)}</span></span>` : ""}${p.note ? `<small class="muted">${esc(p.note)}</small>` : ""}${!p.text && !sk ? "<b>—</b>" : ""}`;
}
