// Patch 1.6 (/balance/perks, /balance/perks/<race>), for the balance helpers and developers: each helper's set
// of perks for a race — the race's own card and each of its bonuses on one page — for the map's new systems:
// ±% to Cold Resistance, ±% to Fire Resistance, ±% damage to a race, or a perk of the helper's own as free
// text. The race shows its helpers' sets one under another; the others vote ▲/▼ for a whole set (▼ with its
// reason, from the comment field) and discuss it. A set is a balance proposal with no time limit, so the
// developers' board shows it as well.
const BP = { list: [] }, BP_TYPES = ["cold", "fire", "dmg", "txt"];
// Where a perk set is: its race on this tab; any other proposal is on the Balance page.
const bpPath = (p) => "/balance/perks/" + raceSlug(p.race), blLink = (p) => p.perks ? bpPath(p) + "#p" + p.id : p.shrine ? "/balance/shrine-abilities#p" + p.id : "/balance#p" + p.id;
const bpErr = (e) => t("bp.err." + e) !== "bp.err." + e ? t("bp.err." + e) : BLERR(e);
const bpRaceEn = (c) => G.races[c] ? G.races[c].en : c;
const BP_SYM = {
  cold: '<path d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17M9 4l3 3 3-3M9 20l3-3 3 3"/>',
  fire: '<path d="M12 22c4 0 7-2.7 7-6.8 0-4.4-3.6-6.6-4.6-10.7-2.3 1.8-3.2 4.3-3 6.5-1.3-.8-2.1-2.2-2.2-3.9C7.3 9 5 11.6 5 15.2 5 19.3 8 22 12 22z"/>',
  txt: '<path d="M5 6h14M12 6v13M9 19h6"/>',
};
// A perk's picture: the race it is about, or the symbol of its kind.
const bpIcon = (p, size = 36) => p.t === "dmg" ? icon(p.r, size, bpRaceEn(p.r))
  : `<span class="bpsym ${p.t}" style="width:${size}px;height:${size}px"><svg viewBox="0 0 24 24" aria-hidden="true">${BP_SYM[p.t] || BP_SYM.txt}</svg></span>`;
// "+5% damage to Undead", "-5% to Cold Resistance" with the race or the resistance standing out, or the helper's own words.
const bpLine = (p) => p.t === "txt" ? esc(p.s) : `${p.v > 0 ? "+" : ""}${p.v}% ${p.t === "dmg" ? `damage to <b class="bph dmg">${esc(bpRaceEn(p.r))}</b>` : `to <b class="bph ${p.t}">${p.t === "cold" ? "Cold" : "Fire"} Resistance</b>`}`;
// The fields of a new perk: a sign button (phone keyboards may have no minus), a number, a race for damage, a text for one's own.
const bpForm = (races) => `<div class="bpadd"><select class="bdsn" data-at aria-label="${esc(t("bp.typeL"))}">${BP_TYPES.map((k) => `<option value="${k}">${t("bp.type." + k)}</option>`).join("")}</select>
  <span class="bpnum"><button type="button" class="btn ghost2 bpsign" data-sign="1" aria-label="${esc(t("bp.sign"))}" title="${esc(t("bp.sign"))}">+</button><input class="bdsn" type="number" step="1" min="1" value="5" inputmode="numeric" data-av aria-label="${esc(t("bp.value"))}"><span aria-hidden="true">%</span></span>
  <select class="bdsn" data-ar hidden aria-label="${esc(t("bp.race"))}">${races.map((c) => `<option value="${c}">${esc(bpRaceEn(c))}</option>`).join("")}</select>
  <input class="bdsn bptxt" data-as maxlength="120" hidden placeholder="${esc(t("bp.txtPh"))}" aria-label="${esc(t("bp.type.txt"))}">
  <span class="bpaddb"><button type="button" class="btn primary" data-aok>${t("bp.addOk")}</button><button type="button" class="btn ghost2" data-ano>${t("bp.cancel")}</button></span></div>`;
