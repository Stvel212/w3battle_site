// Team tournament: teams of three, one representative of a team in a match. The organizer names the captains;
// when all of them are ready the pick room opens: rolls, then the snake order of picks, 30 seconds a pick.
const tourRegOpen = (x) => x.status === "registration" && !(x.regEnd && Date.now() >= x.regEnd);
const tlc = (s) => String(s || "").toLowerCase();
// The number of places: a team tournament takes any number of applications.
const tsz = (x) => x.mode === "team" ? "∞" : x.size;
const tdName = (bt) => String(bt || "").split("#")[0];
const TD = { x: null, off: 0, last: 0, poll: 0, tick: 0 };

function tdStop() {
  clearInterval(TD.poll), clearInterval(TD.tick), TD.poll = TD.tick = 0;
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
  const cap = (tm) => `${tm.captain ? tdot(tm.captain) + "<b>" + esc(tdName(tm.captain)) + "</b>" : '<b class="muted">—</b>'} <span class="muted small">${esc(tm.name)}</span>`;
  nowEl.innerHTML = phase === "pick" ? `<div class="tdbig"><span>${t("tour.team.picks")}</span><b>${esc(tdName(T.teams[d.seq[d.pos]].captain))}</b><i id="tdtimer" data-end="${d.deadline}"></i><small>${t("tour.team.pickN", { n: d.pos + 1, of: d.seq.length })}</small></div>` : phase === "done" ? `<h3>${t("tour.team.done")}</h3>` : phase === "roll" ? `<h3>${t("tour.team.rollTitle")}</h3>` : `<h3>${t("tour.team.readyTitle")}</h3>`;
  let main = "";
  if (phase === "ready") {
    main = `<ul class="tplist">${T.teams.map((tm, i) => `<li>${cap(tm)} ${tm.ready ? `<span class="pill ok">✓ ${t("tour.team.ready")}</span>` : `<span class="muted small">${t("tour.team.waiting")}</span>`}${me === i ? `<button type="button" class="btn ${tm.ready ? "ghost2" : "primary"} sm" data-ready="${tm.ready ? 0 : 1}">${tm.ready ? t("tour.team.notReady") : t("tour.team.readyBtn")}</button>` : ""}</li>`).join("")}</ul><p class="muted small">${t("tour.team.readyHint")}</p>`;
  } else if (phase === "roll") {
    main = `<ul class="tplist">${T.teams.map((tm, i) => `<li>${cap(tm)} <span class="tdroll">${tm.rolls.length ? tm.rolls.join(" → ") : "—"}</span>${tm.needsRoll && tm.rolls.length ? `<span class="muted small">${t("tour.team.tie")}</span>` : ""}${me === i && tm.needsRoll ? `<button type="button" class="btn primary sm" data-roll>${t("tour.team.roll")}</button>` : ""}</li>`).join("")}</ul><p class="muted small">${t("tour.team.rollHint")}</p>`;
  } else {
    const order = d.order.map((i) => `<span class="tchip">${esc(tdName(T.teams[i].captain))}</span>`).join("");
    main = `<p class="small"><span class="muted">${t("tour.team.orderL")}:</span> ${order}</p>
      <div class="tteamgrid">${T.teams.map((tm, i) => `<div class="tteam${me === i ? " mine" : ""}${phase === "pick" && d.seq[d.pos] === i ? " now" : ""}"><h4>${esc(tm.name)} <span class="muted small">${tm.members.length}/3</span></h4><ul class="tplist">${tm.members.map((m) => `<li>${tdot(m)}${tname(m)}${tlc(tm.captain) === tlc(m) ? `<span class="tcap">★ ${t("tour.team.captain")}</span>` : ""}</li>`).join("")}</ul></div>`).join("")}</div>
      ${phase === "pick" && T.pool.length ? `<h4>${t("tour.team.pool")} · ${T.pool.length}</h4><div class="tchips">${T.pool.map((bt) => myTurn ? `<button type="button" class="tchip" data-dpick="${esc(bt)}">${tdot(bt)}${playerLabel(bt)}</button>` : `<span class="tchip">${tdot(bt)}${playerLabel(bt)}</span>`).join("")}</div>` : ""}`;
  }
  $("#tdmain").innerHTML = main + (me >= 0 ? `<p><button type="button" class="btn ghost2 sm danger" data-resign>${t("tour.team.resign")}</button></p>` : "") + (T.teams.some((tm) => !tm.captain) ? `<p class="muted small">${t("tour.team.noCaptainYet")}</p>` : "");
  const log = $("#tdlog"), stick = log.scrollTop + log.clientHeight >= log.scrollHeight - 8;
  log.innerHTML = d ? d.log.map((e) => `<p class="tdl tdk-${e.k}"><span class="muted small">${new Date(e.at).toLocaleTimeString(loc(), { hour: "2-digit", minute: "2-digit", second: "2-digit" })}</span> ${tdLine(e)}</p>`).join("") : `<p class="muted small">${t("tour.team.chatWait")}</p>`;
  stick && (log.scrollTop = log.scrollHeight);
  $("#tdsay").hidden = !(d && me >= 0);
  $("#tdmain").querySelectorAll("[data-ready]").forEach((b) => b.onclick = () => tdSend({ op: "ready", value: b.dataset.ready === "1" }, err));
  $("#tdmain").querySelectorAll("[data-resign]").forEach((b) => b.onclick = () => {
    if (b.dataset.sure !== "1") return void (b.dataset.sure = "1", b.textContent = t("adm.sure") + " " + b.textContent);
    tdSend({ op: "resign" }, err).then(() => tgo(TD.x.id, "info"));
  });
  $("#tdmain").querySelectorAll("[data-roll]").forEach((b) => b.onclick = () => tdSend({ op: "roll" }, err));
  $("#tdmain").querySelectorAll("[data-dpick]").forEach((b) => b.onclick = () => tdSend({ op: "draftpick", bt: b.dataset.dpick }, err));
  tdTick();
  d && d.phase === "done" && tdStop();
}
function tdTick() {
  const el = $("#tdtimer");
  if (!el) return;
  const left = Math.ceil((+el.dataset.end - (Date.now() + TD.off)) / 1e3);
  el.textContent = Math.max(0, left) + " s", el.classList.toggle("low", left <= 10);
  // The time is up: whoever looks makes the server settle the pick.
  left <= 0 && Date.now() - TD.last > 1500 && tdFetch().catch(() => {});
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
  TD.tick = setInterval(tdTick, 500), TD.poll = setInterval(() => tdFetch().catch(() => {}), 2500);
}

