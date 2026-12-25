let matchRefreshTimer=null;
const MF = { kind: "games", q: "", races: [null, null, null, null], status: "", ver: "", stats: !1, sort: "new", pick: -1, view: store.get("mview") || "table", per: +(store.get("mper") || 25), page: 1, lo: null, hi: null }, FACTIONS = ["Alliance", "Horde", "Chaos", "Ancients", "Neutral"];
function racePickerPanel(sel, onPick) {
  return `<div class="picker panel" role="dialog" aria-label="${t("matches.pickRace")}">
    <div class="picker-h"><b>${t("matches.pickRace")}</b><button type="button" class="chipbtn" data-race="">${t("matches.anyRace")}</button></div>
    ${FACTIONS.map((f) => `<div class="pf"><span class="muted small">${t("factions." + f)}</span><div class="pg">${Object.entries(G.races).filter(([, r]) => r.f === f).map(([c]) => `<button type="button" class="pick${sel === c ? " on" : ""}" data-race="${c}" title="${esc(codeName(c))}">${icon(c, 40)}<span>${esc(codeName(c))}</span></button>`).join("")}</div></div>`).join("")}
  </div>`;
}
pages.matches = async function() {
  clearInterval(matchRefreshTimer);
  // W3Champions has no custom games here: its rating shows its games only, without the switch.
  POOL.cur === "w3c" && MF.kind === "custom" && (MF.kind = "games");
  app.innerHTML = `<div class="wrap"><main class="page">
    <header><h1>${t("matches.title")}</h1><p>${t("matches.sub")}</p></header>
    ${snapNote()}<div id="mnote"></div>
    ${poolSwitch()}
    <div class="poolbar"${POOL.cur === "w3c" ? " hidden" : ""}><span class="seg" id="mkind" role="tablist">${["games", "custom"].map((k) => `<button type="button" role="tab" data-k="${k}" aria-selected="${MF.kind === k}" aria-pressed="${MF.kind === k}">${t("matches.kinds." + k)}</button>`).join("")}</span></div>
    ${MF.kind === "custom" ? `<p class="muted small">${t("matches.customNote")}</p>` : ""}
    <section class="panel mfilter">
      <div class="mf-row">
        <div class="mf-col"><span class="lbl">${t("matches.matchup")}</span><div class="slots" id="slots"></div></div>
        <div class="mf-col grow"><label class="lbl" for="mq">${t("matches.filter")}</label><input id="mq" type="search" placeholder="${t("matches.filterPh")}" autocomplete="off" spellcheck="false"></div>
      </div>
      <div id="pickwrap"></div>
      <div class="mf-row">
        <label class="mf-col"><span class="lbl">${t("match.status")}</span><select id="ms"><option value="">${t("matches.all")}</option>${(isStaff() ? ["validated", "pending", "void", "untracked"] : ["validated", "pending"]).map((s) => `<option value="${s}">${t("status." + s)}</option>`).join("")}</select></label>
        <label class="mf-col"><span class="lbl">${t("match.version")}</span><select id="mv"><option value="">${t("matches.allVer")}</option></select></label>
        <label class="mf-col"><span class="lbl">${t("matches.sort")}</span><select id="mo">${["new", "old", "long", "short", "mmr"].map((s) => `<option value="${s}">${t("matches.sorts." + s)}</option>`).join("")}</select></label>
        <div class="mf-col range-col"><span class="lbl">${t("matches.lobby")} <b class="num" id="rlab"></b></span>
          <div class="dual"><input type="range" id="rlo" aria-label="${t("matches.lobbyMin")}"><input type="range" id="rhi" aria-label="${t("matches.lobbyMax")}"><i class="dual-fill" id="rfill"></i></div></div>
      </div>
      <div class="mf-row">
        <label class="check"><input id="mst" type="checkbox"> ${t("matches.onlyStats")}</label>
        <button class="chipbtn" id="mreset" type="button">${t("matches.reset")}</button>
        <span class="grow"></span>
        <span class="seg" id="mview"><button type="button" data-v="table" aria-pressed="${MF.view === "table"}">${t("matches.vTable")}</button><button type="button" data-v="cards" aria-pressed="${MF.view === "cards"}">${t("matches.vCards")}</button></span>
        <label class="small muted">${t("matches.per")} <select id="mper">${[10, 25, 50, 100].map((n) => `<option${MF.per === n ? " selected" : ""}>${n}</option>`).join("")}</select></label>
      </div>
    </section>
    <div class="found" id="mfound"></div>
    <div id="ml">${loadingBox()}</div><nav class="pager pages" id="mm" aria-label="${t("matches.pages")}"></nav>
  </main></div>`, $("#mq").value = MF.q, $("#ms").value = MF.status, $("#mo").value = MF.sort, $("#mst").checked = MF.stats;
  // Drawn with the page: when they came after the games, the four slots pushed the filters under them down.
  slots();
  const update=async()=>{try{const pending=refreshMatches();await pending;}catch{}finally{if(route.current==="matches"){if(MS.list)MS.onUpdate?.();}}};
  matchRefreshTimer=setInterval(()=>{if(route.current!=="matches"){clearInterval(matchRefreshTimer);return;}if(!document.hidden&&!MS.refreshing)update();},60000);
  
  try {
    await loadMatches(), await loadLadder().catch(() => null), await loadLadderPool().catch(() => null);
  } catch {
    
    $("#ml").innerHTML = errorBox();
    return;
  }
  function fillVersions() {
    const vers = [...new Set(MS.list.map((m) => m.ver).filter(Boolean))].sort().reverse();
    $("#mv").innerHTML = `<option value="">${t("matches.allVer")}</option>` + vers.map((v) => `<option value="${esc(v)}">${esc(verLabel(v))}</option>`).join(""), $("#mv").value = MF.ver;
  }
  let rMin = 1400, rMax = 1700;
  function setupRange() {
    const vals = MS.list.map(lobbyMmr).filter(Boolean);
    vals.length && (rMin = Math.floor(Math.min(...vals) / 10) * 10, rMax = Math.ceil(Math.max(...vals) / 10) * 10), [$("#rlo"), $("#rhi")].forEach((r) => {
      r.min = rMin, r.max = rMax, r.step = 5;
    }), $("#rlo").value = MF.lo ?? rMin, $("#rhi").value = MF.hi ?? rMax, rangeLabel();
  }
  function rangeLabel() {
    const a = +$("#rlo").value, b = +$("#rhi").value;
    $("#rlab").textContent = `${Math.min(a, b)}–${Math.max(a, b)}`;
    const f = $("#rfill"), span = rMax - rMin || 1;
    f.style.left = (Math.min(a, b) - rMin) / span * 100 + "%", f.style.width = Math.abs(b - a) / span * 100 + "%";
  }
  function onRange() {
    const a = +$("#rlo").value, b = +$("#rhi").value, lo = Math.min(a, b), hi = Math.max(a, b);
    MF.lo = lo > rMin ? lo : null, MF.hi = hi < rMax ? hi : null, MF.page = 1, rangeLabel(), render();
  }
  function slots() {
    $("#slots").innerHTML = MF.races.map((c, i) => `${i ? '<span class="vs">vs</span>' : ""}<button type="button" class="slot s${i}b${MF.pick === i ? " active" : ""}" data-slot="${i}" aria-label="${t("matches.slot", { n: i + 1 })}: ${c ? esc(codeName(c)) : t("matches.anyRace")}">${c ? icon(c, 32) : '<span class="ic blank">?</span>'}</button>`).join(""), $("#slots").querySelectorAll("[data-slot]").forEach((b) => b.onclick = () => {
      const i = +b.dataset.slot;
      MF.pick = MF.pick === i ? -1 : i, slots();
    });
    const pw = $("#pickwrap");
    pw.innerHTML = MF.pick >= 0 ? racePickerPanel(MF.races[MF.pick]) : "", pw.querySelectorAll("[data-race]").forEach((b) => b.onclick = () => {
      MF.races[MF.pick] = b.dataset.race || null, MF.pick = -1, MF.page = 1, slots(), MS.list && render();
    });
  }
  function filtered() {
    const s = MF.q.trim().toLowerCase(), ref = gameRefOf(s), want = MF.races.filter(Boolean), rows = MS.list.filter((m) => {
      if (MF.kind === "custom" ? m.src !== "custom" : m.src === "custom" || !inPool(m)) return !1;
      if (MF.status && m.status !== MF.status || MF.ver && m.ver !== MF.ver || MF.stats && !m.hasStats) return !1;
      if (want.length) {
        const pool = m.races.slice();
        for (const r of want) {
          const i = pool.indexOf(r);
          if (i < 0) return !1;
          pool.splice(i, 1);
        }
      }
      if (MF.lo != null || MF.hi != null) {
        const v = lobbyMmr(m);
        if (!v || MF.lo != null && v < MF.lo || MF.hi != null && v > MF.hi) return !1;
      }
      return !(s && !(isGame(m, ref) || m.players.some((p) => p.tag.toLowerCase().includes(s))));
    }), by = { new: (a, b) => b.t - a.t, old: (a, b) => a.t - b.t, long: (a, b) => (b.dur || 0) - (a.dur || 0), short: (a, b) => (a.dur || 9e9) - (b.dur || 9e9), mmr: (a, b) => (lobbyMmr(b) || 0) - (lobbyMmr(a) || 0) }[MF.sort];
    return rows.sort(by);
  }
  // Laid out like the player's history: a header line per game, then the players in one row.
  function archiveTable(rows) {
    return `<div class="panel tablewrap"><table class="htable hbig"><tbody>
      ${rows.map((m) => {
      const mmr = lobbyMmr(m);
      return `<tr data-go="${href("match", m.id)}" tabindex="0" data-mid="${esc(m.id)}"><td>
        <div class="hmhead"><span class="hmk"><i>${t("matches.colNum")}</i><b class="num">${esc(gameNo(m))}</b></span>
          <span class="hmk"><i>${t("matches.colDate")}</i><b class="num">${fmtDateNum(m.start)}</b></span>
          <span class="hmk"><i>${t("matches.colGame")}</i><b>${esc(m.name ? m.name.replace(/^\[RANKED\]\s*/, "") : "#" + m.num)}</b><span class="muted small">v${esc(verLabel(m.ver))}</span></span>
          <span class="hmk"><i>${t("match.duration")}</i><b class="num">${fmtDur(m.dur, m.durApprox)}</b>${mmr ? `<b class="lobby small">MMR ${mmr}</b>` : ""}</span>
          <span class="hmk"><i>${t("match.status")}</i>${statusPill(m.status)}</span>
          <span class="hmrp">${replayBtn(m)}</span></div>
        <div class="hgrid hrow${m.hasStats ? "" : " slim"}">${m.players.slice().sort((x, y) => (y.slot === m.winner) - (x.slot === m.winner) || (x.place || 9) - (y.place || 9) || x.slot - y.slot).map((x) => histCell(m, x, me() || "", !0, !0)).join("")}</div>${m.hasStats ? "" : `<div class="nostat muted small">${t("matches.noStatsLong")}</div>`}</td></tr>`;
    }).join("")}</tbody></table></div>`;
  }
  function pager(total) {
    const n = Math.max(1, Math.ceil(total / MF.per));
    if (MF.page > n && (MF.page = n), n === 1) return "";
    const p = MF.page, list = [...new Set([1, n, p - 2, p - 1, p, p + 1, p + 2].filter((x) => x >= 1 && x <= n))].sort((a, b) => a - b);
    let out = `<button data-pg="${p - 1}" ${p <= 1 ? "disabled" : ""} aria-label="${t("ladder.prev")}">‹</button>`, prev = 0;
    return list.forEach((x) => {
      x - prev > 1 && (out += '<span class="muted">…</span>'), out += `<button data-pg="${x}"${x === p ? ' aria-current="page" class="on"' : ""}>${x}</button>`, prev = x;
    }), out += `<button data-pg="${p + 1}" ${p >= n ? "disabled" : ""} aria-label="${t("ladder.next")}">›</button>`, out += `<span class="jump"><label for="mjump" class="small muted">${t("matches.goto")}</label><input id="mjump" type="number" min="1" max="${n}" inputmode="numeric"><button id="mgo">${t("matches.go")}</button></span>`, out;
  }
  function render() {
    
    const rows = filtered(), pageRows = rows.slice((MF.page - 1) * MF.per, MF.page * MF.per);
    $("#mfound").innerHTML = `<span class="lbl">${t("matches.allGames")}</span> <b class="num">${fmtInt(MS.list.length)}</b>${rows.length !== MS.list.length ? ` · ${t("matches.found", { n: fmtInt(rows.length), m: fmtInt(MS.list.length) })}` : ""}${loadingNote()}`, $("#ml").innerHTML = rows.length ? MF.view === "table" ? archiveTable(pageRows) : `<div class="matches">${pageRows.map((m) => matchCard(m)).join("")}</div>` : `<div class="panel empty">${t("matches.none")}</div>`;
    const pg = $("#mm");
    pg.innerHTML = pager(rows.length), pg.querySelectorAll("[data-pg]").forEach((b) => b.onclick = () => {
      MF.page = +b.dataset.pg, render(), $("#mfound").scrollIntoView({ block: "start" });
    });
    const go = () => {
      const v = +$("#mjump").value;
      v >= 1 && (MF.page = v, render(), $("#mfound").scrollIntoView({ block: "start" }));
    }, gb = $("#mgo");
    gb && (gb.onclick = go, $("#mjump").onkeydown = (e) => {
      e.key === "Enter" && go();
    }), $("#mnote").innerHTML = loadNote();
  }
  const reset = () => {
    MF.page = 1, render();
  };
  $("#mq").oninput = (e) => {
    MF.q = e.target.value, reset();
  }, $("#ms").onchange = (e) => {
    MF.status = e.target.value, reset();
  }, $("#mv").onchange = (e) => {
    MF.ver = e.target.value, reset();
  }, $("#mo").onchange = (e) => {
    MF.sort = e.target.value, reset();
  }, $("#mst").onchange = (e) => {
    MF.stats = e.target.checked, reset();
  }, $("#rlo").oninput = onRange, $("#rhi").oninput = onRange, $("#mper").onchange = (e) => {
    MF.per = +e.target.value, store.set("mper", MF.per), reset();
  }, $("#mview").querySelectorAll("[data-v]").forEach((b) => b.onclick = () => {
    MF.view = b.dataset.v, store.set("mview", MF.view), $("#mview").querySelectorAll("[data-v]").forEach((x) => x.setAttribute("aria-pressed", x === b)), render();
  }), $("#mkind").querySelectorAll("[data-k]").forEach((b) => b.onclick = () => {
    MF.kind !== b.dataset.k && (MF.kind = b.dataset.k, MF.page = 1, pages.matches());
  }), $("#mreset").onclick = () => {
    Object.assign(MF, { q: "", races: [null, null, null, null], status: "", ver: "", stats: !1, sort: "new", pick: -1, page: 1, lo: null, hi: null }), pages.matches();
  }, MS.onUpdate = () => {
    route.current === "matches" && (fillVersions(), setupRange(), render());
  }, fillVersions(), setupRange(), render();
}, pages.match = async function(id) {
  // All that the page shows is asked for at once: the game itself (loadGame, web/modules/10-data-03.js), what it changed in
  // the ratings, and the ladders, which have its players' flags and MMR.
  const here = pageHere(), held = gameAtHand(id), w3c = /^w3c-/.test(id), asked = loadGame(id);
  const rating = held && held.status !== "validated" ? null : loadRating(id).catch(() => null), annulled = canAnnul() && !w3c ? AAPI("annulments").catch(() => null) : null;
  const ladders = Promise.allSettled([loadLadder(), w3c && loadLadderPool("w3c")]), enough = new Promise((resolve) => setTimeout(resolve, GAME_LADDER_WAIT));
  // This game's page stands as it is until it is drawn once more.
  if (app.querySelector(".page")?.dataset.matchPage !== id) app.innerHTML = `<div class="wrap"><main class="page">${loadingBox()}</main></div>`;
  let m;
  try {
    m = await asked;
  } catch {
    here() && (app.innerHTML = `<div class="wrap"><main class="page">${errorBox()}</main></div>`);
    return;
  }
  if (!here()) return;
  if (!m) {
    app.innerHTML = `<div class="wrap"><main class="page"><a href="/matches" class="back">${t("match.back")}</a><div class="panel empty">${t("match.notFound")}</div></main></div>`;
    return;
  }
  // A flag that comes later pushes the name aside. The ladder has its players' flags; a player it does not have - one game
  // in eight has such a player, of a month ago every second one - is asked for alone, as soon as the game is here. That
  // answer is waited for only when the ladder, come meanwhile or not, leaves somebody without a flag.
  const strangers = () => m.players.map((p) => p.tag).filter((tag) => !countries.lookup(tag) && !(poolLb(m) || []).some((x) => sameTag(x.tag, tag)));
  const unknown = strangers(), flags = unknown.length && Promise.race([countries.ask(unknown), new Promise((resolve) => setTimeout(resolve, GAME_FLAGS_WAIT))]);
  await Promise.race([ladders, enough]), strangers().length && await flags;
  // Whether the staff annulled a void game is known before it is shown: only then its panel stands above the table.
  m.status === "void" && await annulled;
  // The rating is not waited for: until it has come (undefined) its numbers keep their places.
  const rc = m.status === "validated" ? await Promise.race([rating, undefined]) : null, lifeMax = Math.max(...m.players.map((p) => p.alive || 0), m.dur || 0), life = m.hasStats && lifeMax ? `<section><div class="sec-h"><h2>${t("match.life")}</h2></div><div class="panel life">${m.players.map((p) => `
    <div class="lrow"><span class="lname">${placeBadge(p.place)}${p.race ? icon(p.race, 24) : ""}<b>${playerLabel(p.tag)}</b></span>
      <span class="ltrack"><i style="width:${(p.alive || 0) / lifeMax * 100}%"></i></span><span class="num muted">${fmtDur(p.alive)}</span></div>`).join("")}</div></section>` : "";
  if (!here()) return;
  const soon = !poolLb(m);
  app.innerHTML = `<div class="wrap"><main class="page" data-match-page="${esc(m.id)}">
    <a href="/matches" class="back">${t("match.back")}</a>
    <header class="mhead"><h1>${esc(m.name || "#" + m.num)}</h1>${replayBtn(m, !0)}</header>
    <div class="panel kv k5">
      <div><b class="sm">${fmtDate(m.start)}</b><span>${t("match.started")}</span></div>
      <div><b>${fmtDur(m.dur, m.durApprox)}</b><span>${t("match.duration")}</span></div>
      <div><b id="mlobby">${lobbyText(m, soon)}</b><span>${t("matches.lobby")}</span></div>
      <div><b class="sm">v${esc(verLabel(m.ver))}</b><span>${t("match.version")}</span></div>
      <div><b class="sm">${statusPill(m.status)}</b><span>${t("match.status")}</span></div>
    </div>
    <div id="mannul"></div>
    ${m.hasStats ? "" : `<p class="note">${t("match.noStats")}</p>`}
    ${matchPlayersTable(m, rc, soon)}
    ${life}
  </main></div>`, matchAnnulPanel(m, annulled);
  // What was late is written where its place was kept, unless the page was left or drawn once more.
  const page = app.querySelector(".page"), late = (name, text) => {
    const places = page.isConnected ? page.querySelectorAll(`[data-late="${name}"]`) : [];
    m.players.forEach((p, i) => { places[i] && (places[i].innerHTML = text(p)); });
  };
  rc === undefined && rating.then((change) => late("change", (p) => ratingChange(m, p, change || {})));
  soon && ladders.then(() => {
    // A player the ladder does not have leaves the place kept for the number, unseen.
    late("mmr", (p) => rosterMmr(m, p) || `<span style="visibility:hidden">${rosterMmr(m, p, true)}</span>`), page.isConnected && ($("#mlobby", page).innerHTML = lobbyText(m));
  });
};
// How long a game waits for the ladders, from the page's opening (they come with it as a rule), and for flags, from its own coming.
const GAME_LADDER_WAIT = 800, GAME_FLAGS_WAIT = 500;
// Numbers of the game's page that may come after it. `soon`: the ladder they are from is still on its way.
const lobbyText = (m, soon) => lobbyMmr(m) || (soon && !isW3c(m) ? toCome("1500") : "—");
function rosterMmr(m, p, soon) {
  const r = (poolLb(m) || []).find((x) => sameTag(x.tag, p.tag));
  return r ? ` · MMR ${r.mmr}` : soon ? ` · MMR ${toCome("1500")}` : "";
}
// What the game did to a player's rating; `rc` is undefined while that is on its way. The widest numbers lie under it unseen
// and keep its place: a width written down was too small for them, and all columns moved when they came.
const changeText = (v) => `<span class="num muted">${Math.round(v[0])} → <b>${Math.round(v[0] + v[1])}</b></span>${deltaBadge(v)}`;
function ratingChange(m, p, rc) {
  if (rc === null) return `<span class="muted small">${m.status === "pending" ? t("match.rcPending") : "—"}</span>`;
  const v = rc && rc[p.slot];
  return `<span class="mmrcell"><span aria-hidden="true">${changeText([8000, 888])}</span><span>${v ? changeText(v) : `<span class="num muted">${rc ? "—" : toCome("1500 → 1520 +20")}</span>`}</span></span>`;
}
// The players of a game in a table: place, race, bonuses, aura, ultimate, time alive, result and the rating's change.
// On the game's page and under a report in the moderation queue (web/modules/47-moderation-01.js).
function matchPlayersTable(m, rc, soon) {
  const rows = m.players.map((p) => `<tr data-go="${href("player", p.tag)}" tabindex="0">
    <td data-label="${esc(t("match.place"))}">${placeBadge(p.place)}</td>
    <td data-label="${esc(t("match.player"))}"><span class="who"><b>${playerLabel(p.tag)}</b><span class="tag">${tagNum(p.tag)}</span></span><div class="muted small">${esc(t("regions." + regionKey(p.region)))}<span data-late="mmr">${rosterMmr(m, p, soon)}</span></div></td>
    <td data-label="${esc(t("match.race"))}">${p.race ? `<span class="who">${icon(p.race, 32)}<span>${esc(codeName(p.race))}${p.rerolls ? `<div class="muted small">${t("match.from", { r: esc(codeName(p.initRace)) })}</div>` : ""}</span></span>` : "—"}</td>
    <td data-label="${esc(t("match.bonus"))}"><div class="named">${p.bonus.length ? p.bonus.map((b, i) => b ? `<span class="nm">${icon(b, 32, bonusTitle(b, i))}<span>${esc(codeName(b))}<div class="muted small">${bonusHow(i)}</div></span></span>` : "").join("") : "—"}</div></td>
    <td data-label="${esc(t("match.aura"))}">${p.aura ? `<span class="nm">${icon(p.aura, 32)}<span>${esc(codeName(p.aura))}</span></span>` : "—"}</td>
    <td data-label="${esc(t("match.ult"))}">${p.ult ? `<span class="nm">${icon(p.ult, 32)}<span>${esc(codeName(p.ult))}</span></span>` : `<span class="muted small">${t("lo.noUlt")}</span>`}</td>
    <td class="n num hide-sm" data-label="${esc(t("match.alive"))}">${p.alive ? fmtDur(p.alive) : "—"}</td>
    <td data-label="${esc(t("match.result"))}"><div class="rescell">${p.result === "WIN" ? `<span class="res-w">${t("match.win")}</span>` : p.result === "LOSS" ? `<span class="res-l">${t("match.loss")}</span>` : "—"}<span data-late="change">${ratingChange(m, p, rc)}</span>${w3cBadge(p.w3c)}</div></td>
  </tr>`).join("");
  return `<div class="panel tablewrap match-players"><table class="mtable"><thead><tr>
      <th>${t("match.place")}</th><th>${t("match.player")}</th><th>${t("match.race")}</th><th>${t("match.bonus")}</th><th>${t("match.aura")}</th><th>${t("match.ult")}</th>
      <th class="n hide-sm">${t("match.alive")}</th><th>${t("match.result")} · MMR</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}
function timeline(m) {
  const KEY = /* @__PURE__ */ new Set(["INITIAL_RACE", "REPICK_RACE", "RACE_BAN", "PICK_BONUS", "PICK_AURA", "PICK_ULTIMATE", "USE_ULTIMATE", "HERO_BUY", "UP_FORT2", "UP_FORT3", "UP_BARRACK2", "UP_BARRACK3", "UP_BARRACK4"]), slotTag = {};
  m.players.forEach((p) => slotTag[p.slot] = p.tag);
  let mode = "key", who = null;
  const box = $("#tl");
  function render() {
    const ev = m.tl.e.filter((e) => (mode === "all" || KEY.has(e[1])) && (who == null || e[0] === who));
    box.innerHTML = `<div class="tl-filter">
      <button data-mode="key" aria-pressed="${mode === "key"}">${t("match.tlKey")}</button><button data-mode="all" aria-pressed="${mode === "all"}">${t("match.tlAll")} · ${m.tl.e.length}</button>
      <span class="sp"></span>
      <button data-who="" aria-pressed="${who == null}">${t("match.tlAllPlayers")}</button>
      ${m.players.map((p) => `<button data-who="${p.slot}" aria-pressed="${who === p.slot}"><span class="dot s${p.slot % 4}"></span>${playerLabel(p.tag)}</button>`).join("")}
    </div><div class="timeline">${ev.map((e) => { const displayCode = timelineDisplayCode(e, m.players, G.raceObjects, G.codes, m.tl.e); return `<div class="tl-row">
      <span class="time">${fmtDur(e[3]) === "—" ? "0:00" : fmtDur(e[3])}</span><span class="slot s${e[0] % 4}" title="${esc(slotTag[e[0]] || "")}"></span>
      <span class="txt">${icon(displayCode, 24)}<span>${esc(codeName(displayCode))}</span><span class="kind">${esc(t("ev." + e[1]) === "ev." + e[1] ? e[1] : t("ev." + e[1]))} · ${playerLabel(slotTag[e[0]])}</span></span>
    </div>`; }).join("")}</div>`, box.querySelectorAll("[data-mode]").forEach((b) => b.onclick = () => {
      mode = b.dataset.mode, render();
    }), box.querySelectorAll("[data-who]").forEach((b) => b.onclick = () => {
      who = b.dataset.who === "" ? null : +b.dataset.who, render();
    });
  }
  render();
}
