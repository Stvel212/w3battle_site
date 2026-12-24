// Team tournament: teams of three, one representative of a team in a match. The organizer names the captains;
// when all of them are ready the pick room opens: rolls, then the snake order of picks, no time limit.
const tourRegOpen = (x) => x.status === "registration" && !(x.regEnd && Date.now() >= x.regEnd);
const tlc = (s) => String(s || "").toLowerCase();
// The number of places: a team tournament takes any number of applications.
const tcnt = (x) => x.mode === "team" ? x.count : x.selected ?? x.count;
const tsz = (x) => x.mode === "team" ? "∞" : x.size;
const tdName = (bt) => String(bt || "").split("#")[0];
const TD = { x: null, off: 0, last: 0, poll: 0, tick: 0 };

function tdStop() {
  clearInterval(TD.poll), TD.poll = 0;
}
// The organizer edits the players of the teams (the teams are not in the pick room then): a player is exchanged for
// a player of another team, or replaced by an applicant or a substitute; another member is named the captain.
const TE = { edit: 0 };
const tteamCanEdit = (x) => !!(x.me && x.me.canManage) && ["registration", "upcoming", "running"].includes(x.status) && x.team.teams.length > 0 && !(x.team.draft && ["roll", "pick"].includes(x.team.draft.phase));
const tteamEditing = (x) => tteamCanEdit(x) && TE.edit === x.id;
function tteamEditBar(x) {
  if (!tteamCanEdit(x)) return "";
  const on = tteamEditing(x);
  return `<div class="tbbar"><span class="muted small">${on ? t("tour.team.rosterHint") : ""}</span><button type="button" class="btn ${on ? "primary" : "ghost2"} sm" data-tmedit>${on ? t("tour.team.editDone") : "✎ " + t("tour.team.editRoster")}</button></div><p class="terr" data-tmerr role="alert"></p>`;
}
function tteamMember(x, tm, i, m) {
  const T = x.team, cap = tlc(tm.captain) === tlc(m);
  const base = `${tdot(m)}${tname(m)}${cap ? `<span class="tcap">★ ${t("tour.team.captain")}</span>` : ""}`;
  if (!tteamEditing(x)) return `<li>${base}</li>`;
  const others = T.teams.map((o, j) => j === i ? "" : `<optgroup label="${esc(o.name)}">${o.members.map((b) => `<option value="${esc(b)}">${esc(tdName(b))} · ${esc(o.name)}</option>`).join("")}</optgroup>`).join("");
  const bench = (x.bench || []).length ? `<optgroup label="${esc(t("tour.team.rosterBench"))}">${x.bench.map((b) => `<option value="${esc(b)}">${esc(tdName(b))}</option>`).join("")}</optgroup>` : "";
  return `<li class="tmedit">${base}<span class="tmctl"><select data-tmswap="${esc(m)}" aria-label="${esc(t("tour.team.replaceWith"))}"><option value="">${esc(t("tour.team.replaceWith"))}</option>${others}${bench}</select>${cap ? "" : `<button type="button" class="btn ghost2 sm" data-tmcap="${i}" data-bt="${esc(m)}" title="${esc(t("tour.team.makeCaptain"))}">★</button>`}</span></li>`;
}
function tteamBind(x, host) {
  const err = host.querySelector("[data-tmerr]"), run = async (body) => {
    try {
      await TAPI("action", Object.assign({ id: x.id }, body)), tgo(x.id, "info");
    } catch (e) {
      err && (err.textContent = TERR(e));
    }
  };
  host.querySelectorAll("[data-tmedit]").forEach((b) => b.onclick = () => (TE.edit = tteamEditing(x) ? 0 : x.id, tgo(x.id, "info")));
  host.querySelectorAll("[data-tmswap]").forEach((s) => s.onchange = () => s.value && run({ action: "swap", out: s.dataset.tmswap, in: s.value }));
  host.querySelectorAll("[data-tmcap]").forEach((b) => b.onclick = () => run({ action: "captain", team: +b.dataset.tmcap, battletag: b.dataset.bt }));
}
// One line of the room's log, worded in the language of the viewer.
function tdLine(e) {
  if (e.k === "msg") return `<b>${esc(e.who)}</b>: ${esc(e.text)}`;
  return t("tour.team.log." + e.k, { who: esc(e.who || ""), v: e.v, team: esc(e.team || ""), n: e.n, of: e.of, bt: esc(e.bt || ""), list: esc((e.list || []).map((s, i) => `${i + 1}. ${s}`).join(", ")), auto: e.auto ? " " + t("tour.team.log.auto") : "" });
}
async function tdSend(body, err) {
  try {
    await TAPI("team", Object.assign({ id: TD.x.id }, body)), await tdFetch();
  } catch (e) {
    err.textContent = TERR(e);
  }
}
async function tdFetch() {
  TD.last = Date.now();
  const y = await TAPI("get?id=" + TD.x.id);
  if (!y.team) return;
  TD.x = y, TD.off = y.team.now - Date.now(), tdDraw();
}
function tdDraw() {
  const x = TD.x, T = x.team, d = T.draft, me = T.capIdx, nowEl = $("#tdnow");
  if (!nowEl) return void tdStop();
  const phase = d ? d.phase : "ready", myTurn = phase === "pick" && d.seq[d.pos] === me, err = $("#tderr");
  // What stands at the end of a row: a button and what is said before it go to the next line together (.tpend).
  const end = (said, button) => button ? `<span class="tpend">${said}${button}</span>` : said;
  const cap = (tm) => `${tm.captain ? tdot(tm.captain) + "<b>" + esc(tdName(tm.captain)) + "</b>" : '<b class="muted">—</b>'} <span class="muted small">${esc(tm.name)}</span>`;
  nowEl.innerHTML = phase === "pick" ? `<div class="tdbig"><span>${t("tour.team.picks")}</span><b>${esc(tdName(T.teams[d.seq[d.pos]].captain))}</b><small>${t("tour.team.pickN", { n: d.pos + 1, of: d.seq.length })}</small></div>` : phase === "done" ? `<h3>${t("tour.team.done")}</h3>` : phase === "roll" ? `<h3>${t("tour.team.rollTitle")}</h3>` : `<h3>${t("tour.team.readyTitle")}</h3>`;
  let main = "";
  if (phase === "ready") {
    main = `<ul class="tplist">${T.teams.map((tm, i) => `<li>${cap(tm)} ${end(tm.ready ? `<span class="pill ok">✓ ${t("tour.team.ready")}</span>` : `<span class="muted small">${t("tour.team.waiting")}</span>`, me === i ? `<button type="button" class="btn ${tm.ready ? "ghost2" : "primary"} sm" data-ready="${tm.ready ? 0 : 1}">${tm.ready ? t("tour.team.notReady") : t("tour.team.readyBtn")}</button>` : x.me && x.me.canManage && tm.captain ? `<button type="button" class="btn ${tm.ready ? "ghost2" : "primary"} sm" data-ready="${tm.ready ? 0 : 1}" data-rteam="${i}" title="${esc(t("tour.team.readyAdminTip"))}">${tm.ready ? t("tour.team.notReady") : t("tour.team.readyBtn")} · ${t("tour.team.asAdmin")}</button>` : "")}</li>`).join("")}</ul><p class="muted small">${t("tour.team.readyHint")}</p>`;
  } else if (phase === "roll") {
    main = `<ul class="tplist">${T.teams.map((tm, i) => `<li>${cap(tm)} ${end(`<span class="tdroll">${tm.rolls.length ? tm.rolls.join(" → ") : "—"}</span>${tm.needsRoll && tm.rolls.length ? `<span class="muted small">${t("tour.team.tie")}</span>` : ""}`, me === i && tm.needsRoll ? `<button type="button" class="btn primary sm" data-roll>${t("tour.team.roll")}</button>` : "")}</li>`).join("")}</ul><p class="muted small">${t("tour.team.rollHint")}</p>`;
  } else {
    const order = d.order.map((i) => `<span class="tchip">${esc(tdName(T.teams[i].captain))}</span>`).join("");
    main = `<p class="small"><span class="muted">${t("tour.team.orderL")}:</span> ${order}</p>${phase === "done" ? tteamEditBar(x) : ""}
      <div class="tteamgrid">${T.teams.map((tm, i) => `<div class="tteam${me === i ? " mine" : ""}${phase === "pick" && d.seq[d.pos] === i ? " now" : ""}"><h4>${esc(tm.name)} <span class="muted small">${tm.members.length}/3</span></h4><ul class="tplist">${tm.members.map((m) => tteamMember(x, tm, i, m)).join("")}</ul></div>`).join("")}</div>
      ${phase === "pick" && T.pool.length ? `<h4>${t("tour.team.pool")} · ${T.pool.length}</h4><div class="tchips">${T.pool.map((bt) => myTurn ? `<button type="button" class="tchip" data-dpick="${esc(bt)}">${tdot(bt)}${playerLabel(bt)}</button>` : `<span class="tchip">${tdot(bt)}${playerLabel(bt)}</span>`).join("")}</div>` : ""}`;
  }
  $("#tdmain").innerHTML = main + (me >= 0 && (phase === "ready" || phase === "roll") ? `<p><button type="button" class="btn ghost2 sm danger" data-resign>${t("tour.team.resign")}</button></p>` : "") + (T.teams.some((tm) => !tm.captain) ? `<p class="muted small">${t("tour.team.noCaptainYet")}</p>` : "");
  const log = $("#tdlog"), stick = log.scrollTop + log.clientHeight >= log.scrollHeight - 8;
  log.innerHTML = d ? d.log.map((e) => `<p class="tdl tdk-${e.k}"><span class="muted small">${fmtWhen(e.at, { date: false, sec: true })}</span> ${tdLine(e)}</p>`).join("") : `<p class="muted small">${t("tour.team.chatWait")}</p>`;
  stick && (log.scrollTop = log.scrollHeight);
  $("#tdsay").hidden = !(d && me >= 0);
  $("#tdmain").querySelectorAll("[data-ready]").forEach((b) => b.onclick = () => tdSend({ op: "ready", value: b.dataset.ready === "1", ...(b.dataset.rteam !== undefined ? { team: +b.dataset.rteam } : {}) }, err));
  $("#tdmain").querySelectorAll("[data-resign]").forEach((b) => b.onclick = () => {
    if (b.dataset.sure !== "1") return void (b.dataset.sure = "1", b.textContent = t("adm.sure") + " " + b.textContent);
    tdSend({ op: "resign" }, err).then(() => tgo(TD.x.id, "info"));
  });
  $("#tdmain").querySelectorAll("[data-roll]").forEach((b) => b.onclick = () => tdSend({ op: "roll" }, err));
  $("#tdmain").querySelectorAll("[data-dpick]").forEach((b) => b.onclick = () => tdSend({ op: "draftpick", bt: b.dataset.dpick }, err));
  d && d.phase === "done" && (tdStop(), tteamBind(x, $("#tdmain")));
}
// The room: the readiness of the captains, the rolls, the picks and the chat; live while it is on the page.
function tourRoom(x, host) {
  tdStop();
  host.innerHTML = `<h3>${t("tour.team.room")}</h3><div id="tdnow"></div><div class="tdgrid"><div id="tdmain"></div><div class="tdchat"><div class="tdlog" id="tdlog"></div><form id="tdsay" class="tdsay" hidden><input maxlength="200" placeholder="${esc(t("tour.team.chatPh"))}" autocomplete="off"><button class="btn ghost2 sm" type="submit">${t("tour.team.send")}</button></form></div></div><p class="terr" id="tderr" role="alert"></p>`;
  TD.x = x, TD.off = x.team.now - Date.now(), TD.last = Date.now();
  $("#tdsay").onsubmit = (e) => {
    e.preventDefault();
    const input = e.target.querySelector("input"), text = input.value.trim();
    text && (input.value = "", tdSend({ op: "say", text }, $("#tderr")));
  };
  tdDraw();
  TD.poll = setInterval(() => tdFetch().catch(() => {}), 2500);
}

