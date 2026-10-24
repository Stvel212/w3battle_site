async function adTours(box) {
  if (AD.sub === "new")
    return box.innerHTML = `<div class="sec-h"><h2>${t("tour.create")}</h2><a href="#/admin/tours">${t("adm.toursBack")}</a></div><div id="adtnew"></div>`, tourManage(null, $("#adtnew"));
  const d = await TAPI("list"), order = { running: 0, registration: 1, upcoming: 2, finished: 3, cancelled: 4 }, list = d.tournaments.slice().sort((a, b) => order[a.status] - order[b.status] || (b.startAt || 0) - (a.startAt || 0));
  box.innerHTML = `<div class="sec-h"><h2>${t("nav.tournaments")}</h2><a class="btn primary" href="#/admin/tours/new">+ ${t("tour.create")}</a></div>
    <p class="muted small">${t("adm.toursHint")}</p>
    <section class="panel">${list.length ? `<div class="tablewrap"><table class="adt"><thead><tr><th>${t("tour.k.title")}</th><th>${t("adm.status")}</th><th class="hide-sm">${t("tour.k.format")}</th><th class="n">${t("tour.k.players")}</th><th class="hide-sm">${t("tour.start")}</th><th></th></tr></thead><tbody>
      ${list.map((x) => `<tr><td><a class="fwho" href="#/tournament/${x.id}">${esc(x.title)}</a>${x.champion ? `<div class="small muted">${t("tour.champion")}: ${playerLabel(x.champion)}</div>` : ""}</td><td>${tstatus(x.status)}</td>
        <td class="hide-sm small">${esc(tfmtName(x))}</td><td class="n">${x.count}/${x.size}</td><td class="hide-sm small">${tdate(x.startAt)}</td>
        <td class="adacts"><a class="chipbtn" href="#/tournament/${x.id}/manage">${t("adm.manageT")}</a>${x.status === "running" ? `<a class="chipbtn" href="#/tournament/${x.id}/bracket">${t("tour.tabs.bracket")}</a>` : ""}</td></tr>`).join("")}
    </tbody></table></div>` : `<div class="empty">${t("tour.none")}</div>`}</section>`;
}
