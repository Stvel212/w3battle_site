// Race builds: for a race and map version, the bonuses a player takes and, stage by
// stage ("by 20 minutes", "by 30", late game), the tower upgrades, auras and base
// upgrades to have by then and at what level. /builds, /builds/<id>, /builds/<id>/edit, /builds/new.
const BD = { race: "", ver: null, base: null, sort: "" }, BD_ICO = 40, BD_STAGES = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 0];
const bdSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/><circle cx="4" cy="7" r="2"/><circle cx="16" cy="10" r="2"/></svg>';
const BDERR = (e) => t("bd.err." + e) !== "bd.err." + e ? t("bd.err." + e) : t("tl.err.other");
async function BDAPI(pathq, body) {
  const r = await fetch("/racebuilds/" + pathq, body ? { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body) } : { headers: { Accept: "application/json" }, cache: "no-store" });
  let j = null;
  try {
    j = await r.json();
  } catch {
  }
  if (!r.ok || !j) {
    const err = new Error(j && j.error || "other");
    throw err.status = r.status, err;
  }
  return j;
}
const bdStageName = (m) => m ? t("bd.until", { n: m }) : t("bd.late");
// What a race's build is made of: its bonuses, and the items a stage can hold with
// their top level: tower upgrades, auras, the race's magic and base upgrades.
async function bdCatalog(race, ver) {
  await tlVersions();
  const pack = await kbRace(race, tlKbVer(ver)), d = pack.data, items = new Map();
  const tip = (x) => (kbName(x) + "\n" + w3Plain(x.description || "")).trim().slice(0, 400);
  // The race's magic comes as one entry a level, all with one code: one item whose
  // top level is how many there are, named without its "(Lv1)".
  const magicLevels = (id) => (d.magic || []).filter((m) => m.id === id).length;
  const add = (x, group) => x && x.id && !items.has(x.id) && items.set(x.id, { c: x.id, group, name: group === "magic" ? kbName(x).replace(/s*(Lvs*d+)/i, "") : kbName(x), tip: tip(x),
    max: group === "aura" ? 1 : group === "magic" ? Math.max(1, magicLevels(x.id)) : Math.max(1, (x.cost || []).length || x.iconsCount || 1), ico: (s) => kbIcon(pack, x.id, s, kbName(x)) });
  (d.towerUpgrades || []).forEach((x) => add(x, "tower")), (d.auras || []).forEach((x) => add(x, "aura")), (d.magic || []).forEach((x) => add(x, "magic")), Object.values(d.baseUpgrades || {}).forEach((x) => add(x, "base"));
  const bonuses = (d.bonuses || []).map((x) => ({ c: x.id, name: kbName(x), tip: tip(x), ico: (s) => kbIcon(pack, x.id, s, kbName(x)) }));
  const lost = (c) => ({ c, lost: !0, name: c, tip: c, max: 20, ico: (s) => `<span class="kbi blank" style="width:${s}px;height:${s}px" role="img" aria-label="${esc(c)}">${esc(c.slice(0, 2))}</span>` });
  return { pack, items, bonuses, item: (c) => items.get(c) || lost(c), bonus: (c) => bonuses.find((x) => x.c === c) || lost(c) };
}
const bdBonusIcons = (b, cat, size) => b.bonuses.map((c) => {
  const x = cat.bonus(c);
  return `<span class="bdbon" title="${esc(x.tip)}">${x.ico(size)}</span>`;
}).join("");
// A variant's label: the bonuses it is for.
const bdWhen = (v, cat) => v.bonuses.length ? v.bonuses.map((c) => {
  const x = cat.bonus(c);
  return `<span class="bdwhen" title="${esc(x.tip)}">${x.ico(22)}<span>${esc(x.name)}</span></span>`;
}).join('<span class="bdplus">+</span>') : `<span class="muted">${esc(t("bd.vPick"))}</span>`;
// How a variant's stage differs from the base stage of the same time: the items it
// adds, those at another level (with the base one), and base items it leaves out.
// With no base, nothing is marked.
function bdDiff(s, base) {
  const b = base && base.find((x) => x.until === s.until), was = new Map(b ? b.items.map((i) => [i.c, i.lv]) : []);
  const mark = (i) => !base ? "" : !was.has(i.c) ? "new" : was.get(i.c) !== i.lv ? "chg" : "";
  return {
    cls: (i) => mark(i) ? " " + mark(i) : "",
    note: (i) => mark(i) === "new" ? ` <span class="bdtag new">${t("bd.vNew")}</span>` : mark(i) === "chg" ? ` <span class="bdtag chg">${t("bd.vWas", { lv: was.get(i.c) })}</span>` : "",
    gone: (cat, size) => {
      const xs = b ? b.items.filter((i) => !s.items.some((x) => x.c === i.c)) : [];
      return xs.length ? `<p class="bdgone muted small">${t("bd.vGone")} ${xs.map((i) => `<span title="${esc(cat.item(i.c).name)}">${cat.item(i.c).ico(size)}</span>`).join("")}</p>` : "";
    },
  };
}
// A stage as read: its time, the items at their level, and the note; in a variant,
// what it changes from the base.
function bdStage(s, cat, base) {
  const df = bdDiff(s, base);
  return `<section class="panel bdstage"><h3 class="bdstage-h"><span class="bdclock" aria-hidden="true">◷</span>${esc(bdStageName(s.until))}</h3>
    ${s.items.length ? `<div class="bditems">${s.items.map((i) => {
      const x = cat.item(i.c);
      return `<span class="bditem${df.cls(i)}" title="${esc(x.tip)}">${x.ico(BD_ICO)}<span class="bdlv">${x.max > 1 ? `${i.lv}/${x.max}` : "✓"}</span><span class="bdname">${esc(x.name)}${df.note(i)}</span></span>`;
    }).join("")}</div>` : ""}
    ${df.gone(cat, 28)}
    ${s.note ? `<div class="bdnote md">${mdHtml(s.note)}</div>` : ""}</section>`;
}
// The guide's opening words, without its markdown, for a card.
const bdExcerpt = (s) => {
  const plain = s.replace(/```[\s\S]*?(```|$)/g, " ").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[#>*_~`|-]+/g, " ").replace(/\s+/g, " ").trim();
  return plain.length > 180 ? plain.slice(0, 177).trimEnd() + "…" : plain;
};
function bdCard(b, cat) {
  return `<a class="panel bdcard" href="/builds/${b.id}" data-bid="${b.id}"><div class="bdcard-t">${icon(b.race, 32)}<div><h2>${esc(b.title)}</h2>
      <p class="muted small">${esc(codeName(b.race))}${b.version ? ` · <span class="tlver">${esc(b.version)}</span>` : ""} · ${playerLabel(b.by)} · ${timeAgo(new Date(b.updated).toISOString())}</p></div></div>
    ${b.bonuses.length ? `<div class="bdbons">${bdBonusIcons(b, cat, 30)}</div>` : ""}
    <p class="muted small bdstages-s">${b.stages.filter((s) => s.items.length || s.note).map((s) => esc(bdStageName(s.until))).join(" → ")}</p>
    ${b.variants.length ? `<p class="muted small bdstages-s">${t("bd.vCount", { n: b.variants.length })}</p>` : ""}
    ${b.note ? `<p class="small bdexc">${esc(bdExcerpt(b.note))}</p>` : ""}
    ${b.matchups.length ? `<p class="muted small bdmuline">${t("bd.muVs")} ${b.matchups.map((m) => icon(m.race, 20)).join("")}</p>` : ""}
    ${b.useful ? `<span class="bduse${b.liked ? " on" : ""}" title="${esc(t("bd.useful.n", { n: b.useful }))}">👍 ${fmtInt(b.useful)}</span>` : ""}${bdCardLine(b)}</a>`;
}
async function bdList() {
  app.innerHTML = `<div class="wrap"><main class="page tlpage">
    <header class="panel thead"><span class="thead-i tlhico">${bdSvg}</span><div><h1>${t("bd.title")} <b class="nbeta">${t("common.beta")}</b></h1><p>${t("bd.sub")}</p></div>
      <div class="tlacts"><a class="btn primary" href="/builds/new">＋ ${t("bd.create")}</a></div></header>
    <div class="tfilter"><select id="bdrf" aria-label="${esc(t("bd.race"))}"><option value="">${t("bd.allRaces")}</option></select>
      <select id="bdvf" aria-label="${esc(t("tl.version"))}"><option value="">${t("tl.allVersions")}</option></select>
      <select id="bdsf" aria-label="${esc(t("bd.sort.label"))}">${["", "top"].map((k) => `<option value="${k}"${k === BD.sort ? " selected" : ""}>${t("bd.sort." + (k || "new"))}</option>`).join("")}</select></div>
    <div id="bdlist">${loadingBox()}</div><div class="tlmore" id="bdmore"></div></main></div>`;
  const here = pageHere();
  let page = 1;
  const load = async () => {
    const q = new URLSearchParams({ page: String(page) });
    BD.race && q.set("race", BD.race), BD.ver && q.set("version", BD.ver), BD.sort && q.set("sort", BD.sort);
    const d = await BDAPI("list?" + q), cats = await Promise.all(d.builds.map((b) => bdCatalog(b.race, b.version).catch(() => bdCatalog(b.race, ""))));
    if (!here()) return;
    const html = d.builds.map((b, i) => bdCard(b, cats[i])).join(""), box = $("#bdlist");
    // The numbers of a card whose games are in the archive come after it is drawn: into the line kept for them.
    setTimeout(() => d.builds.forEach((b) => { const el = box.querySelector(`[data-bid="${b.id}"]`); el && bdCardStats(el, b); }));
    page === 1 ? box.innerHTML = html ? `<div class="bdcards">${html}</div>` : `<div class="panel empty">${t("bd.none")}</div>` : box.querySelector(".bdcards").insertAdjacentHTML("beforeend", html);
    $("#bdmore").innerHTML = d.more ? `<button type="button" class="btn ghost2" id="bdmorebtn">${t("tl.more")}</button>` : "";
    d.more && ($("#bdmorebtn").onclick = (e) => (e.target.disabled = !0, page++, load().catch(() => e.target.disabled = !1)));
  };
  const reload = () => (page = 1, $("#bdlist").innerHTML = loadingBox(), load().catch(() => here() && ($("#bdlist").innerHTML = errorBox())));
  const rf = $("#bdrf");
  rf.insertAdjacentHTML("beforeend", labRaceCodes().map((c) => `<option value="${c}"${c === BD.race ? " selected" : ""}>${esc(codeName(c))}</option>`).join(""));
  rf.onchange = () => (BD.race = rf.value, reload());
  $("#bdsf").onchange = (e) => (BD.sort = e.target.value, reload());
  tlVersions().then((vs) => {
    const sel = here() && $("#bdvf");
    if (!sel) return;
    sel.insertAdjacentHTML("beforeend", vs.map((v) => `<option value="${esc(v)}"${v === BD.ver ? " selected" : ""}>${esc(v)}</option>`).join(""));
    sel.onchange = () => (BD.ver = sel.value, reload());
  });
  await load().catch(() => here() && ($("#bdlist").innerHTML = errorBox()));
}
async function bdView(id) {
  app.innerHTML = `<div class="wrap"><main class="page tlpage"><a href="/builds" class="back">${t("bd.back")}</a><div id="bdv">${loadingBox()}</div></main></div>`;
  const at = curPath(), here = () => route.current === "builds" && curPath() === at;
  let b, cat, stats, flags;
  try {
    b = (await BDAPI("get?id=" + id)).build, stats = bdStatsNow(b), flags = bdFlags(stats), cat = await bdCatalog(b.race, b.version).catch(() => bdCatalog(b.race, ""));
  } catch (e) {
    here() && ($("#bdv").innerHTML = e.status === 404 ? `<div class="panel empty">${t("bd.notFound")}</div>` : errorBox());
    return;
  }
  if (!here()) return;
  document.title = `${b.title} — W3Battle`;
  $("#bdv").innerHTML = `<section class="panel tlhead"><div class="tlhead-t"><h1>${esc(b.title)}</h1>
      <p class="muted small tlmeta">${icon(b.race, 24)}<span>${esc(codeName(b.race))}</span>${b.version ? ` · <span class="tlver">${esc(b.version)}</span>` : ""} · ${tlWho(b.by)} · ${fdateFull(b.updated)}</p></div>
      <div class="tlacts">${b.mine ? `<a class="btn primary" href="/builds/${b.id}/edit">${t("tl.edit")}</a>` : `<button type="button" class="btn ghost2" id="bdbase">${t("tl.useBase")}</button>`}
        ${bdUseBtn(b)}
        <button type="button" class="btn ghost2" id="bdcopy">${t("tl.copy")}</button>
        ${b.canDelete ? `<button type="button" class="btn ghost2 tldel" id="bddel">${t("tl.delete")}</button>` : ""}</div>
      <span class="mgerr" role="alert" id="bderr"></span></section>
    ${b.bonuses.length ? `<section class="panel bdbonsec"><h2>${t("bd.bonuses")}</h2><ol class="bdbonl">${b.bonuses.map((c) => {
      const x = cat.bonus(c);
      return `<li title="${esc(x.tip)}">${x.ico(BD_ICO)}<span>${esc(x.name)}</span></li>`;
    }).join("")}</ol></section>` : ""}
    ${buildBonuses(b).length ? `<section class="panel bdsec bdstats" id="bdstats">${bdStatsHtml(b, cat, stats, flags.over)}</section>` : ""}
    ${b.note ? `<section class="panel bdnotep"><h2>${t("bd.guide")}</h2><div class="md bdguide">${mdHtml(b.note)}</div></section>` : ""}
    ${b.variants.length ? `<section class="panel bdsec bdvars"><div class="bdtabs" id="bdtabs" role="tablist"></div><div class="bdvnotev" id="bdvn"></div></section>` : ""}
    <div class="bdline" id="bdline"></div>
    ${b.matchups.length ? `<section class="panel bdsec"><h2>${t("bd.matchups")}</h2><div class="bdmus">${b.matchups.map((m) => `<article class="bdmu"><h3>${icon(m.race, 28)}<span>${t("bd.muAgainst", { race: codeName(m.race) })}</span></h3><div class="md">${mdHtml(m.note)}</div></article>`).join("")}</div></section>` : ""}`;
  // The base build, or a variant with what it changes.
  const show = (i) => {
    const v = b.variants[i], st = v ? v.stages : b.stages;
    $("#bdline").innerHTML = st.filter((s) => s.items.length || s.note).map((s) => bdStage(s, cat, v && b.stages)).join("");
    if (!b.variants.length) return;
    $("#bdtabs").innerHTML = [-1, ...b.variants.keys()].map((k) => `<button type="button" class="bdtab" role="tab" data-tab="${k}" aria-selected="${k === i}">${k < 0 ? esc(t("bd.vBase")) : bdWhen(b.variants[k], cat)}</button>`).join("");
    $("#bdtabs").querySelectorAll("[data-tab]").forEach((x) => x.onclick = () => show(+x.dataset.tab));
    $("#bdvn").innerHTML = v && v.note ? `<div class="md">${mdHtml(v.note)}</div><span class="muted small">${t("bd.vShowHint")}</span>` : `<span class="muted small">${esc(t(v ? "bd.vShowHint" : "bd.vBaseShow"))}</span>`;
  };
  show(-1), bdStatsMount(b, cat, stats, flags), bdUseWire(b);
  $("#bdcopy").onclick = async (e) => {
    try {
      await navigator.clipboard.writeText(location.origin + "/builds/" + b.id), e.target.textContent = t("tl.copied");
    } catch {
      $("#bderr").textContent = location.origin + "/builds/" + b.id;
    }
  };
  $("#bdbase") && ($("#bdbase").onclick = () => (BD.base = b, nav("/builds/new")));
  $("#bddel") && ($("#bddel").onclick = async () => {
    if (!confirm(t(b.mine ? "bd.delConfirm" : "tl.delConfirmStaff", { name: b.by }))) return;
    try {
      await BDAPI("delete", { id: b.id }), nav("/builds");
    } catch (e) {
      $("#bderr").textContent = BDERR(e.message);
    }
  });
}
pages.builds = async function(a, b) {
  if (a === "new") return bdEditor(null);
  if (/^\d+$/.test(a || "")) return b === "edit" ? bdEditor(+a) : bdView(+a);
  return bdList();
};