// The info tab: the registration time, the room, the teams, the team table.
function tourTeam(x, box) {
  tdStop();
  const host = box.querySelector("#tteamfull") || box.querySelector(".tright");
  if (!host || !x.team) return;
  const T = x.team, live = ["registration", "upcoming", "running"].includes(x.status), sec = document.createElement("section");
  sec.className = "panel tbox tteams";
  const reg0 = x.regEnd ? `<p class="small ${tourRegOpen(x) ? "" : "muted"}">${tourRegOpen(x) ? t("tour.team.regClosesIn") + ": " + tcd(x.regEnd) + " (" + tdate(x.regEnd) + ")" : t("tour.team.regOver", { d: tdate(x.regEnd) })}</p>` : "";
  const cards = T.teams.map((tm, i) => {
    const mine = T.capIdx === i || T.myTeam === i;
    return `<div class="tteam${mine ? " mine" : ""}"><h4>${esc(tm.name)}${mine ? ` <span class="pill ok">${t("tour.team.yours")}</span>` : ""} <span class="muted small">${tm.members.length}/3</span></h4>
      <ul class="tplist">${tm.members.map((m) => tteamMember(x, tm, i, m)).join("")}</ul>
      </div>`;
  }).join("");
  const played = T.standings.some((r) => r.played), room = T.teams.length && !T.adminTeams && (T.draft || ["registration", "upcoming"].includes(x.status));
  sec.innerHTML = `<h3>${t("tour.team.teams")} · ${T.count}</h3>
    ${room ? '<div class="tdraft" id="tdraft"></div>' : ""}
    ${T.teams.length ? `<p class="muted small">${t("tour.team.rule")}</p>${room ? "" : `${tteamEditBar(x)}<div class="tteamgrid">${cards}</div>`}` : `<p class="muted">${t("tour.team.noTeams")}</p>`}
    ${played ? `<h3>${t("tour.team.standings")}</h3><div class="tablewrap"><table class="mgt"><thead><tr><th>#</th><th>${t("tour.team.team")}</th><th class="n">${t("tour.firstsShort")}</th></tr></thead><tbody>${T.standings.map((r) => `<tr class="${x.status === "finished" && r.place === 1 ? "pz1" : ""}"><td>${r.place}</td><td>${esc(r.name)}</td><td class="n"><b>${r.firsts}</b>/${r.played}</td></tr>`).join("")}</tbody></table></div>` : ""}
    <p class="terr" role="alert"></p>`;
  host.appendChild(sec);
  room || tteamBind(x, sec);
  // The short card beside the organizer: the number of teams and who leads them.
  const mini = box.querySelector("#tteamslot"), card = document.createElement("section");
  card.className = "panel tbox tteamsum";
  card.innerHTML = `<h3>${t("tour.team.teams")} · ${T.count}</h3>${T.teams.length ? `<div class="tchips">${T.teams.map((tm) => `<span class="tchip">${esc(tm.name)}${tm.captain ? ' <span class="tcap">★</span>' : ""}</span>`).join("")}</div>` : `<p class="muted">${t("tour.team.noTeams")}</p>`}`;
  mini && mini.insertBefore(card, mini.firstChild);
  room && tourRoom(x, sec.querySelector("#tdraft"));
}

// The manage tab: after the registration the organizer names the captains; the matches are on the Bracket tab.
function tourTeamManage(x, box) {
  if (!x || !x.team) return;
  const sec = document.createElement("section");
  sec.className = "panel tbox tteamsm";
  const T = x.team, st = x.status, started = T.draft && T.draft.phase !== "ready";
  // The applicants no team took: they go to the reserve when the organizer confirms the full teams.
  const rest = x.players.filter((p) => !T.teams.some((tm) => tm.members.some((m) => tlc(m) === tlc(p.bt)))).length;
  if ((st === "registration" || st === "upcoming") && T.adminTeams) {
    // The admin's own teams: no captains' form (it would keep only the captains), only the confirmation.
    if (!(tourTeamFrozen(x) && (st === "registration" || rest > 0))) return;
    sec.innerHTML = `<div class="tresa"><span class="muted small">${t("tour.team.confirmHint", { n: rest })}</span><button type="button" class="btn primary" data-confirmteams>${t("tour.team.confirm")}</button></div><p class="terr" role="alert"></p>`;
  } else if (st === "registration" || st === "upcoming") {
    {
      const opts = (cur) => `<option value="">—</option>` + x.players.map((p) => `<option value="${esc(p.bt)}"${tlc(cur) === tlc(p.bt) ? " selected" : ""}>${esc(p.bt)}</option>`).join("");
      sec.innerHTML = `<h3>${t("tour.team.arrange")}</h3><p class="muted small">${t("tour.team.arrangeHint", { n: T.count })}</p>${tourRegOpen(x) ? `<p class="muted small">${t("tour.team.needReg")}</p>` : ""}
        ${started ? `<p class="muted">${t("tour.err.draft_started")}</p>` : ""}
        ${Array.from({ length: T.count }, (_, i) => `<div class="mgrow"><label class="tf"><span>${t("tour.team.captainN", { n: i + 1 })}</span><select data-cap="${i}"${started ? " disabled" : ""}>${opts(T.teams[i] && T.teams[i].captain)}</select></label><label class="tf"><span>${t("tour.team.teamName")}</span><input data-tn="${i}" maxlength="24" value="${esc(T.teams[i] ? T.teams[i].name : "")}" placeholder="${esc(t("tour.team.autoName"))}"${started ? " disabled" : ""}></label></div>`).join("")}
        ${tourTeamFrozen(x) && (st === "registration" || rest > 0) ? `<div class="tresa"><span class="muted small">${t("tour.team.confirmHint", { n: rest })}</span><button type="button" class="btn primary" data-confirmteams>${t("tour.team.confirm")}</button></div>` : ""}
        <div class="tresa"><span class="terr" role="alert"></span>${T.teams.length ? `<button type="button" class="btn ghost2" data-resetdraft>${t("tour.team.resetDraft")}</button>` : ""}<button type="button" class="btn primary" data-saveteams${started ? " disabled" : ""}>${t("tour.team.saveTeams")}</button></div>`;
    }
  } else return;
  box.insertBefore(sec, box.querySelector("#tform"));
  const err = sec.querySelector(".terr"), run = async (body) => {
    try {
      await TAPI("action", Object.assign({ id: x.id }, body)), tgo(x.id, "manage");
    } catch (e) {
      err && (err.textContent = TERR(e));
    }
  };
  const save = sec.querySelector("[data-saveteams]");
  save && (save.onclick = () => run({ action: "teams", teams: Array.from({ length: T.count }, (_, i) => {
    const captain = sec.querySelector(`[data-cap="${i}"]`).value;
    return { name: sec.querySelector(`[data-tn="${i}"]`).value.trim(), captain, members: captain ? [captain] : [] };
  }) }));
  const confirmBtn = sec.querySelector("[data-confirmteams]");
  confirmBtn && (confirmBtn.onclick = () => confirm(t("tour.team.confirmAsk")) && run({ action: "confirmteams" }));
  const reset = sec.querySelector("[data-resetdraft]");
  reset && (reset.onclick = () => run({ action: "resetdraft" }));
}

// The site admin's own rosters: any applicant (or substitute) into any team with a free place, or back out of it.
function tourTeamAssign(x, box) {
  if (!x || !x.team || !(typeof isAdmin === "function" && isAdmin()) || !["registration", "upcoming", "running"].includes(x.status)) return;
  const T = x.team, busy = !T.adminTeams && !!(T.draft && ["roll", "pick"].includes(T.draft.phase));
  const teams = T.teams.length ? T.teams : Array.from({ length: T.count }, (_, i) => ({ name: `Team ${i + 1}`, captain: null, members: [] }));
  const inTeam = (bt) => teams.some((tm) => tm.members.some((m) => tlc(m) === tlc(bt)));
  const free = [...x.players.map((p) => p.bt), ...(x.subs || []).map((p) => p.bt)].filter((bt) => !inTeam(bt));
  const sec = document.createElement("section");
  sec.className = "panel tbox tteamsm";
  sec.innerHTML = `<h3>${t("tour.team.assignTitle")}</h3>
    <label class="tf tchk"><input type="checkbox" data-asmode${T.adminTeams ? " checked" : ""}><span>${t("tour.team.adminOnly")}</span></label>
    <p class="muted small">${t(T.adminTeams ? "tour.team.adminOnlyOn" : "tour.team.adminOnlyOff")}</p>
    <p class="muted small">${t("tour.team.assignHint")}</p>
    ${busy ? `<p class="muted">${t("tour.err.draft_started")}</p>` : ""}
    <div class="tteamgrid">${teams.map((tm, i) => `<div class="tteam"><h4>${esc(tm.name)} <span class="muted small">${tm.members.length}/3</span></h4>
      <ul class="tplist">${tm.members.map((m) => `<li>${tdot(m)}${tname(m)}${tlc(tm.captain) === tlc(m) ? `<span class="tcap">★ ${t("tour.team.captain")}</span>` : busy ? "" : `<button type="button" class="btn ghost2 sm" data-ascap="${i}" data-bt="${esc(m)}" title="${esc(t("tour.team.makeCaptain"))}">★</button>`}${busy ? "" : `<button type="button" class="linkbtn danger" data-asout="${esc(m)}" title="${esc(t("tour.team.assignOut"))}">✕</button>`}</li>`).join("")}</ul>
      ${busy || tm.members.length >= 3 || !free.length ? "" : `<select data-asin="${i}" aria-label="${esc(t("tour.team.assignAdd"))}"><option value="">${esc(t("tour.team.assignAdd"))}</option>${free.map((bt) => `<option value="${esc(bt)}">${esc(bt)}</option>`).join("")}</select>`}</div>`).join("")}</div>
    <p class="terr" role="alert"></p>`;
  box.insertBefore(sec, box.querySelector("#tform"));
  const err = sec.querySelector(".terr"), run = async (body) => {
    try {
      await TAPI("action", Object.assign({ id: x.id }, body)), tgo(x.id, "manage");
    } catch (e) {
      err.textContent = TERR(e);
    }
  };
  sec.querySelectorAll("[data-asin]").forEach((s) => s.onchange = () => s.value && run({ action: "assign", team: +s.dataset.asin, battletag: s.value }));
  sec.querySelectorAll("[data-asout]").forEach((b) => b.onclick = () => run({ action: "unassign", battletag: b.dataset.asout }));
  sec.querySelectorAll("[data-ascap]").forEach((b) => b.onclick = () => run({ action: "captain", team: +b.dataset.ascap, battletag: b.dataset.bt }));
  const mode = sec.querySelector("[data-asmode]");
  mode.onchange = () => run({ action: "adminteams", on: mode.checked });
}

// --- The bracket of a team tournament: tours of matches, no knockout ---------------------------------------
const TBV = { edit: 0 };
// The bracket as the visitors see it: GAME 1 … GAME N side by side, under each the teams that play it (as the
// organizers' spreadsheet), with the place, the points and who played for the team once the game is known.
function tourTeamPretty(x) {
  const T = x.team;
  if (!T.sched.length) return `<div class="panel empty">${t("tour.team.noGrid")}</div>`;
  const all = T.sched.flatMap((r) => r.matches.map((m) => ({ m, tour: r.n }))), done = all.filter((g) => g.m.done).length, pts = x.points || [];
  const cell = (m, idx, j) => {
    const rep = m.reps[j], place = m.places && rep ? m.places[rep] : m.places ? 0 : m.winner === idx ? 1 : m.winner != null ? pts.length : 0, win = m.winner === idx;
    return `<div class="tgg-t${win ? " win" : place ? " p" + place : ""}${T.myTeam === idx ? " me" : ""}"><i class="tpp">${win ? tourIco("trophy") : place || "·"}</i><div class="tpw"><b>${esc(T.teams[idx].name)}</b><span>${rep ? tdot(rep) + playerLabel(rep) : `<em>${t("tour.team.noRep")}</em>`}</span></div></div>`;
  };
  return `<div class="tpbar"><span class="track big"><i style="width:${Math.round(done / all.length * 100)}%"></i></span><span class="muted small">${t("tour.team.gamesPlayed", { a: done, b: all.length })}</span></div>
    <div class="tgg" style="--tgg-n:${all.length}">${all.map(({ m, tour }, gi) => `<section class="tgg-c${m.done ? " done" : ""}"><header><b>${t("tour.team.gameCol", { n: gi + 1 })}</b><span>${T.sched.length > 1 ? t("tour.team.tourN", { n: tour }) + (m.game ? " · " : "") : ""}${m.game ? tgame(m.game) : ""}</span></header>${m.teams.map((idx, j) => cell(m, idx, j)).join("")}<footer>${m.done ? t("tour.team.finished") : t("tour.pending")}</footer></section>`).join("")}</div>`;
}
const tourTeamFrozen = (x) => x.team.teams.length === x.team.count && x.team.teams.every((tm) => tm.members.length === 3);
function tourTeamBracket(x, box) {
  const T = x.team, manage = !!(x.me && x.me.canManage), myCap = T.capIdx, pre = x.status === "registration" || x.status === "upcoming", frozen = tourTeamFrozen(x);
  // Everyone sees the finished look; the technical one (selectors, tools) is the Edit mode of the organizer, admin and captains.
  const allowed = manage || myCap >= 0, edit = allowed && TBV.edit === x.id;
  const bar = allowed ? `<div class="tbbar"><span class="muted small">${edit ? t("tour.team.editOn") : t("tour.team.editOff")}</span><button type="button" class="btn ${edit ? "primary" : "ghost2"} sm" data-tbedit>${edit ? t("tour.team.editDone") : t("tour.team.edit")}</button></div>` : "";
  const bindBar = () => {
    const b = box.querySelector("[data-tbedit]");
    b && (b.onclick = () => (TBV.edit = edit ? 0 : x.id, tourTeamBracket(x, box)));
  };
  if (!edit) return box.innerHTML = bar + tourTeamPretty(x), void bindBar();
  // One list of matches of four slots each; the number of matches a team plays is only a limit.
  const quota = [T.teamGames], k = 4;
  const tools = manage && (pre || x.status === "running") ? `<section class="panel tbox tbtools"><h3>${t("tour.team.gridTitle")}</h3>
      <p class="muted small">${t("tour.team.gridInfo", { g: T.teamGames, k })}</p>
      ${frozen ? `<div class="tresa"><span class="terr" id="tgerr" role="alert"></span>${pre ? `<button type="button" class="btn primary" data-sched="random">${t("tour.team.gridRandom")}</button>` : ""}<button type="button" class="btn ghost2" data-sched="manual">${t("tour.team.gridManual")}</button>${T.sched.length && pre ? `<button type="button" class="btn ghost2 danger" data-sched="clear">${t("tour.team.gridClear")}</button>` : ""}</div><div id="tgman"></div>` : `<p class="muted">${t("tour.team.gridFrozen")}</p>`}</section>` : "";
  // A player who already plays a match is not offered for another one.
  const busy = new Set(T.sched.flatMap((r) => r.matches.flatMap((m) => m.reps.filter(Boolean).map(tlc))));
  const canRep = (idx) => (manage || myCap === idx) && x.status !== "finished";
  const gno = new Map(T.sched.flatMap((r) => r.matches).map((m, i) => [m.id, i + 1]));
  const rounds = T.sched.map((r) => `<section class="tcol">${T.sched.length > 1 ? `<h3>${t("tour.team.tourN", { n: r.n })}</h3>` : ""}
    ${r.matches.map((m) => `<article class="tlob${m.done ? " done" : ""}" data-mt="${m.id}"><header><b>${t("tour.team.gameCol", { n: gno.get(m.id) })}</b>${tgame(m.game)}${m.done ? '<span class="tok">✓</span>' : `<span class="muted small">${t("tour.pending")}</span>`}</header>
      <ol>${m.teams.map((idx, j) => { const tm = T.teams[idx], rep = m.reps[j], place = rep && m.places ? m.places[rep] : null;
        return `<li>${place ? `<i class="tplc p${place}">${place}</i>` : '<i class="tplc">·</i>'}<b>${esc(tm.name)}</b> ${!m.done && canRep(idx) ? `<select data-rep="${m.id}" data-team="${idx}"><option value="">—</option>${tm.members.filter((b) => tlc(rep) === tlc(b) || !busy.has(tlc(b))).map((b) => `<option value="${esc(b)}"${tlc(rep) === tlc(b) ? " selected" : ""}>${esc(tdName(b))}</option>`).join("")}</select>` : rep ? `<span>${tdot(rep)}${tname(rep)}</span>` : `<span class="muted small">${t("tour.team.noRep")}</span>`}</li>`; }).join("")}</ol>
      ${manage && x.status !== "cancelled" ? `<div class="tpwin"><span class="muted small">${t("tour.team.winner")}:</span>${m.teams.map((idx) => `<button type="button" class="btn ${m.winner === idx ? "primary" : "ghost2"} sm" data-win="${m.id}" data-wt="${idx}" title="${esc(t(m.winner === idx ? "tour.team.winnerClear" : "tour.team.winnerSet"))}">${tourIco("trophy")} ${esc(T.teams[idx].name)}</button>`).join("")}</div>` : ""}${manage && x.status === "running" ? `<button type="button" class="linkbtn" data-res="${m.id}">${m.done ? t("tour.editResult") : t("tour.enterResult")}</button>` : ""}</article>`).join("")}</section>`).join("");
  box.innerHTML = bar + tools + tourSwapBox(x) + (T.sched.length ? `<p class="muted small">${t("tour.team.repHint", { n: T.repLimit })}</p><p class="terr" id="tserr" role="alert"></p><div class="tbracket">${rounds}</div>` : `<div class="panel empty">${t("tour.team.noGrid")}</div>`);
  bindBar();
  const send = async (path, body, errEl) => {
    try {
      await TAPI(path, Object.assign({ id: x.id }, body)), tgo(x.id, "bracket");
    } catch (e) {
      (errEl || $("#tserr") || $("#tgerr")) && ((errEl || $("#tserr") || $("#tgerr")).textContent = TERR(e));
    }
  };
  tourSwapBind(x, box, "bracket");
  box.querySelectorAll("[data-rep]").forEach((s) => s.onchange = () => manage ? send("action", { action: "rep", match: +s.dataset.rep, team: +s.dataset.team, rep: s.value || null }) : send("team", { op: "rep", match: +s.dataset.rep, rep: s.value || null }));
  box.querySelectorAll("[data-win]").forEach((b) => b.onclick = () => send("action", { action: "winner", match: +b.dataset.win, team: b.classList.contains("primary") ? null : +b.dataset.wt }));
  box.querySelectorAll("[data-res]").forEach((b) => b.onclick = () => tourTeamResult(x, +b.dataset.res, b.closest(".tlob")));
  box.querySelectorAll("[data-sched]").forEach((b) => b.onclick = () => b.dataset.sched === "manual" ? tourTeamManual(x, quota, k, $("#tgman")) : send("action", { action: "schedule", mode: b.dataset.sched }, $("#tgerr")));
}
// The organizer's own grid: a list of matches, four slots each, a team in a slot. A team plays up to the limit of matches.
function tourTeamManual(x, quota, k, host) {
  const T = x.team, limit = quota[0], rows = T.sched.length ? T.sched.flatMap((r) => r.matches.map((m) => m.teams.slice())) : Array.from({ length: Math.max(1, Math.ceil(T.count * limit / k)) }, () => []);
  const draw = () => {
    const used = T.teams.map((_, idx) => rows.reduce((a, m) => a + (m.includes(idx) ? 1 : 0), 0));
    host.innerHTML = `<div class="tgm">${rows.map((m, i) => `<h4>${t("tour.team.tourN", { n: i + 1 })}</h4><div class="mgrow">${Array.from({ length: k }, (_, j) => `<select data-m="${i}" data-j="${j}"><option value="">—</option>${T.teams.map((tm, idx) => `<option value="${idx}"${m[j] === idx ? " selected" : ""}>${esc(tm.name)}</option>`).join("")}</select>`).join("")}</div>`).join("")}<button type="button" class="linkbtn" data-addrow>+ ${t("tour.team.addMatch")}</button>
      <p class="muted small">${t("tour.team.usage", { n: limit })} ${T.teams.map((tm, idx) => `<span class="${used[idx] > limit ? "lpedn" : ""}">${esc(tm.name)} ${used[idx]}/${limit}</span>`).join(" · ")}</p></div>
      <div class="tresa"><span class="terr" id="tgmerr" role="alert"></span><button type="button" class="btn primary" data-savegrid>${t("tour.team.saveGrid")}</button></div>`;
    host.querySelectorAll("select").forEach((s) => s.onchange = () => {
      rows[+s.dataset.m][+s.dataset.j] = s.value === "" ? undefined : +s.value;
      draw();
    });
    host.querySelector("[data-addrow]").onclick = () => (rows.push([]), draw());
    host.querySelector("[data-savegrid]").onclick = async () => {
      try {
        await TAPI("action", { id: x.id, action: "schedule", mode: "manual", rounds: [rows.map((m) => m.filter((v) => v !== undefined && v !== null)).filter((m) => m.length)] }), tgo(x.id, "bracket");
      } catch (e) {
        $("#tgmerr").textContent = TERR(e);
      }
    };
  };
  draw();
}// The result of a match: the places of the representatives and the played game.
function tourTeamResult(x, id, card) {
  const T = x.team, m = T.sched.flatMap((r) => r.matches).find((z) => z.id === id);
  if (!m || card.querySelector(".tresf")) return;
  if (m.reps.some((b) => !b)) return void (card.insertAdjacentHTML("beforeend", `<p class="terr">${t("tour.err.reps_missing")}</p>`));
  const f = document.createElement("div");
  f.className = "tresf", f.innerHTML = `<p class="small muted">${t("tour.resHint")}</p>${m.reps.map((bt, i) => `<label class="tresr"><span>${playerLabel(bt)}</span><select data-p="${esc(bt)}">${m.reps.map((_, j) => `<option value="${j + 1}"${(m.places && m.places[bt] || i + 1) === j + 1 ? " selected" : ""}>${j + 1}</option>`).join("")}</select></label>`).join("")}
    <label class="tresr"><span>${t("tour.gameNum")}</span><input data-g value="${esc(m.game || "")}" placeholder="#293" maxlength="40"></label>
    <div class="tresa"><span class="terr" role="alert"></span>${m.done ? `<button type="button" class="linkbtn danger" data-clear>${t("tour.clearResult")}</button>` : ""}<button type="button" class="btn ghost2 sm" data-cancel>${t("forum.cancel")}</button><button type="button" class="btn primary sm" data-save>${t("adm.save")}</button></div>`, card.appendChild(f);
  const err = f.querySelector(".terr"), send = async (body) => {
    try {
      await TAPI("result", Object.assign({ id: x.id, lobby: id }, body)), tgo(x.id, "bracket");
    } catch (e) {
      err.textContent = TERR(e);
    }
  };
  f.querySelector("[data-cancel]").onclick = () => f.remove();
  f.querySelector("[data-save]").onclick = () => {
    const places = {};
    f.querySelectorAll("[data-p]").forEach((s) => places[s.dataset.p] = +s.value);
    new Set(Object.values(places)).size !== m.reps.length ? err.textContent = t("tour.err.bad_places") : send({ places, game: f.querySelector("[data-g]").value });
  };
  const c = f.querySelector("[data-clear]");
  c && (c.onclick = () => send({ clear: !0 }));
}