// The info tab: the registration time, the room, the teams, the team table.
function tourTeam(x, box) {
  tdStop();
  const host = box.querySelector(".tright");
  if (!host || !x.team) return;
  const T = x.team, live = ["registration", "upcoming", "running"].includes(x.status), sec = document.createElement("section");
  sec.className = "panel tbox tteams";
  const reg = x.regEnd ? `<p class="small ${tourRegOpen(x) ? "" : "muted"}">${tourRegOpen(x) ? t("tour.team.regClosesIn") + ": " + tcd(x.regEnd) + " (" + tdate(x.regEnd) + ")" : t("tour.team.regOver", { d: tdate(x.regEnd) })}</p>` : "";
  const cards = T.teams.map((tm, i) => {
    const mine = T.capIdx === i || T.myTeam === i;
    return `<div class="tteam${mine ? " mine" : ""}"><h4>${esc(tm.name)}${mine ? ` <span class="pill ok">${t("tour.team.yours")}</span>` : ""} <span class="muted small">${tm.members.length}/3</span></h4>
      <ul class="tplist">${tm.members.map((m) => `<li>${tdot(m)}${tname(m)}${tlc(tm.captain) === tlc(m) ? `<span class="tcap">★ ${t("tour.team.captain")}</span>` : ""}</li>`).join("")}</ul>
      ${T.capIdx === i && live && x.status !== "finished" && tm.members.length === 3 ? `<div class="mgrow"><label class="tf"><span>${t("tour.team.pick")}</span><select data-pick>${tm.members.map((m) => `<option value="${esc(m)}"${tlc(tm.pick) === tlc(m) ? " selected" : ""}>${esc(m)}</option>`).join("")}</select></label><button type="button" class="btn primary sm" data-pickgo>${t("tour.team.pickGo")}</button></div>` : tm.pick && mine ? `<p class="small">${t("tour.team.pick")}: <b>${esc(tm.pick)}</b></p>` : ""}</div>`;
  }).join("");
  const played = T.standings.some((r) => r.played), room = T.teams.length && ["registration", "upcoming"].includes(x.status) && !tourRegOpen(x);
  sec.innerHTML = `<h3>${t("tour.team.teams")} · ${T.count}</h3>${reg}
    ${room ? '<div class="tdraft" id="tdraft"></div>' : ""}
    ${T.teams.length ? `<p class="muted small">${t("tour.team.rule")}</p>${room ? "" : `<div class="tteamgrid">${cards}</div>`}` : `<p class="muted">${t("tour.team.noTeams")}</p>`}
    ${played ? `<h3>${t("tour.team.standings")}</h3><div class="tablewrap"><table class="mgt"><thead><tr><th>#</th><th>${t("tour.team.team")}</th><th class="n">${t("tour.pts")}</th><th class="n">${t("tour.firstsShort")}</th></tr></thead><tbody>${T.standings.map((r) => `<tr class="${x.status === "finished" && r.place === 1 ? "pz1" : ""}"><td>${r.place}</td><td>${esc(r.name)}</td><td class="n"><b>${r.points}</b></td><td class="n">${r.firsts}/${r.played}</td></tr>`).join("")}</tbody></table></div>` : ""}
    <p class="terr" role="alert"></p>`;
  host.insertBefore(sec, host.children[1] || null);
  room && tourRoom(x, sec.querySelector("#tdraft"));
  const err = sec.querySelector(".terr:last-child");
  const go = sec.querySelector("[data-pickgo]");
  go && (go.onclick = async () => {
    try {
      await TAPI("team", { id: x.id, op: "pick", rep: sec.querySelector("[data-pick]").value }), tgo(x.id, "info");
    } catch (e) {
      err.textContent = TERR(e);
    }
  });
}

// The manage tab: after the registration the organizer names the captains; creates a match of 2 to 4 representatives.
function tourTeamManage(x, box) {
  if (!x || !x.team) return;
  const sec = document.createElement("section");
  sec.className = "panel tbox tteamsm";
  const T = x.team, st = x.status, started = T.draft && T.draft.phase !== "ready";
  if (st === "registration" || st === "upcoming") {
    if (tourRegOpen(x)) sec.innerHTML = `<h3>${t("tour.team.arrange")}</h3><p class="muted">${t("tour.team.needReg")}</p>`;
    else {
      const opts = (cur) => `<option value="">—</option>` + x.players.map((p) => `<option value="${esc(p.bt)}"${tlc(cur) === tlc(p.bt) ? " selected" : ""}>${esc(p.bt)}</option>`).join("");
      sec.innerHTML = `<h3>${t("tour.team.arrange")}</h3><p class="muted small">${t("tour.team.arrangeHint", { n: T.count })}</p>
        ${started ? `<p class="muted">${t("tour.err.draft_started")}</p>` : ""}
        ${Array.from({ length: T.count }, (_, i) => `<div class="mgrow"><label class="tf"><span>${t("tour.team.captainN", { n: i + 1 })}</span><select data-cap="${i}"${started ? " disabled" : ""}>${opts(T.teams[i] && T.teams[i].captain)}</select></label><label class="tf"><span>${t("tour.team.teamName")}</span><input data-tn="${i}" maxlength="24" value="${esc(T.teams[i] ? T.teams[i].name : "")}" placeholder="${esc(t("tour.team.autoName"))}"${started ? " disabled" : ""}></label></div>`).join("")}
        <div class="tresa"><span class="terr" role="alert"></span>${T.teams.length ? `<button type="button" class="btn ghost2" data-resetdraft>${t("tour.team.resetDraft")}</button>` : ""}<button type="button" class="btn primary" data-saveteams${started ? " disabled" : ""}>${t("tour.team.saveTeams")}</button></div>`;
    }
  } else if (st === "running") {
    const last = x.rounds[x.rounds.length - 1];
    sec.innerHTML = `<h3>${t("tour.team.match")}</h3>` + (last && !last.lobbies.every((l) => l.done) ? `<p class="muted">${t("tour.err.round_open")}</p>` : `<p class="muted small">${t("tour.team.matchHint")}</p><div class="mgrow">${T.teams.map((tm) => `<label class="tf"><span>${esc(tm.name)}</span><select data-rep><option value="">—</option>${tm.members.map((m) => `<option value="${esc(m)}"${tlc(tm.pick) === tlc(m) ? " selected" : ""}>${esc(m)}</option>`).join("")}</select></label>`).join("")}</div>
      <div class="tresa"><span class="terr" role="alert"></span><button type="button" class="btn primary" data-addmatch>${t("tour.team.addMatch")}</button></div>`);
  } else return;
  box.insertBefore(sec, box.querySelector("#tform"));
  const err = sec.querySelector(".terr"), run = async (body) => {
    try {
      await TAPI("action", Object.assign({ id: x.id }, body)), tgo(x.id, body.action === "round" ? "bracket" : "manage");
    } catch (e) {
      err && (err.textContent = TERR(e));
    }
  };
  const save = sec.querySelector("[data-saveteams]");
  save && (save.onclick = () => run({ action: "teams", teams: Array.from({ length: T.count }, (_, i) => {
    const captain = sec.querySelector(`[data-cap="${i}"]`).value;
    return { name: sec.querySelector(`[data-tn="${i}"]`).value.trim(), captain, members: [captain] };
  }) }));
  const reset = sec.querySelector("[data-resetdraft]");
  reset && (reset.onclick = () => run({ action: "resetdraft" }));
  const add = sec.querySelector("[data-addmatch]");
  add && (add.onclick = () => {
    const lobby = [...sec.querySelectorAll("[data-rep]")].map((s) => s.value).filter(Boolean);
    lobby.length < 2 || lobby.length > 4 ? err.textContent = t("tour.err.bad_round") : run({ action: "round", lobbies: [lobby] });
  });
}
