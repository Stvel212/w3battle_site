function d2Title() {
  const tt = t("d2.heroTitle"), m = /^(\S+)\s+(.*?)(born)$/i.exec(tt);
  return m ? `${esc(m[1])}<br><span class="nw">${esc(m[2])}<span class="d2born">${esc(m[3])}<img class="d2dragon" src="__SITE_ASSETS__/img/dragon.webp" alt="" width="520" height="421" decoding="async"></span></span>` : esc(tt);
}
function d2HomeShell() {
  return `<section class="hero d2hero">
      <div class="wrap">
        <div class="d2intro">
          <h1 class="d2title">${d2Title()}</h1>
          <p class="lead">${t("d2.heroLead")}</p>
          <div class="cta"><a class="btn primary" href="/ladder">${t("d2.ctaLadder")}</a><a class="btn ghost" href="/tournaments">${t("nav.tournaments")}</a><button type="button" class="btn ghost" data-pal>${t("d2.findPlayer")}</button></div>
          <div class="facts" id="facts"><div><b>—</b><span>${t("hero.f.matches")}</span></div><div><b>—</b><span>${t("hero.f.players")}</span></div><div><b>—</b><span>${t("hero.f.today")}</span></div><div><b>—</b><span>${t("hero.f.avg")}</span></div></div>
        </div>
        <figure class="warmap" id="warmap" aria-label="${esc(t("d2.lastBattle"))}"><div class="wm-board"></div><figcaption class="wm-cap">${t("d2.loadingBattle")}</figcaption></figure>
      </div>
    </section>
    <div class="wrap"><main class="page d2home">
      ${snapNote()}
      <div id="h-me"></div>
      <section class="d2news" id="d2news" hidden></section>
      <div class="d2row3">
        <article class="panel d2card" id="d2season"><h2>${t("d2.season")}</h2>${loadingBox()}</article>
        <article class="panel d2card" id="d2tour"><h2>${t("nav.tournaments")}</h2>${loadingBox()}</article>
        <article class="panel d2card" id="d2forum"><h2>${t("d2.forumNew")}</h2>${loadingBox()}</article>
      </div>
      <div class="d2chat">${chatPanel()}</div>
      <div class="grid2">
        <section><div class="sec-h"><h2>${t("d2.leaders")}</h2><a href="/ladder">${t("home.all")}</a></div>${poolSwitch()}<div class="panel tablewrap" id="h-top">${loadingBox()}</div></section>
        <div class="d2side">
          <section><div class="sec-h"><h2>${t("str.title")}</h2><a href="https://www.twitch.tv/directory/category/warcraft-iii" target="_blank" rel="noopener">${t("str.all")}</a></div><div class="panel strpanel" id="h-streams">${loadingBox()}</div></section>
          <section><div class="sec-h"><h2>${t("home.meta")}</h2><a href="/stats">${t("nav.stats")}</a></div><div class="panel" id="h-meta">${loadingBox()}</div><p class="muted small">${t("home.metaNote", { n: 3 })}</p></section>
        </div>
      </div>
      <section><div class="sec-h"><h2>${t("d2.recent")}</h2><span class="seg" id="hrt"></span><a href="/matches">${t("home.allm")}</a></div>${poolSwitch()}<div class="matches c2" id="h-recent">${loadingBox()}</div></section>
    </main></div>`;
}
async function d2HomeExtras() {
  app.querySelectorAll("[data-pal]").forEach((b) => b.onclick = () => palette()), streamsPanel($("#h-streams")).catch(() => {
    const b = $("#h-streams");
    b && (b.innerHTML = errorBox());
  });
  let ms = [];
  try {
    ms = (await loadMatches(true)).filter(inPool), await loadLadder().catch(() => null), await loadLadderPool().catch(() => null);
  } catch {
  }
  route.current !== "home" || !D2.on || (warMap(ms.find((m) => m.hasStats) || ms[0]), (async () => {
    const box = $("#d2season");
    if (box)
      try {
        const cur = seasonOf(nowRef()), { to } = seasonRange(cur.y, cur.q), res = await seasonStandings(cur.y, cur.q), { q } = rankSeason(res.players);
        if (!box.isConnected) return;
        box.innerHTML = `<h2>${t("season.name", { q: cur.q })} · ${cur.y}</h2><p class="muted small">${t("pool." + POOL.cur)} · ${countdown(to - nowRef())}</p>
        ${q.length ? `<ol class="d2top">${q.slice(0, 5).map((p) => `<li><span class="d2r r${p.rank}">${p.rank}</span><a href="${href("player", p.tag)}">${playerLabel(p.tag)}</a>${regBadge(p.tag)}<b class="num">${Math.round(p.pts)}</b></li>`).join("")}</ol>` : `<p class="muted">${t("season.noGames")}</p>`}
        <a class="d2more" href="/ladder">${t("d2.seasonTable")}</a>`;
      } catch {
        box.innerHTML = `<h2>${t("d2.season")}</h2><p class="muted">${t("d2.noData")}</p>`;
      }
  })(), (async () => {
    const box = $("#d2tour");
    if (box)
      try {
        const list = (await TAPI("list")).tournaments, pick = list.find((x) => x.status === "running") || list.filter((x) => x.status === "registration").sort((a, b) => (a.startAt || 9e15) - (b.startAt || 9e15))[0] || list.find((x) => x.status === "finished");
        if (!box.isConnected) return;
        if (!pick) {
          box.innerHTML = `<h2>${t("nav.tournaments")}</h2><p class="muted">${t("tour.none")}</p>`;
          return;
        }
        const pct = pick.status === "registration" ? Math.round(pick.count / pick.size * 100) : pick.progress.total ? Math.round(pick.progress.done / pick.progress.total * 100) : 0;
        box.innerHTML = `<h2>${t("nav.tournaments")}</h2><a class="d2tlink" href="/tournament/${pick.id}">${tstatus(pick.status)}<b>${esc(pick.title)}</b><span class="muted small">${tformat(pick)}</span>
        ${pick.status === "finished" && pick.champion ? `<span class="d2champ">${t("tour.champion")}: ${playerLabel(pick.champion)}</span>` : `<span class="tprog"><span class="track"><i style="width:${pct}%"></i></span><span class="small">${pick.status === "registration" ? `${pick.count}/${pick.size} ${t("tour.registered")} · ${tdate(pick.startAt)}` : t("tour.lobbiesPlayed", { a: pick.progress.done, b: pick.progress.total })}</span></span>`}</a>
        <a class="d2more" href="/tournaments">${t("tour.all")}</a>`;
      } catch {
        box.innerHTML = `<h2>${t("nav.tournaments")}</h2><p class="muted">${t("d2.noData")}</p>`;
      }
  })(), (async () => {
    const box = $("#d2forum");
    if (box)
      try {
        const d = await FAPI("index");
        if (!box.isConnected) return;
        box.innerHTML = `<h2>${t("d2.forumNew")}</h2>${d.latest.length ? `<ul class="d2forum">${d.latest.slice(0, 5).map((x) => `<li><a href="${href("forum", "t", x.topic, "p" + x.post)}">${esc(x.title)}</a><span class="muted small">${playerLabel(x.bt)} · ${fdate(x.at)}</span></li>`).join("")}</ul>` : `<p class="muted">${t("forum.noPosts")}</p>`}<a class="d2more" href="/forum">${t("nav.forum")}</a>`;
      } catch {
        box.innerHTML = `<h2>${t("d2.forumNew")}</h2><p class="muted">${t("d2.noData")}</p>`;
      }
  })());
}
