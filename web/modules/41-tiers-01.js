async function tlView(id) {
  app.innerHTML = `<div class="wrap"><main class="page tlpage"><a href="/tiers" class="back">${t("tl.back")}</a><div id="tlv">${loadingBox()}</div></main></div>`;
  const at = curPath(), here = () => route.current === "tiers" && curPath() === at;
  let l, cat;
  try {
    l = tlNorm((await TLAPI("get?id=" + id)).list), cat = await tlListCatalog(l);
  } catch (e) {
    here() && ($("#tlv").innerHTML = e.status === 404 ? `<div class="panel empty">${t("tl.notFound")}</div>` : errorBox());
    return;
  }
  if (!here()) return;
  document.title = `${l.title} — W3Battle`;
  $("#tlv").innerHTML = `<section class="panel tlhead"><div class="tlhead-t"><h1>${esc(l.title)}</h1>
      <p class="muted small tlmeta">${tlSubjectIco(l)}<span>${tlSubject(l)}</span> · ${tlWho(l.by)} · <span title="${esc(fdateFull(l.at))}">${fdateFull(l.updated)}</span></p></div>
      <div class="tlacts">${l.mine ? `<a class="btn primary" href="/tiers/${l.id}/edit">${t("tl.edit")}</a>` : ""}
        <button type="button" class="btn ghost2" id="tlcopy">${t("tl.copy")}</button>
        ${tlPinBtn(l)}
        ${l.canDelete ? `<button type="button" class="btn ghost2 tldel" id="tldel">${t("tl.delete")}</button>` : ""}
        ${l.mine ? "" : `<button type="button" class="btn ghost2" id="tlbase">${t("tl.useBase")}</button>`}</div>
      <span class="mgerr" role="alert" id="tlerr"></span></section>
    ${tlLikes(l)}${tlBoard(l.tiers, cat, TL_ICO, l.notes)}${tlNotes(l, cat)}
    <p class="muted small"><a href="/tiers/by/${encodeURIComponent(l.by)}">${t("tl.moreBy", { name: esc(l.by.split("#")[0]) })}</a></p>`;
  $("#tlcopy").onclick = async (e) => {
    try {
      await navigator.clipboard.writeText(location.origin + "/tiers/" + l.id), e.target.textContent = t("tl.copied");
    } catch {
      $("#tlerr").textContent = location.origin + "/tiers/" + l.id;
    }
  };
  tlBindPins($("#tlv"), [l]);
  $("#tlbase") && ($("#tlbase").onclick = () => tlUseBase(l.kind, l.version, l.tiers));
  const del = $("#tldel");
  del && (del.onclick = async () => {
    if (!confirm(t(l.mine ? "tl.delConfirm" : "tl.delConfirmStaff", { name: l.by }))) return;
    try {
      await TLAPI("delete", { id: l.id }), nav("/tiers");
    } catch (e) {
      $("#tlerr").textContent = TLERR(e.message);
    }
  });
}
// The editor: icons are dragged between rows and the pool on a desktop; a tap
// selects an icon and the bar at the bottom moves it (phones). The gear opens a
// row's name and color; the arrows move the row. The race picker only changes the
// pool: a bonus, tower or doubles list may rank items of every race. A doubles list
// starts with an empty pool: two taps on the race's bonuses make a double.
// The races a version of the map has.
async function tlRaceCodes(ver) {
  const idx = await kbFetch("index", tlKbVer(ver)).catch(() => null);
  return labRaceCodes().filter((c) => !idx || idx.races[c]);
}
// The author's lists of a kind for a version. A player keeps one races list per
// version; of the other kinds, one per race and one of several races ("").
const tlOwnAll = async (kind, ver) => (await TLAPI("list?" + new URLSearchParams({ by: me(), kind, version: ver }))).lists;
async function tlOwn(kind, ver, except, race = "") {
  return (await tlOwnAll(kind, ver)).find((l) => l.id !== except && (kind === "race" || l.race === race));
}
// Opens the author's existing list of that kind and version instead of a second one.
const tlOpenOwn = (l, ask) => (!ask || confirm(t("tl.existsOpen", { title: l.title }))) && (nav("/tiers/" + l.id + "/edit", !ask), !0);
async function tlEditor(id, presetKind, presetVer) {
  const home = me() ? "/tiers/by/" + encodeURIComponent(me()) : "/tiers";
  app.innerHTML = `<div class="wrap"><main class="page tlpage"><a href="${home}" class="back">${t("tl.back")}</a><div id="tle">${loadingBox()}</div></main></div>`;
  const at = curPath(), here = () => route.current === "tiers" && curPath() === at;
  if (!me()) {
    $("#tle").innerHTML = `<div class="panel empty tlsign"><p>${t("tl.signIn")}</p>${bnetButton(!0)}</div>`;
    return;
  }
  const vers = await tlVersions();
  const draft=TL.languageDraft?.path===at?TL.languageDraft:null;delete TL.languageDraft;
  const ED = draft?.state || { id, kind: TL_KINDS.includes(presetKind) ? presetKind : "race", race: labRaceCodes()[0], ver: vers.includes(presetVer) ? presetVer : vers[0] || "", title: "", note: "", notes: {}, rows: tlDefaultRows(), sel: null, gear: null, drag: null, cat: null, extra: [], part: null };
  // A new races list opens the existing one; a new list of another kind starts at the
  // first race the player has no list of yet.
  if (!id && !draft) {
    const own = await tlOwnAll(ED.kind, ED.ver).catch(() => []);
    if (ED.kind === "race" && own[0]) return void tlOpenOwn(own[0]);
    const codes = ED.kind === "race" ? [] : await tlRaceCodes(ED.ver);
    ED.race = codes.find((c) => !own.some((l) => l.race === c)) || codes[0] || ED.race;
  }
  if (id && !draft) {
    let l;
    try {
      l = tlNorm((await TLAPI("get?id=" + id)).list);
    } catch (e) {
      here() && ($("#tle").innerHTML = e.status === 404 ? `<div class="panel empty">${t("tl.notFound")}</div>` : errorBox());
      return;
    }
    if (!l.mine) return nav("/tiers/" + id, !0);
    Object.assign(ED, { kind: l.kind, race: l.kind === "race" ? ED.race : tlRaces(l)[0] || l.race || ED.race, ver: l.version || "", title: l.title, rows: l.tiers.map((r) => ({ ...r, items: [...r.items] })), note: l.note, notes: { ...l.notes } });
    l.kind === "combo" && (ED.extra = l.tiers.flatMap((r) => r.items));
  }
  // Rows taken from another list replace these until saved; items this version lacks drop.
  const base = TL.base && TL.base.kind === ED.kind && TL.base.ver === ED.ver ? TL.base : null;
  TL.base = null;
  base && (ED.rows = base.rows, ED.kind === "combo" && (ED.extra = base.rows.flatMap((r) => r.items)), ED.kind === "race" || (ED.race = tlRaces(ED)[0] || ED.race));
  let races;
  try {
    ED.cat = tlCatalog(ED.kind, ED.ver), races = await tlRaceCodes(ED.ver);
    await ED.cat.load(ED.kind === "race" ? "race" : ED.race), ED.kind === "race" || await ED.cat.loadAll(tlRaces(ED));
  } catch {
    here() && ($("#tle").innerHTML = errorBox());
    return;
  }
  if (!here()) return;
  const alive = (c) => !ED.cat.find(c).lost;
  base && (ED.rows.forEach((r) => r.items = r.items.filter(alive)), ED.extra = ED.extra.filter(alive));
  const placed = () => new Set(ED.rows.flatMap((r) => r.items)), curPool = () => ED.cat.pools[ED.kind === "race" ? "race" : ED.race] || [];
  // One race's list is named after it; a list of several races is not.
  const defTitle = () => {
    const used = tlRaces(ED), one = ED.kind !== "race" && used.length > 1 ? "" : used[0] || ED.race;
    return t({ race: "tl.defRaces", bonus: "tl.defBonuses", combo: "tl.defCombos", tower: "tl.defTowers" }[ED.kind] + (one ? "" : "All"), { race: codeName(one) });
  };
  const raceOpts = () => races.map((c) => `<option value="${esc(c)}"${c === ED.race ? " selected" : ""}>${esc(codeName(c))}</option>`).join("");
  $("#tle").innerHTML = `<section class="panel tlhead tlform">
      <label class="tf tltitle"><span>${t("tl.name")}</span><input id="tltitle" maxlength="80" value="${esc(ED.title)}" placeholder="${esc(defTitle())}"></label>
      <label class="tf"><span>${t("tl.version")}</span><select id="tlver">${[...new Set([...vers, ED.ver])].map((v) => `<option value="${esc(v)}"${v === ED.ver ? " selected" : ""}>${v ? esc(v) : "—"}</option>`).join("")}</select></label>
      <div class="tf"><span>${t("tl.what")}</span><span class="seg" role="group">${TL_KINDS.map((k) => `<button type="button" class="chipbtn" data-tlkind="${k}" aria-pressed="${ED.kind === k}">${tlKindName(k)}</button>`).join("")}</span></div>
      <div class="tf" id="tlracef"${ED.kind === "race" ? " hidden" : ""}><span>${t("tl.poolRace")}</span><span class="tlracesel"><button type="button" class="chipbtn" data-rstep="-1" aria-label="${esc(t("tl.prevRace"))}">‹</button><select id="tlrace" aria-label="${esc(t("tl.poolRace"))}">${raceOpts()}</select><button type="button" class="chipbtn" data-rstep="1" aria-label="${esc(t("tl.nextRace"))}">›</button></span></div>
    </section>
    <p class="muted small tlhint">${t("tl.hint")}</p>
    <div id="tlb"></div>
    <section class="panel tlnotef"><label class="tf"><span>${t("tl.desc")}</span><textarea id="tlnote" maxlength="4000" rows="4" placeholder="${esc(t("tl.descPh"))}">${esc(ED.note)}</textarea></label>
      <p class="muted small">${t("tl.notesHint")} ${t("bd.mdHint")}</p></section>
    <div class="tlsave"><span class="mgerr" role="alert" id="tlerr"></span><a class="btn ghost2" href="${home}">${t("tl.cancel")}</a><button type="button" class="btn primary" id="tlsavebtn">${t("tl.save")}</button></div>`;
  // The bar lives on the page body (a transformed ancestor would carry a fixed bar
  // along) and leaves with the editor.
  document.querySelectorAll(".tlbar").forEach((x) => x.remove());
  const tlbar = document.createElement("div"), leave = () => {
    tlbar.remove(), removeEventListener("w3l:route", leave), removeEventListener("popstate", leave);
  };
  tlbar.className = "tlbar", tlbar.hidden = !0, document.body.appendChild(tlbar), addEventListener("w3l:route", leave), addEventListener("popstate", leave);
  const box = $("#tlb"), item = (x, badge) => `<button type="button" class="tlitem${ED.sel === x.c ? " sel" : ""}${ED.notes[x.c] ? " noted" : ""}" draggable="true" data-c="${esc(x.c)}" title="${esc(tlTitle(x) + (ED.notes[x.c] ? "\n" + ED.notes[x.c] : ""))}" aria-label="${esc(tlTitle(x))}" aria-pressed="${ED.sel === x.c}">${tlPic(x, TL_ICO, badge)}</button>`;
  const chev = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d ? "M6 9l6 6 6-6" : "M6 15l6-6 6 6"}"/></svg>`;
  const gearIco = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"/><path d="M19.4 13.5a7.6 7.6 0 0 0 0-3l2-1.6-2-3.4-2.4 1a7.5 7.5 0 0 0-2.6-1.5L14 2.5h-4l-.4 2.5A7.5 7.5 0 0 0 7 6.5l-2.4-1-2 3.4 2 1.6a7.6 7.6 0 0 0 0 3l-2 1.6 2 3.4 2.4-1a7.5 7.5 0 0 0 2.6 1.5l.4 2.5h4l.4-2.5a7.5 7.5 0 0 0 2.6-1.5l2.4 1 2-3.4z"/></svg>';
  const gear = (r, i) => `<div class="tlgear">
      <label class="tf"><span>${t("tl.rowName")}</span><input data-gname="${i}" maxlength="32" value="${esc(r.name)}"></label>
      <div class="tf"><span>${t("tl.rowColor")}</span><span class="tlsw">${TL_COLORS.map((c) => `<button type="button" data-gcolor="${c}" style="${tlColorStyle(c)}" aria-pressed="${c === r.color}" aria-label="${c}"></button>`).join("")}</span></div>
      <div class="tlgbtn">${ED.rows.length < 10 ? `<button type="button" class="btn ghost2 small" data-gadd="0">${t("tl.addAbove")}</button><button type="button" class="btn ghost2 small" data-gadd="1">${t("tl.addBelow")}</button>` : ""}
        <button type="button" class="btn ghost2 small" data-gclear>${t("tl.clearRow")}</button>
        ${ED.rows.length > 1 ? `<button type="button" class="btn ghost2 small tldel" data-gdel>${t("tl.delRow")}</button>` : ""}
        <button type="button" class="btn primary small" data-gclose>${t("tl.done")}</button></div></div>`;
  const draw = () => {
    const used = placed(), badge = tlRaces(ED).length > 1 || tlRaces(ED).some((r) => r !== ED.race);
    const free = ED.kind === "combo" ? ED.extra.filter((c) => tlRaceOf(c) === ED.race && !used.has(c)).map(ED.cat.find) : curPool().filter((x) => !used.has(x.c));
    const build = ED.kind !== "combo" ? "" : `<div class="tlbuild"><p class="muted small">${t("tl.buildCombo")}</p><div class="tlbuild-i">${curPool().map((x) => `<button type="button" class="tlpart${ED.part === x.c ? " sel" : ""}" data-part="${esc(x.c)}" title="${esc(x.name)}" aria-label="${esc(x.name)}" aria-pressed="${ED.part === x.c}">${x.ico(36)}</button>`).join("")}</div></div>`;
    box.innerHTML = `<div class="tlboard edit">${ED.rows.map((r, i) => `<div class="tlrow${ED.gear === i ? " open" : ""}">${tlLabel(r).replace('class="tllabel"', `class="tllabel" role="button" tabindex="0" data-rename="${i}" title="${esc(t("tl.rename"))}"`)}
        <div class="tldrop" data-drop="${i}">${r.items.map((c) => item(ED.cat.find(c), badge)).join("")}</div>
        <div class="tlctl"><button type="button" class="tlgearb" data-gear="${i}" aria-label="${esc(t("tl.rowSettings"))}" aria-expanded="${ED.gear === i}">${gearIco}</button>
          <span class="tlarr"><button type="button" data-move="-1" data-row="${i}" aria-label="${esc(t("tl.rowUp"))}"${i ? "" : " disabled"}>${chev(0)}</button><button type="button" data-move="1" data-row="${i}" aria-label="${esc(t("tl.rowDown"))}"${i < ED.rows.length - 1 ? "" : " disabled"}>${chev(1)}</button></span></div></div>
        ${ED.gear === i ? gear(r, i) : ""}`).join("")}</div>
      ${build}<div class="tlpoolh"><span>${t("tl.pool")}${ED.kind === "race" ? "" : " · " + esc(codeName(ED.race))} · ${free.length}</span>${ED.rows.length < 10 ? `<button type="button" class="btn ghost2 small" data-addrow>＋ ${t("tl.addRow")}</button>` : ""}</div>
      <div class="tldrop tlpool" data-drop="pool">${free.map((x) => item(x)).join("") || `<span class="muted small">${t(ED.kind === "combo" ? "tl.comboEmpty" : "tl.poolEmpty")}</span>`}</div>`;
    $("#tltitle").placeholder = defTitle(), drawBar();
  };
  const where = (c) => ED.rows.findIndex((r) => r.items.includes(c));
  const drawBar = () => {
    const bar = tlbar, x = ED.sel && ED.cat.find(ED.sel);
    bar.hidden = !x;
    if (!x) return void (bar.innerHTML = "");
    const row = where(ED.sel);
    bar.innerHTML = `<span class="tlbar-i">${x.ico(TL_MINI)}<b>${esc(tlTitle(x))}</b></span>
      <span class="tlbar-to">${ED.rows.map((r, i) => `<button type="button" data-to="${i}" style="${tlColorStyle(r.color)}" aria-pressed="${row === i}">${esc(r.name)}</button>`).join("")}<button type="button" class="tlbar-pool" data-to="pool" aria-pressed="${row < 0}">${t("tl.unrank")}</button></span>
      ${row < 0 ? "" : `<button type="button" class="chipbtn" data-shift="-1" aria-label="${esc(t("tl.left"))}">‹</button><button type="button" class="chipbtn" data-shift="1" aria-label="${esc(t("tl.right"))}">›</button>`}
      ${row < 0 ? "" : `<input class="tlbar-note" id="tlbnote" maxlength="300" placeholder="${esc(t("tl.itemNotePh"))}" aria-label="${esc(t("tl.itemNote"))}" value="${esc(ED.notes[ED.sel] || "")}">`}
      ${ED.sel.includes("+") ? `<button type="button" class="chipbtn tldel" data-uncombo>${t("tl.delCombo")}</button>` : ""}
      <button type="button" class="chipbtn" data-unsel aria-label="${esc(t("tl.done"))}">✕</button>`;
  };
  // Takes `c` out of every row; a row gets it before (or after) `anchor`, or at its end.
  const move = (c, dest, anchor, after) => {
    c.includes("+") && !ED.extra.includes(c) && ED.extra.push(c);
    ED.rows.forEach((r) => r.items = r.items.filter((x) => x !== c));
    if (dest === "pool") return;
    const items = ED.rows[dest].items, i = anchor && anchor !== c ? items.indexOf(anchor) : -1;
    i < 0 ? items.push(c) : items.splice(i + (after ? 1 : 0), 0, c);
  };
  const err = (s) => $("#tlerr").textContent = s || "";
  box.onclick = (e) => {
    const el = e.target.closest("button,.tldrop,[data-rename]");
    if (!el) return;
    // A click on a row's name opens its settings with the name ready to type.
    if (el.dataset.rename) {
      ED.gear = +el.dataset.rename, draw();
      const input = box.querySelector("[data-gname]");
      return void (input && (input.focus(), input.select()));
    }
    if (el.matches(".tlitem")) ED.sel = ED.sel === el.dataset.c ? null : el.dataset.c;
    else if (el.dataset.part) {
      // The second bonus completes the double, which joins the pool.
      const c = el.dataset.part, pair = ED.part && ED.part !== c && ED.race + ":" + [ED.part, c].map((k) => k.slice(ED.race.length + 1)).sort().join("+");
      ED.part = ED.part === c ? null : pair ? null : c;
      pair && !ED.extra.includes(pair) && ED.extra.push(pair);
    }
    else if (el.dataset.gear) ED.gear = ED.gear === +el.dataset.gear ? null : +el.dataset.gear;
    else if (el.dataset.move) {
      const i = +el.dataset.row, j = i + +el.dataset.move;
      [ED.rows[i], ED.rows[j]] = [ED.rows[j], ED.rows[i]], ED.gear === i ? ED.gear = j : ED.gear === j && (ED.gear = i);
    } else if (el.hasAttribute("data-addrow")) ED.rows.push({ name: "?", color: TL_COLORS[ED.rows.length % TL_COLORS.length], items: [] });
    else if (el.dataset.gcolor) ED.rows[ED.gear].color = el.dataset.gcolor;
    else if (el.dataset.gadd) {
      const i = ED.gear + +el.dataset.gadd;
      ED.rows.splice(i, 0, { name: "?", color: TL_COLORS[ED.rows.length % TL_COLORS.length], items: [] }), ED.gear = i;
    } else if (el.hasAttribute("data-gclear")) ED.rows[ED.gear].items = [];
    else if (el.hasAttribute("data-gdel")) ED.rows.splice(ED.gear, 1), ED.gear = null;
    else if (el.hasAttribute("data-gclose")) ED.gear = null;
    else if (el.matches(".tldrop") && ED.sel) move(ED.sel, el.dataset.drop === "pool" ? "pool" : +el.dataset.drop);
    else return;
    draw();
  };
  box.onkeydown = (e) => {
    const el = (e.key === "Enter" || e.key === " ") && e.target.closest("[data-rename]");
    el && (e.preventDefault(), el.click());
  };
  // A row's name changes as it is typed; a redraw would lose the cursor.
  box.oninput = (e) => {
    const i = e.target.dataset.gname;
    if (i == null) return;
    ED.rows[+i].name = e.target.value, box.querySelectorAll(".tlrow")[+i].querySelector(".tllabel span").textContent = e.target.value;
  };
  box.ondragstart = (e) => {
    const el = e.target.closest && e.target.closest(".tlitem");
    if (!el) return;
    ED.drag = el.dataset.c, e.dataTransfer.effectAllowed = "move", e.dataTransfer.setData("text/plain", ED.drag), el.classList.add("dragging");
  };
  box.ondragover = (e) => {
    const drop = ED.drag && e.target.closest(".tldrop");
    if (!drop) return;
    e.preventDefault(), e.dataTransfer.dropEffect = "move";
    box.querySelectorAll(".tldrop.over").forEach((d) => d !== drop && d.classList.remove("over")), drop.classList.add("over");
  };
  box.ondrop = (e) => {
    const drop = ED.drag && e.target.closest(".tldrop");
    if (!drop) return;
    e.preventDefault();
    const on = e.target.closest(".tlitem"), rect = on && on.getBoundingClientRect();
    move(ED.drag, drop.dataset.drop === "pool" ? "pool" : +drop.dataset.drop, on && on.dataset.c, rect && e.clientX > rect.left + rect.width / 2);
    ED.drag = null, draw();
  };
  box.ondragend = () => {
    ED.drag = null, box.querySelectorAll(".dragging,.over").forEach((x) => x.classList.remove("dragging", "over"));
  };
  // A note on the selected icon is typed in the bar; the icon is marked as it changes.
  tlbar.oninput = (e) => {
    if (e.target.id !== "tlbnote" || !ED.sel) return;
    const v = e.target.value, el = box.querySelector(`.tlitem[data-c="${CSS.escape(ED.sel)}"]`);
    v.trim() ? ED.notes[ED.sel] = v : delete ED.notes[ED.sel];
    el && el.classList.toggle("noted", !!v.trim());
  };
  tlbar.onclick = (e) => {
    const el = e.target.closest("button");
    if (!el || !ED.sel) return;
    if (el.dataset.to) move(ED.sel, el.dataset.to === "pool" ? "pool" : +el.dataset.to);
    else if (el.dataset.shift) {
      const r = ED.rows[where(ED.sel)], i = r.items.indexOf(ED.sel), j = i + +el.dataset.shift;
      j >= 0 && j < r.items.length && ([r.items[i], r.items[j]] = [r.items[j], r.items[i]]);
    } else if (el.hasAttribute("data-uncombo")) {
      const c = ED.sel;
      ED.rows.forEach((r) => r.items = r.items.filter((x) => x !== c)), ED.extra = ED.extra.filter((x) => x !== c), ED.sel = null;
    } else if (el.hasAttribute("data-unsel")) ED.sel = null;
    draw();
  };
  // Another race only changes the pool. Another kind has other items: the rows keep
  // their names and colors and empty. Another version keeps the items it still has.
  const revert = () => {
    $("#tlrace").value = ED.race, $("#tlver").value = ED.ver;
  };
  // A saved list keeps its kind and version: another kind or version opens that list,
  // or starts it, so the player's other lists are never overwritten.
  const state = () => JSON.stringify([$("#tltitle").value.trim() || ED.title, ED.rows, ED.note.trim(), ED.notes]);
  const saved = draft ? draft.saved : base ? "" : state(), dirty = () => state() !== saved;
  route.captureLanguageState=()=>{ED.title=$('#tltitle').value;TL.languageDraft={path:at,state:ED,saved};};
  $("#tlnote").oninput = (e) => ED.note = e.target.value;
  const subject = async (kind, race, ver) => {
    if (kind === ED.kind && race === ED.race && ver === ED.ver) return;
    if (ED.id && (kind !== ED.kind || ver !== ED.ver)) {
      if (dirty() && !confirm(t("tl.unsaved"))) return revert();
      const own = await tlOwn(kind, ver, ED.id, kind === ED.kind ? tlListRace(ED) : "").catch(() => null);
      return own ? tlOpenOwn(own) : nav(`/tiers/new/${kind}/${encodeURIComponent(ver)}`);
    }
    if (kind === "race" && (kind !== ED.kind || ver !== ED.ver)) {
      const own = await tlOwn(kind, ver, ED.id).catch(() => null);
      if (own) return tlOpenOwn(own, !0) || revert();
    }
    const sameKind = kind === ED.kind, sameVer = ver === ED.ver;
    let cat = sameKind && sameVer ? ED.cat : tlCatalog(kind, ver), list = races;
    try {
      sameVer || (list = await tlRaceCodes(ver)), list.includes(race) || (race = list[0]);
      await cat.load(kind === "race" ? "race" : race), sameKind && kind !== "race" && await cat.loadAll(tlRaces(ED));
    } catch {
      return revert(), err(t("tl.err.other"));
    }
    const lost = sameKind ? [...placed()].filter((c) => cat.find(c).lost).length : placed().size;
    if (lost && !confirm(sameKind ? t("tl.versionConfirm", { n: lost }) : t("tl.resetConfirm"))) return revert();
    const keep = (c) => sameKind && !cat.find(c).lost;
    Object.assign(ED, { kind, race, ver, cat, part: null }), races = list;
    ED.rows.forEach((r) => r.items = r.items.filter(keep)), ED.extra = ED.extra.filter(keep), ED.sel && !keep(ED.sel) && (ED.sel = null);
    app.querySelectorAll("[data-tlkind]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.tlkind === kind));
    $("#tlrace").innerHTML = raceOpts(), $("#tlracef").hidden = kind === "race", err(), draw();
  };
  app.querySelectorAll("[data-tlkind]").forEach((b) => b.onclick = () => subject(b.dataset.tlkind, ED.race, ED.ver));
  $("#tlrace").onchange = (e) => subject(ED.kind, e.target.value, ED.ver);
  $("#tlver").onchange = (e) => subject(ED.kind, ED.race, e.target.value);
  app.querySelectorAll("[data-rstep]").forEach((b) => b.onclick = () => subject(ED.kind, races[(races.indexOf(ED.race) + +b.dataset.rstep + races.length) % races.length], ED.ver));
  $("#tlsavebtn").onclick = async (e) => {
    const rows = ED.rows.map((r) => ({ name: r.name.trim().slice(0, 32) || "?", color: r.color, items: r.items }));
    if (!placed().size) return err(t("tl.err.empty"));
    e.target.disabled = !0, err();
    try {
      const j = await TLAPI("save", { ...(ED.id ? { id: ED.id } : {}), kind: ED.kind, ...(ED.kind === "race" ? {} : { race: tlRaces(ED).length === 1 ? tlRaces(ED)[0] : "" }), version: ED.ver, title: $("#tltitle").value.trim() || defTitle(), tiers: rows,
        note: ED.note.trim(), notes: Object.fromEntries(Object.entries(ED.notes).filter(([c, n]) => placed().has(c) && n.trim()).map(([c, n]) => [c, n.trim()])) });
      TL.tab = j.list.kind, TL.pver = j.list.version, nav(home);
    } catch (x) {
      e.target.disabled = !1;
      if (x.message === "exists" && x.data && tlOpenOwn({ id: x.data.id, title: "" }, !0)) return;
      err(TLERR(x.message));
    }
  };
  draw();
}
