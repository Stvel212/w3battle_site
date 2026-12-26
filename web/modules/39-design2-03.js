// "Survival Chaos" on one line, the last word ("Reborn") centred under them.
function d2Title() {
  const w = t("d2.heroTitle").trim().split(/\s+/), last = w.length > 2 ? w.pop() : "";
  return last ? `<span class="d2t1">${esc(w.join(" "))}</span><span class="d2t2">${esc(last)}</span>` : esc(w.join(" "));
}
// The archer's `sizes` is the width of the picture as drawn: its box is wider, and it is fitted into the box's height
// (.newyear-hero-character, web/new-design/design.css). The files are written by tools/home-art.mjs.
function d2ModernHomeShell() {
  return `<section class="hero d2hero">
      <div class="wrap">
        <div class="d2intro">
          <div class="d2brand"><h1 class="d2title">${d2Title()}</h1></div>
          <p class="lead">${t("d2.heroLead")}</p>
          <div class="cta"><a class="btn primary" href="/guide">${t("nav.guide")}</a><a class="btn ghost" href="/ladder">${t("nav.ladder")}</a><a class="btn ghost" href="/lab/stats">${t("nav.labstats")}</a></div>
          <div class="facts" id="facts">${homeFactsHtml()}</div>
          ${window.W3_NEW_DESIGN?'<img class="newyear-hero-character" src="/assets/home/newyear-archer-972-v1.webp" srcset="/assets/home/newyear-archer-450-v1.webp 450w,/assets/home/newyear-archer-648-v1.webp 648w,/assets/home/newyear-archer-972-v1.webp 972w" sizes="(max-width:760px) 324px,(max-width:1150px) 39vw,447px" alt="" width="972" height="810" decoding="async">':''}
        </div>
        ${communityTreeBanner()}
        <section class="d2streams" aria-label="${t("str.title")}"><div class="panel strpanel" id="h-streams">${strPanel()}</div></section>
      </div>
    </section>
    <div class="wrap"><main class="page d2home">
      ${snapNote()}
      <div id="h-me"></div>
      <div class="d2chat"${d2ChatHeight ? ` style="--home-chat-h:${d2ChatHeight}px"` : ""}>${chatPanel()}</div>
    </main></div>`;
}

function d2HomeShell(){return d2ModernHomeShell();}
// The chat takes what the window has left, measured where the page will stand: as it opens it comes up by a few pixels
// (`rise`). The next drawing has the chat at the last height at once: at the style's own until the frame, it counted as
// moved when the main font came before that frame (0.02), though nobody saw it. Nothing is measured before the new design
// shows the page: until then it lies unseen in another layout, and a height from there counted as a move as well. One call
// waits for that, however many come: each that measures lays the page out once more.
let d2ChatHeight = 0, d2FitWaits = false;
function d2FitChat() {
  const box = document.querySelector(".d2home .d2chat .chatbox");
  if (!box || route.current !== "home") return;
  if (document.documentElement.classList.contains("new-design-loading")) {
    if (!d2FitWaits) d2FitWaits = true, requestAnimationFrame(() => { d2FitWaits = false, d2FitChat(); });
    return;
  }
  const lift = parseFloat(getComputedStyle(box.closest("main")).transform.split(",")[5]) || 0;
  d2ChatHeight = Math.max(300, Math.floor((innerHeight - (box.getBoundingClientRect().top + scrollY)) / pageZoom() + lift - 20));
  box.closest(".d2chat").style.setProperty("--home-chat-h", d2ChatHeight + "px");
}
let d2FitWired = !1;
async function d2HomeExtras(poolOnly = false) {
  // Measured in the frame: measuring at once laid the page just written out on the spot.
  requestAnimationFrame(d2FitChat);
  if (!d2FitWired) {
    d2FitWired = !0, typeof addEventListener === "function" && addEventListener("resize", d2FitChat);
    typeof ResizeObserver === "function" && new ResizeObserver(d2FitChat).observe(document.body);
  }
 if(!poolOnly){
  communityTreeBannerLoad();
  app.querySelectorAll("[data-pal]").forEach((b) => b.onclick = () => palette()), streamsPanel($("#h-streams"));
  }
  try {
    await loadLadder().catch(() => null), await loadLadderPool().catch(() => null);
  } catch {
  }
  route.current !== "home" || !D2.on || ((async function seasonBox() {
    const box = $("#d2season");
    if (box)
      try {
        const cur = seasonOf(nowRef()), { to } = seasonRange(cur), res = await seasonStandings(cur, POOL.cur, () => { route.current === "home" && seasonBox(); }), { q } = rankSeason(res.players);
        if (!box.isConnected) return;
        box.innerHTML = `<h2>${esc(seasonTitle(cur))}</h2>${poolSwitch()}<p class="muted small">${countdown(to - nowRef())}</p>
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
        const pct = pick.status === "registration" ? (pick.mode === "team" ? 100 : Math.min(100, Math.round(tcnt(pick) / pick.size * 100))) : pick.progress.total ? Math.round(pick.progress.done / pick.progress.total * 100) : 0;
        box.innerHTML = `<h2>${t("nav.tournaments")}</h2><a class="d2tlink" href="/tournament/${pick.id}">${tstatus(pick)}<b>${esc(pick.title)}</b><span class="muted small">${tformat(pick)}</span>
        ${pick.status === "finished" && pick.champion ? `<span class="d2champ">${t("tour.champion")}: ${playerLabel(pick.champion)}</span>` : `<span class="tprog"><span class="track"><i style="width:${pct}%"></i></span><span class="small">${pick.status === "registration" ? `${tcnt(pick)}/${tsz(pick)} ${t("tour.registered")} · ${tdate(pick.startAt)}` : t("tour.lobbiesPlayed", { a: pick.progress.done, b: pick.progress.total })}</span></span>`}</a>
        <a class="d2more" href="/tournaments">${t("tour.all")}</a>`;
      } catch {
        box.innerHTML = `<h2>${t("nav.tournaments")}</h2><p class="muted">${t("d2.noData")}</p>`;
      }
  })());
}
