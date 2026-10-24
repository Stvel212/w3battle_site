const SPZ = { data: null };
async function loadSeasonPrizes() {
  try {
    const r = await fetch("/season/prizes", { headers: { Accept: "application/json" }, cache: "no-cache" });
    if (r.ok) { const result = await r.json(); SPZ.data = result.prizes || {}; rememberRevision('season-prizes', result); }
  } catch {
  }
}
function prizeInfo(place, y, q) {
  const d = SPZ.data || {}, k = y ? seasonKey(y, q) : null;
  const places = k && Object.hasOwn(d, k) ? d[k] : d.default;
  return places?.[place - 1] || { text: "", skin: "", note: "" };
}
const skinItem = (id) => id ? { title: id, rarity: "", hero: "" } : null, prize = (place, y, q) => {
  const p = prizeInfo(place, y ?? SV.y, q ?? SV.q), sk = skinItem(p.skin);
  return [p.text, sk ? sk.title : ""].filter(Boolean).join(" + ") || "—";
}, prizeShort = (place) => {
  const p = prizeInfo(place, SV.y, SV.q), sk = skinItem(p.skin);
  return p.text || (sk ? sk.title : "—");
};
function prizeBody(place, y, q) {
  const p = prizeInfo(place, y, q), sk = skinItem(p.skin);
  return `${p.text ? `<b>${esc(p.text)}</b>` : ""}${sk ? `<span class="pskin ${sk.rarity}">${icon(sk.hero, 24)}<span>${esc(sk.title)}</span></span>` : ""}${p.note ? `<small class="muted">${esc(p.note)}</small>` : ""}${!p.text && !sk ? "<b>—</b>" : ""}`;
}
