function d2FanAccountCard(){
  const tag=AUTH.user?.battletag;
  return tag ? `<a class="fan-join fan-profile" href="/me"><img class="fan-profile-crest" src="/assets/chaos/survival-chaos-emblem-v2.svg" alt="" width="48" height="48"><small>ЛИЧНЫЙ ПРОФИЛЬ</small><strong>${esc(tag.split('#')[0])}</strong><span>МОЙ КАБИНЕТ →</span></a>` : `<a class="fan-join" href="/me"><strong>ВСТУПАЙ В БИТВУ</strong><span>ВОЙТИ ЧЕРЕЗ BATTLE.NET →</span></a>`;
}
// "Survival Chaos" on one line, the last word ("Reborn") centred under them.
function d2Title() {
  const w = t("d2.heroTitle").trim().split(/\s+/), last = w.length > 2 ? w.pop() : "";
  return last ? `<span class="d2t1">${esc(w.join(" "))}</span><span class="d2t2">${esc(last)}</span>` : esc(w.join(" "));
}
function d2ModernHomeShell() {
  return `<section class="hero d2hero">
      <div class="wrap">
        <div class="d2intro">
          <div class="d2brand"><div class="d2logo" aria-hidden="true">SC</div><h1 class="d2title">${d2Title()}</h1></div>
          <p class="lead">${t("d2.heroLead")}</p>
          <div class="cta"><a class="btn primary" href="/ladder">${t("d2.ctaLadder")}</a><a class="btn ghost" href="/tournaments">${t("nav.tournaments")}</a><button type="button" class="btn ghost" data-pal>${t("d2.findPlayer")}</button></div>
          <div class="facts" id="facts"><div><b>—</b><span>${t("hero.f.players")}</span></div><div><b>—</b><span>${t("hero.f.today")}</span></div><div><b>—</b><span>${t("hero.f.avg")}</span></div></div>
        </div>
        <div class="d2hero-stats">
          <article class="panel d2card" id="d2season"><h2>${t("d2.season")}</h2>${loadingBox()}</article>
          <section class="d2hero-races"><div class="sec-h"><h2>${t("home.meta")}</h2><a href="/stats">${t("nav.stats")}</a></div>${poolSwitch()}<div class="panel" id="h-meta">${loadingBox()}</div><p class="muted small">${t("home.metaNote", { n: 3 })}</p></section>
        </div>
      </div>
    </section>
    <div class="wrap"><main class="page d2home">
      ${snapNote()}
      <div id="h-me"></div>
      <div class="d2row3 d2home-community">
        <article class="panel d2card" id="d2tour"><h2>${t("nav.tournaments")}</h2>${loadingBox()}</article>
        <article class="panel d2card d2discord" id="d2discord">${discordCard()}</article>
      </div>
      <div class="d2chat">${chatPanel()}</div>
      <div class="grid2">
        <section><div class="sec-h"><h2>${t("d2.leaders")}</h2><a href="/ladder">${t("home.all")}</a></div>${poolSwitch()}<div class="panel tablewrap" id="h-top">${loadingBox()}</div></section>
        <div class="d2side">
          <section><div class="sec-h"><h2>${t("str.title")}</h2><a href="https://www.twitch.tv/directory/category/warcraft-iii" target="_blank" rel="noopener">${t("str.all")}</a></div><div class="panel strpanel" id="h-streams">${loadingBox()}</div></section>
        </div>
      </div>
      <section><div class="sec-h"><h2>${t("d2.recent")}</h2><span class="seg" id="hrt"></span><a href="/matches">${t("home.allm")}</a></div>${poolSwitch()}<div class="matches c2" id="h-recent">${loadingBox()}</div></section>
      <section class="d2news" id="d2news" hidden></section>
    </main></div>`;
}

