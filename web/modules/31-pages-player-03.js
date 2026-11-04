// Every match is one block: its number, date, rating change and length in a header line, then the players in a single row.
function histTable(list, tag) {
  return `<div class="panel tablewrap"><table class="htable hbig"><tbody>
    ${list.map((m) => {
    const meP = m.players.find((x) => sameTag(x.tag, tag)), mmr = lobbyMmr(m);
    const elo = isW3c(m) ? (meP && meP.w3c ? deltaBadge(meP.w3c) : `<span class="muted small">—</span>`) : m.status === "validated" && meP ? `<span class="dm-slot" data-s="${meP.slot}">…</span>` : `<span class="muted small">${m.status === "pending" ? "⏳" : "—"}</span>`;
    return `<tr data-go="${href("match", m.id)}" tabindex="0" data-mid="${esc(m.id)}"><td>
      <div class="hmhead"><span class="hmk"><i>${t("matches.colNum")}</i><b class="num">${esc(gameNo(m))}</b>${m.status !== "validated" ? `<span class="stmini ${m.status}">${esc(t("status." + m.status))}</span>` : ""}</span>
        <span class="hmk"><i>${t("matches.colDate")}</i><b class="num">${fmtDateNum(m.start)}</b></span>
        <span class="hmk"><i>ELO</i>${elo}</span>
        <span class="hmk"><i>${t("player.time")}</i><b class="num">${fmtDur(m.dur, m.durApprox)}</b>${mmr ? `<b class="lobby small">MMR ${mmr}</b>` : ""}</span>
        <span class="hmrp">${replayBtn(m)}</span></div>
      <div class="hgrid hrow${m.hasStats ? "" : " slim"}">${m.players.slice().sort((x, y) => x.slot - y.slot).map((x) => histCell(m, x, tag, !1, !0)).join("")}</div>${m.hasStats ? "" : `<div class="nostat muted small">${t("matches.noStatsLong")}</div>`}</td></tr>`;
  }).join("")}</tbody></table></div>`;
}
pages.player = async function(tag) {
  app.innerHTML = `<div class="wrap"><main class="page">${loadingBox()}</main></div>`;
  let p, ms;
  try {
    [p, ms] = await Promise.all([loadPlayer(tag), loadMatches(!0)]), await loadLadder().catch(() => null);
    // W3Champions games show their lobby MMR from the W3Champions table.
    ms.some((m) => matchPool(m) === "w3c" && m.players.some((x) => sameTag(x.tag, tag))) && await loadLadderPool("w3c").catch(() => null);
  } catch {
    app.innerHTML = `<div class="wrap"><main class="page">${errorBox()}</main></div>`;
    return;
  }
  const all = playerAgg(tag, ms);
  if (!p && !all.mine.length && !(AUTH.user && sameTag(AUTH.user.battletag,tag))) {
    app.innerHTML = `<div class="wrap"><main class="page"><a href="/ladder" class="back">${t("player.back")}</a><div class="panel empty">${t("player.notFound")}</div></main></div>`;
    return;
  }
  const realTag = p ? p.tag : (all.realTag || tag);
  p && !p.region && all.rows.length && (p.region = all.rows[0].p.region);
  const isMe = me() && sameTag(me(), realTag);
  PF.tag !== realTag && (PF.tag = realTag, PF.page = 1, PF.q = "", PF.tab = "history", PF.ratingPool = void 0);
  // The W3Champions rating is a separate record: its own block, never mixed into the main one.
  const w3 = p && p.w3c;
  const statRow = (ic, label, val, id) => `<div class="srow"><span class="si" aria-hidden="true">${ic}</span><span>${label}</span><b class="num"${id ? ` id="${id}"` : ""}>${val}</b></div>`;
  // The page shows one record at a time, W3Battle's or W3Champions', as chosen in the header.
  function draw() {
  // The record with games is shown; with games on both, the one with more, and the header offers the other.
  const games1 = (k) => all.mine.filter((m) => matchPool(m) === k).length, nB = games1("ladder"), nC = games1("w3c"), none = !nB && !nC, both = nB > 0 && nC > 0;
  const pool = !nC ? "ladder" : !nB ? "w3c" : PF.ratingPool || (nC > nB ? "w3c" : "ladder"), isW3 = pool === "w3c", rec = isW3 ? w3 : p, platform = isW3 ? "W3Champions" : "W3Battle";
  const a = playerAgg(tag, ms.filter((m) => matchPool(m) === pool)), cnt = (r) => a.rows.filter((x) => x.p.result === r).length;
  const games = a.rows.filter(({ p }) => ["WIN", "LOSS"].includes(p.result)).slice(0, 10), wins = games.filter(({ p }) => p.result === "WIN").length;
  const recent = `<div class="psec"><span class="lbl">${t("player.form")}</span>${games.length
    ? formStrip(games.reverse()) + `<span class="formbar"><i style="width:${pct(wins, games.length)}%"></i></span>`
    : `<small class="muted">${lang === "ru" ? "Нет завершённых игр" : "No completed games"}</small>`}</div>`;
  const [kw, kl, kwr, kg] = rec ? [rec.wins, rec.losses, fmtPct(rec.wr), rec.games] : isW3 ? ["—", "—", "—", "—"]
    : [cnt("WIN"), cnt("LOSS"), a.form.length ? fmtPct(pct(cnt("WIN"), a.rows.filter((x) => x.p.result).length)) : "—", a.mine.length];
  const nw = Number(kw) || 0, nl = Number(kl) || 0;
  app.innerHTML = `<div class="wrap"><main class="page">
    ${isMe ? `<header class="personal-profile-heading"><span class="eyebrow">${lang === "ru" ? "ЛИЧНЫЙ КАБИНЕТ" : "MY ACCOUNT"}</span><h1>${lang === "ru" ? "Мой профиль" : "My profile"}</h1><p>${lang === "ru" ? "Ваша история матчей, статистика и прогресс на арене." : "Your matches, statistics and arena progress."}</p></header>` : `<a href="/ladder" class="back">${t("player.back")}</a>`}
    <div class="profile" data-league="${mmrLeague(rec) !== "unranked" ? mmrLeague(rec) : "unranked"}">
      <aside class="panel pside">
        <div class="pname"><div><h1>${playerLabel(realTag, p && p.cc)} ${regBadge(realTag)} </h1><span class="muted small">${tagNum(realTag)}${p ? " · " + esc(t("regions." + regionKey(p.region))) : ""}</span></div></div>
        <div class="pident">${avatar(realTag, a.raceList)}<div class="prate">${leagueBadge(rec)}<div><small>${platform}</small><b class="num" id="pmmr">${rec ? rec.mmr : isW3 ? "—" : "…"}</b><small>MMR</small><span class="prank">${t("player.rank")} <b>${rec && rec.rank ? "#" + rec.rank : "—"}</b></span></div></div></div>
        <a class="tlplink" href="/tiers/by/${encodeURIComponent(realTag)}">${t("tl.playerLink")} ›</a>
        <section class="profile-rating-switch">
        <div class="pstat">
          <div class="pst-top"><span class="pst-games"><b class="num">${kg}</b> ${t("ladder.games")}</span><span class="pst-wr num">${kwr}</span></div>
          <div class="pst-bar" role="img" aria-label="${kw} / ${kl}"><i class="w" style="width:${nw + nl ? pct(nw, nw + nl) : 0}%"></i><i class="l" style="width:${nw + nl ? pct(nl, nw + nl) : 0}%"></i></div>
          <div class="pst-wl"><span class="w">▲ <b class="num">${kw}</b> ${t("ladder.wins")}</span><span class="l"><b class="num">${kl}</b> ${t("ladder.losses")} ▼</span></div>
        </div>${rec && rec.prov ? `<span class="pill wait">${t("ladder.prov")}</span>` : ""}
        ${isW3 && !rec ? `<small class="muted">${lang === "ru" ? "Нет рейтинговых данных W3Champions" : "No W3Champions rating data"}</small>` : ""}</section>
        ${REG_OK ? `<div class="regline ${isReg(realTag) ? "yes" : "no"}">${isReg(realTag) ? `${VB_OK}<span><b>${t("reg.yes")}</b>${regSince(realTag) ? `<small>${t("reg.since", { d: regSince(realTag) })}</small>` : ""}</span>` : `${VB_NO}<span><b>${t("reg.noShort")}</b><small>${t("reg.no")}</small></span>`}</div>` : ""}
        ${isMe ? `<button class="btn ghost2 wide" id="plogout" type="button">${t("cab.logout")}</button>` : ""}
      </aside>
      <section class="pmain">
        ${none ? `<div class="panel empty">${lang === "ru" ? "Нет игр" : "No games"}</div>` : `${profileCareerShowcase(a, pool, both)}
        ${isMe && p && !isW3 ? progressBlock(p, LB || [], a) : ""}
        <div class="ptabs" role="tablist">${["history", "stats", "rivals", "info"].map((k) => `<button type="button" role="tab" data-tab="${k}" aria-selected="${PF.tab === k}">${t("player.tabs." + k)}</button>`).join("")}</div>
        <div id="ptab"></div>`}
      </section>
    </div>
  </main></div>`;
  const hist = ratingHistory(realTag, ms.filter((m) => matchPool(m) === pool));
  hist.then((h) => {
    if (!h.length) {
      ["#pprev", "#ppeak", "#pmmr"].forEach((sel) => {
        const el = $(sel);
        el && el.textContent === "…" && (el.textContent = "—");
      });
      return;
    }
    const last = h[h.length - 1];
    !rec && $("#pmmr") && ($("#pmmr").textContent = Math.round(last.after)), $("#pprev") && ($("#pprev").innerHTML = `${Math.round(last.before)} ${deltaBadge([last.before, last.change])}`), $("#ppeak") && ($("#ppeak").textContent = Math.round(Math.max(...h.map((x) => x.after))));
  }).catch(() => {
  });
  function historyTab() {
    const box = $("#ptab"), s = PF.q.trim().toLowerCase(), ref = gameRefOf(s), rows = a.mine.filter((m) => !s || isGame(m, ref) || m.players.some((x) => !sameTag(x.tag, realTag) && x.tag.toLowerCase().includes(s)) || m.races.some((r) => codeName(r).toLowerCase().includes(s))), n = Math.max(1, Math.ceil(rows.length / PF.per));
    PF.page > n && (PF.page = n);
    const pageRows = rows.slice((PF.page - 1) * PF.per, PF.page * PF.per);
    box.innerHTML = `<div class="filters">
        <label class="sr" for="phq">${t("player.searchHist")}</label><input id="phq" type="search" placeholder="${t("player.searchHist")}" value="${esc(PF.q)}" autocomplete="off" spellcheck="false">
        <label class="small muted">${t("matches.per")} <select id="pper">${[10, 25, 50, 100].map((v) => `<option${PF.per === v ? " selected" : ""}>${v}</option>`).join("")}</select></label>
      </div>
      ${rows.length ? histTable(pageRows, realTag) : `<div class="panel empty">${t("matches.none")}</div>`}
      <nav class="pager pages" id="php"></nav>`;
    const pg = $("#php");
    if (n > 1) {
      const P = PF.page, set = [...new Set([1, n, P - 1, P, P + 1].filter((x) => x >= 1 && x <= n))].sort((x, y) => x - y);
      let out = `<button data-pg="${P - 1}" ${P <= 1 ? "disabled" : ""}>‹</button>`, prev = 0;
      set.forEach((x) => {
        x - prev > 1 && (out += '<span class="muted">…</span>'), out += `<button data-pg="${x}"${x === P ? ' class="on" aria-current="page"' : ""}>${x}</button>`, prev = x;
      }), pg.innerHTML = out + `<button data-pg="${P + 1}" ${P >= n ? "disabled" : ""}>›</button>`, pg.querySelectorAll("[data-pg]").forEach((b) => b.onclick = () => {
        PF.page = +b.dataset.pg, historyTab();
      });
    }
    const q = $("#phq");
    q.oninput = () => {
      PF.q = q.value, PF.page = 1;
      const pos = q.selectionStart;
      historyTab();
      const q2 = $("#phq");
      q2.focus(), q2.setSelectionRange(pos, pos);
    }, $("#pper").onchange = (e) => {
      PF.per = +e.target.value, store.set("pper", PF.per), PF.page = 1, historyTab();
    };
  }
  function statsTab() {
    $("#ptab").innerHTML = `<div class="stack" style="gap:24px">
      <section><div class="sec-h"><h2 class="h3">${t("player.mmrChart")}</h2><span class="muted small" id="pmx"></span></div><div class="panel" id="pmc">${loadingBox()}</div></section>
      <div class="grid2">
        <section><div class="sec-h"><h2 class="h3">${t("player.places")}</h2></div><div class="panel">${placeDist(a.places)}</div></section>
        <section><div class="sec-h"><h2 class="h3">${t("player.bonuses")}</h2></div><div class="panel">${a.bonusList.length ? bars(a.bonusList.slice(0, 6).map((x) => [x.c, x.n]), a.bonusList[0].n, (v) => t("player.played", { n: v })) : '<div class="empty">—</div>'}</div></section>
      </div>
      <section><div class="sec-h"><h2 class="h3">${t("player.races")}</h2></div><div class="panel tablewrap">${raceTable(a.raceList)}</div></section>
    </div>`, hist.then((h) => {
      const box = $("#pmc");
      if (box && (box.innerHTML = mmrChart(h), h.length)) {
        const wk = h.filter((x) => nowRef() - x.m.t < 7 * DAY).reduce((s, x) => s + x.change, 0);
        $("#pmx").innerHTML = `${t("player.week")} <span class="dm ${wk > 0 ? "up" : wk < 0 ? "down" : ""}" title="${fmtDelta(wk)}">${fmtDeltaWhole(wk)}</span>`;
      }
    });
  }
  function rivalsTab() {
    $("#ptab").innerHTML = `<div class="panel tablewrap">${rivalTable(a.rivals.slice(0, 40))}</div><p class="muted small">${t("player.scoreHint")}</p>`;
  }
  function infoTab() {
    const times = a.mine.map((m) => m.t).filter(Boolean), first = times.length ? Math.min(...times) : null, last = times.length ? Math.max(...times) : null, played = a.rows.reduce((s, x) => s + (x.p.alive || x.m.dur || 0), 0), aur = counter(a.placed.map((x) => x.p.aura)).slice(0, 1)[0], ult = counter(a.placed.map((x) => x.p.ult)).slice(0, 1)[0], rer = a.placed.filter((x) => x.p.rerolls > 0).length, days = new Set(a.mine.map((m) => (m.start || "").slice(0, 10))).size, kv = (k, v) => `<div class="srow"><span>${k}</span><b>${v}</b></div>`;
    $("#ptab").innerHTML = `<div class="panel slist info">
      ${kv("BattleTag", playerLabel(realTag, p && p.cc) + tagNum(realTag))}
      ${kv(t("ladder.region"), p ? esc(t("regions." + regionKey(p.region))) : "—")}
      ${kv(t("player.country"), p && p.cc ? `${flagImg(p.cc)} <span class="small muted">${esc(t("player.countryNote"))}</span>` : "—")}
      ${kv(t("player.first"), first ? fmtDate(new Date(first).toISOString()) : "—")}
      ${kv(t("player.last"), last ? fmtDate(new Date(last).toISOString()) : "—")}
      ${kv(t("player.daysActive"), days)}
      ${kv(t("player.timePlayed"), played ? fmtMin(played) : "—")}
      ${kv(t("player.avgAlive"), a.avgAlive ? fmtDur(a.avgAlive) : "—")}
      ${kv(t("player.avgPlace"), fmtNum1(a.avgPlace))}
      ${kv(t("player.favAura"), aur ? `<span class="who">${icon(aur[0], 24)}${esc(codeName(aur[0]))}</span>` : "—")}
      ${kv(t("player.favUlt"), ult ? `<span class="who">${icon(ult[0], 24)}${esc(codeName(ult[0]))}</span>` : "—")}
      ${kv(t("player.rerolled"), a.placed.length ? `${rer} / ${a.placed.length}` : "—")}
    </div>`;
  }
  const tabs = { history: historyTab, stats: statsTab, rivals: rivalsTab, info: infoTab };
  app.querySelectorAll("[data-tab]").forEach((b) => b.onclick = () => {
    PF.tab = b.dataset.tab, app.querySelectorAll("[data-tab]").forEach((x) => x.setAttribute("aria-selected", x === b)), tabs[PF.tab]();
  }), none || tabs[PF.tab]();
  app.querySelectorAll("[data-profile-pool]").forEach((b) => b.onclick = () => {
    b.dataset.profilePool !== pool && (PF.ratingPool = b.dataset.profilePool, PF.page = 1, draw());
  });
  none || mountFavoriteRotation();
  mountAccountProfile(realTag, !!isMe);
  const lo = $("#plogout");
  lo && (lo.onclick = logout);
  }
  draw();
};
