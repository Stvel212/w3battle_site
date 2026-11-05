// Team tournament: four teams of three, one representative of each team in every match.
// The organizer names the captains, each captain takes two more players from the applicants.
const tourRegOpen = (x) => x.status === "registration" && !(x.regEnd && Date.now() >= x.regEnd);
const tlc = (s) => String(s || "").toLowerCase();
// The number of places: a team tournament takes any number of applications.
const tsz = (x) => x.mode === "team" ? "∞" : x.size;

// The info tab: the registration time, the teams with their captains, the captain's draft and pick, the team table.
function tourTeam(x, box) {
  const host = box.querySelector(".tright");
  if (!host || !x.team) return;
  const T = x.team, me = x.me || {}, live = ["registration", "upcoming", "running"].includes(x.status), drafting = ["registration", "upcoming"].includes(x.status) && !tourRegOpen(x), sec = document.createElement("section");
  sec.className = "panel tbox tteams";
  const reg = x.regEnd ? `<p class="small ${tourRegOpen(x) ? "" : "muted"}">${tourRegOpen(x) ? t("tour.team.regClosesIn") + ": " + tcd(x.regEnd) + " (" + tdate(x.regEnd) + ")" : t("tour.team.regOver", { d: tdate(x.regEnd) })}</p>` : "";
  const cards = T.teams.map((tm, i) => {
    const mine = T.myTeam === i, iCap = mine && T.iCaptain, open = drafting && iCap && tm.members.length < 3;
    return `<div class="tteam${mine ? " mine" : ""}"><h4>${esc(tm.name)}${mine ? ` <span class="pill ok">${t("tour.team.yours")}</span>` : ""} <span class="muted small">${tm.members.length}/3</span></h4>
      <ul class="tplist">${tm.members.map((m) => `<li>${tdot(m)}${tname(m)}${tlc(tm.captain) === tlc(m) ? `<span class="tcap">★ ${t("tour.team.captain")}</span>` : ""}${drafting && iCap && tlc(tm.captain) !== tlc(m) ? `<button type="button" class="linkbtn danger" data-drop="${esc(m)}">${t("tour.team.release")}</button>` : ""}</li>`).join("")}</ul>
      ${iCap && live && x.status !== "finished" ? `<div class="mgrow"><label class="tf"><span>${t("tour.team.pick")}</span><select data-pick>${tm.members.map((m) => `<option value="${esc(m)}"${tlc(tm.pick) === tlc(m) ? " selected" : ""}>${esc(m)}</option>`).join("")}</select></label><button type="button" class="btn primary sm" data-pickgo>${t("tour.team.pickGo")}</button></div>` : tm.pick && mine ? `<p class="small">${t("tour.team.pick")}: <b>${esc(tm.pick)}</b></p>` : ""}
      ${open ? `<p class="small">${t("tour.team.takeHint", { n: 3 - tm.members.length })}</p>` : ""}</div>`;
  }).join("");
  const iDraft = T.iCaptain && drafting && T.teams[T.myTeam].members.length < 3;
  const pool = T.teams.length && T.pool.length && x.status !== "running" && x.status !== "finished" ? `<h3>${t("tour.team.pool")} · ${T.pool.length}</h3><div class="tchips">${T.pool.map((bt) => iDraft ? `<button type="button" class="tchip" data-take="${esc(bt)}">${tdot(bt)}${playerLabel(bt)} <span class="muted small">+ ${t("tour.team.take")}</span></button>` : `<span class="tchip">${tdot(bt)}${playerLabel(bt)}</span>`).join("")}</div>` : "";
  const played = T.standings.some((r) => r.played);
  sec.innerHTML = `<h3>${t("tour.team.teams")}</h3>${reg}
    ${T.teams.length ? `<p class="muted small">${t("tour.team.rule")}</p><div class="tteamgrid">${cards}</div>${pool}` : `<p class="muted">${t("tour.team.noTeams")}</p>`}
    ${played ? `<h3>${t("tour.team.standings")}</h3><div class="tablewrap"><table class="mgt"><thead><tr><th>#</th><th>${t("tour.team.team")}</th><th class="n">${t("tour.pts")}</th><th class="n">${t("tour.firstsShort")}</th></tr></thead><tbody>${T.standings.map((r) => `<tr class="${x.status === "finished" && r.place === 1 ? "pz1" : ""}"><td>${r.place}</td><td>${esc(r.name)}</td><td class="n"><b>${r.points}</b></td><td class="n">${r.firsts}/${r.played}</td></tr>`).join("")}</tbody></table></div>` : ""}
    <p class="terr" role="alert"></p>`;
  host.insertBefore(sec, host.children[1] || null);
  const err = sec.querySelector(".terr"), send = async (body) => {
    try {
      await TAPI("team", Object.assign({ id: x.id }, body)), tgo(x.id, "info");
    } catch (e) {
      err.textContent = TERR(e);
    }
  };
  sec.querySelectorAll("[data-take]").forEach((b) => b.onclick = () => send({ op: "take", bt: b.dataset.take }));
  sec.querySelectorAll("[data-drop]").forEach((b) => b.onclick = () => send({ op: "drop", bt: b.dataset.drop }));
  const go = sec.querySelector("[data-pickgo]");
  go && (go.onclick = () => send({ op: "pick", rep: sec.querySelector("[data-pick]").value }));
}

// The manage tab: after the registration the organizer names the four captains; creates a match of four representatives.
function tourTeamManage(x, box) {
  if (!x || !x.team) return;
  const sec = document.createElement("section");
  sec.className = "panel tbox tteamsm";
  const T = x.team, st = x.status;
  if (st === "registration" || st === "upcoming") {
    if (tourRegOpen(x)) sec.innerHTML = `<h3>${t("tour.team.arrange")}</h3><p class="muted">${t("tour.team.needReg")}</p>`;
    else {
      const opts = (cur) => `<option value="">—</option>` + x.players.map((p) => `<option value="${esc(p.bt)}"${tlc(cur) === tlc(p.bt) ? " selected" : ""}>${esc(p.bt)}</option>`).join("");
      sec.innerHTML = `<h3>${t("tour.team.arrange")}</h3><p class="muted small">${t("tour.team.arrangeHint")}</p>
        ${[0, 1, 2, 3].map((i) => `<div class="mgrow"><label class="tf"><span>${t("tour.team.captainN", { n: i + 1 })}</span><select data-cap="${i}">${opts(T.teams[i] && T.teams[i].captain)}</select></label><label class="tf"><span>${t("tour.team.teamName")}</span><input data-tn="${i}" maxlength="24" value="${esc(T.teams[i] ? T.teams[i].name : "")}" placeholder="${esc(t("tour.team.autoName"))}"></label>
          ${T.teams[i] ? `<span class="small">${T.teams[i].members.filter((m) => tlc(m) !== tlc(T.teams[i].captain)).map((m) => `${esc(m)} <button type="button" class="linkbtn danger" data-rm="${i}" data-who="${esc(m)}">${t("adm.remove")}</button>`).join(" · ")}</span>` : ""}</div>`).join("")}
        <div class="tresa"><span class="terr" role="alert"></span><button type="button" class="btn primary" data-saveteams>${t("tour.team.saveTeams")}</button></div>`;
    }
  } else if (st === "running") {
    const last = x.rounds[x.rounds.length - 1];
    sec.innerHTML = `<h3>${t("tour.team.match")}</h3>` + (last && !last.lobbies.every((l) => l.done) ? `<p class="muted">${t("tour.err.round_open")}</p>` : `<div class="mgrow">${T.teams.map((tm) => `<label class="tf"><span>${esc(tm.name)}</span><select data-rep>${tm.members.map((m) => `<option value="${esc(m)}"${tlc(tm.pick) === tlc(m) ? " selected" : ""}>${esc(m)}</option>`).join("")}</select></label>`).join("")}</div>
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
  const send = (drop) => {
    const teams = [0, 1, 2, 3].map((i) => {
      const captain = sec.querySelector(`[data-cap="${i}"]`).value, old = T.teams[i], same = old && tlc(old.captain) === tlc(captain);
      return { name: sec.querySelector(`[data-tn="${i}"]`).value.trim(), captain, members: [captain, ...(same ? old.members.filter((m) => tlc(m) !== tlc(captain) && !(drop && drop[0] === i && tlc(drop[1]) === tlc(m))) : [])] };
    });
    run({ action: "teams", teams });
  };
  const save = sec.querySelector("[data-saveteams]");
  save && (save.onclick = () => send());
  sec.querySelectorAll("[data-rm]").forEach((b) => b.onclick = () => send([+b.dataset.rm, b.dataset.who]));
  const add = sec.querySelector("[data-addmatch]");
  add && (add.onclick = () => run({ action: "round", lobbies: [[...sec.querySelectorAll("[data-rep]")].map((s) => s.value)] }));
}
