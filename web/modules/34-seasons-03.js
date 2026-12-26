const SV = { no: null };
// The places of a season table shown at first: all of them (two columns of hundreds of rows) froze the Ladder page.
const SEASON_SHOWN = 50;
// The first three of a season. Without `c`, while the table is on its way, they are the same cards with a place for each
// thing it brings: put in only when it had come, they pushed the table down by 130-320 px.
function seasonLeaderCards(c, no) {
  if (c&&!c.q.length) return `<div class="muted small">${t("season.unqualified", {n:SEASON.MIN_GAMES})}</div>`;
  return (c?c.q.slice(0,3):[1,2,3].map(rank=>({rank}))).map(p=>{
    const reward=prizeInfo(p.rank,no),hasReward=reward.text||reward.skin||reward.note;
    const name=c?`${leagueBadge(c.lpOf(p))}<b>${playerLabel(p.tag)}</b>`:`<span class="mmr-league-icon" style="visibility:hidden"></span><b>${toCome('Player name')}</b>`;
    const [pts,games,rate]=c?[Math.round(p.pts),p.games,fmtPct(pct(p.wins,p.games))]:[1888,88,fmtPct(66.6)].map(toCome);
    return `<a class="season-leader p${p.rank}"${c?` href="${href('player',p.tag)}"`:''}><span class="season-leader-place"><span class="medal m${p.rank}">${p.rank}</span><span>${t('season.place',{n:p.rank})}</span></span><span class="season-leader-name">${name}</span><span class="season-leader-score"><b>${pts}</b><span>${t('season.pts')}</span></span><span class="season-leader-stats">${t('ladder.games')}: ${games} · ${t('ladder.wr')}: ${rate}</span>${hasReward?`<span class="season-leader-reward">${prizeBody(p.rank,no)}</span>`:''}</a>`;
  }).join('');
}
async function seasonView(box) {
  if (!box || !box.isConnected) return;
  const requestVersion = (SV.requestVersion || 0) + 1;
  SV.requestVersion = requestVersion;
  const now = nowRef(), cur = seasonOf(now);
  SV.no == null && (SV.no = cur);
  // Season 0 has no start of its own (it is all history before the first reset): only its countdown is shown.
  const { from, to } = seasonRange(SV.no), state = now < from ? "future" : now >= to ? "past" : "live", pctDone = Math.max(0, Math.min(100, (now - from) / (to - from) * 100)),
    dfmt = (ts) => new Intl.DateTimeFormat(loc(), { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Moscow" }).format(new Date(ts)),
    dshort = (ts) => new Intl.DateTimeFormat(loc(), { day: "numeric", month: "short", timeZone: "Europe/Moscow" }).format(new Date(ts)),
    span = (r, f) => r.from ? `${f(r.from)} — ${f(r.to - 1)}` : t("season.until", { d: f(r.to - 1) });
  // W3Champions on the left half, W3Battle on the right: each with its season block (the places 1-3) over its table.
  const PL = ["w3c", "ladder"], poolName = (p) => t("pool." + p);
  const newDesign=!!window.W3_NEW_DESIGN, selectedPool=SV.pool||'ladder';
  const bindPools=()=>box.querySelectorAll('[data-season-pool]').forEach(button=>button.onclick=()=>{
    SV.pool=button.dataset.seasonPool;
    updatePoolQuery(SV.pool);
    box.querySelectorAll('[data-season-pool]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.seasonPool===SV.pool)));
    box.querySelectorAll('[data-pool-col]').forEach(col=>col.hidden=col.dataset.poolCol!==SV.pool);
  });
  // The rule stands there from the start, or it pushed the tables down by 43-114 px when they came. Its starting points
  // are the site's own (SEASON.START) until the table names them.
  const rule = (start) => t("season.rule", { s: start, n: SEASON.MIN_GAMES });
  // The podium of a finished season (the classic design), drawn in the same two ways as the cards of seasonLeaderCards.
  const podium = (c) => newDesign || state !== "past" || c && !c.q.length ? "" : `<div class="podium">${[2, 1, 3].map((n) => {
    const p = c?.q[n - 1];
    return c && !p ? "" : `<a class="pod p${n}"${p ? ` href="${href("player", p.tag)}"` : ""}><span class="medal m${n}">${n}</span><b>${p ? playerLabel(p.tag) : toCome("Player name")}</b><span class="num">${p ? Math.round(p.pts) : toCome(1888)}</span><span class="small muted">${esc(prize(n))}</span></a>`;
  }).join("")}</div>`;
  const shead = (p) => `<div class="panel shead">
      <div class="shead-t"><span class="eyebrow">${poolName(p)} · ${state === "live" ? t("season.now") : state === "past" ? t("season.finished") : t("season.notYet")}</span>
        <h2>${esc(seasonTitle(SV.no))}</h2><span class="muted">${span({ from, to }, dfmt)}</span></div>
      ${state === "live" ? `<div class="sprog">${from ? `<span class="track big"><i style="width:${pctDone}%"></i></span>` : ""}<div class="sprog-f">${from ? `<b class="num">${Math.floor(pctDone)}%</b>` : ""}<span class="scd num">${countdown(to - now)}</span></div></div>` : ""}
      ${newDesign?`<div class="season-leaders" data-season-leaders="${p}">${state==='future'?'':seasonLeaderCards(null,SV.no)}</div>`:`<div class="prizes vert">${[1, 2, 3].map((n) => `<div class="prize p${n}"><span class="medal m${n}">${n}</span><div class="pbody"><span class="lbl">${t("season.place", { n })}</span>${prizeBody(n, SV.no)}</div></div>`).join("")}</div>`}
      <p class="muted small srule">${state === "future" ? "" : esc(rule(SEASON.START))}</p>
    </div>`;
  if (box.innerHTML = `
    <div class="seasons">${SEASONS.map((s) => {
    const r = seasonRange(s.no), st = now < r.from ? "future" : now >= r.to ? "past" : "live";
    return `<button type="button" class="sbtn ${st}" data-s="${s.no}" aria-pressed="${SV.no === s.no}"><b>${esc(seasonTitle(s.no))}</b><span>${span(r, dshort)}</span>${st === "live" ? `<i class="livedot" title="${t("season.now")}"></i>` : ""}</button>`;
  }).join("")}</div>
    <div id="sbody">${state === "future" ? `<div class="panel empty">${t("season.futureNote", { d: dfmt(from) })}</div>` : ""}</div>
    ${newDesign?`<div class="season-platforms" role="group" aria-label="${esc(t('ladder.title'))}">${['ladder','w3c'].map(p=>`<button type="button" data-season-pool="${p}" aria-pressed="${selectedPool===p}">${poolName(p)}</button>`).join('')}</div>`:''}
    <div class="scols"${state === "future" ? "" : " data-waits"}>${PL.map((p) => `<div class="scol" data-pool-col="${p}"${newDesign&&p!==selectedPool?' hidden':''}>${shead(p)}<div class="sbody-${p}">${state === "future" ? "" : podium() + loadingBox()}</div></div>`).join("")}</div>`, box.querySelectorAll("[data-s]").forEach((b) => b.onclick = () => {
    SV.no = +b.dataset.s, SV.allNq = SV.allQ = !1, seasonView(box);
  }), bindPools(), clearInterval(SV.timer), state === "live" && (SV.timer = setInterval(() => {
    const els = document.querySelectorAll(".scd");
    if (!els.length || route.current !== "ladder") return clearInterval(SV.timer);
    els.forEach((el) => el.textContent = countdown(to - nowRef()));
  }, 1e3)), state === "future") return;
  // Where one ladder stands under the other, the second is not shown until the first has its table (integration.css).
  const arrived = () => box.querySelector(".scols").removeAttribute("data-waits");
  let data;
  // Drawn from the tables held, the view is drawn again when a newer one arrives.
  const again = () => { box.isConnected && SV.requestVersion === requestVersion && seasonView(box); };
  try { data = await Promise.all(PL.map(async (p) => { const [res, lp] = await Promise.all([seasonStandings(SV.no, p, again), loadLadderPool(p)]); return { p, res, lp }; })); }
  catch {
    // Nothing of what was awaited stays: the boxes of both ladders stop saying "loading", the leaders' places close.
    if (box.isConnected && SV.requestVersion === requestVersion) box.querySelectorAll(".loading,.season-leaders,.podium").forEach((el) => el.remove()), arrived(), box.querySelector("#sbody").innerHTML = errorBox();
    return;
  }
  if (!box.isConnected || SV.requestVersion !== requestVersion) return;
  if (!newDesign) await rowMarks();
  if (!box.isConnected || SV.requestVersion !== requestVersion) return;
  const sb = box.querySelector("#sbody");
  if (!sb) return;
  box.querySelectorAll(".srule").forEach((el, k) => el.textContent = rule(data[k].res.start));
  const ctx = data.map(({ p, res, lp }) => {
    const map = new Map(lp.map((x) => [x.tag.toLowerCase(), x])), lpOf = (x) => map.get(x.tag.toLowerCase()), pass = () => !0;
    const { q: q0, nq: nq0 } = rankSeason(res.players);
    return { p, res, lpOf, q0, nq0, start: res.start, q: q0.filter(pass), nq: nq0.filter(pass) };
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
    return `${podium(c)}<div class="panel tablewrap"><table class="stable"><thead><tr><th>#</th><th>${t("ladder.player")}</th><th class="hide-sm">${t("ladder.fav")}</th><th class="n">${t("season.pts")}</th><th class="n" title="${esc(t("season.gainHint", { s: c.start }))}">${t("season.gain")}</th><th class="n hide-sm">${t("ladder.games")}</th><th class="n">${t("ladder.wl")}</th><th class="n">${t("ladder.wr")}</th></tr></thead>
    <tbody>${!c.q.length && !c.nq.length ? `<tr><td colspan="8" class="empty">${t("ladder.none")}</td></tr>` : ""}${(SV.allQ ? c.q : c.q.filter((p, i) => i < SEASON_SHOWN || me() && sameTag(me(), p.tag))).map(row(c)).join("")}${c.q.length > SEASON_SHOWN && !SV.allQ ? `<tr class="sep-row"><td colspan="8"><button type="button" class="chipbtn sqa">${t("stats.showAll", { n: c.q.length })}</button></td></tr>` : ""}${c.nq.length ? `<tr class="sep-row"><td colspan="8">${t("season.unqualified", { n: SEASON.MIN_GAMES })} · ${c.nq.length}</td></tr>` + c.nq.slice(0, SV.allNq ? c.nq.length : 15).map(row(c)).join("") : ""}</tbody></table>
    ${c.nq.length > 15 && !SV.allNq ? `<div class="pager"><button class="snq">${t("stats.showAll", { n: c.nq.length })}</button></div>` : ""}</div>
    <p class="muted small">${t("season.based", { n: c.res.matches })}</p>`;
  };
  ctx.forEach((c) => {
    box.querySelector(".sbody-" + c.p).innerHTML = part(c);
    if(newDesign)box.querySelector(`[data-season-leaders="${c.p}"]`).innerHTML=seasonLeaderCards(c,SV.no);
  });
  arrived();
  box.querySelectorAll(".snq").forEach((b) => b.onclick = () => {
    SV.allNq = !0, seasonView(box);
  });
  box.querySelectorAll(".sqa").forEach((b) => b.onclick = () => {
    SV.allQ = !0, seasonView(box);
  });
}
