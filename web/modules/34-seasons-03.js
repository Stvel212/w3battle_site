const SV = { y: null, q: null };
async function seasonView(box) {
  if (!box || !box.isConnected) return;
  const requestVersion = (SV.requestVersion || 0) + 1;
  SV.requestVersion = requestVersion;
  const now = nowRef(), cur = seasonOf(now);
  SV.y == null && (SV.y = cur.y, SV.q = cur.q);
  const { from, to } = seasonRange(SV.y, SV.q), state = now < from ? "future" : now >= to ? "past" : "live", pctDone = Math.max(0, Math.min(100, (now - from) / (to - from) * 100)), dfmt = (ts) => new Intl.DateTimeFormat(loc(), { day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(ts));
  if (box.innerHTML = `
    <div class="seasons">${[1, 2, 3, 4].map((q2) => {
    const r = seasonRange(SV.y, q2), st = now < r.from ? "future" : now >= r.to ? "past" : "live";
    return `<button type="button" class="sbtn ${st}" data-q="${q2}" aria-pressed="${SV.q === q2}"><b>${t("season.name", { q: q2 })}</b><span>${t("season.months." + q2)}</span>${st === "live" ? `<i class="livedot" title="${t("season.now")}"></i>` : ""}</button>`;
  }).join("")}
      <span class="syear"><button type="button" class="chipbtn" data-y="-1" aria-label="${SV.y - 1}">‹</button><b class="num">${SV.y}</b><button type="button" class="chipbtn" data-y="1" aria-label="${SV.y + 1}" ${SV.y >= cur.y ? "disabled" : ""}>›</button></span></div>
    <div class="panel shead">
      <div class="shead-t"><span class="eyebrow">${state === "live" ? t("season.now") : state === "past" ? t("season.finished") : t("season.notYet")}</span>
        <h2>${t("season.name", { q: SV.q })} · ${SV.y}</h2><span class="muted">${dfmt(from)} — ${dfmt(to - 1)}</span></div>
      ${state === "live" ? `<div class="sprog"><span class="track big"><i style="width:${pctDone}%"></i></span><div class="sprog-f"><b class="num">${Math.floor(pctDone)}%</b><span id="scd" class="num">${countdown(to - now)}</span></div></div>` : ""}
      <div class="prizes">${[1, 2, 3].map((p) => `<div class="prize p${p}"><span class="medal m${p}">${p}</span><div class="pbody"><span class="lbl">${t("season.place", { n: p })}</span>${prizeBody(p, SV.y, SV.q)}</div></div>`).join("")}</div>
      <p class="muted small srule"></p>
    </div>
    <div id="sbody">${state === "future" ? `<div class="panel empty">${t("season.futureNote", { d: dfmt(from) })}</div>` : loadingBox()}</div>`, box.querySelectorAll("[data-q]").forEach((b) => b.onclick = () => {
    SV.q = +b.dataset.q, SV.allNq = !1, seasonView(box);
  }), box.querySelectorAll("[data-y]").forEach((b) => b.onclick = () => {
    SV.y += +b.dataset.y, seasonView(box);
  }), clearInterval(SV.timer), state === "live" && (SV.timer = setInterval(() => {
    const el = $("#scd");
    if (!el || route.current !== "ladder") return clearInterval(SV.timer);
    el.textContent = countdown(to - nowRef());
  }, 1e3)), state === "future") return;
  let res, leaguePlayers;
  try { [res, leaguePlayers] = await Promise.all([seasonStandings(SV.y, SV.q), loadLadderPool()]); }
  catch { if (box.isConnected && SV.requestVersion === requestVersion) box.querySelector('#sbody').innerHTML = errorBox(); return; }
  if (!box.isConnected || SV.requestVersion !== requestVersion) return;
  const sb = box.querySelector('#sbody');
  if (!sb) return;
  const start = res.start;
  box.querySelector('.srule').textContent = t('season.rule', {s: start, n: SEASON.MIN_GAMES});
  const leagueMap = new Map(leaguePlayers.map((p) => [p.tag.toLowerCase(), p]));
  const leaguePlayer = (p) => leagueMap.get(p.tag.toLowerCase());
  const passesLeague = (p) => !SV.league || mmrLeague(leaguePlayer(p)) === SV.league;
  const { q: q0, nq: nq0 } = rankSeason(res.players), q = q0.filter((p) => vPass(p.tag) && passesLeague(p)), nq = nq0.filter((p) => vPass(p.tag) && passesLeague(p));
  if (!q0.length && !nq0.length) {
    sb.innerHTML = `<div class="panel empty">${t("season.noGames")}</div>`;
    return;
  }
  const podium = state === "past" && !SV.league && q.length ? `<div class="podium">${[2, 1, 3].map((n) => q[n - 1] ? `<a class="pod p${n}" href="${href("player", q[n - 1].tag)}"><span class="medal m${n}">${n}</span><b>${playerLabel(q[n - 1].tag)}</b><span class="num">${Math.round(q[n - 1].pts)}</span><span class="small muted">${esc(prize(n))}</span></a>` : "").join("")}</div>` : "", row = (p, i) => `<tr data-go="${href("player", p.tag)}" tabindex="0" class="${p.rank && p.rank <= 3 ? "prizezone" : ""}${p.rank ? "" : " unq"}${me() && sameTag(me(), p.tag) ? " mine" : ""}">
    <td class="rank r${p.rank || 0}">${p.rank || "—"}</td>
    <td><span class="who league-player-inline">${leagueBadge(leaguePlayer(p))}<b>${playerLabel(p.tag)}</b>${regBadge(p.tag)}<span class="tag">${tagNum(p.tag)}</span>${p.rank && p.rank <= 3 ? `<span class="pill prize-pill" title="${esc(prize(p.rank))}">${esc(prizeShort(p.rank))}</span>` : ""}</span>
      ${p.rank ? "" : `<div class="muted small">${t("season.needMore", { n: SEASON.MIN_GAMES - p.games })}</div>`}</td>
    <td class="hide-sm">${favCell(p.tag)}</td>
    <td class="n mmr">${Math.round(p.pts)}</td>
    <td class="n"><span class="dm ${p.pts > start ? "up" : p.pts < start ? "down" : ""}" title="${fmtDelta(p.pts - start)}">${fmtDeltaWhole(p.pts - start)}</span></td>
    <td class="n hide-sm">${p.games}</td>
    <td class="n wl"><span class="w">${p.wins}</span><span class="sep">–</span><span class="l">${p.losses}</span></td>
    <td class="n">${fmtPct(pct(p.wins, p.games))}</td></tr>`;
  sb.innerHTML = `${podium}<div class="filters">${leagueSelect("sl", SV.league || "")}</div>${SV.league === "unranked" ? "" : leagueRewardsPanel(SV.league || "")}<p class="muted small">${loc().startsWith("ru") ? "Лиги сайта по текущему MMR выбранного рейтинга. Места определяются итогами сезона." : "Site leagues use current MMR in the selected pool. Positions follow season standings."}</p>${verifyBar(q0.concat(nq0))}<div class="panel tablewrap"><table class="stable"><thead><tr><th>#</th><th>${t("ladder.player")}</th><th class="hide-sm">${t("ladder.fav")}</th><th class="n">${t("season.pts")}</th><th class="n" title="${esc(t("season.gainHint", { s: start }))}">${t("season.gain")}</th><th class="n hide-sm">${t("ladder.games")}</th><th class="n">${t("ladder.wl")}</th><th class="n">${t("ladder.wr")}</th></tr></thead>
    <tbody>${!q.length && !nq.length ? `<tr><td colspan="8" class="empty">${t("ladder.none")}</td></tr>` : ""}${q.map(row).join("")}${nq.length ? `<tr class="sep-row"><td colspan="8">${t("season.unqualified", { n: SEASON.MIN_GAMES })} · ${nq.length}</td></tr>` + nq.slice(0, SV.allNq ? nq.length : 15).map(row).join("") : ""}</tbody></table>
    ${nq.length > 15 && !SV.allNq ? `<div class="pager"><button id="snq">${t("stats.showAll", { n: nq.length })}</button></div>` : ""}</div>
    <p class="muted small">${t("season.based", { n: res.matches })}</p>`, bindVerify(sb, () => seasonView(box));
  box.querySelector("#sl").onchange = (event) => { SV.league = event.target.value; SV.allNq = false; seasonView(box); };
  const sn = $("#snq");
  sn && (sn.onclick = () => {
    SV.allNq = !0, seasonView(box);
  });
}
