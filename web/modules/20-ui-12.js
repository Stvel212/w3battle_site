function loadoutText(p) {
  if (!p.race) return "";
  const parts = [];
  return p.bonus.length && parts.push(`<span><i>${t("lo.bonus")}:</i> ${p.bonus.map((c, i) => c ? `${esc(codeName(c))} (${bonusHow(i)})` : "").filter(Boolean).join(", ")}</span>`), p.aura && parts.push(`<span><i>${t("lo.aura")}:</i> ${esc(codeName(p.aura))}</span>`), parts.push(`<span><i>${t("lo.ult")}:</i> ${p.ult ? esc(codeName(p.ult)) : t("lo.noUlt")}</span>`), p.rerolls && parts.push(`<span><i>${t("lo.reroll")}:</i> ${esc(codeName(p.initRace))} → ${esc(codeName(p.race))}</span>`), `<div class="lotext">${parts.join("")}</div>`;
}
