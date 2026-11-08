// The build editor: the race's bonuses are picked in the order they are taken (up to
// four). Stages are the build's timeline; one is active, and a click on an upgrade or
// aura below adds it there or raises its level, or it is dragged into any stage. A
// click on an item's icon in a stage steps its level. The base build can have variants
// for a bonus the player takes: each starts as a copy of the base stages and is edited
// on its own tab, which marks what it changes from the base.
async function bdEditor(id) {
  app.innerHTML = `<div class="wrap"><main class="page tlpage"><a href="${id ? "/builds/" + id : "/builds"}" class="back">${t("bd.back")}</a><div id="bde">${loadingBox()}</div></main></div>`;
  const at = curPath(), here = () => route.current === "builds" && curPath() === at;
  if (!me()) {
    $("#bde").innerHTML = `<div class="panel empty tlsign"><p>${t("bd.signIn")}</p>${bnetButton(!0)}</div>`;
    return;
  }
  const vers = await tlVersions(), races = await tlRaceCodes(vers[0] || "").catch(() => labRaceCodes());
  const fresh = () => [20, 30, 0].map((until) => ({ until, note: "", items: [] }));
  // ED.stages is the tab being edited: the base stages (ED.base) or a variant's.
  const ED = { id, race: BD.race && races.includes(BD.race) ? BD.race : races[0], ver: vers[0] || "", title: "", note: "", bonuses: [], base: fresh(), variants: [], matchups: [], cur: -1, active: 0, cat: null };
  const dup = (st) => st.map((s) => ({ until: s.until, note: s.note || "", items: s.items.map((i) => ({ ...i })) }));
  const copy = (b) => Object.assign(ED, { race: b.race, ver: b.version || ED.ver, note: b.note || "", bonuses: [...b.bonuses], base: dup(b.stages), matchups: (b.matchups || []).map((m) => ({ ...m })),
    variants: (b.variants || []).map((v) => ({ bonuses: [...v.bonuses], note: v.note || "", stages: dup(v.stages) })) });
  if (id) {
    let b;
    try {
      b = (await BDAPI("get?id=" + id)).build;
    } catch (e) {
      here() && ($("#bde").innerHTML = e.status === 404 ? `<div class="panel empty">${t("bd.notFound")}</div>` : errorBox());
      return;
    }
    if (!b.mine) return nav("/builds/" + id, !0);
    copy(b), ED.title = b.title;
  } else if (BD.base) copy(BD.base), BD.base = null;
  ED.stages = ED.base;
  try {
    ED.cat = await bdCatalog(ED.race, ED.ver);
  } catch {
    here() && ($("#bde").innerHTML = errorBox());
    return;
  }
  if (!here()) return;
  const err = (m = "") => $("#bderr").textContent = m;
  const defTitle = () => t("bd.defTitle", { race: codeName(ED.race) });
  const opt = (v, label, cur) => `<option value="${esc(String(v))}"${v === cur ? " selected" : ""}>${esc(label)}</option>`;
  $("#bde").innerHTML = `<section class="panel tlhead tlform">
      <label class="tf tltitle"><span>${t("tl.name")}</span><input id="bdtitle" maxlength="80" value="${esc(ED.title)}" placeholder="${esc(defTitle())}"></label>
      <label class="tf"><span>${t("bd.race")}</span><select id="bdrace">${races.map((c) => opt(c, codeName(c), ED.race)).join("")}</select></label>
      <label class="tf"><span>${t("tl.version")}</span><select id="bdver">${[...new Set([...vers, ED.ver])].map((v) => opt(v, v || "—", ED.ver)).join("")}</select></label></section>
    <section class="panel bdsec"><h2>${t("bd.bonuses")} <span class="muted small">${t("bd.bonusHint")}</span></h2><div class="bdpick" id="bdbon"></div></section>
    <section class="panel bdsec"><label class="tf"><span>${t("bd.guide")} <span class="muted small" id="bdnoten"></span></span><textarea id="bdnote" maxlength="8000" rows="10" placeholder="${esc(t("bd.guidePh"))}">${esc(ED.note)}</textarea></label>
      <p class="muted small bdmdhint">${t("bd.mdHint")}</p></section>
    <section class="panel bdsec bdvars"><div class="bdtabs" id="bdtabs" role="tablist"></div><div id="bdvar"></div></section>
    <div class="bdline bdedit" id="bdst"></div>
    <section class="panel bdsec bdpal"><h2 id="bdpalh"></h2><p class="muted small">${t("bd.palHint")}</p><div id="bdpal"></div></section>
    <section class="panel bdsec"><h2>${t("bd.matchups")} <span class="muted small">${t("bd.muHint")}</span></h2><div class="bdmus" id="bdmus"></div>
      <label class="tf bdmuadd"><span>${t("bd.muAdd")}</span><select id="bdmuadd"></select></label></section>
    <div class="tlsave"><span class="mgerr" role="alert" id="bderr"></span><a class="btn ghost2" href="${id ? "/builds/" + id : "/builds"}">${t("tl.cancel")}</a><button type="button" class="btn primary" id="bdsave">${t("tl.save")}</button></div>`;
  const drawBonuses = () => {
    $("#bdbon").innerHTML = ED.cat.bonuses.map((x) => {
      const n = ED.bonuses.indexOf(x.c) + 1;
      return `<button type="button" class="bdpk${n ? " on" : ""}" data-bon="${esc(x.c)}" title="${esc(x.tip)}" aria-pressed="${!!n}">${x.ico(BD_ICO)}${n ? `<b class="bdn">${n}</b>` : ""}<span>${esc(x.name)}</span></button>`;
    }).join("");
    $("#bdbon").querySelectorAll("[data-bon]").forEach((b) => b.onclick = () => {
      const c = b.dataset.bon, i = ED.bonuses.indexOf(c);
      if (i >= 0) ED.bonuses.splice(i, 1);
      else if (ED.bonuses.length < 4) ED.bonuses.push(c);
      else return err(t("bd.err.fourBonuses"));
      err(), drawBonuses();
    });
  };
  // The tabs: the base build, each variant by its bonuses, and one to add a variant.
  const drawTabs = () => {
    const tab = (i, label, cls = "") => `<button type="button" class="bdtab${cls}" role="tab" data-tab="${i}" aria-selected="${ED.cur === i}">${label}</button>`;
    $("#bdtabs").innerHTML = tab(-1, esc(t("bd.vBase"))) + ED.variants.map((v, i) => tab(i, bdWhen(v, ED.cat))).join("")
      + (ED.variants.length < 30 ? `<button type="button" class="bdtab add" id="bdvadd">＋ ${t("bd.vAdd")}</button>` : "");
    $("#bdtabs").querySelectorAll("[data-tab]").forEach((b) => b.onclick = () => open(+b.dataset.tab));
    const add = $("#bdvadd");
    add && (add.onclick = () => (ED.variants.push({ bonuses: [], note: "", stages: dup(ED.base) }), open(ED.variants.length - 1)));
    const v = ED.variants[ED.cur];
    $("#bdvar").innerHTML = v ? `<p class="muted small">${t("bd.vHint")}</p><h3 class="bdpalg">${t("bd.vIf")}</h3>
      <div class="bdpick" id="bdvbon">${ED.cat.bonuses.map((x) => {
        const on = v.bonuses.includes(x.c);
        return `<button type="button" class="bdpk${on ? " on" : ""}" data-vbon="${esc(x.c)}" title="${esc(x.tip)}" aria-pressed="${on}">${x.ico(32)}<span>${esc(x.name)}</span></button>`;
      }).join("")}</div>
      <label class="tf bdvnote"><span>${t("bd.vNote")}</span><textarea id="bdvnote" maxlength="1500" rows="3">${esc(v.note)}</textarea></label>
      <div class="bdvact"><button type="button" class="btn ghost2 small" id="bdvreset">${t("bd.vReset")}</button><button type="button" class="btn ghost2 small tldel" id="bdvdel">${t("bd.vDel")}</button></div>`
      : `<p class="muted small">${t(ED.variants.length ? "bd.vBaseHint" : "bd.vNone")}</p>`;
    if (!v) return;
    $("#bdvar").querySelectorAll("[data-vbon]").forEach((b) => b.onclick = () => {
      const c = b.dataset.vbon, i = v.bonuses.indexOf(c);
      if (i >= 0) v.bonuses.splice(i, 1);
      else if (v.bonuses.length < 2) v.bonuses.push(c);
      else return err(t("bd.err.vTwo"));
      err(), drawTabs();
    });
    $("#bdvnote").oninput = (e) => v.note = e.target.value;
    $("#bdvreset").onclick = () => confirm(t("bd.vResetConfirm")) && (v.stages = dup(ED.base), open(ED.cur));
    $("#bdvdel").onclick = () => confirm(t("bd.vDelConfirm")) && (ED.variants.splice(ED.cur, 1), open(-1));
  };
  const open = (i) => {
    ED.cur = i, ED.stages = i < 0 ? ED.base : ED.variants[i].stages, ED.active = 0, err(), drawTabs(), drawStages(), drawPalette();
  };
  const drawStages = () => {
    ED.active = Math.min(ED.active, ED.stages.length - 1);
    const vs = ED.cur >= 0;
    $("#bdst").innerHTML = ED.stages.map((s, si) => {
      const df = bdDiff(s, vs && ED.base);
      return `<section class="panel bdstage${si === ED.active ? " on" : ""}" data-st="${si}">
      <div class="bdstage-h"><select data-until="${si}" aria-label="${esc(t("bd.stageTime"))}">${[...new Set([...BD_STAGES, s.until])].sort((a, b) => (a || 1e3) - (b || 1e3)).map((m) => opt(m, bdStageName(m), s.until)).join("")}</select>
        ${ED.stages.length > 1 ? `<button type="button" class="bdrm bdx" data-delst="${si}" title="${esc(t("bd.delStage"))}" aria-label="${esc(t("bd.delStage"))}">×</button>` : ""}</div>
      <div class="bditems">${s.items.map((i, ii) => {
        const x = ED.cat.item(i.c), lv = x.max > 1 ? t("bd.lvTip", { lv: i.lv, max: x.max }) : "";
        return `<span class="bditem e${df.cls(i)}" draggable="true" data-it="${si}:${ii}" data-c="${esc(i.c)}" title="${esc(x.tip + (lv ? "\n\n" + lv : ""))}">
          <button type="button" class="bdico" data-lv="${si}:${ii}"${x.max > 1 ? ` aria-label="${esc(x.name + ": " + lv)}"` : ` aria-label="${esc(x.name)}" disabled`}>${x.ico(BD_ICO)}<b class="bdn">${x.max > 1 ? i.lv : "✓"}</b></button>
          <span class="bdname">${esc(x.name)}${x.max > 1 ? ` <span class="muted small">${i.lv}/${x.max}</span>` : ""}${df.note(i)}</span>
          <button type="button" class="bdrm" data-rm="${si}:${ii}" aria-label="${esc(t("bd.remove"))}">×</button></span>`;
      }).join("") || `<span class="muted small">${t(si === ED.active ? "bd.stageEmptyOn" : "bd.stageEmpty")}</span>`}</div>
      ${df.gone(ED.cat, 28)}
      <textarea class="bdsn" data-note="${si}" maxlength="1500" rows="2" placeholder="${esc(t("bd.stageNote"))}">${esc(s.note)}</textarea></section>`;
    }).join("")
      + (ED.stages.length < 8 ? `<button type="button" class="btn ghost2 bdadd" id="bdaddst">＋ ${t("bd.addStage")}</button>` : "");
    const box = $("#bdst");
    box.querySelectorAll("[data-st]").forEach((el) => el.addEventListener("click", (e) => {
      if (e.target.closest("button,select,textarea") || +el.dataset.st === ED.active) return;
      ED.active = +el.dataset.st, drawStages(), drawPalette();
    }));
    box.querySelectorAll("[data-until]").forEach((el) => el.onchange = () => (ED.stages[+el.dataset.until].until = +el.value, drawPalette()));
    box.querySelectorAll("[data-note]").forEach((el) => el.oninput = () => ED.stages[+el.dataset.note].note = el.value);
    box.querySelectorAll("[data-delst]").forEach((el) => el.onclick = () => {
      const s = ED.stages[+el.dataset.delst];
      if ((s.items.length || s.note) && !confirm(t("bd.delStageConfirm"))) return;
      ED.stages.splice(+el.dataset.delst, 1), drawStages(), drawPalette();
    });
    // A click on the icon steps the level round: 1, 2, … up to the top, then 1 again.
    box.querySelectorAll("[data-lv]").forEach((el) => el.onclick = () => {
      const [si, ii] = el.dataset.lv.split(":").map(Number), i = ED.stages[si].items[ii], max = ED.cat.item(i.c).max;
      i.lv = i.lv >= max ? 1 : i.lv + 1, drawStages(), drawPalette();
    });
    box.querySelectorAll("[data-rm]").forEach((el) => el.onclick = () => {
      const [si, ii] = el.dataset.rm.split(":").map(Number);
      ED.stages[si].items.splice(ii, 1), drawStages(), drawPalette();
    });
    const add = $("#bdaddst");
    add && (add.onclick = () => {
      const used = ED.stages.map((s) => s.until), next = BD_STAGES.find((m) => m && !used.includes(m) && m > Math.max(0, ...used)) ?? 0;
      ED.stages.push({ until: next, note: "", items: [] }), ED.active = ED.stages.length - 1, drawStages(), drawPalette();
    });
  };
  // The palette adds to the active stage; an item already there goes up a level.
  const drawPalette = () => {
    const s = ED.stages[ED.active], groups = [["tower", "bd.towers"], ["aura", "bd.auras"], ["magic", "kb.h.magic"], ["base", "bd.base"]];
    $("#bdpalh").textContent = t("bd.addTo", { stage: bdStageName(s.until) });
    $("#bdpal").innerHTML = groups.map(([g, k]) => {
      const xs = [...ED.cat.items.values()].filter((x) => x.group === g);
      return xs.length ? `<h3 class="bdpalg">${t(k)}</h3><div class="bdpick">${xs.map((x) => {
        const have = s.items.find((i) => i.c === x.c);
        return `<button type="button" class="bdpk${have ? " on" : ""}" draggable="true" data-add="${esc(x.c)}" title="${esc(x.tip)}">${x.ico(BD_ICO)}${have ? `<b class="bdn">${x.max > 1 ? have.lv : "✓"}</b>` : ""}<span>${esc(x.name)}</span></button>`;
      }).join("")}</div>` : "";
    }).join("");
    $("#bdpal").querySelectorAll("[data-add]").forEach((b) => b.onclick = () => {
      const x = ED.cat.item(b.dataset.add), have = s.items.find((i) => i.c === x.c);
      if (have) have.lv = Math.min(x.max, have.lv + 1);
      else if (s.items.length >= 24) return err(t("bd.err.full"));
      else s.items.push({ c: x.c, lv: carry(s, x.c) });
      err(), drawStages(), drawPalette();
    });
  };
  // An item an earlier stage already has carries on from its level there.
  const carry = (s, c) => {
    const before = Math.max(0, ...ED.stages.filter((o) => o !== s && (o.until || 1e3) < (s.until || 1e3)).flatMap((o) => o.items.filter((i) => i.c === c).map((i) => i.lv)));
    return Math.min(ED.cat.item(c).max, before + 1);
  };
  // Dragging: from the palette into a stage, between stages and within one (before or
  // after the item it lands on), and from a stage back to the palette to take it out.
  // A stage that already has the item keeps one, at the higher level.
  const editor = $("#bde"), clear = () => editor.querySelectorAll(".dragging,.over").forEach((x) => x.classList.remove("dragging", "over"));
  let drag = null;
  editor.addEventListener("dragstart", (e) => {
    const it = e.target.closest && e.target.closest("[data-it],[data-add]");
    if (!it) return;
    drag = it.dataset.it ? { c: it.dataset.c, si: +it.dataset.it.split(":")[0] } : { c: it.dataset.add, si: -1 };
    e.dataTransfer.effectAllowed = "move", e.dataTransfer.setData("text/plain", drag.c), it.classList.add("dragging");
  });
  const target = (e) => drag && (e.target.closest("[data-st]") || drag.si >= 0 && e.target.closest(".bdpal"));
  editor.addEventListener("dragover", (e) => {
    const to = target(e);
    if (!to) return;
    e.preventDefault(), e.dataTransfer.dropEffect = "move";
    editor.querySelectorAll(".over").forEach((x) => x !== to && x.classList.remove("over")), to.classList.add("over");
  });
  editor.addEventListener("drop", (e) => {
    const to = target(e), d = drag;
    if (!to) return;
    e.preventDefault(), drag = null, clear();
    const from = d.si >= 0 ? ED.stages[d.si] : null;
    if (!to.dataset.st) return from.items = from.items.filter((i) => i.c !== d.c), err(), drawStages(), drawPalette();
    const ti = +to.dataset.st, dest = ED.stages[ti], on = e.target.closest("[data-it]"), rect = on && on.getBoundingClientRect();
    if (from !== dest && dest.items.length >= 24 && !dest.items.some((i) => i.c === d.c)) return err(t("bd.err.full"));
    const moved = from && from.items.find((i) => i.c === d.c), old = dest.items.find((i) => i.c === d.c);
    from && (from.items = from.items.filter((i) => i.c !== d.c)), dest.items = dest.items.filter((i) => i.c !== d.c);
    const item = { c: d.c, lv: Math.max(moved ? moved.lv : 0, old ? old.lv : 0) || carry(dest, d.c) };
    const anchor = on && on.dataset.c !== d.c ? dest.items.findIndex((i) => i.c === on.dataset.c) : -1;
    anchor < 0 ? dest.items.push(item) : dest.items.splice(anchor + (e.clientY > rect.top + rect.height / 2 ? 1 : 0), 0, item);
    ED.active = ti, err(), drawStages(), drawPalette();
  });
  editor.addEventListener("dragend", () => (drag = null, clear()));
  const sets = () => [ED.base, ...ED.variants.map((v) => v.stages)];
  const used = () => ED.bonuses.length + ED.variants.length + sets().flat().reduce((n, s) => n + s.items.length, 0);
  // Another race starts over; another version keeps what it still has.
  const subject = async (race, ver) => {
    if (race !== ED.race && used() && !confirm(t("bd.raceConfirm"))) return $("#bdrace").value = ED.race, $("#bdver").value = ED.ver;
    let cat;
    try {
      cat = await bdCatalog(race, ver);
    } catch {
      return $("#bdrace").value = ED.race, $("#bdver").value = ED.ver, err(t("tl.err.other"));
    }
    const has = (c) => cat.bonuses.some((x) => x.c === c), other = race !== ED.race;
    if (other) ED.bonuses = [], ED.variants = [], ED.base.forEach((s) => s.items = []);
    else ED.bonuses = ED.bonuses.filter(has), ED.variants.forEach((v) => v.bonuses = v.bonuses.filter(has)), sets().flat().forEach((s) => s.items = s.items.filter((i) => cat.items.has(i.c)));
    Object.assign(ED, { race, ver, cat }), $("#bdtitle").placeholder = defTitle(), drawBonuses(), open(other ? -1 : Math.min(ED.cur, ED.variants.length - 1));
  };
  $("#bdrace").onchange = (e) => subject(e.target.value, ED.ver);
  $("#bdver").onchange = (e) => subject(ED.race, e.target.value);
  const count = () => $("#bdnoten").textContent = ED.note.length ? `${ED.note.length} / 8000` : "";
  $("#bdnote").oninput = (e) => (ED.note = e.target.value, count());
  // Notes against the races the player meets: one a race, added from the list.
  const drawMatchups = () => {
    $("#bdmus").innerHTML = ED.matchups.map((m, i) => `<div class="bdmu e"><h3>${icon(m.race, 28)}<span>${esc(t("bd.muAgainst", { race: codeName(m.race) }))}</span>
        <button type="button" class="bdrm bdx" data-mudel="${i}" aria-label="${esc(t("bd.remove"))}">×</button></h3>
      <textarea data-mu="${i}" maxlength="2000" rows="4" placeholder="${esc(t("bd.muPh"))}">${esc(m.note)}</textarea></div>`).join("");
    const used = new Set(ED.matchups.map((m) => m.race)), free = labRaceCodes().filter((c) => !used.has(c));
    $("#bdmuadd").innerHTML = `<option value="">${esc(t("bd.muPick"))}</option>` + free.map((c) => opt(c, codeName(c), "")).join("");
    $("#bdmus").querySelectorAll("[data-mu]").forEach((el) => el.oninput = () => ED.matchups[+el.dataset.mu].note = el.value);
    $("#bdmus").querySelectorAll("[data-mudel]").forEach((el) => el.onclick = () => {
      const m = ED.matchups[+el.dataset.mudel];
      (!m.note.trim() || confirm(t("bd.muDelConfirm"))) && (ED.matchups.splice(+el.dataset.mudel, 1), drawMatchups());
    });
  };
  $("#bdmuadd").onchange = (e) => {
    const race = e.target.value;
    if (!race) return;
    ED.matchups.push({ race, note: "" }), drawMatchups();
    const box = $("#bdmus").querySelector(`[data-mu="${ED.matchups.length - 1}"]`);
    box && box.focus();
  };
  count(), drawMatchups();
  $("#bdsave").onclick = async (e) => {
    const tidy = (st) => [...st].sort((a, b) => (a.until || 1e3) - (b.until || 1e3)).map((s) => ({ until: s.until, note: s.note.trim(), items: s.items }));
    const stages = tidy(ED.base), keys = ED.variants.map((v) => [...v.bonuses].sort().join("+"));
    const matchups = ED.matchups.map((m) => ({ race: m.race, note: m.note.trim() })).filter((m) => m.note);
    if (!ED.bonuses.length && !ED.variants.length && !ED.note.trim() && !matchups.length && !stages.some((s) => s.items.length || s.note)) return err(t("bd.err.empty_build"));
    const bad = ED.variants.findIndex((v, i) => !v.bonuses.length || keys.indexOf(keys[i]) !== i);
    if (bad >= 0) return open(bad), err(t(ED.variants[bad].bonuses.length ? "bd.err.vSame" : "bd.err.vNeedBonus"));
    const variants = ED.variants.map((v) => ({ bonuses: v.bonuses, note: v.note.trim(), stages: tidy(v.stages) }));
    e.target.disabled = !0, err();
    try {
      const j = await BDAPI("save", { ...(ED.id ? { id: ED.id } : {}), race: ED.race, version: ED.ver, title: $("#bdtitle").value.trim() || defTitle(), bonuses: ED.bonuses, note: ED.note.trim(), stages, variants, matchups });
      BD.race = ED.race, nav("/builds/" + j.build.id);
    } catch (x) {
      e.target.disabled = !1, err(BDERR(x.message));
    }
  };
  drawBonuses(), open(-1);
}
