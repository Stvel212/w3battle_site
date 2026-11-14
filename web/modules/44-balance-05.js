// Version data diff (/balance/diff), for the balance developers (admins among them): two map
// versions' data from the knowledge base (the current one and the snapshots of earlier ones)
// compared race by race, and the artifacts, ultimates and shrines: what was added or
// removed, every number that changed (HP, damage, armor, costs, cooldowns, areas,
// research times, level by level), the names and descriptions rewritten. Each changed
// object is looked for by name in the Map page's changelogs written for the versions
// between the two (drafts too, for whoever sees them); one not found is marked.
//
// The snapshots come from two exporters and differ in what they fill in: a field only one
// side has, a level only one side lists (null), an empty list against zeros, ids of the
// map's hidden helper spells — none of that counts. Only values both sides give are compared.
const KD = { from: "", to: "", race: "", q: "", miss: !1, runs: 0, names: new Map() };
const KD_SKIP = new Set(["id", "type", "key", "name", "description", "iconId", "iconsCount", "pos", "relatedID", "icons", "sprite", "buildingId", "hotkey",
  "targets", "summonUnit", "bonusPickerId", "fullName", "tags", "weaponType", "role"]);
const KD_GROUPS = { auras: "aura", bonuses: "bonus", bonusBuildings: "bonusBuilding", towerUpgrades: "towerUp", magic: "magic", heroes: "hero",
  t1spell: "spell", t2spell: "spell", baseUpgrades: "upgrade", fort: "fort", tower: "tower", barrack: "barrack", units: "unit", extraUnits: "unit",
  items: "artifact", spells: "ultimate", pickers: "ultimate", shrines: "shrine", neutrals: "neutral" };
const KD_FIELDS = { hp: "HP", hpReg: "HP regen", mp: "Mana", mpReg: "Mana regen", def: "Armor", defType: "Armor type", atk: "Damage", atkType: "Attack type",
  atkRange: "Range", atkSpeed: "Attack cooldown", atkBase: "Base damage", cost: "Cost", bounty: "Bounty", cooldown: "Cooldown", area: "Area",
  range: "Cast range", duration: "Duration", timers: "Research time", level: "Level", str: "Str", agi: "Agi", int: "Int", strLvl: "Str/level",
  agiLvl: "Agi/level", intLvl: "Int/level", stat: "Main stat" };
