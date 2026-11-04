const SV = { y: null, q: null };
async function seasonView(box) {
  if (!box || !box.isConnected) return;
  const requestVersion = (SV.requestVersion || 0) + 1;
  SV.requestVersion = requestVersion;
  const now = nowRef(), cur = seasonOf(now);
  SV.y == null && (SV.y = cur.y, SV.q = cur.q);
  const { from, to } = seasonRange(SV.y, SV.q), state = now < from ? "future" : now >= to ? "past" : "live", pctDone = Math.max(0, Math.min(100, (now - from) / (to - from) * 100)), dfmt = (ts) => new Intl.DateTimeFormat(loc(), { day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(ts));
  // W3Champions on the left half, W3Battle on the right: each with its season block (the places 1-3) over its table.
  const PL = ["w3c", "ladder"], poolName = (p) => t("pool." + p);
  const shead = (p) => `<div class="panel shead">
      <div class="shead-t"><span class="eyebrow">${poolName(p)} · ${state === "live" ? t("season.now") : state === "past" ? t("season.finished") : t("season.notYet")}</span>
        <h2>${t("season.name", { q: SV.q })} · ${SV.y}</h2><span class="muted">${dfmt(from)} — ${dfmt(to - 1)}</span></div>
      ${state === "live" ? `<div class="sprog"><span class="track big"><i style="width:${pctDone}%"></i></span><div class="sprog-f"><b class="num">${Math.floor(pctDone)}%</b><span class="scd num">${countdown(to - now)}</span></div></div>` : ""}
      <div class="prizes vert">${[1, 2, 3].map((n) => `<div class="prize p${n}"><span class="medal m${n}">${n}</span><div class="pbody"><span class="lbl">${t("season.place", { n })}</span>${prizeBody(n, SV.y, SV.q)}</div></div>`).join("")}</div>
      <p class="muted small srule"></p>
    </div>`;
  if (box.innerHTML = `
    <div class="seasons">${[1, 2, 3, 4].map((q2) => {
    const r = seasonRange(SV.y, q2), st = now < r.from ? "future" : now >= r.to ? "past" : "live";
    return `<button type="button" class="sbtn ${st}" data-q="${q2}" aria-pressed="${SV.q === q2}"><b>${t("season.name", { q: q2 })}</b><span>${t("season.months." + q2)}</span>${st === "live" ? `<i class="livedot" title="${t("season.now")}"></i>` : ""}</button>`;
  }).join("")}
      <span class="syear"><button type="button" class="chipbtn" data-y="-1" aria-label="${SV.y - 1}">‹</button><b class="num">${SV.y}</b><button type="button" class="chipbtn" data-y="1" aria-label="${SV.y + 1}" ${SV.y >= cur.y ? "disabled" : ""}>›</button></span></div>
    <div id="sbody">${state === "future" ? `<div class="panel empty">${t("season.futureNote", { d: dfmt(from) })}</div>` : ""}</div>
    <div class="scols">${PL.map((p) => `<div class="scol" data-pool-col="${p}">${shead(p)}<div class="sbody-${p}">${state === "future" ? "" : loadingBox()}</div></div>`).join("")}</div>`, box.querySelectorAll("[data-q]").forEach((b) => b.onclick = () => {
    SV.q = +b.dataset.q, SV.allNq = !1, seasonView(box);
  }), box.querySelectorAll("[data-y]").forEach((b) => b.onclick = () => {
    SV.y += +b.dataset.y, seasonView(box);
  }), clearInterval(SV.timer), state === "live" && (SV.timer = setInterval(() => {
    const els = document.querySelectorAll(".scd");
    if (!els.length || route.current !== "ladder") return clearInterval(SV.timer);
    els.forEach((el) => el.textContent = countdown(to - nowRef()));
  }, 1e3)), state === "future") return;
  let data;
  try { data = await Promise.all(PL.map(async (p) => { const [res, lp] = await Promise.all([seasonStandings(SV.y, SV.q, p), loadLadderPool(p)]); return { p, res, lp }; })); }
  catch { if (box.isConnected && SV.requestVersion === requestVersion) box.querySelector("#sbody").innerHTML = errorBox(); return; }
  if (!box.isConnected || SV.requestVersion !== requestVersion) return;
  const sb = box.querySelector("#sbody");
  if (!sb) return;
  box.querySelectorAll(".srule").forEach((el, k) => el.textContent = t("season.rule", { s: data[k].res.start, n: SEASON.MIN_GAMES }));
  const ctx = data.map(({ p, res, lp }) => {
    const map = new Map(lp.map((x) => [x.tag.toLowerCase(), x])), lpOf = (x) => map.get(x.tag.toLowerCase()), pass = (x) => !SV.league || mmrLeague(lpOf(x)) === SV.league;
    const { q: q0, nq: nq0 } = rankSeason(res.players);
    return { p, res, lpOf, q0, nq0, start: res.start, q: q0.filter((x) => vPass(x.tag) && pass(x)), nq: nq0.filter((x) => vPass(x.tag) && pass(x)) };
  });
  const row = (c) => (p) => `<tr data-go="${href("player", p.tag)}" tabindex="0" class="${p.rank && p.rank <= 3 ? "prizezone" : ""}${p.rank ? "" : " unq"}${me() && sameTag(me(), p.tag) ? " mine" : ""}">
    <td class="rank r${p.rank || 0}">${p.rank || "—"}</td>
    <td><span class="who league-player-inline">${leagueBadge(c.lpOf(p))}<b>${playerLabel(p.tag)}</b>${regBadge(p.tag)}<span class="tag">${tagNum(p.tag)}</span>${p.rank && p.rank <= 3 ? `<span class="pill prize-pill" title="${esc(prize(p.rank))}">${esc(prizeShort(p.rank))}</span>` : ""}</span>
      ${p.rank ? "" : `<div class="muted small">${t("season.needMore", { n: SEASON.MIN_GAMES - p.games })}</div>`}</td>
    <td class="hide-sm">${favCell(p.tag)}</td>
    <td class="n mmr">${Math.round(p.pts)}</td>
    <td class="n"><span class="dm ${p.pts > c.start ? "up" : p.pts < c.start ? "down" : ""}" title="${fmtDelta(p.pts - c.start)}">${fmtDeltaWhole(p.pts - c.start)}</span></td>
    <td class="n hide-sm">${p.games}</td>
    <td class="n wl"><span class="w">${p.wins}</span><span class="sep">–</span><span class="l">${p.losses}</span></td>
    <td class="n">${fmtPct(pct(p.wins, p.games))}</td></tr>`;
  const part = (c) => {
    if (!c.q0.length && !c.nq0.length) return `<div class="panel empty">${t("season.noGames")}</div>`;
    const podium = state === "past" && !SV.league && c.q.length ? `<div class="podium">${[2, 1, 3].map((n) => c.q[n - 1] ? `<a class="pod p${n}" href="${href("player", c.q[n - 1].tag)}"><span class="medal m${n}">${n}</span><b>${playerLabel(c.q[n - 1].tag)}</b><span class="num">${Math.round(c.q[n - 1].pts)}</span><span class="small muted">${esc(prize(n))}</span></a>` : "").join("")}</div>` : "";
    return `${podium}<div class="panel tablewrap"><table class="stable"><thead><tr><th>#</th><th>${t("ladder.player")}</th><th class="hide-sm">${t("ladder.fav")}</th><th class="n">${t("season.pts")}</th><th class="n" title="${esc(t("season.gainHint", { s: c.start }))}">${t("season.gain")}</th><th class="n hide-sm">${t("ladder.games")}</th><th class="n">${t("ladder.wl")}</th><th class="n">${t("ladder.wr")}</th></tr></thead>
    <tbody>${!c.q.length && !c.nq.length ? `<tr><td colspan="8" class="empty">${t("ladder.none")}</td></tr>` : ""}${c.q.map(row(c)).join("")}${c.nq.length ? `<tr class="sep-row"><td colspan="8">${t("season.unqualified", { n: SEASON.MIN_GAMES })} · ${c.nq.length}</td></tr>` + c.nq.slice(0, SV.allNq ? c.nq.length : 15).map(row(c)).join("") : ""}</tbody></table>
    ${c.nq.length > 15 && !SV.allNq ? `<div class="pager"><button class="snq">${t("stats.showAll", { n: c.nq.length })}</button></div>` : ""}</div>
    <p class="muted small">${t("season.based", { n: c.res.matches })}</p>`;
  };
  sb.innerHTML = `<div class="filters">${leagueSelect("sl", SV.league || "")}</div><p class="muted small">${loc().startsWith("ru") ? "Лиги сайта по текущему MMR выбранного рейтинга. Места определяются итогами сезона." : "Site leagues use current MMR in the selected pool. Positions follow season standings."}</p>${verifyBar(ctx.flatMap((c) => c.q0.concat(c.nq0)))}`;
  ctx.forEach((c) => box.querySelector(".sbody-" + c.p).innerHTML = part(c));
  bindVerify(sb, () => seasonView(box));
  box.querySelector("#sl").onchange = (event) => { SV.league = event.target.value; SV.allNq = false; seasonView(box); };
  box.querySelectorAll(".snq").forEach((b) => b.onclick = () => {
    SV.allNq = !0, seasonView(box);
  });
}
