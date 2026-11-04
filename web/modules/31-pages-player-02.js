// The loadout's icon: hovering it opens the card the Race page shows for it.
const histIcon = (code, size, kind, x, title) => code ? `<span class="hic" data-c="${esc(code)}" data-kind="${kind}" data-races="${esc([x.race, x.initRace].filter(Boolean).join(","))}">${icon(code, size, title).replace(/ title="[^"]*"/, "")}</span>` : "";
const histTipCard = async (code, kind, races) => {
  if (kind === "race") {
    const pack = await kbRace(code), d = pack.data;
    return `<article class="kbcard"><div class="kbbody"><h3>${esc(codeName(code))}</h3><div class="w3txt">${fmtW3(d.description || "")}</div></div></article>`;
  }
  if (kind === "ult") {
    const pack = await kbFetch("ultimates"), x = [pack.data.pickers, pack.data.ultimates, pack.data.list].flat().filter(Boolean).find((o) => o.id === code);
    return x ? kbCard(pack, x) : "";
  }
  for (const race of races) {
    const pack = await kbRace(race), d = pack.data, x = [d.bonuses, d.auras, d.towerUpgrades].flat().filter(Boolean).find((o) => o.id === code);
    if (x) return kbCard(pack, x);
  }
  return "";
};
let histTip = null, histTipFor = null;
document.addEventListener("mouseover", async (e) => {
  const el = e.target.closest && e.target.closest(".hic");
  if (!el || el === histTipFor) return;
  histTipFor = el;
  const html = await histTipCard(el.dataset.c, el.dataset.kind, el.dataset.races.split(",").filter(Boolean)).catch(() => "");
  if (histTipFor !== el || !html) return;
  histTip || (histTip = document.body.appendChild(Object.assign(document.createElement("div"), { className: "hictip", role: "tooltip" })));
  histTip.innerHTML = html, histTip.hidden = !1;
  const r = el.getBoundingClientRect(), w = histTip.offsetWidth, h = histTip.offsetHeight;
  histTip.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + "px";
  histTip.style.top = (r.bottom + 8 + h > innerHeight && r.top - 8 - h > 0 ? r.top - 8 - h : r.bottom + 8) + "px";
});
document.addEventListener("mouseout", (e) => {
  const el = e.target.closest && e.target.closest(".hic");
  el && !(e.relatedTarget && el.contains(e.relatedTarget)) && (histTipFor = null, histTip && (histTip.hidden = !0));
});
// big: the profile's history, with large icons and no text repeating their names.
function histCell(m, x, tag, delta, big) {
  const loadout = big
    ? `<span class="hl big">${histIcon(x.race, 60, "race", x)}${x.bonus.map((b, i) => b ? histIcon(b, 48, "bonus", x, bonusTitle(b, i)) : "").join("")}${x.aura ? `<i class="gap"></i>${histIcon(x.aura, 48, "aura", x)}` : ""}${x.ult ? histIcon(x.ult, 48, "ult", x) : ""}</span>${x.rerolls ? `<div class="lotext"><span><i>${t("lo.reroll")}:</i> ${esc(codeName(x.initRace))} → ${esc(codeName(x.race))}</span></div>` : ""}`
    : `<span class="hl">${icon(x.race, 24)}${x.bonus.map((b, i) => b ? icon(b, 24, bonusTitle(b, i)) : "").join("")}${x.aura ? `<i class="gap"></i>${icon(x.aura, 24)}` : ""}${x.ult ? icon(x.ult, 24) : ""}</span>${loadoutText(x)}`;
  return `<div class="hp${sameTag(x.tag, tag) ? " self" : ""}${x.slot === m.winner ? " won" : ""}">
      <span class="hline"><i class="sq s${x.slot % 4}" aria-hidden="true"></i><a href="${href("player", x.tag)}" class="hn" title="${esc(x.tag)}">${x.slot === m.winner ? '<span class="crown">♛</span>' : ""}${playerLabel(x.tag)}</a>${x.place && m.hasStats ? `<span class="pl muted small">${x.place}</span>` : ""}${delta && !isW3c(m) && m.status === "validated" ? `<span class="dm-slot" data-s="${x.slot}"></span>` : ""}${w3cBadge(x.w3c)}</span>
      ${x.race ? loadout : ""}</div>`;
}
