// Every match is one block: its number, date, rating change and length in a header line, then the players in a single row.
// `own`: the signed-in player's own games, each with a button that opens a report from the game
// (web/modules/47-moderation-00.js).
function histTable(list, tag, own) {
  return `<div class="panel tablewrap"><table class="htable hbig"><tbody>
    ${list.map((m) => {
    const meP = m.players.find((x) => sameTag(x.tag, tag)), mmr = lobbyMmr(m);
    const elo = m.status === "validated" && meP ? `<span class="dm-slot" data-s="${meP.slot}">…</span>` : `<span class="muted small">${m.status === "pending" ? "⏳" : "—"}</span>`;
    return `<tr data-go="${href("match", m.id)}" tabindex="0" data-mid="${esc(m.id)}"${meP && meP.result === "WIN" ? ' class="win"' : meP && meP.result === "LOSS" ? ' class="loss"' : ""}><td>
      <div class="hmhead"><span class="hmk"><i>${t("matches.colNum")}</i><b class="num">${esc(gameNo(m))}</b>${m.status !== "validated" ? `<span class="stmini ${m.status}">${esc(t("status." + m.status))}</span>` : ""}</span>
        <span class="hmk"><i>${t("matches.colDate")}</i><b class="num">${fmtDateNum(m.start)}</b></span>
        <span class="hmk"><i>ELO</i>${elo}</span>
        <span class="hmk"><i>${t("player.time")}</i><b class="num">${fmtDur(m.dur, m.durApprox)}</b>${mmr ? `<b class="lobby small">MMR ${mmr}</b>` : ""}</span>
        <span class="hmrp">${replayBtn(m)}${own ? modGameReport(m) : ""}</span></div>
      <div class="hgrid hrow${m.hasStats ? "" : " slim"}">${m.players.slice().sort((x, y) => (y.slot === m.winner) - (x.slot === m.winner) || (x.place || 9) - (y.place || 9) || x.slot - y.slot).map((x) => histCell(m, x, tag, !1, !0)).join("")}</div>${m.hasStats ? "" : `<div class="nostat muted small">${t("matches.noStatsLong")}</div>`}</td></tr>`;
  }).join("")}</tbody></table></div>`;
}
pages.player = async function(tag) {
  const generation=route.generation,profilePath=location.pathname;
  const active=()=>generation===route.generation&&profilePath===location.pathname;
  app.innerHTML = `<div class="wrap"><main class="page">${loadingBox()}</main></div>`;
  // The new design's card is drawn with the answers about the player in it (web/modules/31-pages-player-07.js).
  const card=window.W3_NEW_DESIGN?profileCard(tag):null;
  let p, ms;
  try {
    [p, ms] = await Promise.all([loadPlayer(tag), loadMatches(!0)]), await loadLadder().catch(() => null);
    // W3Champions games show their lobby MMR from the W3Champions table.
    ms.some((m) => matchPool(m) === "w3c" && m.players.some((x) => sameTag(x.tag, tag))) && await loadLadderPool("w3c").catch(() => null);
  } catch {
    if(!active())return;
    app.innerHTML = `<div class="wrap"><main class="page">${errorBox()}</main></div>`;
    return;
  }
  card&&await card.ready();
  if(!active())return;
  const all = playerAgg(tag, ms);
  let socialMember=false;
  if(!p&&!all.mine.length&&card)socialMember=!!(await card.asked)?.registered;
  else if(!p&&!all.mine.length)try{const response=await fetch('/profile-social/summary?tag='+encodeURIComponent(tag));socialMember=response.ok&&(await response.json()).registered;}catch{}
  if(!active())return;
  if (!p && !all.mine.length && !socialMember && !(AUTH.user && sameTag(AUTH.user.battletag,tag))) {
    app.innerHTML = `<div class="wrap"><main class="page"><a href="/ladder" class="back">${t("player.back")}</a><div class="panel empty">${t("player.notFound")}</div></main></div>`;
    return;
  }
// These public profile labels are cosmetic; authorization uses Battle.net IDs on the server.
  const profileOwners = new Set(["tigercubtw#2620", "deadnoobs#21401", "stvel#2381"]);
  const realTag = p ? p.tag : (all.realTag || tag);
  p && !p.region && all.rows.length && (p.region = all.rows[0].p.region);
  const isMe = me() && sameTag(me(), realTag);
  PF.tag !== realTag && (PF.tag = realTag, PF.page = 1, PF.q = "", PF.tab = "history", PF.accountTab=void 0, PF.ratingPool = void 0);
  // The W3Champions rating is a separate record: its own block, never mixed into the main one.
  const w3 = p && p.w3c;
  const statRow = (ic, label, val, id) => `<div class="srow"><span class="si" aria-hidden="true">${ic}</span><span>${label}</span><b class="num"${id ? ` id="${id}"` : ""}>${val}</b></div>`;
  // The page shows one record at a time, W3Battle's or W3Champions', as chosen in the header.
  function draw() {
  if(!active())return;
  // The record with games is shown; with games on both, the one with more, and the header offers the other.
  const games1 = (k) => all.mine.filter((m) => matchPool(m) === k).length, nB = games1("ladder"), nC = games1("w3c"), none = !nB && !nC, both = nB > 0 && nC > 0;
  const pool = !nC ? "ladder" : !nB ? "w3c" : PF.ratingPool || (nC > nB ? "w3c" : "ladder"), isW3 = pool === "w3c", rec = isW3 ? w3 : p, platform = isW3 ? "W3Champions" : "W3Battle";
  const a = playerAgg(tag, ms.filter((m) => matchPool(m) === pool)), cnt = (r) => a.rows.filter((x) => x.p.result === r).length;
  const games = a.rows.filter(({ p }) => ["WIN", "LOSS"].includes(p.result)).slice(0, 10), wins = games.filter(({ p }) => p.result === "WIN").length;
  const recent = `<div class="psec"><span class="lbl">${t("player.form")}</span>${games.length
    ? formStrip(games.reverse()) + `<span class="formbar"><i style="width:${pct(wins, games.length)}%"></i></span>`
    : `<small class="muted">${uiText("Нет завершённых игр","No completed games")}</small>`}</div>`;
  const [kw, kl, kwr, kg] = rec ? [rec.wins, rec.losses, fmtPct(rec.wr), rec.games] : isW3 ? ["—", "—", "—", "—"]
    : [cnt("WIN"), cnt("LOSS"), a.form.length ? fmtPct(pct(cnt("WIN"), a.rows.filter((x) => x.p.result).length)) : "—", a.mine.length];
  const profileTabs=["history","stats","rivals",...(!window.W3_NEW_DESIGN?["friends",...(isMe?["ignore"]:[])]:[])];
  const profileTabQuery=new URLSearchParams(location.search).get('tab');
  if(!window.W3_NEW_DESIGN&&['friends','ignore'].includes(profileTabQuery)&&profileTabs.includes(profileTabQuery))PF.tab=profileTabQuery;
  const nw = Number(kw) || 0, nl = Number(kl) || 0, tabKey = profileTabs.includes(PF.tab) ? PF.tab : "history";
  PF.tab = tabKey;
  // What the "More info" tab held, as a short list under the record.
  const times = a.mine.map((m) => m.t).filter(Boolean), first = times.length ? Math.min(...times) : null, last = times.length ? Math.max(...times) : null, played = a.rows.reduce((s, x) => s + (x.p.alive || x.m.dur || 0), 0), ult = counter(a.placed.map((x) => x.p.ult)).slice(0, 1)[0], durs = a.mine.map((m) => m.dur).filter((v) => v > 0);
  const kv = (k, v) => `<div class="srow"><span>${k}</span><b>${v}</b></div>`;
  const more = `<div class="pmore">${kv(t("player.first"), first ? fmtDate(new Date(first).toISOString()) : "—")}${kv(t("player.last"), last ? fmtDate(new Date(last).toISOString()) : "—")}${kv(t("player.timePlayed"), played ? (played / 36e5).toFixed(1).replace(".", lang === "ru" ? "," : ".") + " " + t("player.hours") : "—")}${kv(t("player.avgGame"), durs.length ? fmtDur(durs.reduce((x, y) => x + y, 0) / durs.length) : "—")}${kv(t("player.avgAlive"), a.avgAlive ? fmtDur(a.avgAlive) : "—")}${kv(t("player.avgPlace"), fmtNum1(a.avgPlace))}${kv(t("player.favUlt"), ult ? `<span class="who">${icon(ult[0], 24)}${esc(codeName(ult[0]))}</span>` : "—")}</div>`;
  app.innerHTML = `<div class="wrap"><main class="page">
    ${isMe ? `<header class="personal-profile-heading"><span class="eyebrow">${uiText("ЛИЧНЫЙ КАБИНЕТ","MY ACCOUNT")}</span><h1>${uiText("Мой профиль","My profile")}</h1><p>${uiText("Ваша история матчей, статистика и прогресс на арене.","Your matches, statistics and arena progress.")}</p></header>` : `<a href="/ladder" class="back">${t("player.back")}</a>`}
    <div class="profile" data-league="${mmrLeague(rec) !== "unranked" ? mmrLeague(rec) : "unranked"}">
      <aside class="panel pside">
        <div class="pname"><div><h1><span class="profile-player-identity">${playerLabel(realTag, p && p.cc)} ${regBadge(realTag, !0)}</span> ${profileOwners.has(realTag.toLowerCase()) ? `<span class="profile-owner-label"><span aria-hidden="true">♛</span> ${uiText("Владелец","Owner")}</span>` : ""} </h1></div></div>
        <div class="pident">${avatar(realTag, a.raceList)}<div class="prate"><div><small>${platform}</small><b class="num" id="pmmr">${rec ? rec.mmr : isW3 ? "—" : "…"}</b><small>MMR</small><span class="prank">${t("player.rank")} <b>${rec && rec.rank ? "#" + rec.rank : "—"}</b></span></div>${profileEmblem(rec)}</div></div>
        <section class="profile-rating-switch">
        <div class="pstat">
          <div class="pst-top"><span class="pst-games"><b class="num">${kg}</b> ${t("ladder.games")}</span><span class="pst-wr num">${kwr}</span></div>
          <div class="pst-bar" role="img" aria-label="${kw} / ${kl}"><i class="w" style="width:${nw + nl ? pct(nw, nw + nl) : 0}%"></i><i class="l" style="width:${nw + nl ? pct(nl, nw + nl) : 0}%"></i></div>
          <div class="pst-wl"><span class="w">▲ <b class="num">${kw}</b> ${t("ladder.wins")}</span><span class="l"><b class="num">${kl}</b> ${t("ladder.losses")} ▼</span></div>
        </div>${more}${rec && rec.prov ? `<span class="pill wait">${t("ladder.prov")}</span>` : ""}
        ${isW3 && !rec ? `<small class="muted">${uiText("Нет рейтинговых данных W3Champions","No W3Champions rating data")}</small>` : ""}</section>
        ${REG_OK ? `<div class="regline ${isReg(realTag) ? "yes" : "no"}">${isReg(realTag) ? `${VB_OK}<span><b>${t("reg.yes")}</b>${regSince(realTag) ? `<small>${t("reg.since", { d: regSince(realTag) })}</small>` : ""}</span>` : `${VB_NO}<span><b>${t("reg.noShort")}</b><small>${t("reg.no")}</small></span>`}</div>` : ""}
        ${isMe ? discordBox() : ""}
        ${isMe ? `<button class="btn ghost2 wide" id="plogout" type="button">${t("cab.logout")}</button>` : ""}
        ${!isMe && ['moderator','admin','owner'].includes(AUTH.user?.role) ? `<a class="btn ghost2 wide" href="/admin/moderation/bans?player=${encodeURIComponent(realTag)}">${uiText('Бан / разблокировка в играх бота','Bot game ban / unban')}</a>` : ''}
        ${!isMe && (AUTH.user || !AUTH.checked) ? `<a class="btn ghost2 wide preport" href="${href("moderation", "report", realTag)}"${AUTH.user ? "" : ' style="visibility:hidden" aria-hidden="true" tabindex="-1"'}>${modT("report")}</a>` : ""}
      </aside>
      <section class="pmain">
        ${none ? `<div class="panel empty">${uiText("Нет игр","No games")}</div>` : `${profileCareerShowcase(a, pool, both)}
        ${isMe && p && !isW3 ? progressBlock(p, LB || [], a) : ""}`}
        ${!none||!window.W3_NEW_DESIGN?`<div class="ptabs" role="tablist">${profileTabs.map((k) => `<button type="button" role="tab" data-tab="${k}" aria-selected="${PF.tab === k}">${k==='friends'?uiText('Друзья','Friends'):k==='ignore'?uiText('Личный игнор','Personal ignore'):t("player.tabs." + k)}</button>`).join("")}</div><div id="ptab"></div>`:''}
      </section>
    </div>
  </main></div>`;
  mountProfilePonies(realTag);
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
      ${rows.length ? histTable(pageRows, realTag, isMe) : `<div class="panel empty">${t("matches.none")}</div>`}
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
    $("#ptab").innerHTML = `<div class="pstats4">
      <section><div class="sec-h"><h2 class="h3">${t("player.mmrChart")}</h2><span class="muted small" id="pmx"></span></div><div class="panel" id="pmc">${loadingBox()}</div></section>
      <section><div class="sec-h"><h2 class="h3">${t("player.places")}</h2></div><div class="panel">${placeDist(a.places)}</div></section>
      <section class="pst-wide"><div class="sec-h"><h2 class="h3">${t("player.races")}</h2></div><div class="panel tablewrap rtwo">${raceTable(a.raceList.slice(0, 4))}${a.raceList.length > 4 ? raceTable(a.raceList.slice(4, 8)) : ""}</div></section>
    </div>`, hist.then((h) => {
      const box = $("#pmc");
      if (box && (box.innerHTML = mmrChart(h, !0), h.length)) {
        const wk = h.filter((x) => nowRef() - x.m.t < 7 * DAY).reduce((s, x) => s + x.change, 0);
        $("#pmx").innerHTML = `${t("player.week")} <span class="dm ${wk > 0 ? "up" : wk < 0 ? "down" : ""}" title="${fmtDelta(wk)}">${fmtDeltaWhole(wk)}</span>`;
      }
    });
  }
  function rivalsTab() {
    // The fifteen most frequent opponents, in three columns of five.
    $("#ptab").innerHTML = `<div class="panel tablewrap rcols">${[0, 5, 10].map((i) => a.rivals.slice(i, i + 5)).filter((c) => c.length).map((c) => rivalTable(c)).join("")}</div><p class="muted small">${t("player.scoreHint")}</p>`;
  }
  const tabs = { history: historyTab, stats: statsTab, rivals: rivalsTab, friends:()=>{
    const target=$("#ptab");target.innerHTML='<section class="panel classic-profile-friends"></section>';
    renderClassicProfileFriends(target.firstElementChild,realTag);
  }, ignore:()=>{
    if(!isMe)return;
    const target=$("#ptab");target.innerHTML='<section class="panel classic-profile-ignore"><h2>'+uiText('Личный игнор Warcraft','Personal Warcraft ignore')+'</h2><div data-personal-ignore></div></section>';
    renderPersonalIgnore(target.querySelector('[data-personal-ignore]'));
  } };
  app.querySelectorAll("[data-tab]").forEach((b) => b.onclick = () => {
    if(!window.W3_NEW_DESIGN){const url=new URL(location.href);if(['friends','ignore'].includes(b.dataset.tab))url.searchParams.set('tab',b.dataset.tab);else url.searchParams.delete('tab');history.replaceState(history.state,'',url);}
    PF.tab = b.dataset.tab, app.querySelectorAll("[data-tab]").forEach((x) => x.setAttribute("aria-selected", x === b)), tabs[PF.tab]();
  }), (!none||!window.W3_NEW_DESIGN)&&tabs[PF.tab]();
  app.querySelectorAll("[data-profile-pool]").forEach((b) => b.onclick = () => {
    b.dataset.profilePool !== pool && (PF.ratingPool = b.dataset.profilePool, PF.page = 1, draw());
  });
  if(window.W3_NEW_DESIGN)mountNewProfile({tag:realTag,isMe:!!isMe,rec,games:kg,winRate:kwr,platform,pool,card});
  else if(!none)mountFavoriteRotation();
  const editorReady=mountAccountProfile(realTag, !!isMe, card?.account);
  mountPersonalIgnoreAction(realTag,!!isMe);
  const lo = $("#plogout");
  lo && (lo.onclick = logout);
  isMe && discordWire();
  return editorReady;
  }
  return draw();
};