const bpRead = (root) => {
  const k = root.querySelector("[data-at]").value;
  if (k === "txt") return { t: k, s: root.querySelector("[data-as]").value.trim() };
  const n = Math.round(Number(root.querySelector("[data-av]").value)), v = n < 0 ? n : n * +root.querySelector("[data-sign]").dataset.sign;
  return k === "dmg" ? { t: k, v, r: root.querySelector("[data-ar]").value } : { t: k, v };
};
const bpWire = (f) => {
  const s = f.querySelector("[data-at]"), sync = () => {
    f.querySelector("[data-ar]").hidden = s.value !== "dmg", f.querySelector("[data-as]").hidden = s.value !== "txt", f.querySelector(".bpnum").hidden = s.value === "txt";
  };
  // The type picked, the cursor goes to its field: keys typed into the list would pick another type and hide the text field.
  s.onchange = () => { sync(); const i = f.querySelector(s.value === "txt" ? "[data-as]" : "[data-av]"); i.focus(), i.select && i.select(); }, sync();
  const sg = f.querySelector("[data-sign]");
  sg.onclick = () => (sg.dataset.sign = -sg.dataset.sign, sg.textContent = +sg.dataset.sign > 0 ? "+" : "−");
};
// One subject of a set (the race or a bonus): its picture and name, its perks, and for the author the X and +.
const bpSubj = (sub, list, edit) => `<article class="bpcard" data-c="${esc(sub.c)}"><header class="bphead"><span class="bpbig">${sub.ico(48)}</span><h3>${esc(sub.name)}</h3></header>
  ${list.length ? `<ul class="bpperks">${list.map((x, i) => `<li><span class="bppi">${bpIcon(x)}</span><span class="bppt">${bpLine(x)}</span>${edit ? `<button type="button" class="bpx" data-px="${i}" aria-label="${esc(t("bp.remove"))}" title="${esc(t("bp.remove"))}">✕</button>` : ""}</li>`).join("")}</ul>` : `<p class="muted small bpnone">${t("bp.noPerks")}</p>`}
  ${edit ? `<div class="bpaddw"><button type="button" class="btn ghost2 bpplus" data-plus aria-label="${esc(t("bp.add"))}" title="${esc(t("bp.add"))}">+</button></div>` : ""}</article>`;
