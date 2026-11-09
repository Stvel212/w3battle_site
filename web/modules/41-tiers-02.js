// A player's card: everything they ranked for a map version, a tab per kind
// (races, bonuses, doubles, towers). The author fills an empty kind from here and names
// the card; staff may take a name away.
async function tlPerson(tag) {
  app.innerHTML = `<div class="wrap"><main class="page tlpage"><a href="/tiers" class="back">${t("tl.back")}</a><div id="tlp">${loadingBox()}</div></main></div>`;
  const at = curPath(), here = () => route.current === "tiers" && curPath() === at;
  const mine = !!me() && sameTag(tag, me());
  let lists = [], vers, card = null;
  try {
    [vers, card] = await Promise.all([tlVersions(), TLAPI("card?" + new URLSearchParams({ by: tag })).then((d) => d.name).catch(() => null)]);
    for (let page = 1; page < 10; page++) {
      const d = await TLAPI("list?" + new URLSearchParams({ by: tag, page: String(page) }));
      if (lists = lists.concat(d.lists.map(tlNorm)), !d.more) break;
    }
  } catch {
    here() && ($("#tlp").innerHTML = errorBox());
    return;
  }
  if (!here()) return;
  const by = lists[0]?.by || tag;
  const title = () => document.title = `${card || t("tl.of", { name: by.split("#")[0] })} — W3Battle`;
  title();
  // The versions they ranked, newest first ("" last); the author may start any version.
  const theirs = new Set(lists.map((l) => l.version)), order = (v) => v ? (vers.indexOf(v) + 1 || 999) : 1e4;
  const options = [...new Set([...(mine ? vers : []), ...theirs])].sort((a, b) => order(a) - order(b));
  if (!options.length) {
    $("#tlp").innerHTML = `<div class="panel empty">${t("tl.noneBy")}</div>`;
    return;
  }
  const newest = options.find((v) => theirs.has(v));
  let ver = options.includes(TL.pver) && theirs.has(TL.pver) ? TL.pver : newest ?? options[0];
  const draw = async () => {
    const here2 = () => here() && $("#tlpb"), shown = lists.filter((l) => l.version === ver);
    const count = (k) => shown.filter((l) => l.kind === k).length, tabs = TL_KINDS.filter((k) => mine || count(k));
    TL.tab = tabs.includes(TL.tab) && (count(TL.tab) || mine) ? TL.tab : tabs.find(count) || tabs[0];
    const named = mine ? `<button type="button" class="btn ghost2 small" id="tlcn">✎ ${t(card ? "tl.cardRename" : "tl.cardName")}</button>`
      : card && isStaff() ? `<button type="button" class="btn ghost2 small tldel" id="tlcnx">${t("tl.cardClear")}</button>` : "";
    $("#tlp").innerHTML = `<section class="panel tlhead"><div class="tlhead-t"><h1>${tlCardName(card, by)}</h1>
        <p class="muted small tlmeta">${tlWho(by)}${named}</p>
        <div class="tlcnf" id="tlcnf" hidden><input class="bdsn" id="tlcni" maxlength="80" value="${esc(card || "")}" placeholder="${esc(t("tl.of", { name: by.split("#")[0] }))}" aria-label="${esc(t("tl.cardName"))}">
          <button type="button" class="btn primary small" id="tlcns">${t("tl.save")}</button><span class="mgerr" role="alert" id="tlcne"></span></div></div>
        <label class="tf"><span>${t("tl.version")}</span><select id="tlpv">${options.map((v) => `<option value="${esc(v)}"${v === ver ? " selected" : ""}>${v ? esc(v) : "—"}${theirs.has(v) ? "" : " · " + esc(t("tl.empty"))}</option>`).join("")}</select></label></section>
      <div class="tfilter" role="tablist">${tabs.map((k) => `<button type="button" role="tab" data-tlt="${k}" aria-selected="${TL.tab === k}">${tlKindName(k)}${count(k) ? ` <b class="tlcount">${count(k)}</b>` : ""}</button>`).join("")}</div>
      <div id="tlpb">${loadingBox()}</div>`;
    $("#tlpv").onchange = (e) => (ver = TL.pver = e.target.value, draw());
    const rename = async (body) => {
      try {
        // The name shown is the one the server kept, with a word that it was saved.
        card = (await TLAPI("card", body)).name, title(), await draw();
        $("#tlcn") && $("#tlcn").insertAdjacentHTML("afterend", `<span class="tlsaved">✓ ${t("tl.cardSaved")}</span>`);
      } catch (e) {
        $("#tlcne") ? $("#tlcne").textContent = TLERR(e.message) : alert(TLERR(e.message));
      }
    };
    $("#tlcn") && ($("#tlcn").onclick = () => ($("#tlcnf").hidden = !$("#tlcnf").hidden, $("#tlcni").focus()));
    $("#tlcns") && ($("#tlcns").onclick = () => rename({ title: $("#tlcni").value.trim() }));
    $("#tlcni") && ($("#tlcni").onkeydown = (e) => { e.key === "Enter" && rename({ title: $("#tlcni").value.trim() }); });
    $("#tlcnx") && ($("#tlcnx").onclick = () => confirm(t("tl.cardClearConfirm", { name: by })) && rename({ by, title: "" }));
    app.querySelectorAll("[data-tlt]").forEach((b) => b.onclick = () => (TL.tab = b.dataset.tlt, draw()));
    const own = shown.filter((l) => l.kind === TL.tab), cats = await Promise.all(own.map(tlListCatalog));
    if (!here2()) return;
    const fill = `/tiers/new/${TL.tab}/${encodeURIComponent(ver)}`;
    // Many lists of one kind (a list per race): an icon per list jumps to it, and adding
    // the next race sits above them, not below the last.
    const add = mine && TL.tab !== "race" ? `<a class="btn primary small" href="${fill}">＋ ${t("tl.addRace")}</a>` : "";
    const jump = TL.tab !== "race" && own.length > 1 ? own.map((l) => {
      const r = tlListRace(l), pic = r && G.races[r] ? icon(r, 28) : `<span class="tljmix">${esc(t("tl.mixed"))}</span>`;
      return `<button type="button" class="tljump" data-tljump="${l.id}" title="${esc(r ? codeName(r) : l.title)}">${pic}</button>`;
    }).join("") : "";
    const bar = add || jump ? `<div class="panel tlpbar">${add}<div class="tljumps">${jump}</div></div>` : "";
    $("#tlpb").innerHTML = own.length ? bar + own.map((l, i) => `<section class="tlsec" id="tl-${l.id}">
        <div class="tlsec-h"><div><h2>${esc(l.title)}</h2><p class="muted small tlmeta">${tlSubjectIco(l)}<span>${tlSubject(l)}</span> · ${timeAgo(new Date(l.updated).toISOString())}</p></div>
          <div class="tlacts">${l.mine ? `<a class="btn primary small" href="/tiers/${l.id}/edit">${t("tl.edit")}</a>` : ""}
            <a class="btn ghost2 small" href="/tiers/${l.id}">${t("tl.link")}</a>
            ${l.mine ? "" : `<button type="button" class="btn ghost2 small" data-tlbase="${l.id}">${t("tl.useBase")}</button>`}
            ${tlPinBtn(l, "small")}
            ${l.canDelete ? `<button type="button" class="btn ghost2 small tldel" data-tldel="${l.id}">${t("tl.delete")}</button>` : ""}</div></div>
        ${tlLikes(l)}${tlBoard(l.tiers, cats[i], TL_ICO, l.notes)}${tlNotes(l, cats[i])}</section>`).join("") : `<div class="panel empty tlsign"><p>${t(mine ? "tl.fillHint" : "tl.notFilled")}</p>${mine ? `<a class="btn primary" href="${fill}">${t("tl.fill")}</a>` : ""}</div>`;
    tlBindPins($("#tlpb"), lists);
    $("#tlpb").querySelectorAll("[data-tljump]").forEach((b) => b.onclick = () => $("#tl-" + b.dataset.tljump)?.scrollIntoView({ behavior: "smooth", block: "start" }));
    $("#tlpb").querySelectorAll("[data-tlbase]").forEach((b) => b.onclick = () => {
      const l = lists.find((x) => x.id === +b.dataset.tlbase);
      tlUseBase(l.kind, l.version, l.tiers);
    });
    $("#tlpb").querySelectorAll("[data-tldel]").forEach((b) => b.onclick = async () => {
      const l = lists.find((x) => x.id === +b.dataset.tldel);
      if (!confirm(t(l.mine ? "tl.delConfirm" : "tl.delConfirmStaff", { name: l.by }))) return;
      try {
        await TLAPI("delete", { id: l.id }), lists = lists.filter((x) => x !== l), draw();
      } catch (e) {
        alert(TLERR(e.message));
      }
    });
  };
  await draw();
}