// A version's parts, to order them: 1.59a fix5 → [1, 59, "a", 5]; "fix" alone is fix 1.
const kdVer = (v) => {
  const x = /^v?(\d+)\.(\d+)([a-z]?)(?:[ _-]*fix(\d*))?/i.exec(String(v || "").trim());
  return x ? [+x[1], +x[2], x[3].toLowerCase(), x[4] === undefined ? 0 : +(x[4] || 1)] : null;
};
const kdCmp = (a, b) => {
  const A = kdVer(a), B = kdVer(b);
  return !A || !B ? 0 : A[0] - B[0] || A[1] - B[1] || (A[2] < B[2] ? -1 : A[2] > B[2] ? 1 : 0) || A[3] - B[3];
};
const kdRound = (v) => typeof v === "number" ? Math.round(v * 1000) / 1000 : v;
const kdBlank = (v) => v == null || v === "" || (typeof v === "string" && /^\s*-?\s*$/.test(v));
const kdIsItem = (o) => o && typeof o === "object" && !Array.isArray(o) && typeof o.id === "string";
// Two values differ: level lists level by level where both give one, the rest as they are.
function kdDiffers(a, b) {
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b)) return !1;
    if (a.some((x) => x && typeof x === "object") || b.some((x) => x && typeof x === "object")) return !1;
    if (a.every((x) => typeof x !== "number") && a.length && b.length && b.every((x) => typeof x !== "number")) return [...a].sort().join() !== [...b].sort().join();
    return a.some((x, i) => !kdBlank(x) && !kdBlank(b[i]) && kdRound(x) !== kdRound(b[i]));
  }
  return !kdBlank(a) && !kdBlank(b) && typeof a !== "object" && typeof b !== "object" && String(kdRound(a)) !== String(kdRound(b));
}
const kdShow = (v) => {
  if (!Array.isArray(v)) return kdBlank(v) ? "—" : String(kdRound(v));
  const xs = v.map((x) => kdBlank(x) ? "–" : typeof x === "string" && KD.names.has(x) ? KD.names.get(x) : String(kdRound(x)));
  while (xs.length > 1 && xs[xs.length - 1] === "–") xs.pop();
  return new Set(xs).size === 1 ? xs[0] : xs.join(v.some((x) => typeof x === "string") ? ", " : "/");
};
// Pairs the lists' objects by id, then the rest by name (the map renumbers helper spells).
function kdPair(as, bs) {
  const out = [], left = new Map(), byName = (o) => kbName(o).toLowerCase();
  as.forEach((o) => left.set(o.id, o));
  const rest = [];
  bs.forEach((o) => left.has(o.id) ? (out.push([left.get(o.id), o]), left.delete(o.id)) : rest.push(o));
  for (const o of rest) {
    const m = [...left.values()].find((x) => byName(x) && byName(x) === byName(o));
    m ? (out.push([m, o]), left.delete(m.id)) : out.push([null, o]);
  }
  left.forEach((o) => out.push([o, null]));
  return out;
}
// The changes inside one object: [{ path, field, from, to }], { path, added|removed }, { path, text|rename }.
function kdInside(a, b, path, out) {
  if (kbName(a) && kbName(b) && kbName(a) !== kbName(b)) out.push({ path, rename: [kbName(a), kbName(b)] });
  w3Plain(a.description) && w3Plain(b.description) && w3Plain(a.description) !== w3Plain(b.description) && out.push({ path, text: [w3Plain(a.description), w3Plain(b.description)] });
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    if (KD_SKIP.has(k)) continue;
    const x = a[k], y = b[k];
    if (kdIsItem(x) && kdIsItem(y)) kdInside(x, y, [...path, kbName(y)], out);
    else if (Array.isArray(x) && Array.isArray(y) && (x.some(kdIsItem) || y.some(kdIsItem))) {
      for (const [p, q] of kdPair(x.filter(kdIsItem), y.filter(kdIsItem))) {
        if (p && q) kdInside(p, q, [...path, kbName(q)], out);
        else out.push({ path, [p ? "removed" : "added"]: kbName(p || q) });
      }
    } else if (x && y && typeof x === "object" && typeof y === "object" && !Array.isArray(x)) kdInside(x, y, [...path, k], out);
    else if (kdDiffers(x, y)) out.push({ path, field: k, from: x, to: y });
  }
  return out;
}
// The objects of a pack's data, each with its group, keyed by id (one listed twice shows once).
function kdItems(data) {
  const out = new Map(), walk = (v, group) => {
    if (kdIsItem(v)) return out.has(v.id) || out.set(v.id, { group, o: v });
    if (Array.isArray(v)) return v.forEach((x) => walk(x, group));
    if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) KD_SKIP.has(k) || walk(x, KD_GROUPS[k] || group);
  };
  // The pack itself carries an id (the race's): its parts are the objects.
  for (const [k, x] of Object.entries(data || {})) KD_SKIP.has(k) || walk(x, KD_GROUPS[k] || "other");
  return out;
}
// The same line many times (a spell the map keeps one copy of per level) shows once, counted.
function kdOnce(list) {
  const seen = new Map();
  for (const c of list) {
    const k = JSON.stringify(c), had = seen.get(k);
    had ? had.n++ : seen.set(k, { ...c, n: 1 });
  }
  return [...seen.values()];
}
function kdCompare(a, b) {
  const A = kdItems(a || {}), B = kdItems(b || {}), list = [];
  // Lists of ids (the upgrades a unit takes) are shown by the objects' names.
  for (const m of [A, B]) m.forEach((x, id) => KD.names.set(id, kbName(x.o)));
  const names = (o) => o && typeof o === "object" && (Object.values(o).forEach(names), kdIsItem(o) && KD.names.set(o.id, kbName(o)));
  names(a), names(b);
  const pairs = kdPair([...A.values()].map((x) => x.o), [...B.values()].map((x) => x.o));
  for (const [p, q] of pairs) {
    const group = (q ? B.get(q.id) : A.get(p.id)).group;
    if (!p || !q) list.push({ group, o: p || q, status: p ? "removed" : "added", changes: [] });
    else {
      const changes = kdOnce(kdInside(p, q, [], []));
      changes.length && list.push({ group, o: q, was: p, status: "changed", changes });
    }
  }
  const order = Object.values(KD_GROUPS);
  return list.sort((x, y) => order.indexOf(x.group) - order.indexOf(y.group) || kbName(x.o).localeCompare(kbName(y.o)));
}
// The notes written for the versions after `from` up to `to`: the Map page's changelogs
// (drafts too, for whoever sees them) and the patch notes in the map's repository
// (PATCHNOTES_<version>.md, any branch). A race's block and the text every race shares;
// null when nothing was written for those versions.
const KD_GIT = { p: null };
async function kdNotes(from, to) {
  const inRange = (v) => kdCmp(v, from) > 0 && kdCmp(v, to) <= 0;
  KD_GIT.p ||= fetch("/map/git/patchnotes", { headers: { Accept: "application/json" } }).then((r) => r.ok ? r.json() : { notes: [] }).catch(() => ({ notes: [] }));
  const [d, git] = await Promise.all([mpLoad(!0).catch(() => null), KD_GIT.p]);
  const cls = (d && d.changelogs || []).filter((c) => inRange(c.version)), pns = (git.notes || []).filter((n) => inRange(n.version));
  if (!cls.length && !pns.length) return null;
  const shared = [], races = new Map(), keyOf = (r) => r.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
  // A heading is a race's when it is a race's key in the knowledge base ("Kul'Tiras" → kul_tiras).
  const raceKeys = new Set(Object.values((await kbFetch("index").catch(() => ({ races: {} }))).races));
  const toRace = (r, s) => races.set(r.toLowerCase(), (races.get(r.toLowerCase()) || "") + "\n" + s);
  for (const c of cls) for (const [k, v] of Object.entries(c.sections || {})) k !== "races" ? shared.push(String(v)) : mpRaceBlocks(v).forEach(([r, s]) => toRace(r, s));
  // A patch notes file: its race blocks by race, the rest (the title, general fixes) for all.
  for (const n of pns) mpRaceBlocks(n.text.split("\n").map((l) => l.trimStart()).join("\n")).forEach(([r, s]) => raceKeys.has(keyOf(r)) ? toRace(r, s) : shared.push(r + "\n" + s));
  return { site: cls.map((c) => c.version), git: pns.map((n) => n.version).sort(kdCmp), text: (race) => ((race ? races.get(race.toLowerCase()) || "" : "") + "\n" + shared.join("\n")).toLowerCase() };
}
const kdNamed = (x) => [kbName(x.o), x.was && kbName(x.was), ...x.changes.flatMap((c) => [...c.path, c.added, c.removed])]
  // Without the level or hotkey in brackets: "Castle (Lv2)" is named "Castle" in a changelog.
  .map((n) => String(n || "").replace(/\s*[([][^)\]]*[)\]]/g, "").trim().toLowerCase()).filter((n) => n.length > 2);
