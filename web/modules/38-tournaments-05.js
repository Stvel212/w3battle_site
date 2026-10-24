function tourTable(x, box) {
  if (!x.standings.length) {
    box.innerHTML = `<div class="panel">${x.players.length ? `<div class="tablewrap"><table class="adt"><thead><tr><th>#</th><th>${t("tour.player")}</th><th>${t("tour.regAt")}</th></tr></thead><tbody>${x.players.map((p, i) => `<tr><td>${i + 1}</td><td>${tdot(p.bt)}${tname(p.bt)} ${regBadge(p.bt)}</td><td class="small muted">${tdate(p.at)}</td></tr>`).join("")}</tbody></table></div>` : `<div class="empty">${t("tour.noPlayers")}</div>`}</div>`;
    return;
  }
  const prizeOf = (p) => x.prizes && x.prizes[p - 1] || "", fin = x.status === "finished";
  box.innerHTML = `<section class="panel"><div class="tablewrap"><table class="adt tstand"><thead><tr><th>${t("tour.place")}</th><th>${t("tour.player")}</th><th class="n">${t("tour.seedL")}</th><th>${t("tour.reached")}</th>${x.format !== "se" ? `<th class="n">${t("tour.pts")}</th>` : ""}<th class="n">${t("tour.firstsShort")}</th><th class="hide-sm">${t("tour.prize")}</th></tr></thead><tbody>
    ${x.standings.map((p) => `<tr class="${fin && p.place <= 3 ? "pz" + p.place : ""}"><td>${fin ? p.place <= 3 ? `<span class="medal m${p.place}">${p.place}</span>` : p.place : p.alive ? '<span class="muted">—</span>' : p.place}</td>
      <td>${tdot(p.bt)}${tname(p.bt)} ${regBadge(p.bt)}</td><td class="n">#${p.seed}</td>
      <td>${p.alive ? `<span class="tpill ts-running">${t("tour.playing")}</span> ` : ""}${p.round ? roundTitle(x, p.round - 1) : p.stage === "group" ? t("tour.groupL", { g: GL(p.group) }) + (p.groupRank ? ` · ${t("tour.placeN", { n: p.groupRank })}` : "") : t("tour.stg.swiss")}${p.lobbyPlace && p.round ? ` <span class="muted small">· ${t("tour.placeInLobby", { n: p.lobbyPlace })}</span>` : ""}</td>${x.format !== "se" ? `<td class="n"><b>${p.points}</b></td>` : ""}
      <td class="n">${p.firsts}/${p.played}</td><td class="hide-sm">${fin && prizeOf(p.place) ? `<b class="tfund">${esc(prizeOf(p.place))}</b>` : ""}</td></tr>`).join("")}
  </tbody></table></div></section>${fin ? "" : `<p class="muted small">${t("tour.tableNote")}</p>`}`;
}
