const SPZ = { data: null, asked: null };
// The marks beside a name in the season's table, "Streamer" and the prize, come with two answers asked for at the start of
// the page. They are there before the tables as a rule; in one opening of six they were 0.1 s late. In the classic design a
// mark without room beside the name goes under it and makes the row taller, so there late ones hold the tables this long at most.
const ROW_MARKS_WAIT = 800;
const rowMarks = () => Promise.race([Promise.all([regAsked, SPZ.asked]), new Promise((resolve) => setTimeout(resolve, ROW_MARKS_WAIT))]);
function loadSeasonPrizes() { return SPZ.asked = readSeasonPrizes(); }
async function readSeasonPrizes() {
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
