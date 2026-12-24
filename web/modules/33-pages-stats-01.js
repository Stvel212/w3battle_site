function descLine(c) {
  const d = G.codes[c] && G.codes[c].d;
  return d && d.split(`
`).map((x) => x.trim()).find((x) => x && !/:$/.test(x) && !/^\+?\d+ level of/i.test(x)) || "";
}
// Games of both sources side by side, whatever the rating switch shows below:
// W3Champions and our own Battle.net lobbies (bot and Custom), by UTC day.
// Without `ms`, while the games are on their way, it is the same block with a place for each number in it: put in only
// when they had come, it pushed the page 415-706 px down.
function activity(ms) {
  // The last 30 days, from the first day with a game when that is later.
  const now = Date.now(), first = ms && ms.reduce((d, m) => m.start && mskDay(m.start) < d ? mskDay(m.start) : d, mskDay(now)),
    span = ms ? Math.min(30, Math.round((Date.parse(mskDay(now)) - Date.parse(first)) / DAY) + 1) : 30,
    days = Array.from({ length: span }, (_, i) => mskDay(now - (span - 1 - i) * DAY)), src = ["ladder", "w3c"];
  const per = Object.fromEntries(src.map((p) => [p, Object.fromEntries(days.map((d) => [d, 0]))]));
  ms && ms.forEach((m) => { const d = mskDay(m.start || ""), p = matchPool(m); d in per[p] && per[p][d]++; });
  const within = (p, n) => ms.filter((m) => matchPool(m) === p && now - m.t < n * DAY), counts = (p) => {
    if (!ms) return [888, 8888, 8888, 8888].map((n) => toCome(fmtInt(n)));
    const m30 = within(p, 30);
    return [per[p][days[days.length - 1]], within(p, 7).length, m30.length, new Set(m30.flatMap((m) => m.players.map((x) => x.tag))).size].map((n) => fmtInt(n));
  }, row = (p) => `<tr><th><i class="actdot ${p}"></i>${t("pool." + p)}</th>${counts(p).map((n) => `<td class="n">${n}</td>`).join("")}</tr>`;
  return `<div class="sec-h"><h2>${t("stats.act.title")}</h2><span class="muted small">${t("stats.act.hint")}</span></div>
    <div class="panel tablewrap"><table class="rtable"><thead><tr><th></th><th class="n">${t("stats.act.today")}</th><th class="n">${t("stats.act.d7")}</th><th class="n">${t("stats.act.d30")}</th><th class="n">${t("stats.act.players")}</th></tr></thead>
      <tbody>${src.map(row).join("")}</tbody></table></div>
    <div class="panel${ms ? "" : " chartsoon"}">${pairChart(days.map((d) => [fmtDate(d + "T12:00:00Z", !1), per.ladder[d], per.w3c[d]]), t("stats.act.title"))}${ms ? "" : loadingBox()}</div>`;
}
pages.stats = async function() {
  let all = null, lb, vers = [];
  app.innerHTML = `<div class="wrap"><main class="page">
    <header><h1>${t("stats.title")}</h1><p>${t("stats.sub")}</p></header>${snapNote()}
    <section id="sact">${activity()}</section>
    ${poolSwitch()}
    <div class="filters seg" id="sper"></div>
    <div id="sb">${loadingBox()}</div></main></div>`;
  // The filters stand there from the start and keep what is chosen in them; the versions come with the games.
  controls();
  try {
    [all, lb] = await Promise.all([loadMatches(!0), loadLadderPool()]), $("#sact").innerHTML = activity(all), all = all.filter(inPool);
  } catch {
    // Nothing came to fill the places kept: emptied, they close (integration.css).
    all = null, $("#sact").innerHTML = $("#sper").innerHTML = "", $("#sb").innerHTML = errorBox();
    return;
  }
  const ref = Date.now();
  // The page is drawn twice as the site opens, and the first drawing may have failed and emptied the filters of the second.
  vers = all.map((m) => m.ver), SF.ver = verLatest(vers), $("#sver") ? versions() : controls();
  function versions() {
    $("#sver").innerHTML = `<option value="">${t("matches.allVer")}</option>${verOptions(vers)}`, $("#sver").value = SF.ver, $("#sver").disabled = !1;
  }
  function controls() {
    $("#sper").innerHTML = ["all", "30", "7", "1"].map((p) => `<button type="button" data-p="${p}" aria-pressed="${SF.period === p}">${t("stats.period." + p)}</button>`).join("") + `<span class="sp"></span>${verSoon("sver")}<label class="small muted smmr">${t("stats.mmrFrom")} <input id="smmin" type="number" min="0" max="10000" step="50" inputmode="numeric" placeholder="—" value="${esc(SF.mmin)}"></label><label class="small muted smmr">${t("stats.mmrTo")} <input id="smmax" type="number" min="0" max="10000" step="50" inputmode="numeric" placeholder="—" value="${esc(SF.mmax)}"></label>`, all && versions(), [["#smmin", "mmin"], ["#smmax", "mmax"]].forEach(([id, k]) => $(id).onchange = (e) => {
      const v = e.target.value.trim();
      SF[k] = /^\d{1,5}$/.test(v) ? String(Math.min(10000, +v)) : "", e.target.value = SF[k], body();
    }), $("#sper").querySelectorAll("[data-p]").forEach((b) => b.onclick = () => {
      SF.period = b.dataset.p, controls(), body();
    }), $("#sver").onchange = (e) => {
      SF.ver = e.target.value, body();
    };
  }
  function body() {
    if (!all) return;
    const ms = all.filter((m) => (SF.period === "all" || ref - m.t < +SF.period * DAY) && verMatch(m.ver, SF.ver) && inMmrRange(m.mmr ?? lobbyMmr(m), SF.mmin, SF.mmax)), withS = ms.filter((m) => m.hasStats), durs = withS.map((m) => m.dur).filter(Boolean), avg = durs.length ? durs.reduce((a, b) => a + b, 0) / durs.length : null, players = new Set(ms.flatMap((m) => m.players.map((p) => p.tag))).size, { R, total } = raceStats(ms), sp = withS.flatMap((m) => m.players.filter((p) => p.race)), rer = sp.filter((p) => p.rerolls > 0), nor = sp.filter((p) => !p.rerolls), wrOf = (arr) => arr.length ? pct(arr.filter((p) => p.place === 1).length, arr.length) : null, byDay = counter(ms.map((m) => mskDay(m.start || ""))).sort((a, b) => a[0] < b[0] ? -1 : 1), hours = Array(24).fill(0);
    ms.forEach((m) => {
      isNaN(m.t) || hours[mskShift(m.t).getUTCHours()]++;
    });
    const buckets = {};
    durs.forEach((d) => {
      const b = Math.min(90, Math.floor(d / 3e5) * 5);
      buckets[b] = (buckets[b] || 0) + 1;
    });
    const bk = Object.keys(buckets).map(Number).sort((a, b) => a - b), durItems = bk.length ? Array.from({ length: (bk[bk.length - 1] - bk[0]) / 5 + 1 }, (_, i) => [bk[0] + i * 5, buckets[bk[0] + i * 5] || 0]) : [], stc = counter(ms.map((m) => m.status)), short = withS.filter((m) => m.dur && m.dur < 5 * 6e4).length;
    $("#sb").innerHTML = `<div class="stack" style="gap:30px">
      <div class="panel kv k5"><div><b>${fmtInt(ms.length)}</b><span>${t("stats.k.matches")}</span></div><div><b>${fmtInt(withS.length)}</b><span>${t("stats.k.withStats")}</span></div>
        <div><b>${fmtInt(players)}</b><span>${t("stats.k.players")}</span></div><div><b>${fmtMin(avg)}</b><span>${t("stats.k.avg")}</span></div>
        <div><b>${sp.length ? fmtPct(pct(rer.length, sp.length)) : "—"}</b><span>${t("stats.k.rerolls")}</span></div></div>
      ${SF.mmin || SF.mmax ? `<p class="muted small">${t("stats.mmrNote")}</p>` : ""}${withS.length < 100 ? `<p class="note">${t("stats.fewNote", { n: withS.length })}</p>` : ""}
      <section><div class="sec-h"><h2>${t("stats.raceTable")}</h2><span class="muted small">${t("stats.raceHint")}</span></div><div class="panel tablewrap" id="rt"></div></section>
      <section><div class="sec-h"><h2>${t("stats.matrix")}</h2><span class="muted small">${t("stats.matrixHint")}</span></div><div class="panel" id="mx"></div></section>
      <section><div class="sec-h"><h2>${t("stats.items")}</h2>
        <span class="seg" id="itabs">${["bonus", "aura", "ult"].map((k) => `<button type="button" data-i="${k}" aria-pressed="${SF.items === k}">${t("stats.itab." + k)}</button>`).join("")}</span>
        <label class="small muted">${t("stats.minPicks")} <select id="imin">${[1, 2, 3, 5, 10].map((n) => `<option${SF.min === n ? " selected" : ""}>${n}</option>`).join("")}</select></label></div>
        <div class="panel tablewrap" id="it"></div></section>
      <div class="grid2">
        <section><div class="sec-h"><h2 class="h3">${t("stats.perDay")}</h2></div><div class="panel">${columnChart(byDay.map(([d, n]) => [fmtDate(d + "T12:00:00Z", !1), n]), t("stats.perDay"))}</div></section>
        <section><div class="sec-h"><h2 class="h3">${t("stats.hours")}</h2></div><div class="panel">${columnChart(hours.map((n, h) => [String(h), n]), t("stats.hours"))}</div><p class="muted small">${t("stats.hoursNote")}</p></section>
      </div>
      <div class="grid2">
        <section><div class="sec-h"><h2 class="h3">${t("stats.durHist")}</h2></div><div class="panel">${columnChart(durItems.map(([b, n]) => [String(b), n]), t("stats.durHist"))}</div><p class="muted small">${t("stats.durNote")}${short ? " " + t("stats.shortNote", { n: short }) : ""}</p></section>
        <section><div class="sec-h"><h2 class="h3">${t("stats.rerollT")}</h2></div><div class="panel kv k2">
          <div><b>${fmtPct(wrOf(rer))}</b><span>${t("stats.rerollYes", { n: rer.length })}</span></div><div><b>${fmtPct(wrOf(nor))}</b><span>${t("stats.rerollNo", { n: nor.length })}</span></div></div>
          <div class="sec-h" style="margin-top:22px"><h2 class="h3">${t("stats.status")}</h2></div><div class="panel pad chips">${stc.map(([s, n]) => `<span>${statusPill(s)} <span class="num">${n}</span></span>`).join("")}</div></section>
      </div>
      <section><div class="sec-h"><h2>${t("stats.pairs")}</h2><span class="muted small">${t("stats.pairsHint")}</span>
        <label class="small muted">${t("stats.minPicks")} <select id="pmin">${[1, 2, 3, 5, 10, 20].map((n) => `<option${SF.pmin === n ? " selected" : ""}>${n}</option>`).join("")}</select></label></div>
        <div class="panel tablewrap" id="bp"></div></section>
    </div>`;
    function pairs() {
      const list = bonusPairStats(ms).filter((x) => x.picks >= SF.pmin).sort((a, b) => SF.psort === "wr" ? b.ci[0] - a.ci[0] || b.picks - a.picks : SF.psort === "place" ? (a.place ?? 9) - (b.place ?? 9) : b.picks - a.picks), th = (k, label) => `<th class="n"><button class="sortb" data-psort="${k}" aria-pressed="${SF.psort === k}">${label}${SF.psort === k ? " ↓" : ""}</button></th>`, one = (c) => `<span class="who">${icon(c, 24)}<b>${esc(codeName(c))}</b></span>`;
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
      const { W, N } = matchupStats(ms), list = Object.entries(R).filter(([, r]) => r.picks > 0).sort((a, b) => b[1].picks - a[1].picks).map(([c]) => c);
      if (list.length < 2) {
        $("#mx").innerHTML = '<div class="empty">—</div>';
        return;
      }
      $("#mx").innerHTML = `<div class="mxwrap"><table class="mx"><thead><tr><th></th>${list.map((c) => `<th title="${esc(codeName(c))}">${icon(c, 24)}</th>`).join("")}</tr></thead><tbody>
        ${list.map((a) => `<tr><th title="${esc(codeName(a))}">${icon(a, 24)}</th>${list.map((b) => {
        if (a === b) return '<td class="self"></td>';
        const n = N[a + "|" + b] || 0, w = W[a + "|" + b] || 0;
        if (!n) return '<td class="none"></td>';
        const v = Math.round(w / n * 100);
        return `<td style="--v:${v};--a:${Math.min(1, 0.35 + n / 8)}" title="${esc(t("stats.mxCell", { a: codeName(a), b: codeName(b), w, n }))}">${v}</td>`;
      }).join("")}</tr>`).join("")}</tbody></table></div>
        <div class="mxlegend muted small"><span class="sw lo"></span>${t("stats.mxLo")}<span class="sw hi"></span>${t("stats.mxHi")}<span>${t("stats.mxN")}</span></div>`;
    }
    function items() {
      const list = itemStats(ms, SF.items).filter((x) => x.picks >= SF.min).sort((a, b) => SF.isort === "wr" ? b.ci[0] - a.ci[0] || b.picks - a.picks : SF.isort === "place" ? a.place - b.place : b.picks - a.picks), th = (k, label) => `<th class="n"><button class="sortb" data-isort="${k}" aria-pressed="${SF.isort === k}">${label}${SF.isort === k ? " ↓" : ""}</button></th>`;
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
