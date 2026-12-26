const pages = {};
// The numbers at the top of the home page: the current patch (the newest version in the games, fixes counted to
// their patch), the players of both platforms with at least one game, and the games and their average length in the
// patch. The server counts them over the whole history (src/home-facts.js) and answers with a few bytes: counting
// them here took every day of the history, 4.3 MB on 22 December 2026 and more each day. The history is loaded by
// the pages that show games, never by this one. Moderators and admins see the void and unreported games on every
// page, so their numbers count those too.
const HOME_FACTS = { held: null, at: 0, loading: null };
const readHomeFacts = () => HOME_FACTS.loading ||= getJSON("/v1/home-facts").then((r) => r.json()).then((facts) => {
  HOME_FACTS.at = Date.now();
  return HOME_FACTS.held = facts;
}).finally(() => { HOME_FACTS.loading = null; });
// The four of them, with a dash each before they are known: the same words from the first frame, and each number in a place
// as wide as the widest there can be: of fours, the widest digit in the old design's font for numbers. The minutes were
// named only with the number, and a longer word took a line more.
const homeFactsHtml = (facts) => [
  ["4.44m", facts?.patch, t("hero.f.patch")],
  [fmtInt(44444), facts && fmtInt(facts.players), t("hero.f.players")],
  [fmtInt(44444), facts && fmtInt(facts.games), t("hero.f.patchGames")],
  [44, facts?.average_ms && Math.round(facts.average_ms / 6e4), `${t("hero.f.avg")}, ${t("common.min")}`]
].map(([widest, now, word]) => `<div><b data-widest="${widest}">${esc(now || "—")}</b><span>${word}</span></div>`).join("");
function homeFactsWrite(answer) {
  const f = $("#facts");
  f && (f.innerHTML = homeFactsHtml(answer[isStaff() ? "staff" : "visitors"]));
}
// The page is drawn again when the sign-in is known: the numbers held are written at once, with no second reading.
// An answer that does not come leaves the dashes, or the numbers there.
const homeFactsDraw = () => heldCopy(HOME_FACTS.held, HOME_FACTS.at, readHomeFacts, homeFactsWrite).then(homeFactsWrite).catch(() => {});
pages.home = async function(poolOnly = false) {
  const poolAtStart=POOL.cur;
  if(!poolOnly){
  app.innerHTML = d2HomeShell(), chatStart(), newsHome(), d2HomeExtras();
  }else{
    app.querySelectorAll("[data-pool]").forEach(b=>{const active=b.dataset.pool===POOL.cur;b.setAttribute("aria-checked",active);b.setAttribute("aria-pressed",active);});
    d2HomeExtras(true);
  }
  homeFactsDraw();
  try {
    const lb = await loadLadderPool(POOL.cur, () => { route.current === "home" && pages.home(true); });
    if(poolAtStart!==POOL.cur)return;
    const hm = $("#h-me"), mine = POOL.cur === "ladder" && me() && lb.find((p) => sameTag(p.tag, me()));
    if (hm && mine) {
      const above = lb.filter(p => p.rank < mine.rank).at(-1);
      hm.innerHTML = `<a class="panel mebar" href="${href("player", mine.tag)}"><span class="mebar-n">${rankBadge(mine.rank) || "#" + mine.rank}</span>
        <span><b>${playerLabel(mine.tag)}</b> · MMR <span class="num">${mine.mmr}</span>${above ? ` · ${t("cab.toNext", { n: above.mmr - mine.mmr + 1, r: above.rank })}` : ` · ${t("cab.top1")}`}</span><span class="go">${t("cab.myProfile")} →</span></a>`;
    }
  } catch (e) {
    console.error(e);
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
// into the next cell, so every emblem is cut to its own art instead of to a grid cell. The page is sent the sprite at half
// that size (tools/league-art.mjs): the shares below fit any size of the same proportions.
const LEAGUE_ART=[[91,114,352,454],[408,114,754,443],[795,104,1065,455],[1097,86,1515,455],[23,527,372,928],[384,522,730,928],[737,508,1110,935],[1106,477,1502,955]];
function leagueBadge(p){
  const key=mmrLeague(p),index=MMR_LEAGUES.findIndex(l=>l[0]===key),league=MMR_LEAGUES[index];
  if(!league)return '';
  const art=LEAGUE_ART[index],pad=6,x=art[0]-pad,y=art[1]-pad,bw=art[2]-art[0]+pad*2,bh=art[3]-art[1]+pad*2;
  const style='aspect-ratio:'+bw+'/'+bh+';background-image:url(/assets/league/emblems-v1.webp);background-size:'+(1536/bw*100).toFixed(3)+'% '+(1024/bh*100).toFixed(3)+'%;background-position:'+(x/(1536-bw)*100).toFixed(3)+'% '+(y/(1024-bh)*100).toFixed(3)+'%';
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
  }), ladderRaces(LTAB === "season" ? seasonView($("#lseason")) : loadLadderPool(POOL.cur).catch(() => null));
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
