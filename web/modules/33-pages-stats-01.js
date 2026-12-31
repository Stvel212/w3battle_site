function descLine(c) {
  const d = G.codes[c] && G.codes[c].d;
  return d && d.split(`
`).map((x) => x.trim()).find((x) => x && !/:$/.test(x) && !/^\+?\d+ level of/i.test(x)) || "";
}
// Games of both sources side by side, whatever the rating switch shows below:
// W3Champions and our own Battle.net lobbies (bot and Custom), by UTC day.
// Without `sums` (sumActivity() in web/stats-numbers.js, of both sources), while they are on their way, it is the same block with a place for each number in it: put in only
// when they had come, it pushed the page 400-930 px down.
function activity(sums) {
  // The last 30 days, from the first day with a game when that is later.
  const now = Date.now(), src = ["ladder", "w3c"], first = sums && src.map((p) => sums[p].first).filter(Boolean).sort()[0],
    span = first ? Math.max(1, Math.min(30, Math.round((Date.parse(mskDay(now)) - Date.parse(first)) / DAY) + 1)) : sums ? 1 : 30,
    days = Array.from({ length: span }, (_, i) => mskDay(now - (span - 1 - i) * DAY)), of = (p, d) => sums && sums[p].days[d] || 0;
  const counts = (p) => sums ? [of(p, days[days.length - 1]), sums[p].d7, sums[p].d30, sums[p].players].map((n) => fmtInt(n)) : [888, 8888, 8888, 8888].map((n) => toCome(fmtInt(n))),
    row = (p) => `<tr><th><i class="actdot ${p}"></i>${t("pool." + p)}</th>${counts(p).map((n) => `<td class="n">${n}</td>`).join("")}</tr>`;
  return `<div class="sec-h"><h2>${t("stats.act.title")}</h2><span class="muted small">${t("stats.act.hint")}</span></div>
    <div class="panel tablewrap"><table class="rtable"><thead><tr><th></th><th class="n">${t("stats.act.today")}</th><th class="n">${t("stats.act.d7")}</th><th class="n">${t("stats.act.d30")}</th><th class="n">${t("stats.act.players")}</th></tr></thead>
      <tbody>${src.map(row).join("")}</tbody></table></div>
    <div class="panel${sums ? "" : " chartsoon"}">${pairChart(days.map((d) => [fmtDate(d + "T12:00:00Z", !1), of("ladder", d), of("w3c", d)]), t("stats.act.title"))}${sums ? "" : loadingBox()}</div>`;
}
// The same out of the games themselves.
const activityOf = (games, now = Date.now()) => Object.fromEntries(["ladder", "w3c"].map((p) => {
  const sums = sumActivity([countStats(games.filter((m) => matchPool(m) === p))], now);
  return [p, { ...sums, first: Object.keys(sums.days).sort()[0] || null }];
}));
// The numbers of all the games are counted by the server (src/statistics.js): of one patch, of "all", or of the newest one, and
// with them the activity and the patches there are. A page opened by its address is drawn twice, so an answer is kept a minute.
const STATS = new Map();
function statsCounted(version = "") {
  const path = `/v1/statistics?pool=${POOL.cur}${version ? "&version=" + encodeURIComponent(version) : ""}${isStaff() ? "&games=all" : ""}`, held = STATS.get(path);
  if (held && Date.now() - held.at < 60000) return held.asked;
  const asked = getJSON(path).then((r) => r.json());
  STATS.set(path, { at: Date.now(), asked }), asked.catch(() => STATS.delete(path));
  return asked;
}
pages.stats = async function() {
  // `first`: the server's answer for the newest patch. `games`: the history, read only for what the server does not count, a
  // period or a rating, for a while after the page's own correction (the server counts an older day again within half an hour or
  // so), and where no answer came.
  const here = pageHere();
  let first = null, games = null, vers = [], ready = !1, turn = 0, ref = 0;
  const history = async () => {
    if (games) return;
    const [all] = await Promise.all([loadMatches(!0), loadLadderPool()]);
    games = all.filter(inPool), ref = Date.now();
    return all;
  };
  app.innerHTML = `<div class="wrap"><main class="page">
    <header><h1>${t("stats.title")}</h1><p>${t("stats.sub")}</p></header>${snapNote()}
    <section id="sact">${activity()}</section>
    ${poolSwitch()}
    <div class="filters seg" id="sper"></div>
    <div id="sb">${loadingBox()}</div></main></div>`;
  // The filters stand there from the start and keep what is chosen in them; the versions come with the numbers.
  controls();
  try {
    first = MS.exact || Date.now() - (MS.correctedAt || 0) < 40 * 60000 ? null : await statsCounted().catch(() => null);
    const all = first ? null : await history();
    if (!here()) return;
    $("#sact").innerHTML = activity(first ? first.activity : activityOf(all));
  } catch {
    // Nothing came to fill the places kept: emptied, they close (integration.css).
    here() && ($("#sact").innerHTML = $("#sper").innerHTML = "", $("#sb").innerHTML = errorBox());
    return;
  }
  // The page is drawn twice as the site opens, and the first drawing may have failed and emptied the filters of the second.
  vers = first ? first.versions : games.map((m) => m.ver), SF.ver = first ? first.version : verLatest(vers), ready = !0, $("#sver") ? versions() : controls();
  function versions() {
    $("#sver").innerHTML = `<option value="">${t("matches.allVer")}</option>${verOptions(vers)}`, $("#sver").value = SF.ver, $("#sver").disabled = !1;
  }
  function controls() {
    $("#sper").innerHTML = ["all", "30", "7", "1"].map((p) => `<button type="button" data-p="${p}" aria-pressed="${SF.period === p}">${t("stats.period." + p)}</button>`).join("") + `<span class="sp"></span>${verSoon("sver")}<label class="small muted smmr">${t("stats.mmrFrom")} <input id="smmin" type="number" min="0" max="10000" step="50" inputmode="numeric" placeholder="—" value="${esc(SF.mmin)}"></label><label class="small muted smmr">${t("stats.mmrTo")} <input id="smmax" type="number" min="0" max="10000" step="50" inputmode="numeric" placeholder="—" value="${esc(SF.mmax)}"></label>`, ready && versions(), [["#smmin", "mmin"], ["#smmax", "mmax"]].forEach(([id, k]) => $(id).onchange = (e) => {
      const v = e.target.value.trim();
      SF[k] = /^\d{1,5}$/.test(v) ? String(Math.min(10000, +v)) : "", e.target.value = SF[k], body();
    }), $("#sper").querySelectorAll("[data-p]").forEach((b) => b.onclick = () => {
      SF.period = b.dataset.p, controls(), body();
    }), $("#sver").onchange = (e) => {
      SF.ver = e.target.value, body();
    };
  }
  // The numbers of what is chosen; null while they have to be asked for.
  const chosen = () => SF.period !== "all" || SF.mmin !== "" || SF.mmax !== "";
  function atHand() {
    if (games) return sumStats([countStats(games.filter((m) => (SF.period === "all" || ref - m.t < +SF.period * DAY) && verMatch(m.ver, SF.ver) && inMmrRange(m.mmr ?? lobbyMmr(m), SF.mmin, SF.mmax)))]);
    return !chosen() && SF.ver === first.version ? first.stats : null;
  }
  async function body() {
    if (!ready) return;
    const mine = ++turn, sb = $("#sb"), now = atHand();
    if (now) return draw(now);
    // The page keeps its height meanwhile, or what is under the numbers would come up and go down again.
    sb.style.minHeight = (sb.offsetHeight || 0) + "px", sb.innerHTML = loadingBox();
    let sums = null;
    try {
      const counted = chosen() ? null : await statsCounted(SF.ver || "all").catch(() => null);
      if (counted) sums = counted.stats;
      else await history(), sums = here() && mine === turn ? atHand() : null;
    } catch {
      here() && mine === turn && (sb.style.minHeight = "", sb.innerHTML = errorBox());
      return;
    }
    here() && mine === turn && draw(sums);
  }
  function draw(S) {
    const { R, total } = raceStats(null, S.races), [rer, rerWon] = S.rerolled, [nor, norWon] = S.kept, avg = S.dur[1] ? S.dur[0] / S.dur[1] : null, wrOf = (won, n) => n ? pct(won, n) : null, byDay = Object.entries(S.days).sort((a, b) => a[0] < b[0] ? -1 : 1),
      bk = Object.keys(S.buckets).map(Number).sort((a, b) => a - b), durItems = bk.length ? Array.from({ length: (bk[bk.length - 1] - bk[0]) / 5 + 1 }, (_, i) => [bk[0] + i * 5, S.buckets[bk[0] + i * 5] || 0]) : [], stc = Object.entries(S.status).sort((a, b) => b[1] - a[1]);
    $("#sb").style.minHeight = "";
    $("#sb").innerHTML = `<div class="stack" style="gap:30px">
      <div class="panel kv k5"><div><b>${fmtInt(S.games)}</b><span>${t("stats.k.matches")}</span></div><div><b>${fmtInt(S.reported)}</b><span>${t("stats.k.withStats")}</span></div>
        <div><b>${fmtInt(S.players)}</b><span>${t("stats.k.players")}</span></div><div><b>${fmtMin(avg)}</b><span>${t("stats.k.avg")}</span></div>
        <div><b>${rer + nor ? fmtPct(pct(rer, rer + nor)) : "—"}</b><span>${t("stats.k.rerolls")}</span></div></div>
      ${SF.mmin || SF.mmax ? `<p class="muted small">${t("stats.mmrNote")}</p>` : ""}${S.reported < 100 ? `<p class="note">${t("stats.fewNote", { n: S.reported })}</p>` : ""}
      <section><div class="sec-h"><h2>${t("stats.raceTable")}</h2><span class="muted small">${t("stats.raceHint")}</span></div><div class="panel tablewrap" id="rt"></div></section>
      <section><div class="sec-h"><h2>${t("stats.matrix")}</h2><span class="muted small">${t("stats.matrixHint")}</span></div><div class="panel" id="mx"></div></section>
      <section><div class="sec-h"><h2>${t("stats.items")}</h2>
        <span class="seg" id="itabs">${["bonus", "aura", "ult"].map((k) => `<button type="button" data-i="${k}" aria-pressed="${SF.items === k}">${t("stats.itab." + k)}</button>`).join("")}</span>
        <label class="small muted">${t("stats.minPicks")} <select id="imin">${[1, 2, 3, 5, 10].map((n) => `<option${SF.min === n ? " selected" : ""}>${n}</option>`).join("")}</select></label></div>
        <div class="panel tablewrap" id="it"></div></section>
      <div class="grid2">
        <section><div class="sec-h"><h2 class="h3">${t("stats.perDay")}</h2></div><div class="panel">${columnChart(byDay.map(([d, n]) => [fmtDate(d + "T12:00:00Z", !1), n]), t("stats.perDay"))}</div></section>
        <section><div class="sec-h"><h2 class="h3">${t("stats.hours")}</h2></div><div class="panel">${columnChart(S.hours.map((n, h) => [String(h), n]), t("stats.hours"))}</div><p class="muted small">${t("stats.hoursNote")}</p></section>
      </div>
      <div class="grid2">
        <section><div class="sec-h"><h2 class="h3">${t("stats.durHist")}</h2></div><div class="panel">${columnChart(durItems.map(([b, n]) => [String(b), n]), t("stats.durHist"))}</div><p class="muted small">${t("stats.durNote")}${S.short ? " " + t("stats.shortNote", { n: S.short }) : ""}</p></section>
        <section><div class="sec-h"><h2 class="h3">${t("stats.rerollT")}</h2></div><div class="panel kv k2">
          <div><b>${fmtPct(wrOf(rerWon, rer))}</b><span>${t("stats.rerollYes", { n: rer })}</span></div><div><b>${fmtPct(wrOf(norWon, nor))}</b><span>${t("stats.rerollNo", { n: nor })}</span></div></div>
          <div class="sec-h" style="margin-top:22px"><h2 class="h3">${t("stats.status")}</h2></div><div class="panel pad chips">${stc.map(([s, n]) => `<span>${statusPill(s)} <span class="num">${n}</span></span>`).join("")}</div></section>
      </div>
      <section><div class="sec-h"><h2>${t("stats.pairs")}</h2><span class="muted small">${t("stats.pairsHint")}</span>
        <label class="small muted">${t("stats.minPicks")} <select id="pmin">${[1, 2, 3, 5, 10, 20].map((n) => `<option${SF.pmin === n ? " selected" : ""}>${n}</option>`).join("")}</select></label></div>
        <div class="panel tablewrap" id="bp"></div></section>
    </div>`;
    function pairs() {
      const list = bonusPairStats(null, S.pairs).filter((x) => x.picks >= SF.pmin).sort((a, b) => SF.psort === "wr" ? b.ci[0] - a.ci[0] || b.picks - a.picks : SF.psort === "place" ? (a.place ?? 9) - (b.place ?? 9) : b.picks - a.picks), th = (k, label) => `<th class="n"><button class="sortb" data-psort="${k}" aria-pressed="${SF.psort === k}">${label}${SF.psort === k ? " ↓" : ""}</button></th>`, one = (c) => `<span class="who">${icon(c, 24)}<b>${esc(codeName(c))}</b></span>`;
      $("#bp").innerHTML = list.length ? `<table><thead><tr><th>${t("stats.pairCol")}</th>${th("picks", t("stats.col.picks"))}${th("wr", t("stats.col.wr"))}${th("place", t("stats.col.place"))}</tr></thead><tbody>
        ${list.slice(0, SF.allPairs ? 400 : 25).map((x) => `<tr><td>${one(x.a)} + ${one(x.b)}</td>
          <td class="n">${x.picks}</td><td class="n">${wrCell(x.wr, x.ci, x.picks)}</td><td class="n">${fmtNum1(x.place)}</td></tr>`).join("")}</tbody></table>${list.length > 25 && !SF.allPairs ? `<div class="pager"><button id="pall">${t("stats.showAll", { n: list.length })}</button></div>` : ""}` : `<div class="empty">${t("stats.noItems")}</div>`;
      const pa = $("#pall");
      pa && (pa.onclick = () => {
        SF.allPairs = !0, pairs();
      }), $("#bp").querySelectorAll("[data-psort]").forEach((b) => b.onclick = () => {
        SF.psort = b.dataset.psort, pairs();
      });
    }
    function races() {
      const rows = Object.entries(R).sort((a, b) => {
        const A = a[1], B = b[1];
        return SF.sort === "wr" ? (B.picks ? B.ci[0] : -1) - (A.picks ? A.ci[0] : -1) || B.picks - A.picks : SF.sort === "place" ? (A.place ?? 9) - (B.place ?? 9) : SF.sort === "alive" ? (B.alive || 0) - (A.alive || 0) : B.picks - A.picks;
      }), th = (k, label, cls = "") => `<th class="n ${cls}"><button class="sortb" data-sort="${k}" aria-pressed="${SF.sort === k}">${label}${SF.sort === k ? " ↓" : ""}</button></th>`;
      $("#rt").innerHTML = `<table class="rtable"><thead><tr><th>${t("stats.col.race")}</th>${th("picks", t("stats.col.picks"))}<th class="n hide-sm">${t("stats.col.share")}</th>
        ${th("wr", t("stats.col.wr"))}${th("place", t("stats.col.place"))}<th class="hide-sm">${t("stats.col.places")}</th>${th("alive", t("stats.col.alive"), "hide-sm")}</tr></thead><tbody>
        ${rows.map(([c, r]) => `<tr data-go="${href("race", c)}" tabindex="0"><td><span class="who">${icon(c, 24)}<b>${esc(codeName(c))}</b></span></td>
          <td class="n">${r.picks}</td><td class="n hide-sm">${fmtPct(pct(r.picks, total))}</td><td class="n">${wrCell(r.wr, r.ci, r.picks)}</td>
          <td class="n">${fmtNum1(r.place)}</td><td class="hide-sm">${placesBar(r.places)}</td><td class="n hide-sm num">${r.alive ? fmtDur(r.alive) : "—"}</td></tr>`).join("")}</tbody></table>`, $("#rt").querySelectorAll("[data-sort]").forEach((b) => b.onclick = (e) => {
        e.stopPropagation(), SF.sort = b.dataset.sort, races();
      });
    }
    function matrix() {
      const list = Object.entries(R).filter(([, r]) => r.picks > 0).sort((a, b) => b[1].picks - a[1].picks).map(([c]) => c);
      if (list.length < 2) {
        $("#mx").innerHTML = '<div class="empty">—</div>';
        return;
      }
      $("#mx").innerHTML = `<div class="mxwrap"><table class="mx"><thead><tr><th></th>${list.map((c) => `<th title="${esc(codeName(c))}">${icon(c, 24)}</th>`).join("")}</tr></thead><tbody>
        ${list.map((a) => `<tr><th title="${esc(codeName(a))}">${icon(a, 24)}</th>${list.map((b) => {
        if (a === b) return '<td class="self"></td>';
        const [n, w] = S.vs[a + "|" + b] || [0, 0];
        if (!n) return '<td class="none"></td>';
        const v = Math.round(w / n * 100);
        return `<td style="--v:${v};--a:${Math.min(1, 0.35 + n / 8)}" title="${esc(t("stats.mxCell", { a: codeName(a), b: codeName(b), w, n }))}">${v}</td>`;
      }).join("")}</tr>`).join("")}</tbody></table></div>
        <div class="mxlegend muted small"><span class="sw lo"></span>${t("stats.mxLo")}<span class="sw hi"></span>${t("stats.mxHi")}<span>${t("stats.mxN")}</span></div>`;
    }
    function items() {
      const list = itemStats(null, SF.items, S[SF.items]).filter((x) => x.picks >= SF.min).sort((a, b) => SF.isort === "wr" ? b.ci[0] - a.ci[0] || b.picks - a.picks : SF.isort === "place" ? a.place - b.place : b.picks - a.picks), th = (k, label) => `<th class="n"><button class="sortb" data-isort="${k}" aria-pressed="${SF.isort === k}">${label}${SF.isort === k ? " ↓" : ""}</button></th>`;
      $("#it").innerHTML = list.length ? `<table><thead><tr><th>${t("stats.itab." + SF.items)}</th>${th("picks", t("stats.col.picks"))}${th("wr", t("stats.col.wr"))}${th("place", t("stats.col.place"))}</tr></thead><tbody>
        ${list.slice(0, SF.allItems ? 400 : 25).map((x) => `<tr><td><span class="who">${icon(x.c, 24)}<b>${esc(codeName(x.c))}</b></span>${descLine(x.c) ? `<div class="muted small clamp">${esc(descLine(x.c))}</div>` : ""}</td>
          <td class="n">${x.picks}</td><td class="n">${wrCell(x.wr, x.ci, x.picks)}</td><td class="n">${fmtNum1(x.place)}</td></tr>`).join("")}</tbody></table>${list.length > 25 && !SF.allItems ? `<div class="pager"><button id="iall">${t("stats.showAll", { n: list.length })}</button></div>` : ""}` : `<div class="empty">${t("stats.noItems")}</div>`;
      const ia = $("#iall");
      ia && (ia.onclick = () => {
        SF.allItems = !0, items();
      }), $("#it").querySelectorAll("[data-isort]").forEach((b) => b.onclick = () => {
        SF.isort = b.dataset.isort, items();
      });
    }
    $("#itabs").querySelectorAll("[data-i]").forEach((b) => b.onclick = () => {
      SF.items = b.dataset.i, $("#itabs").querySelectorAll("[data-i]").forEach((x) => x.setAttribute("aria-pressed", x === b)), items();
    }), $("#imin").onchange = (e) => {
      SF.min = +e.target.value, items();
    }, $("#pmin").onchange = (e) => {
      SF.pmin = +e.target.value, pairs();
    }, races(), matrix(), items(), pairs();
  }
  body();
};
