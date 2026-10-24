function placeDist(places) {
  const n = places.reduce((a, b) => a + b, 0);
  if (!n) return '<div class="empty">—</div>';
  const max = Math.max(...places);
  return `<div class="pdist">${places.map((v, i) => `<div class="pd"><span class="place p${i + 1}">${i + 1}</span><span class="track"><i class="q${i + 1}" style="width:${v / max * 100}%"></i></span><span class="num muted">${v} · ${fmtPct(pct(v, n))}</span></div>`).join("")}</div>`;
}
function raceTable(list) {
  return list.length ? `<table><thead><tr><th>${t("stats.col.race")}</th><th class="n">${t("player.games")}</th><th class="n">${t("stats.col.wr")}</th><th class="n">${t("stats.col.place")}</th></tr></thead><tbody>
    ${list.map((r) => `<tr data-go="${href("race", r.c)}" tabindex="0"><td><span class="who">${icon(r.c, 24)}<b>${esc(codeName(r.c))}</b></span></td><td class="n">${r.n}</td><td class="n">${fmtPct(r.wr)}</td><td class="n">${fmtNum1(r.place)}</td></tr>`).join("")}</tbody></table>` : '<div class="empty">—</div>';
}
function rivalTable(list) {
  return list.length ? `<table><thead><tr><th>${t("player.opp")}</th><th class="n">${t("player.together")}</th><th class="n">${t("player.score")}</th></tr></thead><tbody>
    ${list.map((r) => `<tr data-go="${href("player", r.tag)}" tabindex="0"><td><span class="who"><b>${playerLabel(r.tag)}</b><span class="tag">${tagNum(r.tag)}</span></span></td><td class="n">${r.n}</td>
      <td class="n"><span class="${r.up > r.down ? "res-w" : r.up < r.down ? "res-l" : "muted"}">${r.up}–${r.down}</span></td></tr>`).join("")}</tbody></table>` : '<div class="empty">—</div>';
}
