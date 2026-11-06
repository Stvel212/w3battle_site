function tourGroups(x) {
  return !x.groups || !x.groups.length ? "" : `<section class="tgroups">${x.groups.map((g) => `<div class="panel tgrp"><h3>${t("tour.groupL", { g: GL(g.group) })}<span class="muted small">${t("tour.gamesPlayed", { a: g.played, b: g.total })}</span></h3>
    <table class="mgt"><thead><tr><th>#</th><th>${t("tour.player")}</th><th class="n">${t("tour.pts")}</th><th class="n">${t("tour.firstsShort")}</th></tr></thead><tbody>${g.rows.map((r) => `<tr class="${r.qualified ? "q" : ""}"><td>${r.rank}</td><td>${tdot(r.bt)}${tname(r.bt)}</td><td class="n"><b>${r.points}</b></td><td class="n">${r.firsts}/${r.played}</td></tr>`).join("")}</tbody></table></div>`).join("")}</section>`;
}
function tourBracket(x, box) {
  if (x.mode === "team" && x.team) return void tourTeamBracket(x, box);
  if (x.format === "se") return void tourSeBracket(x, box);
  if (!x.rounds.length) {
    box.innerHTML = `<div class="panel empty">${x.format === "custom" ? t("tour.u_customNone") : t("tour.noBracket2", { p: planText(x.plan) })}</div>`;
    return;
  }
  const canEdit = x.me && x.me.canManage && x.status === "running", cols = [];
  for (let i = 0; i < x.totalRounds; i++) {
    const r = x.rounds[i], plan = x.plan[i] || { lobbies: 1, players: 4 }, title = roundTitle(x, i), editable = canEdit && r && (i === x.rounds.length - 1 || i === x.rounds.length - 2 && !x.rounds[i + 1].lobbies.some((ll) => ll.done));
    cols.push(`<section class="tcol"><h3>${title}<span class="muted small">${r ? t("tour.lobbiesN", { n: r.lobbies.length }) : t("tour.waiting")}</span></h3>
      ${r ? r.lobbies.map((l) => `<article class="tlob${l.done ? " done" : ""}${l.bye ? " bye" : ""}" data-lob="${l.id}"><header><b>${l.group != null ? t("tour.groupL", { g: GL(l.group) }) + " · " : ""}${t("tour.gameN", { n: l.id })}</b>${l.track ? `<span class="ttrack t-${l.track}">${t("tour.u_t" + l.track)}</span>` : ""}${tgame(l.game)}${l.bye ? `<span class="muted small">${t("tour.bye")}</span>` : l.done ? '<span class="tok">✓</span>' : `<span class="muted small">${t("tour.pending")}</span>`}</header>
        <ol>${l.players.slice().sort((a, b) => (a.place || 9) - (b.place || 9) || a.seed - b.seed).map((p) => `<li class="${p.advances || l.bye ? "mgv" : ""}${p.place === 1 && !l.bye ? " win" : ""}">${p.place && !l.bye ? `<i class="tplc p${p.place}">${p.place}</i>` : '<i class="tplc">·</i>'}${tdot(p.bt)}${tname(p.bt)}${p.pts != null ? `<span class="tpts">+${p.pts}</span>` : ""}<span class="tsd">${x.team && p.team != null && x.team.teams[p.team] ? esc(x.team.teams[p.team].name) : "#" + p.seed}</span></li>`).join("")}</ol>
        ${editable && !l.bye ? `<button type="button" class="linkbtn" data-res="${l.id}">${l.done ? t("tour.editResult") : t("tour.enterResult")}</button>` : ""}</article>`).join("") : Array.from({ length: plan.lobbies }, () => `<article class="tlob ghost"><header><b>${t("tour.tbd")}</b></header><ol>${Array.from({ length: Math.min(x.lobbySize || 4, Math.max(1, Math.ceil((plan.players || 4) / plan.lobbies))) }, () => '<li><i class="tplc">·</i><span class="muted">—</span></li>').join("")}</ol></article>`).join("")}</section>`);
  }
  const hint = x.format === "swiss" ? t("tour.hintSwiss", { p: (x.points || []).join("/") }) : x.format === "groups" ? t("tour.hintGroups", { q: x.groupAdvance, n: x.advance }) : x.format === "custom" ? t("tour.u_customHintB") : t("tour.bracketHint", { n: x.advance });
  box.innerHTML = `<p class="muted small">${hint}</p>${tourGroups(x)}<div class="tbracket">${cols.join("")}</div>`, box.querySelectorAll("[data-res]").forEach((b) => b.onclick = () => tourResultForm(x, +b.dataset.res, b.closest(".tlob")));
}
function tourResultForm(x, lobbyId, card) {
  const l = x.rounds.flatMap((r) => r.lobbies).find((z) => z.id === lobbyId);
  if (!l || card.querySelector(".tresf")) return;
  const k = l.players.length, f = document.createElement("div");
  f.className = "tresf", f.innerHTML = `<p class="small muted">${t("tour.resHint")}</p>${l.players.map((p, i) => `<label class="tresr"><span>${playerLabel(p.bt)}</span><select data-p="${esc(p.bt)}">${Array.from({ length: k }, (_, j) => `<option value="${j + 1}"${(p.place || i + 1) === j + 1 ? " selected" : ""}>${j + 1}</option>`).join("")}</select></label>`).join("")}
    <label class="tresr"><span>${t("tour.gameNum")}</span><input data-g value="${esc(l.game || "")}" placeholder="#293" maxlength="40"></label>
    <div class="tresa"><span class="terr" role="alert"></span>${l.done ? `<button type="button" class="linkbtn danger" data-clear>${t("tour.clearResult")}</button>` : ""}<button type="button" class="btn ghost2 sm" data-cancel>${t("forum.cancel")}</button><button type="button" class="btn primary sm" data-save>${t("adm.save")}</button></div>`, card.appendChild(f);
  const err = f.querySelector(".terr");
  f.querySelector("[data-cancel]").onclick = () => f.remove();
  const send = async (body) => {
    try {
      await TAPI("result", Object.assign({ id: x.id, lobby: l.id }, body)), tgo(x.id, "bracket");
    } catch (e) {
      err.textContent = TERR(e);
    }
  };
  f.querySelector("[data-save]").onclick = () => {
    const places = {};
    if (f.querySelectorAll("[data-p]").forEach((s) => places[s.dataset.p] = +s.value), new Set(Object.values(places)).size !== k) {
      err.textContent = t("tour.err.bad_places");
      return;
    }
    send({ places, game: f.querySelector("[data-g]").value });
  };
  const c = f.querySelector("[data-clear]");
  c && (c.onclick = () => send({ clear: !0 }));
}