// A helper's set: the author, the votes for all of it, every subject's card, the discussion.
function bpSet(p, subs) {
  const edit = p.draft || p.canEdit, dis = p.canVote ? "" : " disabled", s = p.perks.s || {};
  // A subject the set has perks for that the race no longer lists is still shown, by the name saved with it.
  const all = [...subs, ...Object.keys(s).filter((c) => !subs.some((x) => x.c === c)).map((c) => ({ c, name: (p.perks.n || {})[c] || c, ico: (z) => icon(p.race, z) }))];
  const filled = subs.filter((x) => (s[x.c] || []).length).length;
  const voters = p.ballots.length ? `<p class="bpvoters">${p.ballots.map((b) => `<a class="bpvn ${b.vote}" href="${href("player", b.by)}"${b.comment ? ` title="${esc(b.comment)}"` : ""}>${esc(b.by.split("#")[0])}</a>`).join("")}</p>` : p.draft ? "" : `<p class="bpvoters muted small">${t("bp.noVotes")}</p>`;
  const notes = p.notes.length ? `<ul class="bpnotes">${p.notes.map((n) => `<li><a class="blvn" href="${href("player", n.by)}">${esc(n.by.split("#")[0])}</a> ${esc(n.text)}${n.canDelete ? ` <button type="button" class="bpnx" data-nx="${n.id}" aria-label="${esc(t("tl.delete"))}">✕</button>` : ""}</li>`).join("")}</ul>` : "";
  return `<section class="panel bpset${p.draft ? " bpdraft" : ""}"${p.id ? ` id="p${p.id}"` : ""} data-id="${p.id}"><header class="bpsh">
      <div class="bpsht"><h2><span>${t("bp.author")}:</span> ${p.draft ? `<b>${esc(me().split("#")[0])}</b>` : `<a class="blvn" href="${href("player", p.by)}">${esc(p.by.split("#")[0])}</a>`}</h2>
        <span class="muted small">${p.draft ? t("bp.draft") : t("bp.filled", { n: filled, of: subs.length })}</span>${p.verdict ? `<span class="blsv st-${p.verdict.mark}">${t("bal.verdict." + p.verdict.mark)}</span>` : ""}${p.patch ? `<span class="blpatch">${esc(p.patch)}</span>` : ""}</div>
      ${p.draft ? "" : `<div class="bpvw"><div class="bpvotes"><button type="button" class="bpv up${p.myVote === "for" ? " on" : ""}" data-v="for" title="${esc(t("bal.for"))}"${dis}>▲ <b>${p.votes.for}</b></button><button type="button" class="bpv down${p.myVote === "against" ? " on" : ""}" data-v="against" title="${esc(t("bp.against"))}"${dis}>▼ <b>${p.votes.against}</b></button></div>${voters}</div>`}</header>
    <h4 class="bpph">${t("bp.perks")}:</h4><div class="bpgrid">${all.map((sub) => bpSubj(sub, s[sub.c] || [], edit)).join("")}</div>
    ${p.draft ? "" : `${notes}<div class="bpcom"><input class="bdsn" data-com maxlength="1000" placeholder="${esc(t("bp.comment"))}" aria-label="${esc(t("bp.comment"))}"><button type="button" class="btn ghost2" data-send>${t("bp.send")}</button></div>`}
    <p class="bpfoot"><span class="mgerr" role="alert"></span>${p.canDelete ? `<button type="button" class="btn ghost2 bpdel" data-del>${t("bp.delete")}</button>` : ""}</p></section>`;
}
async function bpPage(raceArg) {
  app.innerHTML = `<div class="wrap"><main class="page tlpage blpage bppage"><a href="/balance" class="back">‹ ${t("bal.title")}</a><div id="bpbox">${loadingBox()}</div></main></div>`;
  const at = curPath(), here = () => route.current === "balance" && curPath() === at, box = $("#bpbox");
  if (!me()) return box.innerHTML = `<div class="panel empty tlsign"><p>${t("bal.signIn")}</p>${bnetButton(!0)}</div>`;
  if (!blAccess()) return box.innerHTML = `<div class="panel empty">${t("bal.noAccess")}</div>`;
  const races = labRaceCodes(), race = races.includes(raceCode(raceArg || "")) ? raceCode(raceArg) : races[0];
  let items = [];
  try {
    [items, BP.list] = await Promise.all([blItems(race).then((xs) => xs.filter((b) => b.kind === "bonus")).catch(() => []), BLAPI("list?perks=1").then((d) => d.proposals)]);
  } catch (e) {
    return here() && (box.innerHTML = e.status === 403 ? `<div class="panel empty">${t("bal.noAccess")}</div>` : errorBox());
  }
  if (!here()) return;
  const bname = (b) => b.name.replace(/\s*\[.*$/, "");
  const subs = [{ c: race, name: bpRaceEn(race), ico: (s) => icon(race, s) }, ...items.map((b) => ({ c: b.c, name: bname(b), ico: (s) => b.ico(s) }))];
  box.innerHTML = `<header class="panel thead"><span class="thead-i tlhico">${blSvg}</span><div><h1>${t("bp.title")}</h1><p>${t("bp.sub")}</p></div></header>
    <nav class="labstrip blraces" id="bpnav" aria-label="${esc(t("bd.race"))}"></nav><h2 class="bprace">${icon(race, 40)}<span>${esc(codeName(race))}</span></h2><div id="bpsets"></div>`;
  const wrap = $("#bpsets"), draft = () => ({ id: 0, draft: !0, race, perks: { s: {}, n: {} }, ballots: [], notes: [], votes: { for: 0, against: 0 } });
  // The viewer's own set first (a blank one to fill when there is none), then the others by their votes.
  const sets = () => {
    const ps = BP.list.filter((p) => p.race === race), score = (p) => p.votes.for - p.votes.against;
    return [...(ps.some((p) => p.mine) ? [] : [draft()]), ...ps.sort((a, b) => b.mine - a.mine || score(b) - score(a) || a.at - b.at)];
  };
  const draw = () => {
    $("#bpnav").innerHTML = races.map((c) => `<a href="/balance/perks/${raceSlug(c)}"${c === race ? ' aria-current="page"' : ""} title="${esc(codeName(c))}">${icon(c, 50)}${blCount(BP.list.filter((p) => p.race === c).length)}</a>`).join("");
    wrap.innerHTML = sets().map((p) => bpSet(p, subs)).join("");
  };
  const put = (p) => { const i = BP.list.findIndex((x) => x.id === p.id); i < 0 ? BP.list.unshift(p) : BP.list[i] = p; };
  // The whole set is sent each time, with the bonuses' names for its text.
  const payload = (s) => ({ s, n: Object.fromEntries(Object.keys(s).filter((c) => c !== race).map((c) => [c, (subs.find((x) => x.c === c) || { name: c }).name])) });
  const run = async (sec, btn, path, body, after) => {
    const err = sec.querySelector(".mgerr");
    btn && (btn.disabled = !0), err.textContent = "";
    try {
      const d = await BLAPI(path, body);
      if (!here()) return;
      after ? after(d) : put(d.proposal), draw();
    } catch (e) {
      here() && (err.textContent = bpErr(e.message), btn && (btn.disabled = !1));
    }
  };
  // A changed list of one subject: a new set from the blank one, otherwise the set edited; the last perk taken away deletes it.
  const save = (sec, btn, p, code, list) => {
    const s = { ...(p.perks.s || {}), [code]: list };
    Object.keys(s).forEach((c) => s[c].length || delete s[c]);
    if (p.draft) return Object.keys(s).length ? run(sec, btn, "propose", { kind: "race", race, perks: payload(s) }) : draw();
    if (!Object.keys(s).length) return confirm(t("bp.deleteConfirm")) && run(sec, btn, "delete", { id: p.id }, () => BP.list = BP.list.filter((x) => x.id !== p.id));
    run(sec, btn, "edit", { id: p.id, perks: payload(s) });
  };
  wrap.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b || b.matches("[data-sign]")) return;
    const sec = b.closest(".bpset"), card = b.closest(".bpcard"), p = +sec.dataset.id ? BP.list.find((x) => x.id === +sec.dataset.id) : draft();
    if (!p) return;
    const code = card && card.dataset.c, list = code ? ((p.perks.s || {})[code] || []) : [];
    if (b.dataset.v) {
      const v = p.myVote === b.dataset.v ? null : b.dataset.v, com = sec.querySelector("[data-com]");
      // An against vote carries its reason, as on the rest of Balance: it is the comment field's text.
      if (v === "against" && !com.value.trim()) return sec.querySelector(".mgerr").textContent = t("bp.reason"), com.focus();
      return run(sec, b, "vote", { id: p.id, vote: v, ...(v === "against" ? { comment: com.value.trim() } : {}) });
    }
    if (b.dataset.px != null) return save(sec, b, p, code, list.filter((_, i) => i !== +b.dataset.px));
    if (b.matches("[data-plus]")) {
      b.closest(".bpaddw").innerHTML = bpForm(races);
      return bpWire(card.querySelector(".bpadd")), card.querySelector("[data-av]").focus();
    }
    if (b.matches("[data-ano]")) return draw();
    if (b.matches("[data-aok]")) return save(sec, b, p, code, [...list, bpRead(card)]);
    if (b.matches("[data-send]")) {
      const text = sec.querySelector("[data-com]").value.trim();
      return text && run(sec, b, "comment", { id: p.id, text });
    }
    if (b.dataset.nx) return run(sec, b, "uncomment", { id: +b.dataset.nx });
    if (b.matches("[data-del]")) return confirm(t("bp.deleteConfirm")) && run(sec, b, "delete", { id: p.id }, () => BP.list = BP.list.filter((x) => x.id !== p.id));
  };
  wrap.onkeydown = (e) => e.key === "Enter" && (e.target.matches("[data-com]") ? e.target.closest(".bpset").querySelector("[data-send]").click()
    : e.target.closest(".bpadd") && e.target.matches("input") && e.target.closest(".bpadd").querySelector("[data-aok]").click());
  draw();
  // A link to one set (#p<id>) from the board, the bell or the comments.
  const goto = /^#p(\d+)$/.exec(location.hash);
  goto && requestAnimationFrame(() => { const el = document.getElementById("p" + goto[1]); el && (el.scrollIntoView({ block: "start" }), el.classList.add("bpgo")); });
}
