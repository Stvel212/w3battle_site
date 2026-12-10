// Upgrade prices (/prices, a page of its own in the Staff menu), for the balance helpers and developers: every race's main
// building upgrades (melee, armor, range) and tower upgrades with their starting price and the
// markup each level adds (all of them rise evenly), the levels and what all of them cost, and
// the open proposals on each. A helper sets a new start and markup, sees the levels it gives,
// and keeps it as a draft in this browser. A draft covers a whole race card: every upgrade of the race gets a price.
const UC = { race: "", where: "", q: "", open: "", view: {}, drafts: [] };
// The prices set on this page are proposals kept on the server, one per helper and race: every helper sees all of them,
// and a button with the author's name beside the race shows that proposal in place of the current prices.
const ucLoad = async () => (UC.drafts = (await BLAPI("prices")).drafts || []);
const ucSteps =(x) => {
  const c = (x.cost || []).filter((v) => v != null);
  return { c, start: c[0] || 0, step: c.length > 1 ? c[1] - c[0] : 0, total: c.reduce((s, v) => s + v, 0) };
};
const UC_TOWER_LEVELS = 4;
// Rows of a race: the main building first, then the magic research, then the towers.
const UC_ORDER = (b) => ({ main: 0, magic: 1 })[b.group] ?? 2;
// Seconds as minutes and seconds (14:30).
const ucTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const ucLevels =(start, step, n) => Array.from({ length: n }, (_, i) => start + step * i);
// The coin as the Races tab's tooltips draw it.
const ucCoin = () => kbStatIcon("cost", t("kb.s.gold")).replace('class="kbsi"', 'class="kbsi kbsm kbinl"'),
  ucClock = () => kbStatIcon("time", t("kb.s.researchTime")).replace('class="kbsi"', 'class="kbsi kbsm kbinl"');
