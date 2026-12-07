// Shrine Abilities (/balance/shrine-abilities, /balance/shrine-abilities/<ability>), for the balance helpers and
// developers: every shrine ability laid out as /lab/misc lays it out (its tooltip on hover), each with a + to make a
// card for it. A card keeps the ability's name, icon and effect now, and the helper's own text for each of its
// levels (1 to 9). A click on an ability shows its original card with the cards made for it beside it; the others
// vote ▲/▼ for a card (▼ with its reason, from the comment field) and discuss it; its author and the developers
// (admins and the owner too) edit or delete it. A card is a balance proposal with no time limit, so the
// developers' board shows it as well. "New abilities" (/balance/shrine-abilities/new) holds the cards for abilities the
// map does not have: a name of the helper's own, an icon picked from the shrines' and a tier, then the levels.
const SH = { list: [], sel: "", form: null }, SH_NEW = "NEW0";
const shErr = (e) => t("sh.err." + e) !== "sh.err." + e ? t("sh.err." + e) : BLERR(e);
// The level rows of the form: as many as the levels, the text typed kept when their number changes.
const shRows = (rows) => rows.map((v, i) => `<li><label><span class="blcmph">${t("sh.level", { n: i + 1 })}</span><textarea class="bdsn" rows="2" maxlength="1000" data-row="${i}" placeholder="${esc(t("sh.levelPh"))}">${esc(v)}</textarea></label></li>`).join("");
const shHead = (ico, name) => `<span class="bpbig">${ico}</span><h3>${esc(name)}</h3>`;
const shTier = (n) => t("kb.h.tier", { n }) + " [" + "QEW"[n - 1] + "] " + String(LAB_SHRINE_MIN[n]).padStart(2, "0") + ":00";
// A new ability's head in the form: the icon (a click opens the shrines' icons to pick from), the name and the tier.
const shNewHead = (pack, f) => `<div class="shnewh"><button type="button" class="bpbig shico" data-fico aria-label="${esc(t("sh.icon"))}" title="${esc(t("sh.icon"))}">${kbIcon(pack, f.i, 48, f.n || "")}</button>
  <label class="shnamef"><span class="blcmph">${t("sh.name")}</span><input class="bdsn" data-fname maxlength="80" value="${esc(f.n)}" placeholder="${esc(t("sh.namePh"))}"></label>
  <label><span class="blcmph">${t("sh.tier")}</span><select class="bdsn" data-ftier>${[1, 2, 3].map((n) => `<option value="${n}"${n === f.t ? " selected" : ""}>${esc(shTier(n))}</option>`).join("")}</select></label></div>
  ${f.pick ? `<div class="shicons">${(pack.data.shrines || []).map((x) => `<button type="button" data-fi="${esc(x.id)}" class="${x.id === f.i ? "on" : ""}" title="${esc(kbName(x))}">${kbIcon(pack, x.id, 36, kbName(x))}</button>`).join("")}</div>` : ""}`;