function d2HomeShell(){return D2.fan ? d2FanHomeShell() : d2ModernHomeShell();}
function d2FanHomeShell() {
return `<div class="fan-home"><section class="fan-cover"><div class="fan-cover-art"></div><div class="fan-title"><span>WARCRAFT III COMMUNITY</span><h1>SURVIVAL<br><em>CHAOS</em></h1><p>Четыре армии. Одна арена. Один победитель.</p></div></section>
<main class="fan-layout wrap page d2home"><div class="fan-primary">
<a class="fan-feature" href="/guide"><div><span class="fan-tag">SURVIVAL CHAOS REBORN</span><h2>Твоя армия.<br>Твоя история.</h2><p>Вступай в битву за центр арены</p><span class="fan-feature-link">Начать играть <b>↗</b></span><span class="fan-feature-chapter">01 / ВСТУПЛЕНИЕ В АРЕНУ</span></div></a>
<div class="fan-ticker"><b>W3BATTLE</b><span>Рейтинг · Сезоны · Матчи · Сообщество</span><a href="/matches">Все матчи →</a></div>
<div class="d2chat fan-block fan-chat-priority">${chatPanel()}</div>
<section class="fan-block"><div class="sec-h"><h2>ПОСЛЕДНИЕ СРАЖЕНИЯ</h2><span class="seg" id="hrt"></span><a href="/matches">Все матчи →</a></div>${poolSwitch()}<div class="matches c2" id="h-recent">${loadingBox()}</div></section>
<section class="fan-block"><div class="sec-h"><h2>ЛЕГЕНДЫ АРЕНЫ</h2><a href="/ladder">Рейтинг →</a></div>${poolSwitch()}<div class="panel tablewrap" id="h-top">${loadingBox()}</div></section>
<section class="fan-block fan-streams"><div class="sec-h"><h2>НАБЛЮДАЙ ЗА ИГРОЙ</h2><a href="https://www.twitch.tv/directory/category/warcraft-iii" target="_blank" rel="noopener">Twitch ↗</a></div><div class="panel strpanel" id="h-streams">${loadingBox()}</div></section>
<section class="d2news" id="d2news" hidden></section>
</div><aside class="fan-sidebar">${d2FanAccountCard()}<div class="fan-side-links"><a href="/ladder"><i>01</i><strong>Рейтинг</strong><small>Путь к вершине</small><b aria-hidden="true">↗</b></a><a href="/tournaments"><i>02</i><strong>Турниры</strong><small>Сражайся за титул</small><b aria-hidden="true">↗</b></a><a href="/stats"><i>03</i><strong>Статистика</strong><small>Изучи свою игру</small><b aria-hidden="true">↗</b></a><a href="/guide"><i>04</i><strong>Как играть</strong><small>Твой первый бой</small><b aria-hidden="true">↗</b></a></div>
<div class="fan-race-art"><span>ЗНАЙ СВОЮ АРМИЮ</span><strong>Сила каждой расы</strong><a href="/stats">Исследовать →</a></div>
<article class="panel d2card" id="d2season"><h2>СЕЗОН АРЕНЫ</h2>${loadingBox()}</article>
<section class="fan-block"><div class="sec-h"><h2>РАСЫ НА АРЕНЕ</h2></div>${poolSwitch()}<div class="panel" id="h-meta">${loadingBox()}</div></section>
<article class="panel d2card" id="d2tour"><h2>ТУРНИРЫ</h2>${loadingBox()}</article><article class="panel d2card d2discord" id="d2discord">${discordCard()}</article>
<div class="facts" id="facts"><div><b>—</b><span>игроков</span></div><div><b>—</b><span>матчей сегодня</span></div><div><b>—</b><span>минут в игре</span></div></div></aside><div class="fan-personal">${snapNote()}<div id="h-me"></div></div></main></div>`;
}
async function d2HomeExtras(poolOnly = false) {
 if(!poolOnly){
  app.querySelectorAll("[data-pal]").forEach((b) => b.onclick = () => palette()), streamsPanel($("#h-streams")).catch(() => {
    const b = $("#h-streams");
    b && (b.innerHTML = errorBox());
  });
  }
  let ms = [];
  try {
    ms = (await loadMatches(true)).filter(inPool), await loadLadder().catch(() => null), await loadLadderPool().catch(() => null);
  } catch {
  }
  route.current !== "home" || !D2.on || ((async () => {
    const box = $("#d2season");
    if (box)
      try {
        const cur = seasonOf(nowRef()), { to } = seasonRange(cur.y, cur.q), res = await seasonStandings(cur.y, cur.q), { q } = rankSeason(res.players);
        if (!box.isConnected) return;
        box.innerHTML = `<h2>${t("season.name", { q: cur.q })} · ${cur.y}</h2>${poolSwitch()}<p class="muted small">${countdown(to - nowRef())}</p>
        ${q.length ? `<ol class="d2top">${q.slice(0, 5).map((p) => `<li><span class="d2r r${p.rank}">${p.rank}</span><a href="${href("player", p.tag)}">${playerLabel(p.tag)}</a>${regBadge(p.tag)}<b class="num">${Math.round(p.pts)}</b></li>`).join("")}</ol>` : `<p class="muted">${t("season.noGames")}</p>`}
        <a class="d2more" href="/ladder">${t("d2.seasonTable")}</a>`;
      } catch {
        box.innerHTML = `<h2>${t("d2.season")}</h2><p class="muted">${t("d2.noData")}</p>`;
      }
  })(), (async () => {
    const box = $("#d2tour");
    if (box)
      try {
        const list = (await TAPI("list")).tournaments, pick = list.find((x) => x.status === "running") || list.filter((x) => x.status === "registration").sort((a, b) => (a.startAt || 9e15) - (b.startAt || 9e15))[0] || list.find((x) => x.status === "finished");
        if (!box.isConnected) return;
        if (!pick) {
          box.innerHTML = `<h2>${t("nav.tournaments")}</h2><p class="muted">${t("tour.none")}</p>`;
          return;
        }
        const pct = pick.status === "registration" ? Math.round(pick.count / pick.size * 100) : pick.progress.total ? Math.round(pick.progress.done / pick.progress.total * 100) : 0;
        box.innerHTML = `<h2>${t("nav.tournaments")}</h2><a class="d2tlink" href="/tournament/${pick.id}">${tstatus(pick.status)}<b>${esc(pick.title)}</b><span class="muted small">${tformat(pick)}</span>
        ${pick.status === "finished" && pick.champion ? `<span class="d2champ">${t("tour.champion")}: ${playerLabel(pick.champion)}</span>` : `<span class="tprog"><span class="track"><i style="width:${pct}%"></i></span><span class="small">${pick.status === "registration" ? `${pick.count}/${pick.size} ${t("tour.registered")} · ${tdate(pick.startAt)}` : t("tour.lobbiesPlayed", { a: pick.progress.done, b: pick.progress.total })}</span></span>`}</a>
        <a class="d2more" href="/tournaments">${t("tour.all")}</a>`;
      } catch {
        box.innerHTML = `<h2>${t("nav.tournaments")}</h2><p class="muted">${t("d2.noData")}</p>`;
      }
  })());
}
// The community lives on Discord: an invitation card on the home page.
function discordCard() {
  return `<div class="dchead"><span class="dcico" aria-hidden="true"><svg viewBox="0 0 24 24">${NAV_ICO.discord}</svg></span><h2>${t("d2.discord.title")}</h2></div>
    <p class="muted">${t("d2.discord.text")}</p>
    <div class="dctags"><span>${t("d2.discord.p1")}</span><span>${t("d2.discord.p2")}</span><span>${t("d2.discord.p3")}</span></div>
    <a class="btn primary dcjoin" href="${DISCORD_URL}" target="_blank" rel="noopener">${t("d2.discord.join")}<i aria-hidden="true">↗</i></a>`;
}