// A tower upgrade's strength by level, from its description's "Lv1: … Lv4: …" lines: one line when the
// levels differ only in their numbers ("10/20/30/40% to do 2.5x damage"), otherwise each level after its number.
// Shown in a line of its own under the upgrade, across the table, so the table is no wider.
// Never merged when a level already has a slash between numbers ("+4/12 dmg": melee/ranged).
// As text (the form's field, a proposal's own): the one line, or "1: …; 2: …" a level.
function ucPowerParts(desc, n) {
  const text = String(desc || "").replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]*>/g, "");
  const lv = [...text.matchAll(/^\s*Lv\s*\d+\s*:\s*(.+?)\s*$/gim)].map((m) => m[1].replace(/\s+/g, " ").trim()).slice(0, n);
  if (!lv.length) return null;
  const NUM = /[+-]?\d+(?:[.,]\d+)?/g, shape = (s) => s.replace(NUM, "#");
  if (lv.length > 1 && !lv.some((s) => /\d\s*\/\s*[+-]?\d/.test(s)) && lv.every((s) => shape(s) === shape(lv[0]))) {
    const nums = lv.map((s) => s.match(NUM) || []), parts = lv[0].split(NUM);
    return { one: parts.map((p, i) => p + (i < nums[0].length ? nums.every((x) => x[i] === nums[0][i]) ? nums[0][i] : nums.map((x) => x[i]).join("/") : "")).join(""), lv };
  }
  return { one: "", lv };
}
const ucPowerText = (desc, n) => {
  const p = ucPowerParts(desc, n);
  return !p ? "" : p.one || p.lv.map((s, i) => `${i + 1}: ${s}`).join("; ");
};
function ucPower(desc, n) {
  const p = ucPowerParts(desc, n);
  if (!p) return "";
  return p.one ? `<span class="ucpow">${esc(p.one)}</span>` : `<span class="ucpow">${p.lv.map((s, i) => `<span class="ucpowl"><b>${i + 1}:</b> ${esc(s)}</span>`).join("")}</span>`;
}
const ucIsTower = (b) => b.group !== "main" && b.group !== "magic";
const ucLine =(c) => t("bal.cost") + ": " + c.join(" / ");
async function ucPage() {
  app.innerHTML = `<div class="wrap"><main class="page tlpage blpage ucpage"><div id="ucbox">${loadingBox()}</div></main></div>`;
  const at = curPath(), here = () => route.current === "prices" && curPath() === at, box = $("#ucbox");
  if (!me()) return box.innerHTML = `<div class="panel empty tlsign"><p>${t("bal.signIn")}</p>${bnetButton(!0)}</div>`;
  if (!blAccess()) return box.innerHTML = `<div class="panel empty">${t("bal.noAccess")}</div>`;
  const races = labRaceCodes();
  let packs, list;
  try {
    // The map version Balance shows (blLatest: the one the owner set, otherwise the newest).
    const ver = await blLatest();
    [packs, list] = await Promise.all([Promise.all(races.map((r) => blItems(r, ver).then((items) => [r, items.filter((b) => b.kind === "upgrade" && Array.isArray(b.raw.cost) && b.raw.cost.some((v) => v))]))),
      BLAPI("list?state=all").then((d) => d.proposals), ucLoad()]);
  } catch (e) {
    return here() && (box.innerHTML = e.status === 403 ? `<div class="panel empty">${t("bal.noAccess")}</div>` : errorBox());
  }
  if (!here()) return;
  packs.forEach(([, items]) => items.forEach((b) => BLICO.set(b.c, b)));
  // A tower upgrade has 4 levels: the map data lists a 5th price and time only for its description.
  packs.forEach((pk) => pk[1] = pk[1].map((b) => b.group === "main" || b.group === "magic" ? b : { ...b, raw: { ...b.raw, cost: b.raw.cost.slice(0, UC_TOWER_LEVELS), ...(Array.isArray(b.raw.timers) ? { timers: b.raw.timers.slice(0, UC_TOWER_LEVELS) } : {}) } }));
  const openOf = (r, b) => list.filter((p) => p.open && !p.done && p.kind === "upgrade" && p.race === r && p.code === b.c);
  box.innerHTML = `<header class="panel thead"><span class="thead-i tlhico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></span><div><h1>${t("uc.title")}</h1><p>${t("uc.sub")}</p></div></header>
    <div class="tfilter kdbar"><select id="ucrace" aria-label="${esc(t("bd.race"))}"><option value="">${t("uc.allRaces")}</option>${races.map((c) => `<option value="${c}"${c === UC.race ? " selected" : ""}>${esc(codeName(c))}</option>`).join("")}</select>
      <select id="ucwhere" aria-label="${esc(t("uc.where"))}">${["", "main", "upgrade", "magic"].map((w) => `<option value="${w}"${w === UC.where ? " selected" : ""}>${t("uc.w." + (w || "all"))}</option>`).join("")}</select>
      <input type="search" id="ucq" placeholder="${esc(t("kd.search"))}" value="${esc(UC.q)}"></div>
    <div id="ucout"></div>`;
  const rowsOf = (r, items) => items.filter((b) => b.kind === "upgrade").slice().sort((a, b) => UC_ORDER(a) - UC_ORDER(b));
  const draw = () => {
    const q = UC.q.trim().toLowerCase();
    const html = packs.filter(([r]) => !UC.race || r === UC.race).map(([r, items]) => {
      const all = rowsOf(r, items), props = UC.drafts.filter((d) => d.race === r), mine = props.find((d) => d.mine);
      // The proposal shown in the table: the one whose author's button is pressed, otherwise the current prices.
      const dr = UC.view[r] && props.find((d) => d.by === UC.view[r]) || null, dcodes = dr ? dr.c || {} : {};
      const rows = all.filter((b) => (!UC.where || (b.group || b.kind) === UC.where) && (!q || b.name.toLowerCase().includes(q)));
      if (!rows.length) return "";
      // The gold for every level of every upgrade of the race, as shown (the proposal's, or the current), and the change a proposal makes.
      const gold = (b, d) => d ? ucLevels(d.st, d.sp, ucSteps(b.raw).c.length).reduce((a, v) => a + v, 0) : ucSteps(b.raw).total;
      const sum0 = all.reduce((a, b) => a + gold(b), 0), sum = all.reduce((a, b) => a + gold(b, dcodes[b.c]), 0);
      const sumHtml = `<span class="ucsum" title="${esc(t("uc.raceTotal"))}">${ucCoin()}${fmtInt(sum)}${sum !== sum0 ? ` <span class="${sum > sum0 ? "lpeup" : "lpedn"}">(${sum > sum0 ? "+" : "−"}${fmtInt(Math.abs(sum - sum0))})</span>` : ""}</span>`;
      // "Original" (the current prices) always first, then a button per author.
      const who = `<button type="button" class="btn ghost2 sm ucwho" data-view="${esc(r)}" data-by="" aria-pressed="${!dr}">${t("uc.original")}</button>` + props.map((d) => `<button type="button" class="btn ghost2 sm ucwho" data-view="${esc(r)}" data-by="${esc(d.by)}" aria-pressed="${dr === d}" title="${esc(t("uc.showBy", { n: d.by }))}">${esc(d.by.split("#")[0])}</button>`).join("");
      return `<section class="panel ucrace" data-r="${esc(r)}"><h2>${icon(r, 32)} <a href="/balance/${raceSlug(r)}">${esc(codeName(r))}</a>${sumHtml}<span class="ucwhos">${who}</span><span class="ucacts"><button type="button" class="btn ghost2 sm" data-edit="${esc(r)}">${t(mine ? "uc.editMine" : "uc.propose")}</button>${mine ? ` <button type="button" class="btn ghost2 sm" data-reset="${esc(r)}" title="${esc(t("uc.resetTip"))}">${t("uc.reset")}</button>` : ""}</span></h2>
        ${UC.open === r ? ucForm(r, all, mine) : ""}<div class="uctable"><table class="mgt"><thead><tr><th>${t("uc.up")}</th><th class="num">${t("uc.levels")}</th><th class="num">${t("uc.start")}</th><th class="num">${t("uc.step")}</th><th class="num">${t("uc.total")}</th><th class="num">${t("uc.time")}</th><th class="num">${t("uc.timeTotal")}</th></tr></thead><tbody>
        ${rows.map((b) => {
          const s0 = ucSteps(b.raw), tm = ucSteps({ cost: b.raw.timers || [] }), open = openOf(r, b).length, d = dcodes[b.c];
          const s = d ? { ...s0, start: d.st, step: d.sp, total: ucLevels(d.st, d.sp, s0.c.length).reduce((a, v) => a + v, 0) } : s0;
          // A proposal shown: the values it changes in green, the upgrades it leaves as they are greyed out.
          const cmp = (a, o, x = "") => d && a !== o ? ` class="num${x} ucchg"` : ` class="num${x}"`, tms = d && tm.c.length ? { start: d.ts, step: d.tp } : tm;
          // Every level's research time added up, as shown.
          const ttot = d && tm.c.length ? ucLevels(tms.start, tms.step, tm.c.length).reduce((a, v) => a + v, 0) : tm.total;
          // Towers only: their strength by level; a proposal's own, in green, with the current one after it.
          const pw0 = ucIsTower(b) ? ucPowerText(b.raw.description, s0.c.length) : "", pwNew = d && d.pw && d.pw !== pw0 ? d.pw : "";
          const same = dr &&(!d || s.start === s0.start && s.step === s0.step && tms.start === tm.start && tms.step === tm.step && !pwNew);
          const pow = !ucIsTower(b) ? "" : pwNew ? `<span class="ucpow ucpwnew">${esc(pwNew)}</span>${pw0 ? ` <span class="muted ucpwold">(${t("uc.powerWas")}: ${esc(pw0)})</span>` : ""}` : ucPower(b.raw.description, s0.c.length);
          return `<tr data-k="${esc(r + ":" + b.c)}"${same ? ' class="ucsame"' : ""}><td><a class="ucname" href="/balance/${raceSlug(r)}/${esc(b.slug)}" title="${esc(w3Plain(b.desc).slice(0, 400))}">${b.ico(28)}<span><small class="ucbld">${esc(b.bld || t("uc.w." + (b.group || b.kind)))}</small>${esc(b.name)}</span></a>${open ? ` <a class="bdn" href="/balance/${raceSlug(r)}/${esc(b.slug)}" title="${esc(t("uc.openN", { n: open }))}">${open}</a>` : ""}</td>
            <td class="num">${s.c.length}</td><td${cmp(s.start, s0.start)}>${ucCoin()}<b>${fmtInt(s.start)}</b></td><td${cmp(s.step, s0.step)}>${ucCoin()}+${fmtInt(s.step)}</td><td${cmp(s.total, s0.total)}>${ucCoin()}${fmtInt(s.total)}</td>
            <td${cmp(tms.start, tm.start, " muted small")}>${tm.c.length ? `${ucClock()}${tms.start}${tms.step ? ` +${tms.step}` : ""} ${t("uc.sec")}` : "—"}</td>
            <td${cmp(ttot, tm.total, " muted small")}>${tm.c.length ? `${ucClock()}${ucTime(ttot)}` : "—"}</td></tr>${pow ? `<tr class="ucpowrow${same ? " ucsame" : ""}"><td colspan="7"><span class="muted">${t("uc.power")}:</span> ${pow}</td></tr>` : ""}`;
        }).join("")}</tbody></table></div>${dr ? `<div class="ucnote"><p class="small muted ucby">${esc(t("uc.byLine", { n: dr.by.split("#")[0], d: fmtDate(new Date(dr.at).toISOString()) }))}</p>${dr.why ? `<p class="blreason ucreason"><span class="blcmph"><b>${t("bal.reason")}</b> <span class="blhint">${uiText("(комментарий, дополнительная информация)","(comment, additional info)")}</span></span>${esc(dr.why)}</p>` : ""}</div>` : ""}</section>`;
    }).join("");
    $("#ucout").innerHTML = html || `<div class="panel empty">${t("uc.none")}</div>`;
    wire();
  };
  const wire = () => {
    box.querySelectorAll("[data-edit]").forEach((b) => b.onclick = () => (UC.open = UC.open === b.dataset.edit ? "" : b.dataset.edit, draw()));
    box.querySelectorAll("[data-view]").forEach((b) => b.onclick = () => (UC.view[b.dataset.view] = b.dataset.by, draw()));
    box.querySelectorAll("[data-reset]").forEach((b) => b.onclick = () => send(b.dataset.reset, null, b));
    const f = $(".ucform");
    if (!f) return;
    const r = UC.open, all = rowsOf(r, packs.find(([x]) => x === r)[1]), save = f.querySelector("#ucsend"), val = (i) => i.value.trim() === "" ? null : Math.round(+i.value);
    // A draft is fillable only for the whole race: the button works once every upgrade has a start and a markup.
    const calc = () => {
      let ok = !0, bad = !1, any = !1;
      all.forEach((b, i) => {
        const n = ucSteps(b.raw), tm = ucSteps({ cost: b.raw.timers || [] }), hasT = tm.c.length > 0, out = f.querySelector(`[data-out="${i}"]`), kept = f.querySelector(`[data-keep="${i}"]`).classList.contains("on"), st = kept ? n.start : val(f.querySelector(`[data-st="${i}"]`)), sp = kept ? n.step : val(f.querySelector(`[data-sp="${i}"]`));
        const ts = !hasT ? 0 : kept ? tm.start : val(f.querySelector(`[data-ts="${i}"]`)), tp = !hasT ? 0 : kept ? tm.step : val(f.querySelector(`[data-tp="${i}"]`));
        if ([st, sp, ts, tp].some((v) => v == null || isNaN(v))) { ok = !1; out.textContent = ""; return; }
        const tc = hasT ? ucLevels(ts, tp, tm.c.length) : [];
        tc.some((v) => v < 0) && (bad = !0), tc.some((v, k) => v !== tm.c[k]) && (any = !0);
        const c = ucLevels(st, sp, n.c.length), tot = c.reduce((a, v) => a + v, 0);
        c.some((v) => v < 0) && (bad = !0), c.some((v, k) => v !== n.c[k]) && (any = !0);
        const pw = f.querySelector(`[data-pw="${i}"]`);
        pw && !kept && pw.value.trim() !== ucPowerText(b.raw.description, n.c.length) && (any = !0);
        out.innerHTML = `${fmtInt(tot)} <span class="${tot > n.total ? "lpeup" : tot < n.total ? "lpedn" : "muted"}">(${tot > n.total ? "+" : tot < n.total ? "−" : "±"}${fmtInt(Math.abs(tot - n.total))})</span>`;
      });
      save.disabled = !ok;
      f.querySelector(".mgerr").textContent = ok && bad ? t("uc.negative") : ok ? "" : t("uc.fillAll");
      return { ok, bad, any };
    };
    f.querySelectorAll("input,textarea[data-pw]").forEach((i) => i.oninput = calc);
    // "Keep as is": the upgrade keeps its price, its two fields are locked; pressed again, they open.
    f.querySelectorAll("[data-keep]").forEach((k) => k.onclick = () => {
      const on = !k.classList.contains("on"), i = k.dataset.keep, n = ucSteps(all[i].raw);
      k.classList.toggle("on", on), k.setAttribute("aria-pressed", on ? "true" : "false");
      const tm = ucSteps({ cost: all[i].raw.timers || [] });
      [["st", n.start], ["sp", n.step], ["ts", tm.start], ["tp", tm.step], ["pw", ucPowerText(all[i].raw.description, n.c.length)]].forEach(([w, v]) => { const inp = f.querySelector(`[data-${w}="${i}"]`); inp && (inp.disabled = on, on && (inp.value = v)); });
      calc();
    });
    calc();
    save.onclick = () => {
      const { ok, bad, any } = calc();
      if (!ok || bad) return;
      const c = {};
      all.forEach((b, i) => {
        const ts = f.querySelector(`[data-ts="${i}"]`), tp = f.querySelector(`[data-tp="${i}"]`), kept = f.querySelector(`[data-keep="${i}"]`).classList.contains("on");
        // The strength is kept only when it differs from the current one.
        const pwi = f.querySelector(`[data-pw="${i}"]`), pw = pwi && !kept ? pwi.value.replace(/\s+/g, " ").trim() : "";
        c[b.c] = { st: Math.max(0, val(f.querySelector(`[data-st="${i}"]`))), sp: val(f.querySelector(`[data-sp="${i}"]`)), ...(ts ? { ts: Math.max(0, val(ts)), tp: val(tp) } : {}), ...(kept ? { keep: 1 } : {}),
          ...(pw && pw !== ucPowerText(b.raw.description, ucSteps(b.raw).c.length) ? { pw } : {}) };
      });
      // Sent to the server: every helper sees it; prices equal to the current ones remove the proposal.
      send(r, any ? c : null, save, f.querySelector("#ucwhy").value.trim());
    };
  };
  // Saves (or, with no prices, removes) the signed-in helper's proposal for a race, then reloads everyone's.
  const send = async (r, c, btn, why = "") => {
    btn && (btn.disabled = !0);
    try {
      await BLAPI("price", { race: r, c, why });
      await ucLoad();
      if (!here()) return;
      const mine = UC.drafts.find((d) => d.race === r && d.mine);
      UC.open = "", UC.view[r] = mine ? mine.by : "", draw();
    } catch (e) {
      btn && (btn.disabled = !1);
      const er = $(".ucform .mgerr");
      er ? er.textContent = t("bal.err." + (e.message || "other")) : adminToast(t("bal.err.other"));
    }
  };
  $("#ucrace").onchange = (e) => (UC.race = e.target.value, draw());
  $("#ucwhere").onchange = (e) => (UC.where = e.target.value, draw());
  $("#ucq").oninput = (e) => (UC.q = e.target.value, draw(), $("#ucq").focus());
  draw();
}
// The form of a race card: a card per upgrade with its start price, markup and research times, filled with the
// helper's own proposal or else the current values, so only what changes is typed.
function ucForm(r, all, dr) {
  const dc = dr ? dr.c || {} : {};
  return `<div class="ucform"><div class="ucedit"><div class="ucfrows">${all.map((b, i) => {
    const n = ucSteps(b.raw), tm = ucSteps({ cost: b.raw.timers || [] }), d = dc[b.c], dis = d && d.keep ? " disabled" : "";
    return `<div class="ucfrow"><div class="ucfhead"><span class="ucfname">${b.ico(24)}<span>${esc(b.name)}</span></span>
      <button type="button" class="btn ghost2 sm uckeep${d && d.keep ? " on" : ""}" data-keep="${i}" aria-pressed="${d && d.keep ? "true" : "false"}">${t("uc.keep")}</button></div>
      <label><span class="uclt">${t("uc.start")}</span> <input type="number" min="0" step="5" data-st="${i}" placeholder="${n.start}" value="${d ? d.st : n.start}"${dis}></label>
      <label><span class="uclt">${t("uc.step")}</span> <input type="number" step="5" data-sp="${i}" placeholder="${n.step}" value="${d ? d.sp : n.step}"${dis}></label>
      ${tm.c.length ? `<label><span class="uclt">${ucClock()}${t("uc.timeStart")}</span> <input type="number" min="0" step="1" data-ts="${i}" placeholder="${tm.start}" value="${d && d.ts != null ? d.ts : tm.start}"${dis}></label>
      <label><span class="uclt">${ucClock()}${t("uc.timeStep")}</span> <input type="number" step="1" data-tp="${i}" placeholder="${tm.step}" value="${d && d.tp != null ? d.tp : tm.step}"${dis}></label>` : ""}
      ${ucIsTower(b) ? `<label class="ucfpw"><span class="uclt">${t("uc.power")}</span> <textarea rows="2" maxlength="300" data-pw="${i}"${dis}>${esc(d && d.pw ? d.pw : ucPowerText(b.raw.description, n.c.length))}</textarea></label>` : ""}
      <span class="ucfout small muted" data-out="${i}"></span></div>`;
  }).join("")}</div>
    <label class="ucwhy"><span class="blcmph">${t("bal.reason")}</span><textarea id="ucwhy" class="bdsn" rows="2" placeholder="${esc(t("bal.reasonPh"))}">${esc(dr ? dr.why || "" : "")}</textarea></label>
    <div class="blformb"><span class="muted small">${t("uc.local")}</span><span class="mgerr" role="alert"></span><button type="button" class="btn primary" id="ucsend">${t("uc.save")}</button></div></div></div>`;
}
pages.prices = () => ucPage();
