function histCell(m, x, tag, delta) {
  return `<div class="hp${sameTag(x.tag, tag) ? " self" : ""}${x.slot === m.winner ? " won" : ""}">
      <span class="hline"><i class="sq s${x.slot % 4}" aria-hidden="true"></i><a href="${href("player", x.tag)}" class="hn" title="${esc(x.tag)}">${x.slot === m.winner ? '<span class="crown">♛</span>' : ""}${playerLabel(x.tag)}</a>${x.place && m.hasStats ? `<span class="pl muted small">${x.place}</span>` : ""}${delta && !isW3c(m) && m.status === "validated" ? `<span class="dm-slot" data-s="${x.slot}"></span>` : ""}${w3cBadge(x.w3c)}</span>
      ${x.race ? `<span class="hl">${icon(x.race, 24)}${x.bonus.map((b, i) => b ? icon(b, 24, bonusTitle(b, i)) : "").join("")}${x.aura ? `<i class="gap"></i>${icon(x.aura, 24)}` : ""}${x.ult ? icon(x.ult, 24) : ""}</span>${loadoutText(x)}` : ""}</div>`;
}
