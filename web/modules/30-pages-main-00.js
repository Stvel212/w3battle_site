const pages = {};
// The numbers at the top of the home page, over the whole history: the current patch (the newest version in the
// games, fixes counted to their patch), the players of both platforms with at least one game, and the games and
// their average length in the patch. The history grows by some 400 games a day, and counted in one go it held the
// page longer every week (a 0.4 s task on PageSpeed's computer at 20,000 games): it is counted in short parts with
// a pause between them, and once for a list - the page asks several times as it opens.
const HOME_FACTS = { of: null, facts: null }, HOME_FACTS_PART = 10;
function homeFacts(games) {
  if (HOME_FACTS.of !== games) HOME_FACTS.of = games, HOME_FACTS.facts = countHomeFacts(games);
  return HOME_FACTS.facts;
}
async function countHomeFacts(games) {
  const players = new Set(), versions = new Map(), patches = new Map();
  let started = Date.now();
  for (let i = 0; i < games.length; i++) {
    if (i % 200 === 199 && Date.now() - started >= HOME_FACTS_PART) {
      await new Promise((next) => setTimeout(next));
      started = Date.now();
    }
    const m = games[i];
    for (const p of m.players) p.tag && players.add(String(p.tag).toLowerCase());
    if (!versions.has(m.ver)) versions.set(m.ver, verKey(m.ver));
    const key = versions.get(m.ver), n = patches.get(key) || { games: 0, timed: 0, sum: 0 };
    n.games++, m.dur && (n.timed++, n.sum += m.dur), patches.set(key, n);
  }
  const patch = verLatest([...versions.keys()]) || "1.59a", n = patches.get(patch);
  return { patch, players: players.size, games: n ? n.games : 0, average: n && n.timed ? n.sum / n.timed : null };
}
pages.home = async function(poolOnly = false) {
  const poolAtStart=POOL.cur;
  if(!poolOnly){
  app.innerHTML = D2.on ? d2HomeShell() : `
  <section class="hero"><div class="wrap">
    <div class="eyebrow">${t("hero.eyebrow")}</div>
    <h1>${t("hero.title")}</h1>
    <p class="lead">${t("hero.lead")}</p>
    <div class="cta"><a class="btn primary" href="/guide">${t("hero.play")}</a><a class="btn ghost" href="/ladder">${t("hero.ladder")}</a></div>
    <div class="facts" id="facts">
      <div><b>—</b><span>${t("hero.f.players")}</span></div>
      <div><b>—</b><span>${t("hero.f.today")}</span></div><div><b>—</b><span>${t("hero.f.avg")}</span></div>
    </div>
    <p class="credit">${t("credits", { v: "1.59a" })}</p>
  </div></section>
  <div class="wrap"><main class="page">
    ${snapNote()}
    <div id="h-me"></div>
    <div class="grid2">
      <section><div class="sec-h"><h2>${t("home.top")}</h2><a href="/ladder">${t("home.all")} →</a></div>${poolSwitch()}
        <div class="panel tablewrap" id="h-top">${loadingBox()}</div></section>
      ${chatPanel()}
    </div>
    <div class="grid2">
      <div class="stack" style="gap:28px">
        <section><div class="sec-h"><h2>${t("home.start")}</h2><a href="/guide">${t("home.startAll")} →</a></div>
          <ol class="steps panel pad">${L().steps.map((s) => `<li><div>${s}</div></li>`).join("")}</ol></section>
      </div>
    </div>
  </main></div>`, chatStart(), newsHome(), D2.on && d2HomeExtras();
  }else{
    app.querySelectorAll("[data-pool]").forEach(b=>{const active=b.dataset.pool===POOL.cur;b.setAttribute("aria-checked",active);b.setAttribute("aria-pressed",active);});
    D2.on && d2HomeExtras(true);
  }
  try {
    const [lb, all] = await Promise.all([loadLadderPool(POOL.cur, () => { route.current === "home" && pages.home(true); }), loadMatches(true)]), ms = all.filter(inPool);
    if(poolAtStart!==POOL.cur)return;
    const facts = $("#facts") && await homeFacts(all), f = $("#facts");
    if(poolAtStart!==POOL.cur)return;
    // A count over an older list may end after that over the newer one: only the newest is written.
    facts && f && HOME_FACTS.of === all && (f.innerHTML = `
      <div><b>${esc(facts.patch)}</b><span>${t("hero.f.patch")}</span></div>
      <div><b>${fmtInt(facts.players)}</b><span>${t("hero.f.players")}</span></div>
      <div><b>${fmtInt(facts.games)}</b><span>${t("hero.f.patchGames")}</span></div><div><b>${facts.average ? Math.round(facts.average / 6e4) : "—"}</b><span>${t("hero.f.avg")}, ${t("common.min")}</span></div>`);
    const top = $("#h-top"), drawTop = () => {
      poolAtStart===POOL.cur && top && top.isConnected && (top.innerHTML = `<table class="lt lt-c">${ladderHead(!0)}<tbody>${ladderRows(lb.slice(0, 10), !0)}</tbody></table>`);
    };
    // The new design's home page has no such table: the races of every player are not counted for nothing.
    top && (drawTop(), loadMatches(!0).then((list) => {
      favRaces(list), drawTop();
    }).catch(() => {
    }));
    let mode = store.get("hrec") || "stats";
    const recent = () => {
      const rec = $("#h-recent");
      if (!rec) return;
      const list = (mode === "stats" ? ms.filter((m) => m.hasStats) : ms).slice(0, 4);
      $("#hrt").innerHTML = ["stats", "all"].map((k) => `<button type="button" data-r="${k}" aria-pressed="${mode === k}">${t("home.rec." + k)}</button>`).join(""), $("#hrt").querySelectorAll("[data-r]").forEach((b) => b.onclick = () => {
        mode = b.dataset.r, store.set("hrec", mode), recent();
      }), rec.innerHTML = list.map((m) => matchCard(m)).join("") || '<div class="panel empty">—</div>';
    };
    recent();
    const mt = $("#h-meta"), meta = !mt ? [] : Object.entries(raceStats(ms).R).filter(([, r]) => r.picks >= 3).sort((a, b) => b[1].wr - a[1].wr || b[1].picks - a[1].picks).slice(0, 6);
    mt && (mt.innerHTML = meta.length ? `<div class="bars">${meta.map(([c, r]) => `
      <a class="bar" href="${href("race", c)}">${icon(c, 24)}<div class="name"><span>${esc(codeName(c))}</span><span class="track"><i style="width:${r.wr}%"></i></span></div><span class="v">${fmtPct(r.wr)}</span></a>`).join("")}</div>` : `<div class="empty">${t("races.fewData")}</div>`);
    const hm = $("#h-me"), mine = POOL.cur === "ladder" && me() && lb.find((p) => sameTag(p.tag, me()));
    if (hm && mine) {
      const above = lb.filter(p => p.rank < mine.rank).at(-1);
      hm.innerHTML = `<a class="panel mebar" href="${href("player", mine.tag)}"><span class="mebar-n">${rankBadge(mine.rank) || "#" + mine.rank}</span>
        <span><b>${playerLabel(mine.tag)}</b> · MMR <span class="num">${mine.mmr}</span>${above ? ` · ${t("cab.toNext", { n: above.mmr - mine.mmr + 1, r: above.rank })}` : ` · ${t("cab.top1")}`}</span><span class="go">${t("cab.myProfile")} →</span></a>`;
    }
  } catch (e) {
    console.error(e);
    const top = $("#h-top");
    top && (top.innerHTML = errorBox());
  }
};
// Site leagues use current pool MMR; these are not official W3Champions leagues.
// The edges follow where the ratings actually are (18 November 2026, 599 ladder
// players between 1288 and 1877): under the first edges nobody was below 1200
// or at 1900 and above, so three of the eight leagues stood empty.
const MMR_LEAGUES = [
  ["bronze", "Bronze", -Infinity, 1400], ["silver", "Silver", 1400, 1500],
  ["gold", "Gold", 1500, 1600], ["platinum", "Platinum", 1600, 1700],
  ["diamond", "Diamond", 1700, 1750], ["adept", "Adept", 1750, 1800],
  ["master", "Master", 1800, 1850], ["grandmaster", "Grand Master", 1850, Infinity]
];
function mmrLeague(p) {
  if (!p || p.prov || !Number.isFinite(p.mmr)) return "unranked";
  return MMR_LEAGUES.find((l) => p.mmr >= l[2] && p.mmr < l[3])[0];
}
function leagueSelect(id, value = "") {
  const ru = loc().startsWith("ru");
  const options = [["", uiText("Все лиги","All leagues")], ...MMR_LEAGUES.map((l) => [l[0], l[1] + " · " + (l[2] === -Infinity ? "<" + l[3] : l[3] === Infinity ? l[2] + "+" : l[2] + "–" + (l[3] - 1))]), ["unranked", uiText("Без лиги","Unranked")]];
  return '<label for="' + id + '">' + (uiText("Лига по MMR","MMR league")) + '</label><select id="' + id + '">' + options.map(([key, label]) => '<option value="' + key + '"' + (key === value ? ' selected' : '') + '>' + esc(label) + '</option>').join("") + '</select>';
}
// Where each emblem sits in the sprite (1536x1024), by league: left, top, right, bottom of its art. The wings of some reach
// into the next cell, so every emblem is cut to its own art instead of to a grid cell.
const LEAGUE_ART=[[91,114,352,454],[408,114,754,443],[795,104,1065,455],[1097,86,1515,455],[23,527,372,928],[384,522,730,928],[737,508,1110,935],[1106,477,1502,955]];
function leagueBadge(p){
  const key=mmrLeague(p),index=MMR_LEAGUES.findIndex(l=>l[0]===key),league=MMR_LEAGUES[index];
  if(!league)return '';
  const art=LEAGUE_ART[index],pad=6,x=art[0]-pad,y=art[1]-pad,bw=art[2]-art[0]+pad*2,bh=art[3]-art[1]+pad*2;
  const style='aspect-ratio:'+bw+'/'+bh+';background-image:url(__SITE_ASSETS__/img/league-emblems.png);background-size:'+(1536/bw*100).toFixed(3)+'% '+(1024/bh*100).toFixed(3)+'%;background-position:'+(x/(1536-bw)*100).toFixed(3)+'% '+(y/(1024-bh)*100).toFixed(3)+'%';
  return '<span class="mmr-league-icon" role="img" aria-label="'+esc(league[1])+'" title="'+esc(league[1])+'" style="'+style+'"></span>';
}
function leagueLadderRows(rows) {
  return rows.map(p=>ladderRows([p]).replace(playerCell(p),'<span class="league-player-inline">'+leagueBadge(p)+playerCell(p)+'</span>')).join('');
}
let LTAB = "season";
pages.ladder = async function() {
  app.innerHTML = `<div class="wrap"><main class="page">
    <div class="lhead"><header><h1>${t("ladder.title")}</h1><p>${t("ladder.sub")}</p></header>
    <div id="league-rewards-all">${leagueRewardsPanel()}</div></div>
    ${snapNote()}
    <div class="ptabs" role="tablist"><button type="button" role="tab" data-lt="season" aria-selected="${LTAB === "season"}">${t("season.tab")}</button><button type="button" role="tab" data-lt="all" aria-selected="${LTAB === "all"}">${t("season.allTime")}</button></div>
    <div id="lseason" ${LTAB === "season" ? "" : "hidden"}></div>
    <div id="lall" ${LTAB === "all" ? "" : "hidden"}>${poolSwitch()}<div class="filters">
      <label class="sr" for="lq">${t("ladder.search")}</label><input id="lq" type="search" placeholder="${t("ladder.search")}" autocomplete="off" spellcheck="false">
      <label class="sr" for="lr">${t("ladder.region")}</label>
      <select id="lr"><option value="">${t("ladder.allRegions")}</option>${["eu", "us", "kr", "cn", "unknown"].map((r) => `<option value="${r}">${t("regions." + r)}</option>`).join("")}</select>
      ${leagueSelect("ll")}
      ${me() ? `<button class="chipbtn" id="lme" type="button">${t("cab.findMe")}</button>` : ""}
    </div>
    <div id="lvb"></div><div class="panel"><div class="tablewrap" id="lt">${loadingBox()}</div><div class="pager" id="lp"></div></div></div>
  </main></div>`, app.querySelectorAll("[data-lt]").forEach((b) => b.onclick = () => {
    LTAB = b.dataset.lt, app.querySelectorAll("[data-lt]").forEach((x) => x.setAttribute("aria-selected", x === b)), $("#lseason").hidden = LTAB !== "season", $("#lall").hidden = LTAB !== "all", LTAB === "season" && !$("#lseason").innerHTML && seasonView($("#lseason"));
  }), LTAB === "season" && (loadMatches(!0).then(favRaces).catch(() => {
  }), seasonView($("#lseason")));
  // The season's view reads both ladders itself: waiting here for this one first only put the three
  // readings in a row.
  let lb;
  const lt = $("#lt");
  try {
    lb = await loadLadderPool(POOL.cur, (rows) => { lb = rows, route.current === "ladder" && lt.isConnected && render(); });
  } catch {
    $("#lt").innerHTML = errorBox();
    return;
  }
  loadMatches(!0).then((ms) => {
    favRaces(ms), route.current === "ladder" && render();
  }).catch(() => {
  });
  const per = 25;
  let page = 1;
  const league = $("#ll");
  league.onchange = () => { page = 1; const rewards=$("#league-rewards-all"); if(rewards)rewards.innerHTML=league.value==="unranked"?"":leagueRewardsPanel(league.value); render(); };
  const q = $("#lq"), reg = $("#lr"), saved = store.get("ladderRegion");
  saved && (reg.value = saved);
  const filtered = () => {
    const s = q.value.trim().toLowerCase(), r = reg.value;
    return lb.filter((p) => (!s || p.tag.toLowerCase().includes(s)) && (!r || regionKey(p.region) === r) && vPass(p.tag) && (!league.value || mmrLeague(p) === league.value));
  };
  function render() {
    const vb = $("#lvb");
    vb && (vb.innerHTML = verifyBar(lb), bindVerify(vb, () => {
      page = 1, render();
    }));
    const rows = filtered(), pages_ = Math.max(1, Math.ceil(rows.length / per));
    page > pages_ && (page = pages_), $("#lt").innerHTML = rows.length ? `<table class="lt">${ladderHead()}<tbody>${leagueLadderRows(rows.slice((page - 1) * per, page * per))}</tbody></table>` : `<div class="empty">${t("ladder.none")}</div>`, $("#lp").innerHTML = pages_ > 1 ? `<button id="pp" ${page <= 1 ? "disabled" : ""}>${t("ladder.prev")}</button><span class="muted">${t("ladder.page", { p: page, n: pages_ })}</span><button id="pn" ${page >= pages_ ? "disabled" : ""}>${t("ladder.next")}</button>` : "";
    const pp = $("#pp"), pn = $("#pn");
    pp && (pp.onclick = () => {
      page--, render();
    }), pn && (pn.onclick = () => {
      page++, render();
    });
  }
  q.oninput = () => {
    page = 1, render();
  }, q.onkeydown = (e) => {
    e.key === "Enter" && q.value.includes("#") && nav(href("player", q.value.trim()));
  }, reg.onchange = () => {
    store.set("ladderRegion", reg.value), page = 1, render();
  };
  const lme = $("#lme");
  lme && (lme.onclick = () => {
    q.value = "", reg.value = "", league.value = "";
    const i = filtered().findIndex((p) => sameTag(p.tag, me()));
    page = i >= 0 ? Math.floor(i / per) + 1 : 1, render();
    const tr = $("#lt tr.mine");
    tr && tr.scrollIntoView({ block: "center" });
  }), render();
};