function shForm(it, f, ver, pack) {
  return `<article class="panel bpset shcard shform" data-form="${f.id || 0}">${f.code === SH_NEW ? shNewHead(pack, f) : `<header class="bphead">${shHead(it.ico(48), it.name)}</header>
    <div class="shnow"><span class="blcmph">${t("sh.now", { v: esc(ver) })}</span><div class="w3txt">${fmtW3(f.before)}</div></div>`}
    <label class="shlvn"><span class="blcmph">${t("sh.levels")}</span><input class="bdsn" type="number" min="1" max="9" step="1" inputmode="numeric" data-lvn value="${f.rows.length}"></label>
    <ol class="shlevels">${shRows(f.rows)}</ol>
    <p class="bpfoot"><span class="mgerr" role="alert"></span><button type="button" class="btn ghost2" data-fcancel>${t("bal.cancel")}</button><button type="button" class="btn primary" data-fsave>${t(f.id ? "bal.save" : "sh.publish")}</button></p></article>`;
}
// A card: the ability and its votes in one head line (who wrote it, the tier of a new one, under the name), its effect
// then, its levels as numbered lines, the discussion, and Edit and Delete for whom they are.
function shCard(p, it, pack) {
  const dis = p.canVote ? "" : " disabled", lv = (p.shrine && p.shrine.l) || [], nw = p.shrine && p.shrine.i;
  const name = (p.shrine && p.shrine.n) || (it ? it.name : p.code), ico = nw ? kbIcon(pack, p.shrine.i, 48, name) : it ? it.ico(48) : "";
  const voters = p.ballots.length ? `<p class="bpvoters shvoters">${p.ballots.map((b) => `<a class="bpvn ${b.vote}" href="${href("player", b.by)}"${b.comment ? ` title="${esc(b.comment)}"` : ""}>${b.vote === "for" ? "▲" : "▼"} ${esc(b.by.split("#")[0])}</a>`).join("")}</p>` : "";
  const notes = p.notes.length ? `<ul class="shnotes">${p.notes.map((n) => `<li><span class="shnh"><a class="blvn" href="${href("player", n.by)}">${esc(n.by.split("#")[0])}</a><span class="muted small">${fdate(n.at)}</span>${n.canDelete ? `<button type="button" class="bpnx" data-nx="${n.id}" aria-label="${esc(t("tl.delete"))}">✕</button>` : ""}</span><p>${esc(n.text)}</p></li>`).join("")}</ul>` : "";
  return `<article class="panel shcard" id="p${p.id}" data-id="${p.id}"><header class="shch"><span class="bpbig">${ico}</span><div class="shct"><h3>${esc(name)}</h3>
      <p class="muted small shby">${nw ? `<span class="shtierl">${esc(shTier(p.shrine.t))}</span> · ` : ""}<a class="blvn" href="${href("player", p.by)}">${esc(p.by.split("#")[0])}</a> · ${fdate(p.at)}${p.edited ? ` · ${t("bal.edited")}` : ""}${p.verdict ? ` <span class="blsv st-${p.verdict.mark}">${t("bal.verdict." + p.verdict.mark)}</span>` : ""}${p.patch ? ` <span class="blpatch">${esc(p.patch)}</span>` : ""}</p></div>
      <div class="bpvotes shvotes"><button type="button" class="bpv up${p.myVote === "for" ? " on" : ""}" data-v="for" title="${esc(t("bal.for"))}"${dis}>▲ <b>${p.votes.for}</b></button><button type="button" class="bpv down${p.myVote === "against" ? " on" : ""}" data-v="against" title="${esc(t("bp.against"))}"${dis}>▼ <b>${p.votes.against}</b></button></div></header>
    ${voters}${p.before ? `<details class="shnow"><summary class="blcmph">${t("sh.nowThen")}</summary><div class="w3txt">${fmtW3(p.before)}</div></details>` : ""}
    <ol class="shview">${lv.map((x, i) => `<li><span class="shlv" title="${esc(t("sh.level", { n: i + 1 }))}">${i + 1}</span><p>${x ? esc(x) : "—"}</p></li>`).join("")}</ol>
    ${notes}<div class="bpcom shcom"><input class="bdsn" data-com maxlength="1000" placeholder="${esc(t("bp.comment"))}" aria-label="${esc(t("bp.comment"))}"><button type="button" class="btn ghost2" data-send>${t("bp.send")}</button></div>
    <p class="bpfoot"><span class="mgerr" role="alert"></span>${p.canEdit ? `<button type="button" class="btn ghost2" data-edit>${t("bal.edit")}</button>` : ""}${p.canDelete ? `<button type="button" class="btn ghost2 bpdel" data-del>${t("tl.delete")}</button>` : ""}</p></article>`;
}
async function shPage(arg) {
  app.innerHTML = `<div class="lab"><div class="wrap"><main class="page tlpage blpage bppage shpage"><a href="/balance" class="back">‹ ${t("bal.title")}</a><div id="shbox">${loadingBox()}</div></main></div><div id="labtip" class="labtip" role="tooltip" hidden></div></div>`;
  const at = curPath(), here = () => route.current === "balance" && curPath().startsWith("/balance/shrine-abilities") && $("#shbox") === box, box = $("#shbox");
  if (!me()) return box.innerHTML = `<div class="panel empty tlsign"><p>${t("bal.signIn")}</p>${bnetButton(!0)}</div>`;
  if (!blAccess()) return box.innerHTML = `<div class="panel empty">${t("bal.noAccess")}</div>`;
  let items, pack, vers;
  try {
    [items, pack, vers, SH.list] = await Promise.all([blShared("shrine"), kbFetch("misc"), kbFetch("versions").catch(() => ({})), BLAPI("list?shrines=1").then((d) => d.proposals)]);
  } catch (e) {
    return here() && (box.innerHTML = e.status === 403 ? `<div class="panel empty">${t("bal.noAccess")}</div>` : errorBox());
  }
  if (!here() || curPath() !== at) return;
  // The effect now is the one /lab/misc shows: the base pack's shrines. A newer map version's pack (1.59c) holds the races only, so
  // the label names the version the shrines come from.
  const ver = vers.current || "", byC = new Map(items.map((x) => [x.c, x]));
  byC.set(SH_NEW, { c: SH_NEW, slug: "new", name: t("sh.newTitle"), ico: () => "" });
  const goto = /^#p(\d+)$/.exec(location.hash), hashed = goto && SH.list.find((p) => p.id === +goto[1]);
  const pick = (s) => [...byC.values()].find((x) => x.slug === String(s).toLowerCase() || x.c === s);
  SH.sel = hashed && byC.has(hashed.code) ? hashed.code : (pick(arg) || {}).c || "", SH.form = null;
  const count = (c) => SH.list.filter((p) => p.code === c).length;
  LAB.tips = [], LAB.rel = {}, LAB.pinned = null;
  box.innerHTML = `<header class="panel thead"><span class="thead-i tlhico">${blSvg}</span><div><h1>${t("sh.title")}</h1><p>${t("sh.sub")}</p></div></header>
    <div class="shlayout"><section class="labcard shlist"><h2 class="labh">${t("kb.h.shrines")}</h2>${labShrineTiers((pack.data.shrines || []).filter((s) => byC.has(s.id)), (s) =>
      `<span class="shcell" data-c="${esc(s.id)}">${labIco(pack, s, kbCard(pack, s, kbSpellMeta(s)), 45)}<span class="shn" data-n="${esc(s.id)}">${count(s.id) || ""}</span><button type="button" class="shadd" data-add="${esc(s.id)}" aria-label="${esc(t("sh.add", { name: byC.get(s.id).name }))}" title="${esc(t("sh.add", { name: byC.get(s.id).name }))}">+</button></span>`)}
      <div class="shnew shcell" data-c="${SH_NEW}"><button type="button" class="btn ghost2" data-show="${SH_NEW}">${t("sh.newTitle")} <span class="shn">${count(SH_NEW) || ""}</span></button><button type="button" class="btn primary" data-add="${SH_NEW}">+ ${t("sh.newBtn")}</button></div></section>
    <section class="shsel" id="shsel" aria-live="polite"></section></div>`;
  labTipWire(box);
  const sel = $("#shsel");
  const draw = () => {
    box.querySelectorAll(".shcell").forEach((c) => { c.classList.toggle("on", c.dataset.c === SH.sel); c.querySelector(".shn").textContent = count(c.dataset.c) || ""; });
    const it = byC.get(SH.sel);
    if (!it) return sel.innerHTML = `<div class="panel empty">${t("sh.pick")}</div>`;
    const ps = SH.list.filter((p) => p.code === it.c).sort((a, b) => (b.votes.for - b.votes.against) - (a.votes.for - a.votes.against) || a.at - b.at);
    const f = SH.form, nw = it.c === SH_NEW, newForm = f && !f.id ? shForm(it, f, ver, pack) : "";
    sel.innerHTML = `<h2 class="shselh">${it.ico(32)}<span>${esc(it.name)}</span><button type="button" class="btn primary" data-add="${esc(it.c)}">+ ${t(nw ? "sh.newBtn" : "sh.addBtn")}</button></h2>
      <div class="shgrid">${nw ? "" : `<div class="shorig"><span class="blcmph">${t("sh.now", { v: esc(ver) })}</span>${kbCard(pack, it.raw, kbSpellMeta(it.raw))}</div>`}${newForm}${ps.map((p) => f && f.id === p.id ? shForm(it, f, ver, pack) : shCard(p, it, pack)).join("") || (newForm ? "" : `<p class="muted shnone">${t(nw ? "sh.newNone" : "sh.none")}</p>`)}</div>`;
    const ff = sel.querySelector(".shform");
    ff && !f.pick && ff.querySelector(f.code === SH_NEW && !f.n ? "[data-fname]" : f.id ? "[data-row]" : "[data-lvn]").focus();
  };
  // A click on an ability shows it; its address follows, so a link or a reload opens it again.
  const choose = (c, form) => {
    const it = byC.get(c);
    if (!it) return;
    const first = (pack.data.shrines || [])[0] || {};
    SH.sel = c, SH.form = form ? c === SH_NEW ? { code: c, before: "", n: "", i: first.id || "", t: 1, rows: [""] } : { code: c, before: it.desc, rows: [""] } : null, draw();
    const path = "/balance/shrine-abilities/" + it.slug;
    curPath() !== path && history.replaceState(history.state, "", path);
    // On a phone the cards are under the long list: go to them.
    matchMedia("(max-width: 860px)").matches && requestAnimationFrame(() => sel.scrollIntoView({ block: "start" }));
  };
  box.querySelectorAll(".shlist .labico").forEach((b) => b.onclick = (e) => (e.stopPropagation(), choose(b.closest(".shcell").dataset.c)));
  box.querySelector(".shlist").addEventListener("click", (e) => { const b = e.target.closest("[data-add], [data-show]"); b && choose(b.dataset.add || b.dataset.show, !!b.dataset.add); });
  const put = (p) => { const i = SH.list.findIndex((x) => x.id === p.id); i < 0 ? SH.list.unshift(p) : SH.list[i] = p; };
  const run = async (sec, btn, path, body, after) => {
    const err = sec.querySelector(".mgerr");
    btn && (btn.disabled = !0), err.textContent = "";
    try {
      const d = await BLAPI(path, body);
      if (!here()) return;
      after ? after(d) : put(d.proposal), draw();
    } catch (e) {
      here() && (err.textContent = shErr(e.message), btn && (btn.disabled = !1));
    }
  };
  // The form's rows as typed, as many as the number of levels says (1 to 9).
  const rowsOf = (ff) => [...ff.querySelectorAll("[data-row]")].map((x) => x.value);
  sel.addEventListener("input", (e) => {
    // The text typed is kept in the form, so a redraw (a vote or a comment on another card) does not lose it.
    if (e.target.matches("[data-row]") && SH.form) return SH.form.rows[+e.target.dataset.row] = e.target.value;
    if (e.target.matches("[data-fname]") && SH.form) return SH.form.n = e.target.value;
    if (!e.target.matches("[data-lvn]")) return;
    const n = Math.round(+e.target.value);
    if (!(n >= 1 && n <= 9)) return;
    const ff = e.target.closest(".shform"), rows = rowsOf(ff);
    SH.form.rows = Array.from({ length: n }, (_, i) => rows[i] || ""), ff.querySelector(".shlevels").innerHTML = shRows(SH.form.rows);
  });
  sel.addEventListener("change", (e) => e.target.matches("[data-ftier]") && SH.form && (SH.form.t = +e.target.value));
  sel.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.add) return choose(b.dataset.add, !0);
    const ff = b.closest(".shform");
    if (ff) {
      if (b.matches("[data-fcancel]")) return SH.form = null, draw();
      if (b.matches("[data-fico]")) return SH.form.pick = !SH.form.pick, draw();
      if (b.dataset.fi) return SH.form.i = b.dataset.fi, SH.form.pick = !1, draw();
      if (!b.matches("[data-fsave]")) return;
      const rows = rowsOf(ff).map((s) => s.trim()), it = byC.get(SH.sel), f = SH.form, nw = f.code === SH_NEW, shrine = nw ? { n: f.n.trim(), i: f.i, t: f.t, l: rows } : { n: it.name, l: rows };
      if (nw && !shrine.n) return ff.querySelector(".mgerr").textContent = t("sh.err.bad_name"), ff.querySelector("[data-fname]").focus();
      if (!rows.some(Boolean)) return ff.querySelector(".mgerr").textContent = t("sh.err.bad_level_text");
      return SH.form.id ? run(ff, b, "edit", { id: SH.form.id, shrine }, (d) => (put(d.proposal), SH.form = null))
        : run(ff, b, "propose", { kind: "shrine", code: it.c, before: SH.form.before, shrine }, (d) => (put(d.proposal), SH.form = null));
    }
    const sec = b.closest(".shcard"), p = sec && SH.list.find((x) => x.id === +sec.dataset.id);
    if (!p) return;
    if (b.dataset.v) {
      const v = p.myVote === b.dataset.v ? null : b.dataset.v, com = sec.querySelector("[data-com]");
      // An against vote carries its reason, as on the rest of Balance: it is the comment field's text.
      if (v === "against" && !com.value.trim()) return sec.querySelector(".mgerr").textContent = t("bp.reason"), com.focus();
      return run(sec, b, "vote", { id: p.id, vote: v, ...(v === "against" ? { comment: com.value.trim() } : {}) });
    }
    if (b.matches("[data-send]")) {
      const text = sec.querySelector("[data-com]").value.trim();
      return text && run(sec, b, "comment", { id: p.id, text });
    }
    if (b.dataset.nx) return run(sec, b, "uncomment", { id: +b.dataset.nx });
    if (b.matches("[data-edit]")) return SH.form = { id: p.id, code: p.code, before: p.before, rows: [...((p.shrine && p.shrine.l) || [""])], ...(p.code === SH_NEW ? { n: p.shrine.n, i: p.shrine.i, t: p.shrine.t } : {}) }, draw();
    if (b.matches("[data-del]")) return confirm(t("sh.deleteConfirm")) && run(sec, b, "delete", { id: p.id }, () => SH.list = SH.list.filter((x) => x.id !== p.id));
  });
  sel.addEventListener("keydown", (e) => e.key === "Enter" && e.target.matches("[data-com]") && e.target.closest(".shcard").querySelector("[data-send]").click());
  draw();
  SH.sel && curPath() !== "/balance/shrine-abilities/" + byC.get(SH.sel).slug && history.replaceState(history.state, "", "/balance/shrine-abilities/" + byC.get(SH.sel).slug + location.hash);
  // A link to one card (#p<id>) from the board, the bell or the comments.
  hashed && requestAnimationFrame(() => { const el = document.getElementById("p" + hashed.id); el && (el.scrollIntoView({ block: "start" }), el.classList.add("bpgo")); });
}
