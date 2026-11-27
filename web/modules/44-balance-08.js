// Patch 1.6 (/balance/perks, /balance/perks/<race>, /balance/perks/<race>/<bonus>), for the balance helpers and
// developers: the map's new systems as perks a race or one of its bonuses gets — ±% to Cold Resistance,
// ±% to Fire Resistance, ±% damage to a race. A helper makes a card of perks for the race or bonus picked,
// adds and takes away its perks; the others vote ▲/▼ (▼ with its reason, from the comment field) and discuss
// it. The cards are balance proposals with no time limit, so the developers' board shows them as well.
const BP = { list: [] }, BP_TYPES = ["cold", "fire", "dmg"];
// Where a perk card is: its race or bonus on this tab; any other proposal is on the Balance page.
const bpPath = (p) => "/balance/perks/" + raceSlug(p.race) + (p.kind === "bonus" ? "/" + p.code : ""), blLink = (p) => p.perks ? bpPath(p) + "#p" + p.id : "/balance#p" + p.id;
const bpErr = (e) => t("bp.err." + e) !== "bp.err." + e ? t("bp.err." + e) : BLERR(e);
const bpRaceEn = (c) => G.races[c] ? G.races[c].en : c;
const BP_SYM = {
  cold: '<path d="M12 2v20M3.3 7l17.4 10M20.7 7L3.3 17M9 4l3 3 3-3M9 20l3-3 3 3"/>',
  fire: '<path d="M12 22c4 0 7-2.7 7-6.8 0-4.4-3.6-6.6-4.6-10.7-2.3 1.8-3.2 4.3-3 6.5-1.3-.8-2.1-2.2-2.2-3.9C7.300 9 5 11.600 5 15.200 5 19.300 8 22 12 22z"/>',
};
// A perk's picture: the race it is about, or the symbol of its resistance.
const bpIcon = (p, size = 40) => p.t === "dmg" ? icon(p.r, size, bpRaceEn(p.r))
  : `<span class="bpsym ${p.t}" style="width:${size}px;height:${size}px"><svg viewBox="0 0 24 24" aria-hidden="true">${BP_SYM[p.t]}</svg></span>`;
// "+5% damage to Undead", "-5% to Cold Resistance", with the race or the resistance standing out.
const bpLine = (p) => `${p.v > 0 ? "+" : ""}${p.v}% ${p.t === "dmg" ? `damage to <b class="bph dmg">${esc(bpRaceEn(p.r))}</b>` : `to <b class="bph ${p.t}">${p.t === "cold" ? "Cold" : "Fire"} Resistance</b>`}`;
// The fields of a new perk; a race is asked only for damage.
const bpForm = (races, ok) => `<div class="bpadd"><select class="bdsn" data-at aria-label="${esc(t("bp.typeL"))}">${BP_TYPES.map((k) => `<option value="${k}">${t("bp.type." + k)}</option>`).join("")}</select>
  <input class="bdsn" type="number" step="1" value="5" data-av aria-label="${esc(t("bp.value"))}">
  <select class="bdsn" data-ar hidden aria-label="${esc(t("bp.race"))}">${races.map((c) => `<option value="${c}">${esc(bpRaceEn(c))}</option>`).join("")}</select>
  <button type="button" class="btn primary" data-aok>${ok}</button><button type="button" class="btn ghost2" data-ano>${t("bp.cancel")}</button></div>`;
