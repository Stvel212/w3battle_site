// Pinned lists and the averages. Admins pin the best lists to the top of /tiers;
// /tiers/avg blends every author's list of a kind and version into one, optionally
// only players of one platform whose rating there is in a range.
// The top of the rating slider; either end of it means no bound.
const TL_RMAX = 3000;
const tlRatingText = (lo, hi) => lo <= 0 && hi >= TL_RMAX ? t("tl.ratingAny") : lo <= 0 ? "≤ " + hi : hi >= TL_RMAX ? "≥ " + lo : lo + "–" + hi;
const TLA = { kind: "race", ver: null, plat: "", min: "", max: "", race: "" };
const tlPinBtn = (l, cls = "") => l.canPin ? `<button type="button" class="btn ghost2 ${cls}" data-tlpin="${l.id}" aria-pressed="${l.pinned}">${t(l.pinned ? "tl.unpin" : "tl.pin")}</button>` : "";
// Pin buttons under root toggle their list and call done(list) with the saved one.
function tlBindPins(root, lists, done) {
  root.querySelectorAll("[data-tlpin]").forEach((b) => b.onclick = async () => {
    const l = lists.find((x) => x.id === +b.dataset.tlpin);
    b.disabled = !0;
    try {
      const j = await TLAPI("pin", { id: l.id, pin: !l.pinned });
      l.pinned = j.list.pinned, done ? done(l) : (b.textContent = t(l.pinned ? "tl.unpin" : "tl.pin"), b.setAttribute("aria-pressed", l.pinned));
    } catch (e) {
      alert(TLERR(e.message));
    }
    b.disabled = !1;
  });
}
// Another list, or the averages, as the start of the player's own: the editor opens
// their list of that kind and version (after asking), or a new one, with these rows unsaved.
async function tlUseBase(kind, version, rows) {
  if (!me()) return nav("/tiers/new");
  const vers = await tlVersions(), ver = vers.includes(version) ? version : vers[0] || "";
  const own = await tlOwn(kind, ver, 0, tlListRace({ kind, rows })).catch(() => null);
  if (own && !confirm(t("tl.baseReplace", { title: own.title }))) return;
  TL.base = { kind, ver, rows: rows.map((r) => ({ name: r.name, color: r.color, items: [...r.items] })) };
  nav(own ? `/tiers/${own.id}/edit` : `/tiers/new/${kind}/${encodeURIComponent(ver)}`);
}
function tlPinCard(l, cat) {
  const rows = l.tiers.filter((r) => r.items.length).slice(0, 5).map((r) => ({ ...r, items: r.items.slice(0, 10) }));
  return `<article class="panel tlcard tlpinc"><a class="tlcard-a" href="/tiers/${l.id}"><h2>${esc(l.title)}</h2></a>
    <p class="muted small tlmeta">${tlWho(l.by)} · ${tlSubjectIco(l)}<span>${tlSubject(l)}</span></p>
    <a class="tlcard-b" href="/tiers/${l.id}" tabindex="-1" aria-hidden="true">${tlBoard(rows, cat, TL_MINI)}</a>${tlLikes(l)}</article>`;
}
// The pinned lists of the list page's filters, above the players.
async function tlPinned(box, q) {
  const d = await TLAPI("pinned?" + q), ls = d.lists.map(tlNorm), cats = await Promise.all(ls.map(tlListCatalog));
  box.innerHTML = ls.length ? `<section class="tlpinned"><h2 class="tlpin-h">${t("tl.pinned")}</h2><div class="tlcards">${ls.map((l, i) => tlPinCard(l, cats[i])).join("")}</div></section>` : "";
}
async function tlAverage() {
  app.innerHTML = `<div class="wrap"><main class="page tlpage"><a href="/tiers" class="back">${t("tl.back")}</a>
    <header class="panel thead"><span class="thead-i tlhico">${tlSvg}</span><div><h1>${t("tl.avg")}</h1><p>${t("tl.avgSub")}</p></div></header>
    <div id="tlaf">${loadingBox()}</div><div id="tlab"></div></main></div>`;
  const at = curPath(), here = () => route.current === "tiers" && curPath() === at;
  let vers, races;
  try {
    vers = await tlVersions();
    TLA.ver = TLA.ver ?? vers[0] ?? "", races = await tlRaceCodes(TLA.ver);
  } catch {
    here() && ($("#tlaf").innerHTML = errorBox());
    return;
  }
  if (!here()) return;
  const opt = (v, label, cur) => `<option value="${esc(v)}"${v === cur ? " selected" : ""}>${esc(label)}</option>`;
  const filters = () => {
    $("#tlaf").innerHTML = `<div class="tfilter" role="tablist">${TL_KINDS.map((k) => `<button type="button" role="tab" data-tak="${k}" aria-selected="${TLA.kind === k}">${tlKindName(k)}</button>`).join("")}</div>
      <section class="panel tlavgf">
        <label class="tf"><span>${t("tl.version")}</span><select id="tlav">${vers.map((v) => opt(v, v, TLA.ver)).join("")}</select></label>
        <label class="tf"><span>${t("tl.platform")}</span><select id="tlap">${[["", "tl.platAll"], ["bnet", "tl.platBnet"], ["w3c", "tl.platW3c"]].map(([v, k]) => opt(v, t(k), TLA.plat)).join("")}</select></label>
        <div class="tf tlrate"><span>${t("tl.rating")}: <b id="tlarv"></b></span><div class="labrange"><input type="range" id="tlamin" min="0" max="${TL_RMAX}" step="50" value="${TLA.min || 0}" aria-label="${esc(t("tl.ratingMin"))}"><input type="range" id="tlamax" min="0" max="${TL_RMAX}" step="50" value="${TLA.max || TL_RMAX}" aria-label="${esc(t("tl.ratingMax"))}"></div></div>
        ${TLA.kind === "race" ? "" : `<label class="tf"><span>${t("tl.poolRace")}</span><select id="tlar">${opt("", t("tl.allRaces"), TLA.race)}${races.map((c) => opt(c, codeName(c), TLA.race)).join("")}</select></label>`}
      </section>`;
    app.querySelectorAll("[data-tak]").forEach((b) => b.onclick = () => (TLA.kind = b.dataset.tak, filters(), load()));
    $("#tlav").onchange = async (e) => {
      TLA.ver = e.target.value, races = await tlRaceCodes(TLA.ver).catch(() => races), races.includes(TLA.race) || (TLA.race = ""), filters(), load();
    };
    $("#tlap").onchange = (e) => (TLA.plat = e.target.value, load());
    // Two handles over one track; an end of the track leaves that side open.
    const lo = $("#tlamin"), hi = $("#tlamax"), show = () => $("#tlarv").textContent = tlRatingText(+lo.value, +hi.value);
    show();
    [lo, hi].forEach((el) => {
      el.oninput = () => (el === lo ? +lo.value > +hi.value && (lo.value = hi.value) : +hi.value < +lo.value && (hi.value = lo.value), show());
      el.onchange = () => (TLA.min = +lo.value > 0 ? lo.value : "", TLA.max = +hi.value < TL_RMAX ? hi.value : "", load());
    });
    $("#tlar") && ($("#tlar").onchange = (e) => (TLA.race = e.target.value, load()));
  };
  let seq = 0;
  const load = async () => {
    const mine = ++seq, box = $("#tlab"), q = new URLSearchParams({ kind: TLA.kind, version: TLA.ver });
    TLA.plat && q.set("platform", TLA.plat), TLA.min && q.set("min", TLA.min), TLA.max && q.set("max", TLA.max);
    box.innerHTML = loadingBox();
    let d, cat;
    try {
      d = await TLAPI("average?" + q);
      d.items = d.items.filter((x) => TLA.kind === "race" || !TLA.race || tlRaceOf(x.c) === TLA.race);
      cat = tlCatalog(TLA.kind, TLA.ver);
      await (TLA.kind === "race" ? cat.load("race") : cat.loadAll(d.items.map((x) => tlRaceOf(x.c)).filter(Boolean)));
    } catch {
      mine === seq && here() && (box.innerHTML = errorBox());
      return;
    }
    if (mine !== seq || !here()) return;
    if (!d.items.length) return void (box.innerHTML = `<div class="panel empty">${t("tl.avgNone")}</div>`);
    // A score of 1 is everyone's top row; the six default rows split the scale evenly.
    const rows = tlDefaultRows(), last = rows.length - 1;
    d.items.forEach((x) => rows[Math.min(last, Math.round((1 - x.score) * last))].items.push(x.c));
    box.innerHTML = `<div class="tlavgh"><p class="muted small tlavgn">${t("tl.avgStats", { lists: d.lists, authors: d.authors })}</p>
        <button type="button" class="btn ghost2 small" id="tlabase">${t("tl.useBase")}</button></div>
      ${tlBoard(rows, cat)}
      <div class="panel tlavgt"><table><thead><tr><th>#</th><th>${t("tl.item")}</th><th>${t("tl.score")}</th><th>${t("tl.avgTier")}</th><th>${t("tl.votes")}</th><th>${t("tl.lists")}</th></tr></thead><tbody>
      ${d.items.map((x, i) => {
        const it = cat.find(x.c);
        return `<tr><td class="muted">${i + 1}</td><td><span class="tlavgi">${tlPic(it, TL_MINI, !1)}<span>${esc(tlTitle(it))}</span></span></td>
          <td><span class="tlbarv"><span style="width:${Math.round(x.score * 100)}%"></span></span> ${Math.round(x.score * 100)}%</td><td>${esc(rows[Math.min(last, Math.round((1 - x.score) * last))].name)}</td><td>${x.n}</td><td>${x.lists ?? x.n}</td></tr>`;
      }).join("")}</tbody></table></div>
      <p class="muted small">${t("tl.avgHint")}</p>`;
    $("#tlabase").onclick = () => tlUseBase(TLA.kind, TLA.ver, rows);
  };
  filters(), await load();
}
