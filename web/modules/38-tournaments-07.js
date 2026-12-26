function tourManageTab(x, box) {
  tourManage(x, box);
}
async function tourManage(x, box) {
  if (!box && (app.innerHTML = `<div class="wrap"><main class="page tours"><a class="back" href="/tournaments">← ${t("tour.all")}</a><header><h1>${t("tour.create")}</h1></header><div id="tbody"></div></main></div>`, box = $("#tbody"), !isStaff())) {
    box.innerHTML = `<div class="panel empty">${t("tour.err.forbidden")}</div>`;
    return;
  }
  const v = x || { title: "", size: 16, advance: 1, format: "se", lobbySize: 4, points: [3, 2, 1, 0], swissRounds: 3, finalTop: !0, groupGames: 2, groupAdvance: 2, seeding: "mmr", map: "Survival Chaos Reborn 1.59a", prizes: [], sponsors: [], prizeFund: "", desc: "", rules: "", startAt: null, organizer: "", mode: "standard", regEnd: null }, locked = x && !["upcoming", "registration"].includes(x.status), dtl = (ms) => {
    if (!ms) return "";
    return ownLocal(ms);
  }, st = x ? x.status : null, reg = st === "registration", over = reg && !tourRegOpen(x), btn = (a, label, cls = "ghost2") => `<button type="button" class="btn ${cls} sm" data-ta="${a}">${label}</button>`;
  const chosen = [], spons = (v.sponsors || []).slice(), simg = { id: v.settingsImage || "", blob: null };
  box.innerHTML = `${x ? `<section class="panel tbox tctl"><h3>${t("tour.state")}: ${tstatus(st)}</h3>${reg ? `<p class="small">${over ? t("tour.team.regOver", { d: tdate(x.regEnd) }) : t("tour.team.regEnd") + ": " + tdate(x.regEnd)}</p>` : ""}<div class="tctlb">
      ${st === "upcoming" || st === "cancelled" || over ? btn("open", t("tour.a.open")) : ""}${reg && !over ? btn("close", t("tour.a.close")) : ""}
      ${st === "upcoming" || st === "registration" ? btn("start", t("tour.a.start", { n: x.players.length }), "primary") : ""}
      ${st === "running" && !x.rounds.some((r) => r.lobbies.some((l) => l.done)) ? btn("unstart", t("tour.a.unstart")) : ""}
      ${st === "running" && x.format === "custom" && x.rounds.length && x.rounds[x.rounds.length - 1].lobbies.every((l) => l.done) ? btn("finish", t("tour.u_finishT"), "primary") : ""}
      ${st === "finished" ? btn("reopen", t("tour.a.reopen")) : ""}${st !== "finished" && st !== "cancelled" ? btn("cancel", t("tour.a.cancel")) : ""}
      ${x.me && x.me.canDelete ? `<button type="button" class="btn ghost2 sm danger" data-ta="delete">${t("tour.a.delete")}</button>` : ""}</div>
      <p class="terr" role="alert" id="tcerr"></p></section>` : ""}
    ${x && typeof isAdmin === "function" && isAdmin() ? `<section class="panel tbox" id="torg"><h3>${t("tour.organizer")}</h3><div class="mgrow"><label class="tf"><span>${t("tour.organizer")}</span><input id="torgin" maxlength="64" value="${esc(x.organizer || "")}" placeholder="Name#1234" list="tregs"></label><button type="button" class="btn primary sm" id="torgsave">${t("adm.save")}</button></div><p class="terr" id="torgerr" role="alert"></p></section>` : ""}
    ${x && x.format === "custom" && x.mode !== "team" && st === "running" ? `<section class="panel tbox" id="tcustom"><h3>${t("tour.u_next")}</h3>
      ${x.rounds.length && !x.rounds[x.rounds.length - 1].lobbies.every((l) => l.done) ? `<p class="muted">${t("tour.err.round_open")}</p>` : `<p class="muted small">${t("tour.u_customHint")}</p>
      <label class="tf"><span>${t("tour.u_lobbiesN2")}</span><input id="tclobs" type="number" min="1" max="64" value="${Math.max(1, Math.ceil(x.players.length / (x.lobbySize || 4)))}"></label>
      <div class="mgrow"><button type="button" class="btn ghost2 sm" id="tcfill">${t("tour.u_fill")}</button></div>
      <ul class="tplist tcplist">${x.players.map((p) => `<li>${tdot(p.bt)}${tname(p.bt)}<span class="muted small">#${p.seed || "?"}</span><select data-cp="${esc(p.bt)}"></select></li>`).join("")}</ul>
      <div class="tresa"><span class="terr" id="tcrerr" role="alert"></span><button type="button" class="btn primary" id="tcmake">${t("tour.u_addRound")}</button></div>`}</section>` : ""}
    <form class="panel tbox tform" id="tform"><h3>${x ? t("tour.settings") : t("tour.newT")}</h3>
      <label class="tf wide"><span>${t("tour.k.title")}</span><input name="title" maxlength="80" required value="${esc(v.title)}" placeholder="${esc(uiText("Турнир в ноябре №1","Tournament November #1"))}"></label>
      <label class="tf"><span>${t("tour.start")} <small class="muted">(${t("common.yourTime", { z: ownOffset() })})</small></span><input name="startAt" type="datetime-local" value="${dtl(v.startAt)}"></label>
      <label class="tf"><span>${t("tour.k.days")}</span><input name="days" maxlength="24" required pattern="\\d{1,2}( ?(-|–|—|/|[Oo][Rr]|или) ?\\d{1,2})?" value="${esc(v.days || "1")}" placeholder="${esc(t("tour.k.daysPh"))}"></label>
      <label class="tf"><span>${t("tour.team.regEnd")} <small class="muted">(${t("common.yourTime", { z: ownOffset() })})</small></span><input name="regEnd" type="datetime-local" value="${dtl(v.regEnd)}"></label>
      <p class="tcdl wide" id="tprev"></p>
      <fieldset class="tfmt wide"${locked || x && x.players.length ? " disabled" : ""}><legend>${t("tour.team.mode")}</legend>${["standard", "team"].map((m) => `<label class="tfo"><input type="radio" name="mode" value="${m}"${(v.mode || "standard") === m ? " checked" : ""}><b>${t("tour.team.mode_" + m)}</b></label>`).join("")}</fieldset>
      <fieldset class="tfmt wide" data-for="se de custom swiss groups"${locked ? " disabled" : ""}><legend>${t("tour.k.format")}</legend>${["se", "de", "custom", "swiss", "groups"].map((f) => `<label class="tfo"><input type="radio" name="format" value="${f}"${(v.format || "se") === f ? " checked" : ""}><b>${t("tour.fmt." + f)}</b><span class="small muted">${t("tour.fmtDesc." + f)}</span></label>`).join("")}</fieldset>
      <label class="tf" data-for="team"><span>${t("tour.team.games")}</span><input name="teamGames" type="number" min="1" max="3" step="1" value="${v.teamGames || 3}" ${locked ? "disabled" : ""}></label>
      <label class="tf" data-for="team"><span>${t("tour.team.count")}</span><input name="teamCount" type="number" min="2" max="16" step="1" value="${v.teamCount || 4}" ${locked ? "disabled" : ""}></label>
      <label class="tf" data-for="se de custom swiss groups"><span>${t("tour.k.size")}</span><input name="size" type="number" min="2" max="128" step="1" value="${v.size || 16}" ${locked ? "disabled" : ""}></label>
      ${x ? "" : `<div class="tf wide"><span>${t("tour.u_pick")} · <b id="tpn">0</b> / <b id="tps"></b></span><div id="tpick1"></div><div class="tchips" id="tchips1"></div></div>`}
      <label class="tf" data-for="se de custom swiss groups"><span>${t("tour.k.lobbySize")}</span><select name="lobbySize" ${locked ? "disabled" : ""}>${[2, 3, 4].map((k) => `<option value="${k}"${(v.lobbySize || 4) === k ? " selected" : ""}>${t("tour.lobbyK", { k })}</option>`).join("")}</select></label>
      <label class="tf" data-for="se de custom groups"><span>${t("tour.k.advance")}</span><select name="advance" ${locked ? "disabled" : ""} data-adv></select></label>
      <label class="tf" data-for="swiss"><span>${t("tour.k.tours")}</span><input name="swissRounds" type="number" min="1" max="12" value="${v.swissRounds || 3}" ${locked ? "disabled" : ""}></label>
      <label class="tf tchk" data-for="swiss"><input name="finalTop" type="checkbox"${v.finalTop !== !1 ? " checked" : ""} ${locked ? "disabled" : ""}><span>${t("tour.k.finalTop")}</span></label>
      <label class="tf" data-for="groups"><span>${t("tour.k.groupGames")}</span><input name="groupGames" type="number" min="1" max="6" value="${v.groupGames || 2}" ${locked ? "disabled" : ""}></label>
      <label class="tf" data-for="groups"><span>${t("tour.k.qual")}</span><select name="groupAdvance" ${locked ? "disabled" : ""} data-qual></select></label>
      <div class="tf wide" data-for="swiss groups"><span>${t("tour.k.pointsFull")}</span><div class="tpinputs" data-pts></div></div>
      <p class="tplanbox wide" id="tplan"></p>
      <div class="tf wide" data-for="custom"><span>${t("tour.u_bracketTitle")}</span><div class="mgrow"><label class="tf"><span>${t("tour.u_lobbiesN2")}</span><input id="tbn" type="number" min="1" max="64" value="${Math.max(1, (v.bracket || []).length || 1)}"></label><button type="button" class="btn ghost2 sm" id="tbfill">${t("tour.u_fill")}</button></div><ul class="tplist tcplist" id="tbl"></ul></div>
      <label class="tf" data-for="se de custom swiss groups"><span>${t("tour.k.seeding")}</span><select name="seeding" ${locked ? "disabled" : ""}>${["mmr", "random", "order"].map((k) => `<option value="${k}"${v.seeding === k ? " selected" : ""}>${t("tour.seed." + k)}</option>`).join("")}</select></label>
      <label class="tf"><span>${t("tour.k.gameMode")}</span><select name="gameMode">${["ladder", "tournament", "allrandom", "allpick", "threeracespick"].map((k) => `<option value="${k}"${(v.gameMode || "tournament") === k ? " selected" : ""}>${t("tour.gm." + k)}</option>`).join("")}</select></label>
      <label class="tf"><span>${t("tour.k.map")}</span><input name="map" maxlength="60" value="${esc(v.map || "")}"></label>
      <label class="tf"><span>${t("tour.organizer")}</span><input name="organizer" maxlength="32" value="${esc(v.organizer || "")}" placeholder="Name#1234" list="tregs"></label>
      <label class="tf"><span>${t("tour.prizeFund")}</span><input name="prizeFund" maxlength="60" value="${esc(v.prizeFund || "")}" placeholder="5000 ₽"></label>
      ${[1, 2, 3, 4].map((p) => `<label class="tf"><span>${t("tour.prizeN", { n: p })}</span><input name="prize${p}" maxlength="80" value="${esc((v.prizes || [])[p - 1] || "")}"></label>`).join("")}
      <div class="tf wide"><span>${t("tour.sponsors")}</span><div id="tspick"></div><div class="tchips" id="tschips"></div></div>
      <div class="tf wide tsimgf"><span>${t("tour.settingsImage")}</span><div class="mgrow"><input type="file" id="tsimg" accept="image/png,image/jpeg,image/webp"><button type="button" class="btn ghost2 sm" id="tsimgx">${t("tour.settingsImageReset")}</button></div><small class="muted">${t("tour.settingsImageHint")}</small>${tourSettingsImg(v.settingsImage, 'id="tsimgp"')}</div>
      <label class="tf wide"><span>${t("tour.about")}</span><textarea name="desc" rows="3" maxlength="3000">${esc(v.desc || "")}</textarea></label>
      <label class="tf wide"><span>${t("tour.rules")}</span><textarea name="rules" rows="3" maxlength="3000">${esc(v.rules || "")}</textarea></label>
      ${locked ? `<p class="muted small wide">${t("tour.lockedNote")}</p>` : ""}
      <div class="tresa wide"><span class="terr" role="alert"></span><button class="btn primary" type="submit">${x ? t("adm.save") : t("tour.create")}</button></div></form>
    ${x && (st === "upcoming" || st === "registration" || st === "running" && typeof isAdmin === "function" && isAdmin()) ? `<section class="panel tbox"><h3>${t("tour.applications")} · ${x.count}${x.mode === "team" ? "" : ` · ${t("tour.selectedN", { a: x.selected, b: x.size })}`}</h3>
      ${x.mode === "team" ? "" : `<p class="muted small">${t("tour.selectHint", { n: x.size })}</p><div class="mgrow"><button type="button" class="btn ghost2 sm" data-sel="first">${t("tour.selFirst", { n: x.size })}</button><button type="button" class="btn ghost2 sm" data-sel="random">${t("tour.selRandom", { n: x.size })}</button><button type="button" class="btn ghost2 sm" data-sel="none">${t("tour.selNone")}</button></div>`}
      <div class="mgrow" id="tpick2"></div><p class="terr" id="taerr" role="alert"></p>
      <ul class="tplist">${x.players.map((p) => `<li>${x.mode === "team" ? "" : `<input type="checkbox" class="tselc" data-selp="${esc(p.bt)}"${p.sel ? " checked" : ""} aria-label="${esc(t("tour.selected"))}">`}${tdot(p.bt)}${tname(p.bt)}${regBadge(p.bt)}${tdisc(x, p.bt)}<span class="tpend"><span class="muted small">${tdate(p.at)}</span><button type="button" class="linkbtn danger" data-rmp="${esc(p.bt)}">${t("adm.remove")}</button></span></li>`).join("")}</ul>${tourPingBox(x, x.players.map((p) => p.bt), t("tour.discord.pingAll"))}</section>` : ""}
    <datalist id="tregs">${[...REG.values()].map((u) => `<option value="${esc(u.bt)}">`).join("")}</datalist>`;
  const go = (id) => {
    nav(`/tournament/${id}/manage`), x && +id === x.id && pages.tournament(String(id), "manage");
  }, fm = $("#tform"), syncForm = () => {
    const team = (fm.querySelector("[name=mode]:checked") || {}).value === "team", fmt = team ? "team" : (fm.querySelector("[name=format]:checked") || {}).value || "se", k = team ? 4 : +fm.elements.lobbySize.value, sa = ownFromLocal(fm.elements.startAt.value);
    $("#tprev").innerHTML = sa > Date.now() ? tourIco("clock") + t("tour.u_startsIn") + ": " + tcd(sa) : "";
    $("#tps") && ($("#tps").textContent = fm.elements.size.value);
    fm.querySelectorAll("[data-for]").forEach((el) => el.hidden = !el.dataset.for.split(" ").includes(fmt));
    const opts = (sel, cur) => {
      const c = +sel.value || cur;
      sel.innerHTML = Array.from({ length: k - 1 }, (_, i) => `<option value="${i + 1}"${Math.min(c, k - 1) === i + 1 ? " selected" : ""}>${t("tour.advN", { n: i + 1 })}</option>`).join("");
    };
    opts(fm.querySelector("[data-adv]"), v.advance || 1), opts(fm.querySelector("[data-qual]"), v.groupAdvance || 2);
    const box2 = fm.querySelector("[data-pts]"), have = [...box2.querySelectorAll("input")].map((i) => +i.value);
    if (have.length !== k) {
      const d = (have.length ? null : v.points && v.points.length === k ? v.points : { 2: [1, 0], 3: [2, 1, 0], 4: [3, 2, 1, 0] }[k]) || { 2: [1, 0], 3: [2, 1, 0], 4: [3, 2, 1, 0] }[k];
      box2.innerHTML = d.map((p2, i) => `<label><span class="small muted">${t("tour.placeN", { n: i + 1 })}</span><input type="number" min="0" max="100" value="${p2}" ${locked ? "disabled" : ""}></label>`).join("");
    }
    if (fmt === "team") return void ($("#tplan").innerHTML = t("tour.team.hint"));
    if (fmt === "custom") return void ($("#tplan").innerHTML = t("tour.u_customHintB"));
    const n = Math.max(2, Math.min(128, +fm.elements.size.value || 2)), count = x && x.count ? x.count : n, f = { format: fmt, lobbySize: k, advance: +fm.elements.advance.value || 1, swissRounds: +fm.elements.swissRounds.value || 3, finalTop: fm.elements.finalTop.checked, groupGames: +fm.elements.groupGames.value || 2, groupAdvance: +fm.elements.groupAdvance.value || 1 }, p = tplan(f, n);
    $("#tplan").innerHTML = `<b>${t("tour.planFor", { n })}:</b> ${planText(p)} <span class="muted">· ${t("tour.lobbiesTotal", { n: p.reduce((a, r) => a + r.lobbies, 0) })}</span>${x && x.count && x.count !== n ? `<br><span class="muted small">${t("tour.planNow", { n: x.count, p: planText(tplan(f, x.count)) })}</span>` : ""}`;
  };
  fm.addEventListener("input", syncForm), fm.addEventListener("change", syncForm), syncForm(), $("#tform").onsubmit = async (e) => {
    e.preventDefault();
    const f = e.target, err = f.querySelector(".terr"), here = addressHere();
    err.textContent = "";
    const val = (n) => f.elements[n] ? f.elements[n].value : "", fields = {
      title: val("title"),
      startAt: ownFromLocal(val("startAt")),
      days: val("days").trim(),
      size: +val("size"),
      advance: +val("advance"),
      mode: (f.querySelector("[name=mode]:checked") || {}).value || "standard",
      teamCount: +val("teamCount") || 4,
      teamRounds: 1,
      teamGames: +val("teamGames") || 3,
      regEnd: ownFromLocal(val("regEnd")),
      format: (f.querySelector("[name=format]:checked") || {}).value || "se",
      lobbySize: (f.querySelector("[name=mode]:checked") || {}).value === "team" ? 4 : +val("lobbySize"),
      swissRounds: +val("swissRounds"),
      finalTop: !!(f.elements.finalTop && f.elements.finalTop.checked),
      groupGames: +val("groupGames"),
      groupAdvance: +val("groupAdvance"),
      points: [...f.querySelectorAll("[data-pts] input")].map((i) => +i.value || 0),
      seeding: val("seeding"),
      map: val("map"),
      gameMode: val("gameMode"),
      organizer: val("organizer").trim(),
      prizeFund: val("prizeFund"),
      prizes: [1, 2, 3, 4].map((p) => val("prize" + p)),
      sponsors: spons.slice(),
      settingsImage: simg.id,
      desc: val("desc"),
      rules: val("rules")
    };
    if (fields.format === "custom") {
      const n = bn(), groups = Array.from({ length: n }, () => []);
      roster().forEach((bt) => {
        const g = assign.get(bt.toLowerCase());
        g && g <= n && groups[g - 1].push(bt);
      });
      if (fields.bracket = groups.filter((g) => g.length), fields.bracket.some((g) => g.length > fields.lobbySize)) {
        err.textContent = t("tour.err.bad_round");
        return;
      }
    }
    if (!x && (fields.players = chosen.slice(), fields.mode !== "team" && chosen.length > fields.size)) {
      err.textContent = t("tour.err.full");
      return;
    }
    if (fields.title.trim().length < 3) {
      err.textContent = t("tour.err.short_title");
      return;
    }
    try {
      if (simg.blob) {
        const up = await fetch("/tournaments/image" + (x ? "?tournament=" + x.id : ""), { method: "POST", headers: { "Content-Type": "image/webp", Accept: "application/json" }, body: simg.blob }), j = await up.json().catch(() => ({}));
        if (!up.ok) throw new Error(j.error || "bad_image");
        simg.id = fields.settingsImage = j.id, simg.blob = null;
      }
      const r = await TAPI("save", Object.assign({ fields }, x ? { id: x.id } : {}));
      adminToast(t("tour.saved")), here() ? go(r.id) : tback(r.id, "manage", here);
    } catch (er) {
      here() && err.isConnected ? err.textContent = TERR(er) : adminToast(TERR(er));
    }
  }, box.querySelectorAll("[data-ta]").forEach((b) => b.onclick = async () => {
    const a = b.dataset.ta;
    if (["start", "cancel", "delete", "unstart", "reopen", "finish"].includes(a) && b.dataset.sure !== "1") {
      b.dataset.sure = "1", b.textContent = t("adm.sure") + " " + b.textContent;
      return;
    }
    try {
      await tact(x, "action", { action: a }, a === "start" ? "bracket" : "manage") && adminToast(t("tour.saved"));
    } catch (er) {
      $("#tcerr").textContent = TERR(er);
    }
  });
  // The first round of a custom bracket: the roster, each player's lobby.
  const assign = new Map(), roster = () => x ? x.players.map((p) => p.bt) : chosen, bn = () => Math.max(1, Math.min(64, +$("#tbn").value || 1));
  (v.bracket || []).forEach((g, i) => g.forEach((bt) => assign.set(bt.toLowerCase(), i + 1)));
  let touched = !!(v.bracket || []).length;
  const drawB = () => {
    const list = $("#tbl");
    if (!list) return;
    touched || ($("#tbn").value = Math.max(1, Math.ceil(roster().length / (+fm.elements.lobbySize.value || 4))));
    const n = bn(), who = roster();
    list.innerHTML = who.map((bt) => `<li>${tdot(bt)}${tname(bt)}<select data-bp="${esc(bt)}"><option value="0">${t("tour.u_skip")}</option>${Array.from({ length: n }, (_, i) => `<option value="${i + 1}">${i + 1}</option>`).join("")}</select></li>`).join("") || `<li class="muted">${t("tour.u_none")}</li>`;
    list.querySelectorAll("[data-bp]").forEach((s) => (s.value = String(Math.min(assign.get(s.dataset.bp.toLowerCase()) || 0, n)), s.onchange = () => assign.set(s.dataset.bp.toLowerCase(), +s.value)));
  };
  $("#tbn") && ($("#tbn").onchange = () => (touched = !0, drawB()), $("#tbfill").onclick = () => {
    const n = bn();
    roster().forEach((bt, i) => assign.set(bt.toLowerCase(), ((Math.floor(i / n) % 2 ? n - 1 - i % n : i % n)) + 1)), touched = !0, drawB();
  }, drawB());
  // Players: found among the site's registered by BattleTag.
  const chips = () => {
    $("#tchips1") && ($("#tchips1").innerHTML = chosen.map((bt) => `<span class="tchip">${tdot(bt)}${esc(bt.split("#")[0])}<button type="button" class="linkbtn" data-rm1="${esc(bt)}" aria-label="${esc(t("adm.remove"))}">✕</button></span>`).join("")), $("#tpn") && ($("#tpn").textContent = chosen.length);
    box.querySelectorAll("[data-rm1]").forEach((b2) => b2.onclick = () => (chosen.splice(chosen.indexOf(b2.dataset.rm1), 1), chips())), drawB();
  };
  $("#tpick1") && (tourPicker($("#tpick1"), { taken: () => chosen, onPick: (bt) => (chosen.some((c) => c.toLowerCase() === bt.toLowerCase()) || chosen.push(bt), chips()) }), chips());
  // The participants among the applicants: ticks, up to the size.
  const saveSel = async (tags) => {
    try {
      await tact(x, "action", { action: "select", battletags: tags }, "manage");
    } catch (er) {
      $("#taerr").textContent = TERR(er);
    }
  };
  box.querySelectorAll("[data-selp]").forEach((c) => c.onchange = () => saveSel([...box.querySelectorAll("[data-selp]")].filter((z) => z.checked).map((z) => z.dataset.selp)));
  box.querySelectorAll("[data-sel]").forEach((b) => b.onclick = () => {
    const all = x.players.map((p) => p.bt), pick = b.dataset.sel === "first" ? all.slice(0, x.size) : b.dataset.sel === "random" ? all.slice().sort(() => Math.random() - .5).slice(0, x.size) : [];
    saveSel(pick);
  });
  $("#tpick2") && tourPicker($("#tpick2"), { taken: () => x.players.map((p) => p.bt), onPick: async (bt) => {
    try {
      await tact(x, "action", { action: "add", battletag: bt }, "manage");
    } catch (er) {
      $("#taerr").textContent = TERR(er);
    }
  } });
  tourTeamManage(x, box);
  tourTeamAssign(x, box);
  $("#torgsave") && ($("#torgsave").onclick = async () => {
    try {
      await tact(x, "action", { action: "organizer", organizer: $("#torgin").value.trim() }, "manage") && adminToast(t("tour.saved"));
    } catch (er) {
      $("#torgerr").textContent = TERR(er);
    }
  });
  // Sponsors: picked among the accounts of the site, like the players.
  const drawSp = () => {
    const h = $("#tschips");
    h.innerHTML = spons.map((s) => `<span class="tchip">${esc(String(s).split("#")[0])}<button type="button" class="linkbtn" data-rms="${esc(s)}" aria-label="${esc(t("adm.remove"))}">✕</button></span>`).join("");
    h.querySelectorAll("[data-rms]").forEach((b) => b.onclick = () => (spons.splice(spons.indexOf(b.dataset.rms), 1), drawSp()));
  };
  // The Game Settings picture: a chosen file shrunk to WebP here and uploaded on saving.
  const sp = $("#tsimgp"), sf = $("#tsimg"), serr = fm.querySelector(".terr");
  sf.onchange = async () => {
    const file = sf.files[0];
    if (!file) return;
    try {
      const { blob, width, height } = await tourSettingsWebp(file);
      simg.blob = blob, Object.assign(sp, { src: URL.createObjectURL(blob), width, height, className: "" }), serr.textContent = "";
    } catch (er) {
      simg.blob = null, sf.value = "", serr.textContent = TERR(er);
    }
  };
  $("#tsimgx").onclick = () => (simg.id = "", simg.blob = null, sf.value = "", Object.assign(sp, tourSettingsPic("")));
  tourPicker($("#tspick"),{ taken: () => spons, onPick: (bt) => (spons.length < 8 && !spons.some((s) => s.toLowerCase() === bt.toLowerCase()) && spons.push(bt), drawSp()) }), drawSp();
  const cb = $("#tcustom");
  if (cb && $("#tclobs")) {
    const sel = () => [...cb.querySelectorAll("[data-cp]")], lobs = () => Math.max(1, Math.min(64, +$("#tclobs").value || 1));
    const opts = () => sel().forEach((s) => {
      const cur = +s.value || 0, n = lobs();
      s.innerHTML = `<option value="0">${t("tour.u_skip")}</option>` + Array.from({ length: n }, (_, i) => `<option value="${i + 1}">${i + 1}</option>`).join(""), s.value = String(cur <= n ? cur : 0);
    }), fill = () => {
      const n = lobs(), order = x.players.slice().sort((a, b) => (a.seed || 999) - (b.seed || 999));
      order.forEach((p, i) => {
        const row = Math.floor(i / n), col = i % n, s = sel().find((z) => z.dataset.cp === p.bt);
        s && (s.value = String((row % 2 ? n - 1 - col : col) + 1));
      });
    };
    opts(), fill(), $("#tclobs").onchange = () => (opts(), fill()), $("#tcfill").onclick = fill;
    $("#tcmake").onclick = async () => {
      const groups = Array.from({ length: lobs() }, () => []);
      sel().forEach((s) => +s.value && groups[+s.value - 1].push(s.dataset.cp));
      const lobbies = groups.filter((g) => g.length);
      try {
        await tact(x, "action", { action: "round", lobbies }, "bracket");
      } catch (er) {
        $("#tcrerr").textContent = TERR(er);
      }
    };
  }
  const add = $("#tadd");
  add && (add.onsubmit = async (e) => {
    e.preventDefault();
    const bt = $("#tbt").value.trim();
    try {
      await tact(x, "action", { action: "add", battletag: bt }, "manage");
    } catch (er) {
      $("#taerr").textContent = TERR(er);
    }
  }), tourPingBind(box), box.querySelectorAll("[data-rmp]").forEach((b) => b.onclick = async () => {
    try {
      await tact(x, "action", { action: "remove", battletag: b.dataset.rmp }, "manage");
    } catch (er) {
      $("#taerr").textContent = TERR(er);
    }
  });
}
