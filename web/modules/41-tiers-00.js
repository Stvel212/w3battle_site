// Tier lists: players lay out the races, or one race's bonuses, in rows like
// TierMaker (a colored name on the left, icons to the right, the unranked pool
// below) and share them. /tiers, /tiers/by/<tag>, /tiers/<id>, /tiers/<id>/edit, /tiers/new.
const TL = { kind: "", more: !1 }, TL_ICO = 50, TL_MINI = 24;
const TL_COLORS = ["#ff7f7f", "#ffbf7f", "#ffdf7f", "#ffff7f", "#bfff7f", "#7fff7f", "#7fffff", "#7fbfff", "#7f7fff", "#ff7fff", "#bf7fbf", "#cfcfcf"];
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
    throw err.status = r.status, err;
  }
  return j;
}
// What a list ranks, in the order the game shows it: { c, name, ico(size) }.
async function tlPool(kind, race) {
  if (kind === "race") return labRaceCodes().map((c) => ({ c, name: codeName(c), ico: (s) => icon(c, s) }));
  const pack = await kbRace(race);
  return (pack.data.bonuses || []).map((x) => ({ c: x.id, name: kbName(x), ico: (s) => kbIcon(pack, x.id, s, kbName(x)) }));
}
// An item the current data no longer has keeps its code and a blank icon.
const tlLost = (c) => ({ c, name: c, ico: (s) => `<span class="kbi blank" style="width:${s}px;height:${s}px" role="img" aria-label="${esc(c)}" title="${esc(c)}">${esc(c.slice(0, 2))}</span>` });
const tlFind = (pool, c) => pool.find((x) => x.c === c) || tlLost(c);
const tlSubject = (l) => l.kind === "race" ? t("tl.races") : `${t("tl.bonuses")} · ${esc(codeName(l.race))}`;
const tlSubjectIco = (l) => l.kind === "bonus" && G.races[l.race] ? icon(l.race, TL_MINI) : "";
// A label's text stays dark: every row color is light.
const tlLabel = (r) => `<div class="tllabel" style="background:${/^#[0-9a-f]{6}$/.test(r.color) ? r.color : "#cfcfcf"}"><span>${esc(r.name)}</span></div>`;
function tlBoard(rows, pool, size = TL_ICO) {
  return `<div class="tlboard${size < TL_ICO ? " mini" : ""}">${rows.map((r) => `<div class="tlrow">${tlLabel(r)}<div class="tldrop">${r.items.map((c) => {
    const x = tlFind(pool, c);
    return `<span class="tlitem" title="${esc(x.name)}">${x.ico(size)}</span>`;
  }).join("")}</div></div>`).join("")}</div>`;
}
const tlWho = (bt) => `<a class="fwho" href="${href("player", bt)}">${playerLabel(bt)}</a>`;
// Every card needs its race's bonuses before it can draw them.
async function tlPools(lists) {
  const keys = [...new Set(lists.map((l) => l.kind === "race" ? "race" : l.race))], out = {};
  await Promise.all(keys.map((k) => tlPool(k === "race" ? "race" : "bonus", k).then((p) => out[k] = p, () => out[k] = [])));
  return out;
}
function tlCard(l, pools) {
  const pool = pools[l.kind === "race" ? "race" : l.race] || [], rows = l.tiers.filter((r) => r.items.length).slice(0, 5);
  const mini = rows.map((r) => ({ ...r, items: r.items.slice(0, 10) }));
  return `<article class="panel tlcard"><a class="tlcard-a" href="/tiers/${l.id}"><h2>${esc(l.title)}</h2></a>
    <p class="muted small tlmeta">${tlSubjectIco(l)}<span>${tlSubject(l)}</span> · ${tlWho(l.by)} · ${timeAgo(new Date(l.updated).toISOString())}</p>
    <a class="tlcard-b" href="/tiers/${l.id}" tabindex="-1" aria-hidden="true">${tlBoard(mini, pool, TL_MINI)}</a></article>`;
}
async function tlList(by) {
  const mine = by && me() && sameTag(by, me());
  app.innerHTML = `<div class="wrap"><main class="page tlpage">
    <header class="panel thead"><span class="thead-i tlhico">${tlSvg}</span><div><h1>${by ? t(mine ? "tl.mine" : "tl.by", { name: esc(by.split("#")[0]) }) : t("tl.title")}</h1><p>${t("tl.sub")}</p></div>
      <a class="btn primary tlnew" href="/tiers/new">＋ ${t("tl.create")}</a></header>
    <div class="tfilter" role="tablist">${[["", "all"], ["race", "races"], ["bonus", "bonuses"]].map(([v, k]) => `<button type="button" role="tab" data-tlk="${v}" aria-selected="${TL.kind === v}">${t("tl.f." + k)}</button>`).join("")}
      ${by ? `<a class="tlback" href="/tiers">${t("tl.all")}</a>` : me() ? `<a class="tlback" href="/tiers/by/${encodeURIComponent(me())}">${t("tl.myLists")}</a>` : ""}</div>
    <div id="tllist">${loadingBox()}</div><div class="tlmore" id="tlmore"></div></main></div>`;
  const at = curPath(), here = () => route.current === "tiers" && curPath() === at;
  let page = 1, lists = [];
  const load = async () => {
    const q = new URLSearchParams({ page: String(page) });
    TL.kind && q.set("kind", TL.kind), by && q.set("by", by);
    const d = await TLAPI("list?" + q), pools = await tlPools(d.lists);
    if (!here()) return;
    lists = lists.concat(d.lists);
    const box = $("#tllist"), html = d.lists.map((l) => tlCard(l, pools)).join("");
    page === 1 ? box.innerHTML = lists.length ? `<div class="tlcards">${html}</div>` : `<div class="panel empty">${t(by ? "tl.noneBy" : "tl.none")}</div>` : box.querySelector(".tlcards").insertAdjacentHTML("beforeend", html);
    $("#tlmore").innerHTML = d.more ? `<button type="button" class="btn ghost2" id="tlmorebtn">${t("tl.more")}</button>` : "";
    d.more && ($("#tlmorebtn").onclick = (e) => {
      e.target.disabled = !0, page++, load().catch(() => e.target.disabled = !1);
    });
  };
  app.querySelectorAll("[data-tlk]").forEach((b) => b.onclick = () => {
    TL.kind = b.dataset.tlk, app.querySelectorAll("[data-tlk]").forEach((x) => x.setAttribute("aria-selected", x === b));
    page = 1, lists = [], $("#tllist").innerHTML = loadingBox(), load().catch(() => here() && ($("#tllist").innerHTML = errorBox()));
  });
  await load().catch(() => here() && ($("#tllist").innerHTML = errorBox()));
}
// Admins try tier lists out before everyone gets them (the server checks too).
function tlOpen() {
  return !!(AUTH.user && (ROLE_RANK[AUTH.user.role] || 0) >= 2);
}
pages.tiers = async function(a, b) {
  if (!tlOpen()) return void (app.innerHTML = `<div class="wrap"><main class="page tlpage"><div class="panel empty">${t("tl.soon")}</div></main></div>`);
  if (!a) return tlList();
  if (a === "by" && b) return tlList(b);
  if (a === "new") return tlEditor(null);
  if (/^\d+$/.test(a)) return b === "edit" ? tlEditor(+a) : tlView(+a);
  return tlList();
};
