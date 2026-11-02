function histTable(list, tag) {
  return `<div class="panel tablewrap"><table class="htable"><thead><tr><th>${t("matches.colNum")}</th><th class="hide-sm">${t("matches.colDate")}</th><th>${t("matches.colPlayers")}</th><th class="n">ELO</th><th class="n">${t("player.time")}</th><th class="rpcol"><span class="sr">${t("replay.col")}</span></th></tr></thead><tbody>
    ${list.map((m) => {
    const meP = m.players.find((x) => sameTag(x.tag, tag)), mmr = lobbyMmr(m);
    return `<tr data-go="${href("match", m.id)}" tabindex="0" data-mid="${esc(m.id)}">
      <td class="num">${esc(gameNo(m))}<div class="muted small show-sm">${fmtDateNum(m.start)}</div>${m.status !== "validated" ? `<div class="stmini ${m.status}">${esc(t("status." + m.status))}</div>` : ""}</td><td class="num nowrap hide-sm">${fmtDateNum(m.start)}</td>
      <td><div class="hgrid${m.hasStats ? "" : " slim"}">${m.players.slice().sort((x, y) => x.slot - y.slot).map((x) => histCell(m, x, tag)).join("")}</div>${m.hasStats ? "" : `<div class="nostat muted small">${t("matches.noStatsLong")}</div>`}</td>
      <td class="n elo">${isW3c(m) ? (meP && meP.w3c ? deltaBadge(meP.w3c) : `<span class="muted small">—</span>`) : m.status === "validated" && meP ? `<span class="dm-slot" data-s="${meP.slot}">…</span>` : `<span class="muted small">${m.status === "pending" ? "⏳" : "—"}</span>`}</td>
      <td class="n"><div class="tcell"><span class="num">${fmtDur(m.dur, m.durApprox)}</span>${mmr ? `<b class="lobby small">MMR ${mmr}</b>` : ""}</div></td>
      <td class="rpcol">${replayBtn(m)}</td></tr>`;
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
  const a = playerAgg(tag, ms);
  if (!p && !a.mine.length && !(AUTH.user && sameTag(AUTH.user.battletag,tag))) {
    app.innerHTML = `<div class="wrap"><main class="page"><a href="/ladder" class="back">${t("player.back")}</a><div class="panel empty">${t("player.notFound")}</div></main></div>`;
    return;
  }
  const realTag = p ? p.tag : (a.realTag || tag);
  p && !p.region && a.rows.length && (p.region = a.rows[0].p.region);
  const isMe = me() && sameTag(me(), realTag);
  PF.tag !== realTag && (PF.tag = realTag, PF.page = 1, PF.q = "", PF.tab = "history");
  // The W3Champions rating is a separate record: its own block, never mixed into the main one.
  const w3 = p && p.w3c;
  const recentPanels = ['ladder','w3c'].map(pool => {
    const games = a.rows.filter(({m,p}) => matchPool(m) === pool && ['WIN','LOSS'].includes(p.result)).slice(0,10);
    const wins = games.filter(({p}) => p.result === 'WIN').length;
    const content = games.length
      ? formStrip(games.reverse()) + '<span class="formbar"><i style="width:'+pct(wins,games.length)+'%"></i></span>'
      : '<small class="muted">'+(lang==='ru'?'Нет завершённых игр':'No completed games')+'</small>';
    return '<div id="profile-form-'+pool+'" class="psec"'+(pool==='w3c'?' hidden':'')+'><span class="lbl">'+t('player.form')+'</span>'+content+'</div>';
  }).join('');

  const statRow = (ic, label, val, id) => `<div class="srow"><span class="si" aria-hidden="true">${ic}</span><span>${label}</span><b class="num"${id ? ` id="${id}"` : ""}>${val}</b></div>`;
  app.innerHTML = `<div class="wrap"><main class="page">
    ${isMe ? `<header class="personal-profile-heading"><span class="eyebrow">${lang === "ru" ? "ЛИЧНЫЙ КАБИНЕТ" : "MY ACCOUNT"}</span><h1>${lang === "ru" ? "Мой профиль" : "My profile"}</h1><p>${lang === "ru" ? "Ваша история матчей, статистика и прогресс на арене." : "Your matches, statistics and arena progress."}</p></header>` : `<a href="/ladder" class="back">${t("player.back")}</a>`}
    <div class="profile" data-league="${mmrLeague(p) !== 'unranked' ? mmrLeague(p) : mmrLeague(w3)}">
      <aside class="panel pside">
        <div class="pname">${rankBadge(p && p.rank)}<div><h1>${playerLabel(realTag, p && p.cc)} ${regBadge(realTag)} </h1><span class="muted small">${tagNum(realTag)}${p ? " · " + esc(t("regions." + regionKey(p.region))) : ""}</span></div></div>
        ${avatar(realTag, a.raceList)}
        ${profileLeagueCard(p, "W3Battle")}
        ${p && p.w3c ? profileLeagueCard(p.w3c, "W3Champions") : ""}
        <a class="tlplink" href="/tiers/by/${encodeURIComponent(realTag)}">${t("tl.playerLink")} ›</a>
        <section class="profile-rating-switch"><div class="profile-rating-tabs" role="tablist" aria-label="${t("player.form")} / MMR"><button type="button" role="tab" data-profile-pool="ladder" aria-selected="true" aria-controls="profile-form-ladder profile-mmr-ladder">W3Battle</button><button type="button" role="tab" data-profile-pool="w3c" aria-selected="false" aria-controls="profile-form-w3c profile-mmr-w3c">W3Champions</button></div>${recentPanels}
        <div id="profile-mmr-ladder" role="tabpanel">
        <div class="slist">
          ${statRow("⇅", "MMR", p ? p.mmr : "…", "pmmr")}
          ${statRow("↶", t("player.prevMmr"), "…", "pprev")}
          ${statRow("#", t("player.rank"), p ? "#" + p.rank : "—")}
          ${statRow("▲", t("ladder.wins"), p ? p.wins : a.rows.filter((x) => x.p.result === "WIN").length)}
          ${statRow("▼", t("ladder.losses"), p ? p.losses : a.rows.filter((x) => x.p.result === "LOSS").length)}
          ${statRow("%", t("ladder.wr"), p ? fmtPct(p.wr) : a.form.length ? fmtPct(pct(a.rows.filter((x) => x.p.result === "WIN").length, a.rows.filter((x) => x.p.result).length)) : "—")}
          ${statRow("Σ", t("ladder.games"), p ? p.games : a.mine.length)}
          ${statRow("★", t("player.peakMmr"), "…", "ppeak")}
        </div>
        </div><div id="profile-mmr-w3c" role="tabpanel" hidden>
        ${w3 ? `<div class="psec pw3c"><span class="lbl">${t("pool.w3c")}</span><div class="slist">
          ${statRow("⇅", "MMR", w3.mmr)}
          ${statRow("↶", t("player.prevMmr"), "…", "pw3prev")}
          ${statRow("#", t("player.rank"), w3.rank ? "#" + w3.rank : "—")}
          ${statRow("▲", t("ladder.wins"), w3.wins)}
          ${statRow("▼", t("ladder.losses"), w3.losses)}
          ${statRow("%", t("ladder.wr"), fmtPct(w3.wr))}
          ${statRow("Σ", t("ladder.games"), w3.games)}
          ${statRow("★", t("player.peakMmr"), "…", "pw3peak")}
        </div>${w3.prov ? `<span class="pill wait">${t("ladder.prov")}</span>` : ""}</div>` : `<div class="psec pw3c"><span class="lbl profile-platform-title">W3Champions</span><div class="slist">${statRow("⇅", "MMR", "—")}${statRow("#", t("player.rank"), "—")}</div><small class="muted">${lang === "ru" ? "Нет рейтинговых данных W3Champions" : "No W3Champions rating data"}</small></div>`}
        </div></section>
        ${REG_OK ? `<div class="regline ${isReg(realTag) ? "yes" : "no"}">${isReg(realTag) ? `${VB_OK}<span><b>${t("reg.yes")}</b>${regSince(realTag) ? `<small>${t("reg.since", { d: regSince(realTag) })}</small>` : ""}</span>` : `${VB_NO}<span><b>${t("reg.noShort")}</b><small>${t("reg.no")}</small></span>`}</div>` : ""}
        ${isMe ? `<button class="btn ghost2 wide" id="plogout" type="button">${t("cab.logout")}</button>` : ""}
        ${p && p.prov ? `<span class="pill wait">${t("ladder.prov")}</span>` : ""}
      </aside>
      <section class="pmain">
        ${profileCareerShowcase(a)}
        ${isMe && p ? progressBlock(p, LB || [], a) : ""}
        <div class="ptabs" role="tablist">${["history", "stats", "rivals", "info"].map((k) => `<button type="button" role="tab" data-tab="${k}" aria-selected="${PF.tab === k}">${t("player.tabs." + k)}</button>`).join("")}</div>
        <div id="ptab"></div>
      </section>
    </div>
  </main></div>`;
  const hist = ratingHistory(realTag, ms.filter((m) => matchPool(m) === "ladder"));
  w3 && ratingHistory(realTag, ms.filter((m) => matchPool(m) === "w3c")).then((h) => {
    const previous=$("#pw3prev"),last=h[h.length-1];
    if(previous)previous.innerHTML=last?`${Math.round(last.before)} ${deltaBadge([last.before,last.change])}`:"—";
    const el = $("#pw3peak");
    el && (el.textContent = h.length ? Math.round(Math.max(...h.map((x) => x.after))) : "—");
  }).catch(() => {
  });
  hist.then((h) => {
    if (!h.length) {
      ["#pprev", "#ppeak", "#pmmr"].forEach((sel) => {
        const el = $(sel);
        el && el.textContent === "…" && (el.textContent = "—");
      });
      return;
    }
    const last = h[h.length - 1];
    !p && $("#pmmr") && ($("#pmmr").textContent = Math.round(last.after)), $("#pprev") && ($("#pprev").innerHTML = `${Math.round(last.before)} ${deltaBadge([last.before, last.change])}`), $("#ppeak") && ($("#ppeak").textContent = Math.round(Math.max(...h.map((x) => x.after))));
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
  }), tabs[PF.tab]();
  const chooseRating=(pool)=>{app.querySelectorAll('[data-profile-pool]').forEach(button=>button.setAttribute('aria-selected',button.dataset.profilePool===pool));const battle=$('#profile-mmr-ladder'),champ=$('#profile-mmr-w3c');if(battle)battle.hidden=pool!=='ladder';if(champ)champ.hidden=pool!=='w3c';for(const key of ['ladder','w3c'])$('#profile-form-'+key).hidden=key!==pool;PF.ratingPool=pool;};
  app.querySelectorAll('[data-profile-pool]').forEach(button=>button.onclick=()=>chooseRating(button.dataset.profilePool));
  chooseRating(PF.ratingPool||'ladder');
  mountFavoriteRotation();
  mountAccountProfile(realTag, !!isMe);
  const lo = $("#plogout");
  lo && (lo.onclick = logout);
};