function kdLine(c) {
  const at = c.path.length ? `<span class="kdpath">${c.path.map(esc).join(" › ")}</span> ` : "";
  if (c.rename) return `<li>${at}${t("kd.renamed")}: <s>${esc(c.rename[0])}</s> → <b>${esc(c.rename[1])}</b></li>`;
  if (c.text) return `<li>${at}<details class="kdtext"><summary>${t("kd.text")}</summary><p class="kdwas">${esc(c.text[0])}</p><p class="kdnow">${esc(c.text[1])}</p></details></li>`;
  if (c.added || c.removed) return `<li>${at}<span class="${c.added ? "kdadd" : "kdrem"}">${c.added ? "＋" : "−"} ${esc(c.added || c.removed)}</span>${c.n > 1 ? ` <span class="muted">×${c.n}</span>` : ""}</li>`;
  return `<li>${at}${esc(KD_FIELDS[c.field] || c.field)}: <span class="kdwas">${esc(kdShow(c.from))}</span> → <b>${esc(kdShow(c.to))}</b></li>`;
}
function kdObj(x, pack, oldPack, miss) {
  const name = kbName(x.o), p = x.status === "removed" ? oldPack : pack;
  return `<article class="kdobj kd-${x.status}${miss ? " kdmiss" : ""}" data-n="${esc([kbName(x.o), ...x.changes.flatMap((c) => c.path)].join(" ").toLowerCase())}">
    <h4>${kbIcon(p, x.o.id, 28, name)}<span>${esc(name)}</span><span class="kdg">${t("kd.g." + x.group) !== "kd.g." + x.group ? t("kd.g." + x.group) : esc(x.group)}</span>
      ${x.status !== "changed" ? `<span class="kdst">${t("kd." + x.status)}</span>` : ""}${miss ? `<span class="kdmissb" title="${esc(t("kd.missHint"))}">${t("kd.miss")}</span>` : ""}</h4>
    ${x.changes.length ? `<ul>${x.changes.map(kdLine).join("")}</ul>` : ""}</article>`;
}
// The diff as Markdown, race by race, to paste into the changelog editor.
function kdMarkdown(blocks) {
  const line = (c) => c.rename ? `renamed ${c.rename[0]} -> ${c.rename[1]}` : c.text ? "description changed" : c.added ? `+ ${c.added}` : c.removed ? `- ${c.removed}` : `${KD_FIELDS[c.field] || c.field} ${kdShow(c.from)} -> ${kdShow(c.to)}`;
  return blocks.filter((b) => b.list.length).map((b) => `## **${b.name}**\n\n` + b.list.map((x) => `- **${kbName(x.o)}**` + (x.status !== "changed" ? ` (${x.status})` : "")
    + (x.changes.length ? ": " + x.changes.map((c) => (c.path.length ? c.path.join(" › ") + ": " : "") + line(c)).join("; ") : "")).join("\n")).join("\n\n");
}
async function kdPage() {
  app.innerHTML = `<div class="wrap"><main class="page tlpage blpage kdpage"><a href="/balance" class="back">‹ ${t("bal.title")}</a><div id="kdbox">${loadingBox()}</div></main></div>`;
  const at = curPath(), here = () => route.current === "balance" && curPath() === at, box = $("#kdbox");
  if (!me()) return box.innerHTML = `<div class="panel empty tlsign"><p>${t("bal.signIn")}</p>${bnetButton(!0)}</div>`;
  if (blAccess() !== "developer") return box.innerHTML = `<div class="panel empty">${t("dev.noAccess")}</div>`;
  let vers;
  try {
    vers = await kbFetch("versions");
  } catch {
    return here() && (box.innerHTML = errorBox());
  }
  if (!here()) return;
  const all = [vers.current, ...vers.history], kv = (v) => v === vers.current ? "" : v;
  KD.to = all.includes(KD.to) ? KD.to : vers.current, KD.from = all.includes(KD.from) && KD.from !== KD.to ? KD.from : all[all.indexOf(KD.to) + 1] || all[1];
  const opts = (cur) => all.map((v) => `<option value="${esc(v)}"${v === cur ? " selected" : ""}>${esc(v)}${v === vers.current ? " · " + t("kd.current") : ""}</option>`).join("");
  box.innerHTML = `<header class="panel thead"><span class="thead-i tlhico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3v12M3 12l3 3 3-3M18 21V9M15 12l3-3 3 3"/></svg></span><div><h1>${t("kd.title")}</h1><p>${t("kd.sub")}</p></div></header>
    <div class="tfilter kdbar"><label>${t("kd.from")} <select id="kdfrom">${opts(KD.from)}</select></label><label>${t("kd.to")} <select id="kdto">${opts(KD.to)}</select></label>
      <select id="kdrace" aria-label="${esc(t("bd.race"))}"><option value="">${t("kd.allRaces")}</option><option value="global"${KD.race === "global" ? " selected" : ""}>${t("kd.global")}</option>
        ${labRaceCodes().map((c) => `<option value="${c}"${c === KD.race ? " selected" : ""}>${esc(codeName(c))}</option>`).join("")}</select>
      <input type="search" id="kdq" placeholder="${esc(t("kd.search"))}" value="${esc(KD.q)}">
      <label class="kdchk"><input type="checkbox" id="kdmiss"${KD.miss ? " checked" : ""}> ${t("kd.onlyMiss")}</label>
      <button type="button" class="btn ghost2" id="kdcopy">${t("kd.copy")}</button></div>
    <p class="muted small" id="kdnote"></p><div id="kdout">${loadingBox()}</div>`;
  let blocks = [];
  const filter = () => {
    const q = KD.q.trim().toLowerCase();
    document.querySelectorAll("#kdout .kdobj").forEach((el) => el.hidden = (KD.miss && !el.classList.contains("kdmiss")) || (q && !el.dataset.n.includes(q)));
    document.querySelectorAll("#kdout .kdrace").forEach((el) => el.hidden = !el.querySelector(".kdobj:not([hidden])"));
  };
  const run = async () => {
    const run = ++KD.runs, from = kv(KD.from), to = kv(KD.to), out = $("#kdout");
    out.innerHTML = loadingBox(), $("#kdnote").textContent = "", blocks = [];
    const notes = await kdNotes(KD.from, KD.to);
    if (run !== KD.runs || !here()) return;
    $("#kdnote").textContent = notes ? [notes.site.length && t("kd.notesSite", { v: notes.site.join(", ") }), notes.git.length && t("kd.notesGit", { v: notes.git.join(", ") })].filter(Boolean).join(" ") : t("kd.noNotes");
    const [ia, ib] = await Promise.all([kbFetch("index", from), kbFetch("index", to)]);
    const codes = KD.race === "global" ? [] : KD.race ? [KD.race] : labRaceCodes().filter((c) => ia.races[c] || ib.races[c]);
    const jobs = [...(KD.race && KD.race !== "global" ? [] : [["artifacts", t("kd.g.artifact")], ["ultimates", t("kd.g.ultimate")], ["misc", t("kd.global")]].map(([f, label]) => ({ label, a: () => kbFetch(f, from), b: () => kbFetch(f, to) }))),
      ...codes.map((c) => ({ code: c, label: codeName(c), a: () => ia.races[c] ? kbRace(c, from) : null, b: () => ib.races[c] ? kbRace(c, to) : null }))];
    out.innerHTML = "";
    let shown = 0;
    for (let i = 0; i < jobs.length; i += 4) {
      const done = await Promise.all(jobs.slice(i, i + 4).map(async (j) => {
        const [pa, pb] = await Promise.all([Promise.resolve(j.a()).catch(() => null), Promise.resolve(j.b()).catch(() => null)]);
        return { j, pa, pb };
      }));
      if (run !== KD.runs || !here()) return;
      for (const { j, pa, pb } of done) {
        if (!pa && !pb) continue;
        const en = (pb || pa).data && (pb || pa).data.name || "", list = !pa || !pb ? [] : kdCompare(pa.data, pb.data);
        const head = `${j.code ? icon(j.code, 28) : ""}<span>${esc(j.label)}</span>`;
        blocks.push({ name: en || j.label, list });
        if (!pa || !pb) {
          out.insertAdjacentHTML("beforeend", `<section class="panel kdrace"><h3>${head}<span class="kdst">${t(pa ? "kd.removed" : "kd.added")}</span></h3><article class="kdobj kdmiss" data-n="${esc(j.label.toLowerCase())}"></article></section>`);
          shown++;
          continue;
        }
        if (!list.length) continue;
        const text = notes && notes.text(j.code ? en : "");
        const miss = (x) => !!text && !kdNamed(x).some((n) => text.includes(n));
        out.insertAdjacentHTML("beforeend", `<section class="panel kdrace"><h3>${head}<span class="muted small">${t("kd.count", { n: list.length })}</span></h3>
          <div class="kdobjs">${list.map((x) => kdObj(x, pb, pa, miss(x))).join("")}</div></section>`);
        shown++;
      }
      filter();
    }
    shown || (out.innerHTML = `<div class="panel empty">${t("kd.none")}</div>`);
  };
  const go = () => run().catch(() => here() && ($("#kdout").innerHTML = errorBox()));
  $("#kdfrom").onchange = (e) => (KD.from = e.target.value, go());
  $("#kdto").onchange = (e) => (KD.to = e.target.value, go());
  $("#kdrace").onchange = (e) => (KD.race = e.target.value, go());
  $("#kdq").oninput = (e) => (KD.q = e.target.value, filter());
  $("#kdmiss").onchange = (e) => (KD.miss = e.target.checked, filter());
  $("#kdcopy").onclick = async (e) => {
    try {
      await navigator.clipboard.writeText(kdMarkdown(blocks)), e.target.textContent = t("tl.copied");
    } catch {
      e.target.textContent = t("tl.err.other");
    }
  };
  await go();
}
