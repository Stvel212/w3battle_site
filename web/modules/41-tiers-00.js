// Tier lists: players lay out, for a map version, the races or one race's bonuses,
// tower upgrades or bonus doubles in rows like TierMaker (a colored name on the left,
// icons to the right, the unranked pool below) and share them.
// /tiers, /tiers/by/<tag>, /tiers/<id>, /tiers/<id>/edit, /tiers/new, /tiers/avg.
const TL = { kind: "", ver: "" }, TL_ICO = 50, TL_MINI = 24, TL_KINDS = ["race", "bonus", "combo", "tower"];
const TL_COLORS = ["#ff7f7f", "#ffbf7f", "#ffdf7f", "#ffff7f", "#bfff7f", "#7fff7f", "#7fffff", "#7fbfff", "#7f7fff", "#ff7fff", "#bf7fbf", "#cfcfcf"];
// Display-only palette: preserve saved author colors and the classic presentation.
const TL_VIVID = ['#ff4269','#ff8a3d','#ffc93d','#c8e63c','#6fdb4b','#24d6a0','#27d5df','#4cafff','#9274ff','#ed66d5','#c778c9','#bac8d9'];
function tlColorStyle(value){
 const safe=/^#[0-9a-f]{6}$/i.test(value)?value:'#cfcfcf',i=TL_COLORS.indexOf(safe.toLowerCase());
 const color=window.W3_NEW_DESIGN&&i>=0?TL_VIVID[i]:safe;
 if(!window.W3_NEW_DESIGN)return `background:${color}`;
 const rgb=color.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
 const luminance=.2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];
 return `background:${color};--tier-color:${color};color:${luminance>.179?'#10131b':'#ffffff'}`;
}
const tlDefaultRows = () => ["S+", "S", "A", "B", "C", "D"].map((name, i) => ({ name, color: TL_COLORS[i], items: [] }));
const tlSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h5v5H3zM10 6.5h11M3 10h5v5H3zM10 12.5h8M3 16h5v5H3zM10 18.5h5"/></svg>';
const TLERR = (e) => t("tl.err." + e) !== "tl.err." + e ? t("tl.err." + e) : t("tl.err.other");
async function TLAPI(pathq, body) {
  const r = await fetch("/tierlists/" + pathq, body ? { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body) } : { headers: { Accept: "application/json" }, cache: "no-store" });
  let j = null;
  try {
    j = await r.json();
  } catch {
  }
  if (!r.ok || !j) {
    const err = new Error(j && j.error || "other");
    throw err.status = r.status, err.data = j, err;
  }
  return j;
}
// Map versions, newest first; the newest is the knowledge base's own ("").
async function tlVersions() {
  const v = await kbFetch("versions").catch(() => ({}));
  return TL.cur = v.current || "", [v.current, ...v.history || []].filter(Boolean);
}
const tlKbVer = (v) => !v || v === TL.cur ? "" : v;
// What a list ranks, in the order the game shows it: { c, name, race, ico(size) }.
// A race's bonuses and tower upgrades are "race:code", so one list can mix races;
// a doubles list draws from the bonuses and joins two of one race ("race:a+b").
async function tlPool(kind, race, ver) {
  await tlVersions();
  const kv = tlKbVer(ver);
  if (kind === "race") {
    const idx = await kbFetch("index", kv).catch(() => null);
    return labRaceCodes().filter((c) => !idx || idx.races[c]).map((c) => ({ c, name: codeName(c), ico: (s) => icon(c, s) }));
  }
  const pack = await kbRace(race, kv);
  return ((kind === "tower" ? pack.data.towerUpgrades : pack.data.bonuses) || []).map((x) => ({ c: race + ":" + x.id, race, name: kbName(x), ico: (s) => kbIcon(pack, x.id, s, kbName(x)) }));
}
// An item the current data no longer has keeps its code and a blank icon.
const tlLost = (c) => ({ c, lost: !0, race: c.split(":")[1] ? c.split(":")[0] : "", name: c, ico: (s) => `<span class="kbi blank" style="width:${s}px;height:${s}px" role="img" aria-label="${esc(c)}" title="${esc(c)}">${esc(c.split(":").pop().slice(0, 2))}</span>` });
const tlRaceOf = (c) => c.includes(":") ? c.split(":")[0] : "";
// The items of one kind and version, race by race as they are needed.
function tlCatalog(kind, ver) {
  const pools = {}, cat = { kind, ver, pools,
    load: (race) => pools[race] ? Promise.resolve(pools[race]) : tlPool(kind === "combo" ? "bonus" : kind, race, ver).then((p) => pools[race] = p),
    loadAll: (races) => Promise.all([...new Set(races)].map((r) => cat.load(r).catch(() => pools[r] = []))),
    find(c) {
      if (kind === "race") return (pools.race || []).find((x) => x.c === c) || tlLost(c);
      const race = tlRaceOf(c), code = c.slice(race.length + 1);
      if (!code.includes("+")) return (pools[race] || []).find((x) => x.c === c) || tlLost(c);
      const [x, y] = code.split("+").map((k) => cat.find(race + ":" + k));
      return { c, race, lost: x.lost || y.lost, name: x.name + " + " + y.name, ico: (s) => `<span class="tlcombo">${x.ico(s)}${y.ico(s)}</span>` };
    } };
  return cat;
}
// Lists saved before races could mix name the race once, on the list.
function tlNorm(l) {
  l = { note: "", notes: {}, ...l };
  if (l.kind === "race" || !l.race) return l;
  const full = (c) => c.includes(":") ? c : l.race + ":" + c;
  return { ...l, tiers: l.tiers.map((r) => ({ ...r, items: r.items.map(full) })), notes: Object.fromEntries(Object.entries(l.notes).map(([c, n]) => [full(c), n])) };
}
// The races of a list's items (a list's tiers, or the editor's rows).
const tlRaces = (l) => [...new Set((l.tiers || l.rows).flatMap((r) => r.items.map(tlRaceOf)).filter(Boolean))];
// The race a list is saved under: its one race, or "" for the races list or several races.
const tlListRace = (l) => l.kind === "race" || tlRaces(l).length !== 1 ? "" : tlRaces(l)[0];
async function tlListCatalog(l) {
  const cat = tlCatalog(l.kind, l.version);
  await (l.kind === "race" ? cat.load("race").catch(() => cat.pools.race = []) : cat.loadAll(tlRaces(l)));
  return cat;
}
const tlKindName = (k) => t({ race: "tl.races", bonus: "tl.bonuses", combo: "tl.combos", tower: "tl.towers" }[k] || "tl.races");
// A list of one race's items names the race; a mixed one shows its races' icons.
const tlSubject = (l) => (l.kind === "race" || !l.race ? tlKindName(l.kind) : `${tlKindName(l.kind)} · ${esc(codeName(l.race))}`) + (l.version ? ` · <span class="tlver">${esc(l.version)}</span>` : "");
const tlSubjectIco = (l) => l.kind === "race" ? "" : tlRaces(l).slice(0, 8).filter((r) => G.races[r]).map((r) => icon(r, TL_MINI)).join("");
// A label's text stays dark: every row color is light.
const tlLabel = (r) => `<div class="tllabel" style="${tlColorStyle(r.color)}"><span>${esc(r.name)}</span></div>`;
// An item's picture; in a list of several races a small race icon marks its corner.
const tlPic = (x, size, badge) => badge && x.race && G.races[x.race] ? `<span class="tlpic">${x.ico(size)}<span class="tlrb">${icon(x.race, 20)}</span></span>` : x.ico(size);
const tlTitle = (x) => x.race && G.races[x.race] ? `${x.name} (${codeName(x.race)})` : x.name;
function tlBoard(rows, cat, size = TL_ICO, notes = {}) {
  const badge = size >= TL_ICO && new Set(rows.flatMap((r) => r.items.map(tlRaceOf)).filter(Boolean)).size > 1;
  return `<div class="tlboard${size < TL_ICO ? " mini" : ""}">${rows.map((r) => `<div class="tlrow">${tlLabel(r)}<div class="tldrop">${r.items.map((c) => {
    const x = cat.find(c), n = notes[c];
    return `<span class="tlitem${n ? " noted" : ""}" title="${esc(tlTitle(x) + (n ? "\n" + n : ""))}">${tlPic(x, size, badge)}</span>`;
  }).join("")}</div></div>`).join("")}</div>`;
}
// The author's words under a board: the description, then each item's note in the
// order of the rows (the notes also show on hover over the icons).
function tlNotes(l, cat) {
  const noted = l.tiers.flatMap((r) => r.items.filter((c) => l.notes[c]).map((c) => [c, r]));
  if (!l.note && !noted.length) return "";
  return `<section class="panel tlnotes">${l.note ? `<div class="md tldesc">${mdHtml(l.note)}</div>` : ""}
    ${noted.length ? `<ul class="tlnl">${noted.map(([c, r]) => {
      const x = cat.find(c);
      return `<li><span class="tlnl-i" style="--c:${esc(r.color)}">${x.ico(32)}<b>${esc(r.name)}</b></span><span><b>${esc(tlTitle(x))}</b> — ${esc(l.notes[c])}</span></li>`;
    }).join("")}</ul>` : ""}</section>`;
}
// A double's border shifts along its row: the first pair takes the row's color, each next
// one moves toward the color of the row below (the last row's own color for the bottom row).
let tlTintQueued = !1;
const tlTint = () => {
  tlTintQueued = !1;
  document.querySelectorAll(".tlboard").forEach((board) => {
    const rows = [...board.querySelectorAll(".tlrow")], color = (r) => r && r.querySelector(".tllabel") ? getComputedStyle(r.querySelector(".tllabel")).backgroundColor : "";
    rows.forEach((r, i) => {
      const own = color(r), next = color(rows[i + 1]) || own, combos = [...r.querySelectorAll(".tlcombo")];
      combos.forEach((c, k) => c.style.borderColor = own ? `color-mix(in srgb, ${own}, ${next} ${combos.length > 1 ? Math.round(k / (combos.length - 1) * 100) : 0}%)` : "");
    });
  });
};
// Not in every runtime the modules load in (the tests have no DOM observer).
typeof MutationObserver === "function" && new MutationObserver(() => tlTintQueued || (tlTintQueued = !0, requestAnimationFrame(tlTint))).observe(document.documentElement, { childList: !0, subtree: !0 });
const tlWho = (bt) => `<a class="fwho" href="${href("player", bt)}">${playerLabel(bt)}</a>`;
// The list page shows players: one card each, with what they ranked and a preview,
// under the name the player gave it, else "<name>'s tier list"; the nickname is below it.
const tlCardName = (name, by) => name ? esc(name) : t("tl.of", { name: esc(by.split("#")[0]) });
function tlAuthorCard(a, cat) {
  const l = a.preview, rows = l.tiers.filter((r) => r.items.length).slice(0, 5), mini = rows.map((r) => ({ ...r, items: r.items.slice(0, 10) }));
  const kinds = TL_KINDS.filter((k) => a.counts[k]).map((k) => `<span class="tlchip">${tlKindName(k)}${a.counts[k] > 1 ? ` <b>×${a.counts[k]}</b>` : ""}</span>`).join("");
  const page = "/tiers/by/" + encodeURIComponent(a.by);
  return `<article class="panel tlcard"><a class="tlcard-a" href="${page}"><h2>${tlCardName(a.name, a.by)}</h2></a>
    <p class="muted small tlmeta">${tlWho(a.by)} · ${timeAgo(new Date(a.updated).toISOString())}</p>
    <p class="tlchips">${kinds}</p>
    <a class="tlcard-b" href="${page}" tabindex="-1" aria-hidden="true"><span class="muted small tlprevt">${tlSubjectIco(l)}${tlSubject(l)}</span>${tlBoard(mini, cat, TL_MINI)}</a>${tlLikes(l)}</article>`;
}
async function tlList() {
  app.innerHTML = `<div class="wrap"><main class="page tlpage">
    <header class="panel thead"><span class="thead-i tlhico">${tlSvg}</span><div><h1>${t("tl.title")}</h1><p>${t("tl.sub")}</p></div>
      <div class="tlacts"><a class="btn ghost2" href="/tiers/avg">${t("tl.avg")}</a><a class="btn primary tlnew" href="${me() ? "/tiers/by/" + encodeURIComponent(me()) : "/tiers/new"}">${me() ? t("tl.myCard") : "＋ " + t("tl.create")}</a></div></header>
    <div class="tfilter" role="tablist">${["", ...TL_KINDS].map((v) => `<button type="button" role="tab" data-tlk="${v}" aria-selected="${TL.kind === v}">${v ? tlKindName(v) : t("tl.f.all")}</button>`).join("")}
      <select id="tlverf" aria-label="${esc(t("tl.version"))}"><option value="">${t("tl.allVersions")}</option></select></div>
    <div id="tlpins"></div><div id="tllist">${loadingBox()}</div><div class="tlmore" id="tlmore"></div></main></div>`;
  const at = curPath(), here = () => route.current === "tiers" && curPath() === at;
  let page = 1, n = 0;
  const load = async () => {
    const q = new URLSearchParams({ page: String(page) });
    TL.kind && q.set("kind", TL.kind), TL.ver && q.set("version", TL.ver);
    page === 1 && tlPinned($("#tlpins"), new URLSearchParams([...q].filter(([k]) => k !== "page"))).catch(() => {});
    const d = await TLAPI("authors?" + q), ls = d.authors.map((a) => tlNorm(a.preview)), cats = await Promise.all(ls.map(tlListCatalog));
    if (!here()) return;
    n += d.authors.length;
    const box = $("#tllist"), html = d.authors.map((a, i) => tlAuthorCard({ ...a, preview: ls[i] }, cats[i])).join("");
    page === 1 ? box.innerHTML = n ? `<div class="tlcards">${html}</div>` : `<div class="panel empty">${t("tl.none")}</div>` : box.querySelector(".tlcards").insertAdjacentHTML("beforeend", html);
    $("#tlmore").innerHTML = d.more ? `<button type="button" class="btn ghost2" id="tlmorebtn">${t("tl.more")}</button>` : "";
    d.more && ($("#tlmorebtn").onclick = (e) => {
      e.target.disabled = !0, page++, load().catch(() => e.target.disabled = !1);
    });
  };
  const reload = () => {
    page = 1, n = 0, $("#tllist").innerHTML = loadingBox(), load().catch(() => here() && ($("#tllist").innerHTML = errorBox()));
  };
  app.querySelectorAll("[data-tlk]").forEach((b) => b.onclick = () => {
    TL.kind = b.dataset.tlk, app.querySelectorAll("[data-tlk]").forEach((x) => x.setAttribute("aria-selected", x === b)), reload();
  });
  tlVersions().then((vs) => {
    const sel = here() && $("#tlverf");
    if (!sel) return;
    sel.insertAdjacentHTML("beforeend", vs.map((v) => `<option value="${esc(v)}"${v === TL.ver ? " selected" : ""}>${esc(v)}</option>`).join(""));
    sel.onchange = () => (TL.ver = sel.value, reload());
  });
  await load().catch(() => here() && ($("#tllist").innerHTML = errorBox()));
}
pages.tiers = async function(a, b, c) {
  if (!a) return tlList();
  if (a === "by" && b) return tlPerson(b);
  if (a === "new") return tlEditor(null, b, c);
  if (a === "avg") return tlAverage();
  if (/^\d+$/.test(a)) return b === "edit" ? tlEditor(+a) : tlView(+a);
  return tlList();
};
