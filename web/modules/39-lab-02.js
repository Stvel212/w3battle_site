// The general rules laid out like screborn.uk/oz/misc: damage table, bounty,
// late-game triggers, neutral buildings and shrines, from the map version chosen
// by ?v= (the latest has no parameter). /lab/misc
const LAB_SHRINE_MIN = { 1: 0, 2: 20, 3: 40 };
function labMiscBody(pack) {
  const d = pack.data, dmg = d.damage || {};
  LAB.tips = [], LAB.rel = {};
  const cell = (v) => `<td class="n ${v > 100 ? "kbgood" : v < 100 ? "kbbad" : ""}">${v == null ? "—" : v}</td>`;
  const damage = `<section class="labcard"><h2 class="labh">${t("kb.h.damage")}</h2><div class="kbscroll"><table class="kbtbl labtbl">
    <thead><tr><th></th>${KB_DEF.map((k) => `<th class="n">${kbT("def", k)}</th>`).join("")}</tr></thead>
    <tbody>${KB_ATK.filter((a) => dmg[a]).map((a) => `<tr><th>${kbT("atk", a)}</th>${dmg[a].map(cell).join("")}</tr>`).join("")}</tbody></table></div>
    <p class="note">${t("kb.h.damageHint")}</p></section>`;
  // One value for all races: the one most of them have, "~" when some differ. A
  // race lists one bounty per summoned unit: every summon that gives any counts.
  const bounty = Object.values(d.bounty || {}), common = (k) => {
    const vals = k === "summon" ? bounty.flatMap((b) => b[k] || []).filter((v) => v > 0).map(kbNum)
      : bounty.map((b) => b[k]).filter((v) => v != null && !(Array.isArray(v) && !v.length)).map((v) => Array.isArray(v) ? v.map(kbNum).join(" / ") : kbNum(v));
    if (!vals.length) return null;
    const n = {};
    vals.forEach((v) => n[v] = (n[v] || 0) + 1);
    const [top, count] = Object.entries(n).sort((a, b) => b[1] - a[1])[0];
    return (count < vals.length ? "~" : "") + top;
  };
  const rows = ["melee", "range", "mage", "siege", "air", "catapult", "summon", "hero", "su", "tower", "fort", "barracks"].map((k) => [k, common(k)]).filter(([, v]) => v);
  const bountyCard = `<section class="labcard"><h2 class="labh">${t("kb.h.bounty")}</h2><div class="kbscroll"><table class="kbtbl labtbl">
    <thead><tr><th></th><th class="n">${t("lab.allRacesCol")}</th></tr></thead>
    <tbody>${rows.map(([k, v]) => `<tr><th>${t("kb.bounty." + k)}</th><td class="n">${v}</td></tr>`).join("")}</tbody></table></div></section>`;
  const triggers = `<section class="labcard"><h2 class="labh">${t("kb.h.triggers")}</h2><div class="kbscroll"><table class="kbtbl labtbl">
    <thead><tr><th>${t("kb.s.minute")}</th><th class="n">${t("kb.s.bArmor")}</th><th class="n">${t("kb.s.uMs")}</th><th class="n">${t("kb.s.uDmg")}</th></tr></thead>
    <tbody>${KB_TRIGGERS.map((r) => `<tr><th>${r[0]}</th>${r.slice(1).map((v) => `<td class="n">${v || "—"}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
    <p class="note">${t("kb.h.triggersHint")}</p></section>`;
  // Each neutral building with the skills it offers, as icons with their tooltips.
  const neutrals = (d.neutrals || []).map((x) => `<div class="labneutral"><h3>${esc(kbName(x))}</h3><div class="labicons">${
    [labIco(pack, x, kbCard(pack, x)), ...(x.skills || []).filter((s) => s && (s.name || s.description)).map((s) => labIco(pack, s, labTipSkill(pack, s)))].join("")}</div></div>`).join("");
  const tier = { Q: 1, E: 2, W: 3 }, shrines = d.shrines || [];
  const tiers = [1, 2, 3].map((n) => [n, Object.keys(tier).find((k) => tier[k] === n), shrines.filter((s) => tier[kbKey(s)] === n)]);
  const shrineCard = `<section class="labcard"><h2 class="labh">${t("kb.h.shrines")}</h2><div class="labshrines">
    <div><h3 class="lablbl">${t("lab.shrineTimes")}</h3><ul class="labtimes">${tiers.map(([n, k]) => `<li>${t("kb.h.tier", { n })} [${k}]: <b>${String(LAB_SHRINE_MIN[n]).padStart(2, "0")}:00</b></li>`).join("")}</ul></div>
    <div><h3 class="lablbl">${t("lab.shrineSpells")}</h3>${tiers.filter(([, , list]) => list.length).map(([n, k, list]) =>
      `<div class="labtier"><span>${t("kb.h.tier", { n })} [${k}]</span><div class="labicons">${list.map((s) => labIco(pack, s, kbCard(pack, s, kbSpellMeta(s)))).join("")}</div></div>`).join("")}</div></div></section>`;
  return `<div class="labmisc">${damage}${bountyCard}${triggers}</div>
    ${neutrals ? `<section class="labcard"><h2 class="labh">${t("kb.h.neutrals")}</h2><div class="labneutrals">${neutrals}</div></section>` : ""}${shrineCard}`;
}
// The artifacts laid out like screborn.uk/oz/artifacts: a row per level, the highest
// on top. A hovered or held artifact lights what it is made of and what it goes into,
// and lines join each recipe on that path to its parts.
function labArtsBody(pack) {
  const items = pack.data.items || [], cm = pack.data.combineMap || {}, recipes = kbArtRecipes(pack);
  const parts = (id) => [...new Set((cm[id] || []).flat())], into = {};
  items.forEach((x) => parts(x.id).forEach((p) => (into[p] ||= []).push(x.id)));
  const walk = (id, next, seen = new Set()) => (next(id) || []).forEach((n) => seen.has(n) || (seen.add(n), walk(n, next, seen))) || seen;
  LAB.tips = [], LAB.rel = {}, LAB.edges = {};
  items.forEach((x) => {
    const down = walk(x.id, parts), up = walk(x.id, (id) => into[id]), path = new Set([x.id, ...up]);
    LAB.rel[x.id] = [x.id, ...down, ...up];
    // Every recipe under it, and the recipes above it only as far as this artifact's own line.
    LAB.edges[x.id] = [...[x.id, ...down].flatMap((a) => parts(a).map((p) => [a, p])), ...[...up].flatMap((a) => parts(a).filter((p) => path.has(p)).map((p) => [a, p]))];
  });
  const rows = [4, 3, 2, 1].map((lv) => [lv, items.filter((x) => x.level === lv)]).filter(([, list]) => list.length);
  return `<div class="labartsgrid"><section class="labcard labarts"><svg class="labpath" aria-hidden="true"></svg>${rows.map(([lv, list]) =>
    `<div class="labartrow"><h2 class="lablv">${t("kb.h.level", { n: lv })}</h2><div class="labicons">${list.map((x) => labIco(pack, x, kbCard(pack, x, recipes(x)))).join("")}</div></div>`).join("")}</section>
    <aside id="labdock" class="labtip labdock" aria-live="polite"></aside></div>`;
}
// The general rules and the artifacts share one page shell: /lab/misc, /lab/artifacts.
async function labKbPage(kind) {
  const vers = await kbFetch("versions").catch(() => ({ history: [] })), want = new URLSearchParams(location.search).get("v") || "";
  const ver = vers.history.includes(want) ? want : "", path = "/lab/" + kind + (ver ? "?v=" + encodeURIComponent(ver) : "");
  curPath() + location.search !== path && history.replaceState(history.state, "", path);
  const at = curPath() + location.search, here = () => route.current === "lab" && curPath() + location.search === at;
  app.innerHTML = `<div class="lab"><div class="wrap"><main class="page">
    <p class="labnote">${t("lab.note")} · <a href="/lab/race/">${t("nav.races")}</a> · <a href="/lab/stats">${t("nav.stats")}</a> · ${kind === "misc" ? `<a href="/lab/artifacts">${t("kb.sec.artifacts")}</a>` : `<a href="/lab/misc">${t("lab.misc")}</a>`} · <a href="/lab/changelog/">${t("lab.changelog")}</a>
      <label class="labver">${t("lab.version")} <select id="labkbv"><option value="">v${esc(vers.current || "")} (${t("lab.latest")})</option>
        ${vers.history.map((v) => `<option value="${esc(v)}"${v === ver ? " selected" : ""}>v${esc(v)}</option>`).join("")}</select></label></p>
    <h1 class="labh big">${kind === "misc" ? t("lab.misc") : t("kb.sec.artifacts")}</h1><div id="labbody">${loadingBox()}</div></main></div><div id="labtip" class="labtip" role="tooltip" hidden></div></div>`;
  $("#labkbv").onchange = (e) => {
    history.pushState(null, "", "/lab/" + kind + (e.target.value ? "?v=" + encodeURIComponent(e.target.value) : "")), dispatchEvent(new Event("w3l:route"));
  };
  let pack;
  try {
    pack = await kbFetch(kind, ver);
  } catch {
    here() && ($("#labbody").innerHTML = ver ? `<div class="panel empty">${t(kind === "misc" ? "lab.noMisc" : "lab.noArts", { v: esc(ver) })}</div>` : errorBox());
    return;
  }
  if (!here()) return;
  $("#labbody").innerHTML = (kind === "misc" ? labMiscBody(pack) : labArtsBody(pack)) + `<p class="note">${t("kb.note", { v: esc(pack.version) })}</p>`;
  labTipWire($("#labbody"));
}