const bpRead = (root) => {
  const k = root.querySelector("[data-at]").value, v = Math.round(Number(root.querySelector("[data-av]").value));
  return k === "dmg" ? { t: k, v, r: root.querySelector("[data-ar]").value } : { t: k, v };
};
function bpCard(p, subj, races) {
  const mine = p.mine, edit = p.canEdit, dis = p.canVote ? "" : " disabled";
  const voters = p.ballots.length ? `<p class="bpvoters">${p.ballots.map((b) => `<a class="bpvn ${b.vote}" href="${href("player", b.by)}"${b.comment ? ` title="${esc(b.comment)}"` : ""}>${esc(b.by.split("#")[0])}</a>`).join("")}</p>` : `<p class="bpvoters muted small">${t("bp.noVotes")}</p>`;
  const perks = (p.perks || []).map((x, i) => `<li><span class="bppi">${bpIcon(x)}</span><span class="bppt">${bpLine(x)}</span>${edit ? `<button type="button" class="bpx" data-px="${i}" aria-label="${esc(t("bp.remove"))}" title="${esc(t("bp.remove"))}">✕</button>` : ""}</li>`).join("");
  const notes = p.notes.length ? `<ul class="bpnotes">${p.notes.map((n) => `<li><a class="blvn" href="${href("player", n.by)}">${esc(n.by.split("#")[0])}</a> ${esc(n.text)}${n.canDelete ? ` <button type="button" class="bpnx" data-nx="${n.id}" aria-label="${esc(t("tl.delete"))}">✕</button>` : ""}</li>`).join("")}</ul>` : "";
  return `<article class="panel bpcard" id="p${p.id}" data-id="${p.id}"><header class="bphead"><span class="bpbig">${subj.ico(72)}</span><div class="bphd"><h3>${esc(subj.name)}</h3>
      <div class="bpvotes"><button type="button" class="bpv up${p.myVote === "for" ? " on" : ""}" data-v="for" title="${esc(t("bal.for"))}"${dis}>▲ <b>${p.votes.for}</b></button><button type="button" class="bpv down${p.myVote === "against" ? " on" : ""}" data-v="against" title="${esc(t("bp.against"))}"${dis}>▼ <b>${p.votes.against}</b></button></div>${voters}</div></header>
    <p class="bpauthor"><span>${t("bp.author")}:</span> <a class="blvn" href="${href("player", p.by)}">${esc(p.by.split("#")[0])}</a>${p.verdict ? ` <span class="blsv st-${p.verdict.mark}">${t("bal.verdict." + p.verdict.mark)}</span>` : ""}${p.patch ? ` <span class="blpatch">${esc(p.patch)}</span>` : ""}</p>
    <h4 class="bpph">${t("bp.perks")}:</h4><ul class="bpperks">${perks}</ul>
    ${edit ? `<div class="bpaddw"><button type="button" class="btn ghost2 bpplus" data-plus aria-label="${esc(t("bp.add"))}" title="${esc(t("bp.add"))}">+</button></div>` : ""}
    ${notes}<div class="bpcom"><input class="bdsn" data-com maxlength="1000" placeholder="${esc(t("bp.comment"))}" aria-label="${esc(t("bp.comment"))}"><button type="button" class="btn ghost2" data-send>${t("bp.send")}</button></div>
    <p class="bpfoot"><span class="mgerr" role="alert"></span>${p.canDelete ? `<button type="button" class="btn ghost2 bpdel" data-del>${t("bp.delete")}</button>` : ""}</p></article>`;
}
async function bpPage(raceArg, itemArg) {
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
  const item = itemArg ? items.find((b) => b.c === itemArg || b.slug === String(itemArg).toLowerCase()) || null : null;
  const kind = item ? "bonus" : "race", code = item ? item.c : race, base = "/balance/perks/" + raceSlug(race);
  const subj = item ? { name: item.name.replace(/\s*\[.*$/, ""), ico: (s) => item.ico(s) } : { name: bpRaceEn(race), ico: (s) => icon(race, s) };
  const count = (f) => blCount(BP.list.filter(f).length);
  box.innerHTML = `<header class="panel thead"><span class="thead-i tlhico">${blSvg}</span><div><h1>${t("bp.title")}</h1><p>${t("bp.sub")}</p></div></header>
    <div id="bpnav"></div><div class="bpgrid" id="bpgrid"></div>`;
  const nav = () => `<nav class="labstrip blraces" aria-label="${esc(t("bd.race"))}">${races.map((c) => `<a href="/balance/perks/${raceSlug(c)}"${c === race ? ' aria-current="page"' : ""} title="${esc(codeName(c))}">${icon(c, 50)}${count((p) => p.race === c)}</a>`).join("")}</nav>
    <div class="bdpick bpsubj"><a class="bdpk${item ? "" : " on"}" href="${base}">${icon(race, 32)}<span>${esc(codeName(race))}</span>${count((p) => p.race === race && p.kind === "race")}</a>${items.map((b) => `<a class="bdpk${b === item ? " on" : ""}" href="${base}/${b.slug}" title="${esc(w3Plain(b.desc).slice(0, 300))}">${b.ico(32)}<span>${esc(b.name.replace(/\s*\[.*$/, ""))}</span>${count((p) => p.code === b.c && p.kind === "bonus")}</a>`).join("")}</div>`;
  const grid = $("#bpgrid"), mineOf = () => BP.list.filter((p) => p.race === race && p.kind === kind && p.code === code)
    .sort((a, b) => (b.votes.for - b.votes.against) - (a.votes.for - a.votes.against) || a.at - b.at);
  const draw = () => {
    $("#bpnav").innerHTML = nav();
    grid.innerHTML = mineOf().map((p) => bpCard(p, subj, races)).join("") + `<article class="panel bpcard bpnew"><header class="bphead"><span class="bpbig">${subj.ico(72)}</span><div class="bphd"><h3>${esc(subj.name)}</h3><p class="muted small">${t("bp.newSub")}</p></div></header>${bpForm(races, t("bp.create"))}<p class="bpfoot"><span class="mgerr" role="alert"></span></p></article>`;
    grid.querySelectorAll(".bpadd").forEach(wireForm);
    grid.querySelector(".bpnew [data-ano]").hidden = !0;
  };
  const wireForm = (f) => { const s = f.querySelector("[data-at]"), r = f.querySelector("[data-ar]"); s.onchange = () => r.hidden = s.value !== "dmg"; };
  const put = (p) => { const i = BP.list.findIndex((x) => x.id === p.id); i < 0 ? BP.list.unshift(p) : BP.list[i] = p; };
  const run = async (art, btn, path, body, after) => {
    const err = art.querySelector(".mgerr");
    btn && (btn.disabled = !0), err.textContent = "";
    try {
      const d = await BLAPI(path, body);
      if (!here()) return;
      after ? after(d) : put(d.proposal), draw();
    } catch (e) {
      here() && (err.textContent = bpErr(e.message), btn && (btn.disabled = !1));
    }
  };
  grid.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const art = b.closest(".bpcard"), p = BP.list.find((x) => x.id === +art.dataset.id);
    if (art.classList.contains("bpnew")) return b.matches("[data-aok]") && run(art, b, "propose", { kind, race, ...(item ? { code } : {}), perks: [bpRead(art)] });
    if (!p) return;
    if (b.dataset.v) {
      const v = p.myVote === b.dataset.v ? null : b.dataset.v, com = art.querySelector("[data-com]");
      // An against vote carries its reason, as on the rest of Balance: it is the comment field's text.
      if (v === "against" && !com.value.trim()) return art.querySelector(".mgerr").textContent = t("bp.reason"), com.focus();
      return run(art, b, "vote", { id: p.id, vote: v, ...(v === "against" ? { comment: com.value.trim() } : {}) });
    }
    if (b.dataset.px != null) {
      const rest = p.perks.filter((_, i) => i !== +b.dataset.px);
      if (rest.length) return run(art, b, "edit", { id: p.id, perks: rest });
      // The last perk goes with its card.
      return confirm(t("bp.deleteConfirm")) && run(art, b, "delete", { id: p.id }, () => BP.list = BP.list.filter((x) => x.id !== p.id));
    }
    if (b.matches("[data-plus]")) {
      b.closest(".bpaddw").innerHTML = bpForm(races, t("bp.addOk"));
      return wireForm(art.querySelector(".bpadd")), art.querySelector("[data-av]").focus();
    }
    if (b.matches("[data-ano]")) return draw();
    if (b.matches("[data-aok]")) return run(art, b, "edit", { id: p.id, perks: [...p.perks, bpRead(art)] });
    if (b.matches("[data-send]")) {
      const text = art.querySelector("[data-com]").value.trim();
      return text && run(art, b, "comment", { id: p.id, text });
    }
    if (b.dataset.nx) return run(art, b, "uncomment", { id: +b.dataset.nx });
    if (b.matches("[data-del]")) return confirm(t("bp.deleteConfirm")) && run(art, b, "delete", { id: p.id }, () => BP.list = BP.list.filter((x) => x.id !== p.id));
  };
  grid.onkeydown = (e) => e.key === "Enter" && e.target.matches("[data-com]") && e.target.closest(".bpcard").querySelector("[data-send]").click();
  draw();
  // A link to one card (#p<id>) from the board, the bell or the comments.
  const goto = /^#p(\d+)$/.exec(location.hash);
  goto && requestAnimationFrame(() => { const el = document.getElementById("p" + goto[1]); el && (el.scrollIntoView({ block: "center" }), el.classList.add("bpgo")); });
}
