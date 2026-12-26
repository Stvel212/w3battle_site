const TTABS = ["info", "bracket", "table", "subs", "log", "manage"];
pages.tournament = async function(id, tab) {
  if (id === "new") {
    nav("/admin/tours/new", !0);
    return;
  }
  const here = pageHere();
  tab = TTABS.includes(tab) ? tab : "info", app.innerHTML = `<div class="wrap"><main class="page tours">${loadingBox()}</main></div>`;
  let x;
  try {
    [x] = await Promise.all([TAPI("get?id=" + encodeURIComponent(id)), loadLadder().catch(() => null)]);
  } catch (e) {
    if (!here()) return;
    $("main").innerHTML = `<a class="back" href="/tournaments">← ${t("tour.all")}</a>` + (e.status === 404 ? `<div class="panel empty">${t("tour.notFound")}</div>` : e.message === "no_service" ? `<div class="panel empty">${t("tour.noService")}</div>` : errorBox());
    return;
  }
  if (!here()) return;
  document.title = `${x.title} — ${t("tour.title")} — W3Battle`;
  const tabs = TTABS.filter((k) => k !== "manage" || x.me && x.me.canManage);
  tabs.includes(tab) || (tab = "info");
  const n = x.status === "registration" || x.status === "upcoming" ? tsz(x) : x.count;
  $("main").innerHTML = `<header class="panel thead">${'<span class="thead-i">' + tourIco("bracket") + "</span>"}<div><h1>${esc(x.title)}</h1><p>${tformat(x)} · ${t("tour.nPlayers", { n })}</p></div>
      <span class="thead-r">${tstatus(x)}<a class="btn ghost2 sm" href="/tournaments">${t("tour.all")}</a></span></header>

    <nav class="tfilter" role="tablist">${tabs.map((k) => `<a role="tab" href="/tournament/${x.id}/${k}" aria-selected="${k === tab}">${tourIco({ info: "info", bracket: "bracket", table: "trophy", log: "log", subs: "user", manage: "gear" }[k])}${t("tour.tabs." + k)}</a>`).join("")}</nav>
    <div id="tbody"></div>`;
  const box = $("#tbody");
  ({ info: tourInfo, bracket: tourBracket, table: tourTable, subs: tourSubs, log: tourLog, manage: tourManageTab })[tab](x, box);
  gameLinks();
};
function tourTicket(x) {
  const pct = x.progress.total ? Math.round(x.progress.done / x.progress.total * 100) : 0, n = x.status === "registration" || x.status === "upcoming" ? tcnt(x) + " / " + tsz(x) : x.count;
  return `<aside class="panel tticket"><div class="tprog"><span class="track big"><i style="width:${pct}%"></i></span><span class="small muted">${t("tour.lobbiesPlayed", { a: x.progress.done, b: x.progress.total })}</span><b class="small">${pct}%</b></div>
    ${tstatus(x)}<h2>${esc(x.title)}</h2><p class="muted">${tfmtName(x)} · ${t("tour.nPlayers", { n: x.status === "registration" || x.status === "upcoming" ? tsz(x) : x.count })}</p>
    <dl><div><dt>${t("tour.k.format")}</dt><dd>${tfmtName(x)}</dd></div><div><dt>${t("tour.k.players")}</dt><dd>${n}</dd></div><div><dt>${t("tour.k.days")}</dt><dd>${esc(x.days || "1")}</dd></div><div><dt>${t("tour.k.gameMode")}</dt><dd>${t("tour.gm." + (x.gameMode || "tournament"))}</dd></div>
      ${x.format === "swiss" ? `<div><dt>${t("tour.k.tours")}</dt><dd>${x.swissRounds}${x.finalTop ? " + " + t("tour.final").toLowerCase() : ""}</dd></div><div><dt>${t("tour.k.points")}</dt><dd>${(x.points || []).join(" / ")}</dd></div>` : x.format === "groups" ? `<div><dt>${t("tour.k.groupGames")}</dt><dd>${x.groupGames}</dd></div><div><dt>${t("tour.k.qual")}</dt><dd>${x.groupAdvance}</dd></div><div><dt>${t("tour.k.points")}</dt><dd>${(x.points || []).join(" / ")}</dd></div><div><dt>${t("tour.k.advance")}</dt><dd>${t("tour.advN", { n: x.advance })}</dd></div>` : `<div><dt>${t("tour.k.advance")}</dt><dd>${t("tour.advN", { n: x.advance })}</dd></div>`}
      <div><dt>${t("tour.k.rounds")}</dt><dd>${x.totalRounds}</dd></div><div><dt>${t("tour.k.seeding")}</dt><dd>${t("tour.seed." + (x.seeding || "mmr"))}</dd></div><div><dt>${t("tour.k.map")}</dt><dd>${esc(x.map || "—")}</dd></div></dl>
    <div class="tstub">${esc(x.map || "Survival Chaos")}</div></aside>`;
}
function tourInfo(x, box) {
  const me_ = x.me || {}, prizeOf = (p) => x.prizes && x.prizes[p - 1] || "";
  let hero = "";
  if (x.status === "finished" && x.champion) {
    const c = x.standings[0], days = Math.max(1, Math.round(((x.finishedAt || 0) - (x.startAt || x.startedAt || 0)) / 864e5));
    hero = `<section class="panel tchampbox"><div class="tcb-main"><span class="eyebrow">${t("tour.champion")} · ${tdateLong(x.finishedAt)}</span>
        <h2>${x.mode === "team" ? esc(x.champion) : tdot(c.bt) + tname(c.bt)}</h2>
        <div class="tcstats"><div><b>${tourIco("trophy")}${c.firsts}/${c.played}</b><span>${t("tour.firsts")}</span></div><div><b>${tourIco("hash")}${c.seed}</b><span>${t("tour.seedL")}</span></div><div><b>${tourIco("clock")}${days} ${t("tour.daysShort")}</b><span>${t("tour.lasted")}</span></div></div>
        ${prizeOf(1) ? `<span class="tfund big">${tourIco("money")}${esc(prizeOf(1))}</span>` : ""}
        <h3>${t("tour.path")}</h3><ol class="tpath">${x.championPath.map((p, i) => `<li><span class="tpn">${i + 1}</span><div><b>${roundTitle(x, p.round - 1)}</b>${p.group != null ? ` <span class="muted small">· ${t("tour.groupL", { g: GL(p.group) })}</span>` : ""} <span class="muted small">${t("tour.gameN", { n: p.lobby })} · ${t("tour.placeN", { n: p.place })}${p.game ? " · " : ""}</span>${tgame(p.game, p.matchId)}
          <div class="small"><span class="muted">${t("tour.beat")}:</span> ${p.rivals.map(r => playerLabel(r)).join(", ")}</div></div></li>`).join("")}</ol>
        <a class="small" href="/tournament/${x.id}/table">${t("tour.allPlaces", { n: x.standings.length })} →</a>
        <span class="tcup" aria-hidden="true">${tourIco("trophy")}</span></div>
      <div class="tpodium"><span class="eyebrow">${t("tour.prizewinners")}</span>${x.mode === "team" ? x.team.standings.slice(1, 4).map((p) => `<div class="tpz pz${p.place}"><span class="tpl">${p.place}</span>${p.place <= 3 ? `<span class="eyebrow">${t("tour.medal." + p.place)}</span>` : ""}<b>${esc(p.name)}</b><span class="small muted">${t("tour.placeN", { n: p.place })} · ${p.points} ${t("tour.pts")}</span>${prizeOf(p.place) ? `<span class="tfund">${esc(prizeOf(p.place))}</span>` : ""}</div>`).join("") : x.standings.slice(1, 4).map((p) => `<div class="tpz pz${p.place}"><span class="tpl">${p.place}</span>${p.place <= 3 ? `<span class="eyebrow">${t("tour.medal." + p.place)}</span>` : ""}
        <b>${tdot(p.bt)}${tname(p.bt)}</b><span class="small muted">${p.round === x.rounds.length ? t("tour.final") + ", " : ""}${t("tour.placeN", { n: p.place })} · ${t("tour.seedL")} #${p.seed} · ${t("tour.firstsShort")} ${p.firsts}/${p.played}</span>${prizeOf(p.place) ? `<span class="tfund">${esc(prizeOf(p.place))}</span>` : ""}</div>`).join("")}</div></section>`;
  } else if (x.status === "running" && x.mode === "team") {
    const all = x.team.sched.flatMap((r) => r.matches), next = all.filter((m) => !m.done).slice(0, 4);
    hero = `<section class="panel tnow"><span class="eyebrow">${t("tour.st.running")}</span><h2>${t("tour.lobbiesPlayed", { a: all.filter((m) => m.done).length, b: all.length })}</h2>
      <div class="tlobbymini">${next.map((m) => `<div class="tlm"><b>${t("tour.gameN", { n: m.id })}</b>${m.teams.map((idx, j) => `<span>${esc(x.team.teams[idx].name)}${m.reps[j] ? " · " + playerLabel(m.reps[j]) : ""}</span>`).join("")}</div>`).join("")}</div>
      <a class="btn ghost2" href="/tournament/${x.id}/bracket">${t("tour.openBracket")} →</a></section>`;
  } else if (x.status === "running" && !x.rounds.length) {
    hero = `<section class="panel tnow"><span class="eyebrow">${t("tour.st.running")}</span><h2>${t("tour.u_customNone")}</h2>${x.me && x.me.canManage ? `<a class="btn ghost2" href="/tournament/${x.id}/manage">${t("tour.tabs.manage")} →</a>` : ""}</section>`;
  } else if (x.status === "running") {
    const cur = x.rounds[x.rounds.length - 1], ri = x.rounds.length - 1;
    hero = `<section class="panel tnow"><span class="eyebrow">${t("tour.st.running")} · ${roundTitle(x, ri)} · ${t("tour.roundOf", { a: ri + 1, b: x.totalRounds })}</span>
      <h2>${t("tour.lobbiesLeft", { n: cur.lobbies.filter((l2) => !l2.done).length })}</h2>
      <div class="tlobbymini">${cur.lobbies.map((l2) => `<div class="tlm${l2.done ? " done" : ""}"><b>${l2.group != null ? t("tour.groupL", { g: GL(l2.group) }) + " · " : ""}${t("tour.gameN", { n: l2.id })}</b>${l2.players.map((p) => `<span>${p.place ? `<i class="tplc p${p.place}">${p.place}</i>` : ""}${playerLabel(p.bt)}</span>`).join("")}</div>`).join("")}</div>
      <a class="btn ghost2" href="/tournament/${x.id}/bracket">${t("tour.openBracket")} →</a></section>`;
  } else {
    const left = (x.startAt || 0) - Date.now(), open = tourRegOpen(x);
    hero = `<section class="panel tnow"><span class="eyebrow">${open ? t("tour.regOpen") : t("tour.st." + tshown(x))}</span>
      <h2>${x.startAt ? t("tour.startsAt", { d: tdate(x.startAt) }) : t("tour.noDate")}</h2>${left > 0 ? `<p class="tbigcd"><span class="muted">${t("tour.u_startsIn")}</span> ${tcd(x.startAt)}</p>` : ""}
      <div class="tprog"><span class="track big"><i style="width:${x.mode === "team" ? 100 : Math.min(100, Math.round(x.selected / x.size * 100))}%"></i></span><span><b>${x.count}</b> ${t("tour.registered")}${x.mode === "team" ? "" : ` · ${t("tour.selectedN", { a: x.selected, b: x.size })}`}</span></div>
      ${x.regEnd && (open || Date.now() >= x.regEnd) ? `<p class="small">${open ? t("tour.team.regClosesIn") + ": " + tcd(x.regEnd) : t("tour.team.regOver", { d: tdate(x.regEnd) })}</p>` : ""}
      <div class="treg">${!tourRegOpen(x) ? "" : me_.battletag ? me_.registered ? `<span class="pill ok">✓ ${t("tour.youIn")}</span><button class="btn ghost2" type="button" data-leave>${t("tour.leave")}</button>` : `<button class="btn primary" type="button" data-join>${t("tour.join")}</button>` : `${bnetButton()}<span class="muted small">${t("tour.loginToJoin")}</span>`}<span class="terr" role="alert"></span></div>
      ${x.players.length ? `<h3>${t("tour.participants")}</h3><div class="tchips">${x.players.map((p) => `<a class="tchip" href="${href("player", p.bt)}">${tdot(p.bt)}${playerLabel(p.bt)}${regBadge(p.bt)}${x.mode !== "team" && p.sel ? `<span class="tcap" title="${esc(t("tour.selected"))}">✓</span>` : ""}</a>`).join("")}</div>` : ""}</section>`;
  }
  // All the dates in the card of the status: start, end of the registration, creation, start and end of the games.
  const dates = `<div class="tdates"><p><b>${t("tour.start")}:</b> ${tdate(x.startAt)}</p>${x.regEnd ? `<p><b>${t("tour.team.regEnd")}:</b> ${tdate(x.regEnd)}</p>` : ""}<p class="muted small">${t("tour.created", { d: tdate(x.createdAt) })}${x.startedAt ? " · " + t("tour.startedAt", { d: tdate(x.startedAt) }) : ""}</p>${x.finishedAt ? `<p><b>${t("tour.end")}:</b> ${tdate(x.finishedAt)}</p>` : ""}</div>`;
  hero = hero.replace(/<\/section>\s*$/, dates + "</section>");
  const prizes = (x.prizes || []).map((p, i) => [i + 1, p]).filter(([, p]) => p);
  // Left, under the ticket: the organizer and the sponsors side by side, the prize fund below. The teams of a team tournament sit in the status card.
  const tleft = `<div class="tleft">${tourTicket(x)}<div class="tleftcards">
      <section class="panel tbox"><h3>${t("tour.organizer")}</h3><div class="torg">${x.organizer ? tname(x.organizer) : "—"}</div></section>
      <section class="panel tbox"><h3>${t("tour.sponsors")}</h3>${x.sponsors && x.sponsors.length ? `<div class="tchips">${x.sponsors.map((s) => `<span class="tchip">${playerLabel(s)}</span>`).join("")}</div>` : '<p class="muted">—</p>'}</section>
      <section class="panel tbox tprizebox"><h3>${t("tour.prizeFund")}${x.prizeFund ? ` <span class="tfund">${tourIco("money")}${esc(x.prizeFund)}</span>` : ""}</h3>${prizes.length ? `<ul class="tprizes">${prizes.map(([p, v]) => `<li><span>${t("tour.placeN", { n: p })}</span><b>${esc(v)}</b></li>`).join("")}</ul>` : `<p class="muted">${t("tour.noPrizes")}</p>`}</section>
    </div></div>`;
  x.mode === "team" && (hero = hero.replace('<section class="panel tnow">', '<section class="panel tnow tteamhero"><div class="tteamslot" id="tteamslot"></div>'));
  box.innerHTML = `<div class="tinfo">${tleft}<div class="tright"><div class="thero2">${hero}<aside class="tside" id="tside">
    <section class="panel tbox tsettings"><h3>${t("tour.gameSettings")}</h3>${tourSettingsImg(x.settingsImage, 'loading="lazy"')}</section>
    </aside></div>
    <div id="tteamfull"></div>
    ${x.desc ? `<section class="panel tbox"><h3>${t("tour.about")}</h3><div class="post-body">${bb(x.desc, !0)}</div></section>` : ""}
    ${x.rules ? `<section class="panel tbox"><h3>${t("tour.rules")}</h3><div class="post-body">${bb(x.rules, !0)}</div></section>` : ""}
  </div></div>`;
  x.mode === "team" && tourTeam(x, box);
  const err = box.querySelector(".terr"), act = async (path) => {
    try {
      await tact(x, path, {}, "info");
    } catch (e) {
      err && (err.textContent = TERR(e));
    }
  }, j = box.querySelector("[data-join]");
  j && (j.onclick = () => act("register"));
  const l = box.querySelector("[data-leave]");
  l && (l.onclick = () => act("unregister"));
}
// The Game Settings picture of a tournament: its own upload, or the standard one (tools/tournament-art.mjs). The width and
// the height hold its place until it is there. An upload has them in its id, …-571x774. The first two have not, and both are
// of that very size: any other without it is fitted into their place (.tsfit).
const tourSettingsPic = (id) => {
  if (!id) return { src: "/assets/tournament/settings-v1.webp", width: 558, height: 772, className: "" };
  const size = /-(\d+)x(\d+)$/.exec(id);
  return { src: "/tournaments/image?id=" + encodeURIComponent(id), width: size ? size[1] : 571, height: size ? size[2] : 774, className: size ? "" : "tsfit" };
};
const tourSettingsImg = (id, more) => {
  const p = tourSettingsPic(id);
  return `<img src="${p.src}" width="${p.width}" height="${p.height}"${p.className ? ` class="${p.className}"` : ""} alt="${esc(t("tour.gameSettings"))}" ${more}>`;
};
// A chosen picture as WebP up to 1600 px on its longer side and 2 MB, as the site stores it.
async function tourSettingsWebp(file) {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 8 * 1024 * 1024) throw new Error("bad_image");
  const bmp = await createImageBitmap(file).catch(() => { throw new Error("bad_image"); }), k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const cv = document.createElement("canvas");
  cv.width = Math.max(1, Math.round(bmp.width * k)), cv.height = Math.max(1, Math.round(bmp.height * k));
  cv.getContext("2d").drawImage(bmp, 0, 0, cv.width, cv.height), bmp.close();
  for (const q of [0.9, 0.8, 0.65]) {
    const blob = await new Promise((ok) => cv.toBlob(ok, "image/webp", q));
    if (!blob || blob.type !== "image/webp") throw new Error("bad_image");
    if (blob.size <= 2097152) return { blob, width: cv.width, height: cv.height };
  }
  throw new Error("image_too_large");
}
