pages.tournaments = async function() {
  app.innerHTML = `<div class="wrap"><main class="page tours">
    <header class="panel thead"><span class="thead-i">${tourIco("trophy")}</span><div><h1>${t("tour.title")}</h1><p>${t("tour.sub")}</p></div>${isStaff() ? `<span class="thead-r"><a class="btn primary" href="/admin/tours/new">+ ${t("tour.create")}</a></span>` : ""}</header>

    <div class="tfilter" role="tablist">${[["", "list", "all"], ["running", "play", "running"], ["registration", "user", "registration"], ["finished", "flag", "finished"]].map(([v, ic, k]) => `<button type="button" role="tab" data-tf="${v}" aria-selected="${TF.filter === v}">${tourIco(ic)}${t("tour.f." + k)}</button>`).join("")}</div>
    <div id="tlist">${loadingBox()}</div></main></div>`;
  let d;
  try {
    [d] = await Promise.all([TAPI("list"), loadMatches(!0).catch(() => null)]);
  } catch (e) {
    $("#tlist").innerHTML = e.message === "no_service" ? `<div class="panel empty">${t("tour.noService")}</div>` : errorBox();
    return;
  }
  const draw = () => {
    const list = d.tournaments.filter((x) => !TF.filter || x.status === TF.filter || TF.filter === "registration" && x.status === "upcoming");
    $("#tlist").innerHTML = list.length ? `<div class="tcards">${list.map((x) => {
      const pct = x.progress.total ? Math.round(x.progress.done / x.progress.total * 100) : 0;
      return `<a class="panel tcard tc-${x.status}" href="/tournament/${x.id}"><div class="tcard-top">${tstatus(x.status)}${x.prizeFund ? `<span class="tfund">${tourIco("money")}${esc(x.prizeFund)}</span>` : ""}</div>
        <h2>${esc(x.title)}</h2>
        <p class="muted small tcl">${tfmtName(x)} · ${t("tour.nPlayers", { n: x.mode === "team" ? (x.teamCount || 0) * 3 : x.size || x.selected || x.count })}</p>
        <p class="muted small tcl">${tdate(x.startAt)}${x.days ? " · " + t("tour.u_daysOf", { d: esc(x.days) }) : ""}</p>
        <p class="muted small tcl"><b>${x.count}</b> ${t("tour.registered")}</p>
        ${x.status === "registration" ? (x.regEnd > Date.now() ? `<p class="tcdl">${tourIco("clock")}${t("tour.regEndsIn")}<span class="tcdr">${tcd(x.regEnd, !0)}</span></p>` : "") : ""}
        ${x.status === "finished" && x.mode === "team" ? ((x.winners || []).length ? `<div class="tchamps">${x.winners.map((bt) => `<b class="tchamp">🏆 ${playerLabel(bt)}</b>`).join("")}</div>` : "") : x.status === "finished" && x.champion ? `<div class="tpod4"><b class="tchamp">🏆 ${playerLabel(x.champion)}</b><div class="tplaces">${(x.podium || []).slice(1).map((p) => `<span class="tplace"><i>${p.place}</i>${playerLabel(p.bt)}</span>`).join("")}</div></div>` : x.status === "running" ? `<div class="tprog"><span class="track"><i style="width:${pct}%"></i></span><span class="small muted">${t("tour.lobbiesPlayed", { a: x.progress.done, b: x.progress.total })}</span></div>` : x.status === "registration" ? (x.regEnd > Date.now() ? `<div class="tprog"><span class="track"><i style="width:${x.createdAt && x.regEnd > x.createdAt ? Math.max(0, Math.min(100, Math.round((Date.now() - x.createdAt) / (x.regEnd - x.createdAt) * 100))) : 0}%"></i></span></div>` : "") : `<span class="muted small">${t("tour.st." + x.status)}</span>`}
        ${(x.status === "registration" || x.status === "upcoming") && x.startAt > Date.now() ? `<p class="tcdl tcdl-start">${tourIco("clock")}${t("tour.u_startsIn")}<span class="tcdr">${tcd(x.startAt, !0)}</span></p><div class="tprog tstart"><span class="track"><i style="width:${x.createdAt && x.startAt > x.createdAt ? Math.max(0, Math.min(100, Math.round((Date.now() - x.createdAt) / (x.startAt - x.createdAt) * 100))) : 0}%"></i></span></div>` : ""}</a>`;
    }).join("")}</div>` : `<div class="panel empty">${t("tour.none")}</div>`;
  };
  draw(), app.querySelectorAll("[data-tf]").forEach((b) => b.onclick = () => {
    TF.filter = b.dataset.tf, app.querySelectorAll("[data-tf]").forEach((x) => x.setAttribute("aria-selected", x === b)), draw();
  });
};
