// The bracket of a single elimination tournament: the finished look for everyone; the Edit mode (organizer, admin) has the tools:
// the draw of the first round by lot or by hand, the winner of a game, the places of a game.
function tourSeBracket(x, box) {
  const manage = !!(x.me && x.me.canManage), edit = manage && TBV.edit === x.id, pre = x.status === "registration" || x.status === "upcoming";
  const bar = manage ? `<div class="tbbar"><span class="muted small">${edit ? t("tour.team.editOn") : t("tour.team.editOff")}</span><button type="button" class="btn ${edit ? "primary" : "ghost2"} sm" data-tbedit>${edit ? t("tour.team.editDone") : t("tour.team.edit")}</button></div>` : "";
  const bindBar = () => {
    const b = box.querySelector("[data-tbedit]");
    b && (b.onclick = () => (TBV.edit = edit ? 0 : x.id, tourSeBracket(x, box)));
  };
  // The matches: the played rounds, or the draw of the first round before the start.
  const rounds = x.rounds.length ? x.rounds.map((r, i) => ({ title: roundTitle(x, i), lobbies: r.lobbies })) : x.draw.length ? [{ title: t("tour.round", { n: 1 }), lobbies: x.draw.map((g, i) => ({ id: "d" + i, done: !1, players: g.map((bt) => ({ bt, place: null, seed: 0 })) })) }] : [];
  const card = (title, l, canEdit) => {
    const won = l.done && !l.bye, sorted = l.players.slice().sort((a, b) => (a.place || 9) - (b.place || 9) || a.seed - b.seed);
    return `<article class="tpm${l.done ? " done" : ""}"><header><b>${esc(title)}</b>${tgame(l.game)}<span class="tpst">${l.bye ? t("tour.bye") : l.done ? t("tour.team.finished") : t("tour.pending")}</span></header>
      ${sorted.map((p) => `<div class="tpt${won && p.place === 1 ? " win" : p.place ? " p" + p.place : ""}"><i class="tpp">${won && p.place === 1 ? tourIco("trophy") : p.place || "·"}</i><div class="tpw"><b>${tdot(p.bt)}${tname(p.bt)}</b></div>${canEdit && !l.bye && x.status === "running" ? `<button type="button" class="btn ${won && p.place === 1 ? "primary" : "ghost2"} sm tlw" data-lw="${l.id}" data-lb="${esc(p.bt)}" title="${esc(t(won && p.place === 1 ? "tour.team.winnerClear" : "tour.team.winnerSet"))}">${tourIco("trophy")}</button>` : ""}</div>`).join("")}
      ${canEdit && !l.bye && x.status === "running" ? `<button type="button" class="linkbtn" data-res="${l.id}">${l.done ? t("tour.editResult") : t("tour.enterResult")}</button>` : ""}</article>`;
  };
  const view = (canEdit) => rounds.length ? `<div class="tptours">${rounds.map((r) => `<section class="tptour"><div class="tpgrid">${r.lobbies.map((l) => card(r.title, l, canEdit)).join("")}</div></section>`).join("")}</div>` : `<div class="panel empty">${t("tour.team.noGrid")}</div>`;
  if (!edit) return box.innerHTML = bar + view(!1), void bindBar();
  const people = x.players.filter((p) => p.sel).map((p) => p.bt), k = x.lobbySize || 4;
  const tools = pre ? `<section class="panel tbox tbtools"><h3>${t("tour.draw.title")}</h3><p class="muted small">${t("tour.draw.info", { n: people.length, k })}</p>
      <div class="tresa"><span class="terr" id="tgerr" role="alert"></span><button type="button" class="btn primary" data-draw="random"${people.length < 2 ? " disabled" : ""}>${t("tour.team.gridRandom")}</button><button type="button" class="btn ghost2" data-draw="manual"${people.length < 2 ? " disabled" : ""}>${t("tour.team.gridManual")}</button>${x.draw.length ? `<button type="button" class="btn ghost2 danger" data-draw="clear">${t("tour.team.gridClear")}</button>` : ""}</div><div id="tgman"></div></section>` : "";
  box.innerHTML = bar + tools + tourSwapBox(x) + (x.status === "running" ? "" : `<p class="muted small">${t("tour.draw.startFirst")}</p>`) + `<p class="terr" id="tserr" role="alert"></p>` + view(!0);
  bindBar(), tourSwapBind(x, box, "bracket");
  const send = async (body, errEl) => {
    try {
      await TAPI(body.action ? "action" : "result", Object.assign({ id: x.id }, body)), tgo(x.id, "bracket");
    } catch (e) {
      const el = errEl || $("#tserr");
      el && (el.textContent = TERR(e));
    }
  };
  box.querySelectorAll("[data-lw]").forEach((b) => b.onclick = () => send({ lobby: +b.dataset.lw, winner: b.classList.contains("primary") ? null : b.dataset.lb }));
  box.querySelectorAll("[data-res]").forEach((b) => b.onclick = () => tourResultForm(x, +b.dataset.res, b.closest(".tpm")));
  box.querySelectorAll("[data-draw]").forEach((b) => b.onclick = () => b.dataset.draw === "manual" ? tourSeManual(x, people, k, $("#tgman")) : send({ action: "draw", mode: b.dataset.draw }, $("#tgerr")));
}
// The organizer's own draw: the players of every game of the first round.
function tourSeManual(x, people, k, host) {
  const rows = (x.draw.length ? x.draw.map((g) => g.slice()) : Array.from({ length: Math.max(1, Math.ceil(people.length / k)) }, () => []));
  const draw = () => {
    const used = new Set(rows.flat().filter(Boolean).map(tlc));
    host.innerHTML = rows.map((g, i) => `<div class="mgrow"><b class="small">${t("tour.draw.lobbyN", { n: i + 1 })}</b>${Array.from({ length: k }, (_, j) => `<select data-r="${i}" data-j="${j}"><option value="">—</option>${people.filter((bt) => !used.has(tlc(bt)) || tlc(bt) === tlc(g[j])).map((bt) => `<option value="${esc(bt)}"${tlc(bt) === tlc(g[j]) ? " selected" : ""}>${esc(bt)}</option>`).join("")}</select>`).join("")}</div>`).join("") + `<button type="button" class="linkbtn" data-addl>+ ${t("tour.draw.addLobby")}</button><div class="tresa"><span class="terr" id="tgmerr" role="alert"></span><button type="button" class="btn primary" data-savedraw>${t("tour.team.saveGrid")}</button></div>`;
    host.querySelectorAll("select").forEach((s) => s.onchange = () => (rows[+s.dataset.r][+s.dataset.j] = s.value || void 0, draw()));
    host.querySelector("[data-addl]").onclick = () => (rows.push([]), draw());
    host.querySelector("[data-savedraw]").onclick = async () => {
      try {
        await TAPI("action", { id: x.id, action: "draw", mode: "manual", groups: rows.map((g) => g.filter(Boolean)).filter((g) => g.length) }), tgo(x.id, "bracket");
      } catch (e) {
        $("#tgmerr").textContent = TERR(e);
      }
    };
  };
  draw();
}
