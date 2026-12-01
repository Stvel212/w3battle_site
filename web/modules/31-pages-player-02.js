// The loadout's icon: hovering it opens the card the Race page shows for it.
const histIcon = (code, size, kind, x, title) => code ? `<span class="hic" data-c="${esc(code)}" data-kind="${kind}" data-races="${esc([x.race, x.initRace].filter(Boolean).join(","))}">${icon(code, size, title).replace(/ title="[^"]*"/, "")}</span>` : "";
// The knowledge base of the game's map version, so that the card says what the code meant then: a few
// codes were given to other objects (Venthyr's A1EA, Corruption Aura in 1.59a, Execution Aura from 1.59b).
// A game named 1.59a may have been played on a later map (the map and the bot kept naming it 1.59a), so
// it and an unknown version read the newest, as the icons and names do; an earlier version reads its own.
const histTipVer = async (ver) => {
  const v = await kbFetch("versions").catch(() => null), label = verLabel(ver || "");
  if (!v || !label) return v && v.history.includes(v.latest) ? v.latest : "";
  const base = label.replace(/ fix\d*$/, ""), cur = String(v.current || "").replace(/ fix\d*$/, "");
  const own = base !== cur && [label, base, base.replace(/a$/, "")].find((x) => v.history.includes(x));
  return own || (v.history.includes(v.latest) ? v.latest : "");
};
const histTipCard = async (code, kind, races, ver) => {
  ver = await histTipVer(ver);
  if (kind === "race") {
    const pack = await kbRace(code, ver), d = pack.data;
    return `<article class="kbcard"><div class="kbbody"><h3>${esc(codeName(code))}</h3><div class="w3txt">${fmtW3(d.description || "")}</div></div></article>`;
  }
  if (kind === "ult") {
    const pack = await kbFetch("ultimates", ver), x = [pack.data.pickers, pack.data.ultimates, pack.data.list].flat().filter(Boolean).find((o) => o.id === code);
    return x ? kbCard(pack, x) : "";
  }
  for (const race of races) {
    const pack = await kbRace(race, ver).catch(() => null);
    if (!pack) continue;
    const d = pack.data, x = [d.bonuses, d.auras, d.towerUpgrades].flat().filter(Boolean).find((o) => o.id === code);
    if (x) return kbCard(pack, x);
  }
  return "";
};
let histTip = null, histTipFor = null;
document.addEventListener("mouseover", async (e) => {
  const el = e.target.closest && e.target.closest(".hic");
  if (!el || el === histTipFor) return;
  histTipFor = el;
  const html = await histTipCard(el.dataset.c, el.dataset.kind, el.dataset.races.split(",").filter(Boolean), (el.closest("[data-ver]") || {}).dataset?.ver).catch(() => "");
  if (histTipFor !== el || !html) return;
  histTip || (histTip = document.body.appendChild(Object.assign(document.createElement("div"), { className: "hictip", role: "tooltip" })));
  histTip.innerHTML = html, histTip.hidden = !1;
  const r = zRect(el), w = histTip.offsetWidth, h = histTip.offsetHeight, vw = zW(), vh = zH();
  histTip.style.left = Math.max(8, Math.min(vw - w - 8, r.left + r.width / 2 - w / 2)) + "px";
  histTip.style.top = (r.bottom + 8 + h > vh && r.top - 8 - h > 0 ? r.top - 8 - h : r.bottom + 8) + "px";
});
document.addEventListener("mouseout", (e) => {
  const el = e.target.closest && e.target.closest(".hic");
  el && !(e.relatedTarget && el.contains(e.relatedTarget)) && (histTipFor = null, histTip && (histTip.hidden = !0));
});
// big: the profile's history, with large icons and no text repeating their names.
function histCell(m, x, tag, delta, big) {
  const loadout = big
    ? `<span class="hl big" data-ver="${esc(m.ver || "")}">${histIcon(x.race, 60, "race", x)}${x.bonus.map((b, i) => b ? histIcon(b, 48, "bonus", x, bonusTitle(b, i)) : "").join("")}${x.aura ? `<i class="gap"></i>${histIcon(x.aura, 48, "aura", x)}` : ""}${x.ult ? histIcon(x.ult, 48, "ult", x) : ""}</span>${x.rerolls ? `<div class="lotext"><span><i>${t("lo.reroll")}:</i> ${esc(codeName(x.initRace))} → ${esc(codeName(x.race))}</span></div>` : ""}`
    : `<span class="hl">${icon(x.race, 24)}${x.bonus.map((b, i) => b ? icon(b, 24, bonusTitle(b, i)) : "").join("")}${x.aura ? `<i class="gap"></i>${icon(x.aura, 24)}` : ""}${x.ult ? icon(x.ult, 24) : ""}</span>${loadoutText(x)}`;
  return `<div class="hp${sameTag(x.tag, tag) ? " self" : ""}${x.slot === m.winner ? " won" : ""}">
      <span class="hline"><i class="sq s${x.slot % 4}" aria-hidden="true"></i><a href="${href("player", x.tag)}" class="hn" title="${esc(x.tag)}">${x.slot === m.winner ? '<span class="crown">♛</span>' : ""}${playerLabel(x.tag)}</a>${x.place && m.hasStats ? `<span class="pl muted small">${x.place}</span>` : ""}${delta && m.status === "validated" ? `<span class="dm-slot" data-s="${x.slot}"></span>` : ""}${w3cBadge(x.w3c)}</span>
      ${x.race ? loadout : ""}</div>`;
}
