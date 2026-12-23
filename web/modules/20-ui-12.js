// Draconid's Dragon Aspects (map 1.59b cards on), in the map's order, in their own colours.
const ASPECT_COLOR = ["", "1E90FF", "B22222", "00C000"];
// A text in a colour that comes with the data, with class "own-ink": the light theme takes it darker (new-design/light.css).
const ownInk = (hex) => hex ? `--c:#${hex};color:var(--c)` : "";
const aspectLabel = (p) => p.aspect ? `<b class="own-ink" style="${ownInk(ASPECT_COLOR[p.aspect])}">${t("lo.aspect" + p.aspect)}</b>${p.aspectRnd ? ` (${t("lo.aspectRnd")})` : ""}` : "";
function loadoutText(p) {
  if (!p.race) return "";
  const parts = [];
  return p.aspect && parts.push(`<span><i>${t("lo.aspect")}:</i> ${aspectLabel(p)}</span>`), p.bonus.length && parts.push(`<span><i>${t("lo.bonus")}:</i> ${p.bonus.map((c, i) => c ? `${esc(codeName(c))} (${bonusHow(i)})` : "").filter(Boolean).join(", ")}</span>`), p.aura && parts.push(`<span><i>${t("lo.aura")}:</i> ${esc(codeName(p.aura))}</span>`), parts.push(`<span><i>${t("lo.ult")}:</i> ${p.ult ? esc(codeName(p.ult)) : t("lo.noUlt")}</span>`), p.rerolls && parts.push(`<span><i>${t("lo.reroll")}:</i> ${esc(codeName(p.initRace))} → ${esc(codeName(p.race))}</span>`), `<div class="lotext">${parts.join("")}</div>`;
}
