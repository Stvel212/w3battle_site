function tourManageTab(x, box) {
  tourManage(x, box);
}
async function tourManage(x, box) {
  if (!box && (app.innerHTML = `<div class="wrap"><main class="page tours"><a class="back" href="#/tournaments">← ${t("tour.all")}</a><header><h1>${t("tour.create")}</h1></header><div id="tbody"></div></main></div>`, box = $("#tbody"), !isStaff())) {
    box.innerHTML = `<div class="panel empty">${t("tour.err.forbidden")}</div>`;
    return;
  }
  const v = x || { title: "", size: 16, advance: 1, format: "se", lobbySize: 4, points: [3, 2, 1, 0], swissRounds: 3, finalTop: !0, groupGames: 2, groupAdvance: 2, seeding: "mmr", map: "Survival Chaos Reborn 1.59a", prizes: [], sponsors: [], prizeFund: "", desc: "", rules: "", startAt: null, organizer: "" }, locked = x && !["upcoming", "registration"].includes(x.status), dtl = (ms) => {
    if (!ms) return "";
    const d = new Date(ms), p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
  }, st = x ? x.status : null, btn = (a, label, cls = "ghost2") => `<button type="button" class="btn ${cls} sm" data-ta="${a}">${label}</button>`;
  box.innerHTML = `${x ? `<section class="panel tbox tctl"><h3>${t("tour.state")}: ${tstatus(st)}</h3><div class="tctlb">
      ${st === "upcoming" || st === "cancelled" ? btn("open", t("tour.a.open")) : ""}${st === "registration" ? btn("close", t("tour.a.close")) : ""}
      ${st === "upcoming" || st === "registration" ? btn("start", t("tour.a.start", { n: x.players.length }), "primary") : ""}
      ${st === "running" && !x.rounds.some((r) => r.lobbies.some((l) => l.done)) ? btn("unstart", t("tour.a.unstart")) : ""}
      ${st === "finished" ? btn("reopen", t("tour.a.reopen")) : ""}${st !== "finished" && st !== "cancelled" ? btn("cancel", t("tour.a.cancel")) : ""}
      ${x.me && x.me.canDelete ? `<button type="button" class="btn ghost2 sm danger" data-ta="delete">${t("tour.a.delete")}</button>` : ""}</div>
      <p class="terr" role="alert" id="tcerr"></p></section>` : ""}
    <form class="panel tbox tform" id="tform"><h3>${x ? t("tour.settings") : t("tour.newT")}</h3>
      <label class="tf wide"><span>${t("tour.k.title")}</span><input name="title" maxlength="80" required value="${esc(v.title)}" placeholder="Tournament November #1"></label>
      <label class="tf"><span>${t("tour.start")}</span><input name="startAt" type="datetime-local" value="${dtl(v.startAt)}"></label>
      <fieldset class="tfmt wide"${locked ? " disabled" : ""}><legend>${t("tour.k.format")}</legend>${["se", "swiss", "groups"].map((f) => `<label class="tfo"><input type="radio" name="format" value="${f}"${(v.format || "se") === f ? " checked" : ""}><b>${t("tour.fmt." + f)}</b><span class="small muted">${t("tour.fmtDesc." + f)}</span></label>`).join("")}</fieldset>
      <label class="tf"><span>${t("tour.k.size")}</span><input name="size" type="number" min="2" max="128" step="1" value="${v.size || 16}" ${locked ? "disabled" : ""}></label>
      <label class="tf"><span>${t("tour.k.lobbySize")}</span><select name="lobbySize" ${locked ? "disabled" : ""}>${[2, 3, 4].map((k) => `<option value="${k}"${(v.lobbySize || 4) === k ? " selected" : ""}>${t("tour.lobbyK", { k })}</option>`).join("")}</select></label>
      <label class="tf" data-for="se groups"><span>${t("tour.k.advance")}</span><select name="advance" ${locked ? "disabled" : ""} data-adv></select></label>
      <label class="tf" data-for="swiss"><span>${t("tour.k.tours")}</span><input name="swissRounds" type="number" min="1" max="12" value="${v.swissRounds || 3}" ${locked ? "disabled" : ""}></label>
      <label class="tf tchk" data-for="swiss"><input name="finalTop" type="checkbox"${v.finalTop !== !1 ? " checked" : ""} ${locked ? "disabled" : ""}><span>${t("tour.k.finalTop")}</span></label>
      <label class="tf" data-for="groups"><span>${t("tour.k.groupGames")}</span><input name="groupGames" type="number" min="1" max="6" value="${v.groupGames || 2}" ${locked ? "disabled" : ""}></label>
      <label class="tf" data-for="groups"><span>${t("tour.k.qual")}</span><select name="groupAdvance" ${locked ? "disabled" : ""} data-qual></select></label>
      <div class="tf wide" data-for="swiss groups"><span>${t("tour.k.pointsFull")}</span><div class="tpinputs" data-pts></div></div>
      <p class="tplanbox wide" id="tplan"></p>
      <label class="tf"><span>${t("tour.k.seeding")}</span><select name="seeding" ${locked ? "disabled" : ""}>${["mmr", "random", "order"].map((k) => `<option value="${k}"${v.seeding === k ? " selected" : ""}>${t("tour.seed." + k)}</option>`).join("")}</select></label>
      <label class="tf"><span>${t("tour.k.map")}</span><input name="map" maxlength="60" value="${esc(v.map || "")}"></label>
      <label class="tf"><span>${t("tour.organizer")}</span><input name="organizer" maxlength="32" value="${esc(v.organizer || "")}" placeholder="Name#1234" list="tregs"></label>
      <label class="tf"><span>${t("tour.prizeFund")}</span><input name="prizeFund" maxlength="60" value="${esc(v.prizeFund || "")}" placeholder="5000 ₽"></label>
      ${[1, 2, 3, 4].map((p) => `<label class="tf"><span>${t("tour.prizeN", { n: p })}</span><input name="prize${p}" maxlength="80" value="${esc((v.prizes || [])[p - 1] || "")}"></label>`).join("")}
      <label class="tf wide"><span>${t("tour.sponsors")}</span><input name="sponsors" maxlength="300" value="${esc((v.sponsors || []).join(", "))}" placeholder="${t("tour.sponsorsPh")}"></label>
      <label class="tf wide"><span>${t("tour.about")}</span><textarea name="desc" rows="4" maxlength="3000">${esc(v.desc || "")}</textarea></label>
      <label class="tf wide"><span>${t("tour.rules")}</span><textarea name="rules" rows="4" maxlength="3000">${esc(v.rules || "")}</textarea></label>
      ${locked ? `<p class="muted small wide">${t("tour.lockedNote")}</p>` : ""}
      <div class="tresa wide"><span class="terr" role="alert"></span><button class="btn primary" type="submit">${x ? t("adm.save") : t("tour.create")}</button></div></form>
    ${x && (st === "upcoming" || st === "registration") ? `<section class="panel tbox"><h3>${t("tour.participants")} · ${x.count}/${x.size}</h3>
      <form class="adrow" id="tadd"><input id="tbt" list="tregs" placeholder="${t("adm.btPh")}" autocomplete="off"><button class="btn ghost2" type="submit">${t("tour.addPlayer")}</button></form><p class="terr" id="taerr" role="alert"></p>
      <ul class="tplist">${x.players.map((p) => `<li>${tdot(p.bt)}${tname(p.bt)}${regBadge(p.bt)}<span class="muted small">${tdate(p.at)}</span><button type="button" class="linkbtn danger" data-rmp="${esc(p.bt)}">${t("adm.remove")}</button></li>`).join("")}</ul></section>` : ""}
    <datalist id="tregs">${[...REG.values()].map((u) => `<option value="${esc(u.bt)}">`).join("")}</datalist>`;
  const go = (id) => {
    location.hash = `#/tournament/${id}/manage`, x && +id === x.id && pages.tournament(String(id), "manage");
  }, fm = $("#tform"), syncForm = () => {
    const fmt = (fm.querySelector("[name=format]:checked") || {}).value || "se", k = +fm.elements.lobbySize.value;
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
    const n = Math.max(2, Math.min(128, +fm.elements.size.value || 2)), count = x && x.count ? x.count : n, f = { format: fmt, lobbySize: k, advance: +fm.elements.advance.value || 1, swissRounds: +fm.elements.swissRounds.value || 3, finalTop: fm.elements.finalTop.checked, groupGames: +fm.elements.groupGames.value || 2, groupAdvance: +fm.elements.groupAdvance.value || 1 }, p = tplan(f, n);
    $("#tplan").innerHTML = `<b>${t("tour.planFor", { n })}:</b> ${planText(p)} <span class="muted">· ${t("tour.lobbiesTotal", { n: p.reduce((a, r) => a + r.lobbies, 0) })}</span>${x && x.count && x.count !== n ? `<br><span class="muted small">${t("tour.planNow", { n: x.count, p: planText(tplan(f, x.count)) })}</span>` : ""}`;
  };
  fm.addEventListener("input", syncForm), fm.addEventListener("change", syncForm), syncForm(), $("#tform").onsubmit = async (e) => {
    e.preventDefault();
    const f = e.target, err = f.querySelector(".terr");
    err.textContent = "";
    const val = (n) => f.elements[n] ? f.elements[n].value : "", fields = {
      title: val("title"),
      startAt: val("startAt") ? new Date(val("startAt")).getTime() : 0,
      size: +val("size"),
      advance: +val("advance"),
      format: (f.querySelector("[name=format]:checked") || {}).value || "se",
      lobbySize: +val("lobbySize"),
      swissRounds: +val("swissRounds"),
      finalTop: !!(f.elements.finalTop && f.elements.finalTop.checked),
      groupGames: +val("groupGames"),
      groupAdvance: +val("groupAdvance"),
      points: [...f.querySelectorAll("[data-pts] input")].map((i) => +i.value || 0),
      seeding: val("seeding"),
      map: val("map"),
      organizer: val("organizer").trim(),
      prizeFund: val("prizeFund"),
      prizes: [1, 2, 3, 4].map((p) => val("prize" + p)),
      sponsors: val("sponsors").split(",").map((s) => s.trim()).filter(Boolean),
      desc: val("desc"),
      rules: val("rules")
    };
    if (fields.title.trim().length < 3) {
      err.textContent = t("tour.err.short_title");
      return;
    }
    try {
      const r = await TAPI("save", Object.assign({ fields }, x ? { id: x.id } : {}));
      adminToast(t("tour.saved")), go(r.id);
    } catch (er) {
      err.textContent = TERR(er);
    }
  }, box.querySelectorAll("[data-ta]").forEach((b) => b.onclick = async () => {
    const a = b.dataset.ta;
    if (["start", "cancel", "delete", "unstart", "reopen"].includes(a) && b.dataset.sure !== "1") {
      b.dataset.sure = "1", b.textContent = t("adm.sure") + " " + b.textContent;
      return;
    }
    try {
      const r = await TAPI("action", { id: x.id, action: a });
      adminToast(t("tour.saved")), r.deleted ? location.hash = "#/tournaments" : tgo(x.id, a === "start" ? "bracket" : "manage");
    } catch (er) {
      $("#tcerr").textContent = TERR(er);
    }
  });
  const add = $("#tadd");
  add && (add.onsubmit = async (e) => {
    e.preventDefault();
    const bt = $("#tbt").value.trim();
    try {
      await TAPI("action", { id: x.id, action: "add", battletag: bt }), pages.tournament(String(x.id), "manage");
    } catch (er) {
      $("#taerr").textContent = TERR(er);
    }
  }), box.querySelectorAll("[data-rmp]").forEach((b) => b.onclick = async () => {
    try {
      await TAPI("action", { id: x.id, action: "remove", battletag: b.dataset.rmp }), pages.tournament(String(x.id), "manage");
    } catch (er) {
      $("#taerr").textContent = TERR(er);
    }
  });
}
