// The developers' board, /balance/board, for the balance developers (admins, the owner): their
// notes and plans as cards beside the balance proposals by where they are — being voted on,
// passed the voting, in the backlog, marked for the patch the board shows, done. Cards and
// proposals put in a patch make its notes: Markdown the Map page's changelog editor takes
// ("## Global", "## **Race**" with "### Balance Changes", "## Bug Fixes"…), copied, or saved
// by an admin as a draft changelog of that version.
const DV = { data: null, edit: null, note: !1, q: "", race: store.get("dvb.race") || "", compact: store.get("dvb.compact") === "1", who: store.get("dvb.who") || "" }, DV_COLORS = ["", "red", "orange", "yellow", "green", "blue", "purple"], DV_SECTIONS = ["global", "races", "fixes", "other", "tech"];
async function DVAPI(pathq, body) {
  const r = await fetch("/devboard/" + pathq, body ? { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body) } : { headers: { Accept: "application/json" }, cache: "no-store" });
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
// A card's checklist: its "- [ ] task" and "- [x] task" lines, ticked right on the card and kept out of the patch notes.
const DV_CHECK = /^\s*[-*+]\s+\[([ xX])\]\s+(.*)$/;
const dvChecks = (text) => String(text || "").split("\n").map((l) => DV_CHECK.exec(l)).filter(Boolean).map((m) => ({ on: m[1] !== " ", text: m[2] }));
const dvPlain = (text) => String(text || "").split("\n").filter((l) => !DV_CHECK.test(l)).join("\n").trim();
const dvToggle = (text, i) => {
  let k = -1;
  return text.split("\n").map((l) => DV_CHECK.test(l) && ++k === i ? l.replace(/\[([ xX])\]/, (_, v) => v === " " ? "[x]" : "[ ]") : l).join("\n");
};
const DVERR = (e) => t("dev.err." + e) !== "dev.err." + e ? t("dev.err." + e) : BLERR(e);
// A card's race: a race's rawcode, a list every race shares, or a name typed by hand.
const dvRaceName = (r) => G.races[r] ? codeName(r) : BL_SHARED[r + "s"] ? t("bal.shared." + r) : r;
// Only what a proposal changes, as patch-note lines: a changed line "old → new", a line
// added as it is, a line taken away struck through; a proposal with nothing before is all new.
function dvChanges(p) {
  const ctor = blCardFields(p.text), lines = (s) => blPlain(blMk(s)).split("\n").map((l) => l.trim()).filter(Boolean);
  const after = ctor ? lines(blCtorMk(ctor)) : lines(blSplit(p.text).mk), before = ctor || p.mode === "concept" ? [] : lines(blSplit(p.before).mk);
  if (!before.length || before.length * after.length > 4e6) return after;
  const n = before.length, m = after.length, L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1)), out = [];
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = before[i] === after[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  let i = 0, j = 0, del = [], add = [];
  const flush = () => {
    const k = Math.min(del.length, add.length);
    out.push(...del.slice(0, k).map((d, x) => `${d} → ${add[x]}`), ...del.slice(k).map((d) => `~~${d}~~`), ...add.slice(k));
    del = [], add = [];
  };
  while (i < n || j < m) {
    if (i < n && j < m && before[i] === after[j]) flush(), i++, j++;
    else if (j >= m || (i < n && L[i + 1][j] >= L[i][j + 1])) del.push(before[i++]);
    else add.push(after[j++]);
  }
  return flush(), out;
}
// The patch's notes as Markdown: global changes, each race's block, bug fixes, the rest, the technical list.
function dvNotes(patch, cards, props, itemOf) {
  const secs = { global: [], fixes: [], other: [], tech: [] }, races = new Map(), order = [...labRaceCodes(), ...Object.values(BL_SHARED)];
  const raceBlock = (r) => races.get(r) || races.set(r, new Map()).get(r), put = (r, sub, ls) => (raceBlock(r).get(sub) || raceBlock(r).set(sub, []).get(sub)).push(...ls);
  const item = (head, body) => [`* ${head}`, ...body.map((l) => `  * ${l}`)];
  for (const c of cards.filter((c) => c.patch === patch)) {
    const body = c.text ? dvPlain(c.text).split("\n").map((l) => l.replace(/^\s*[-*+]\s+/, "")).filter((l) => l.trim()) : [];
    const lines = body.length === 1 ? [`* **${c.title}**: ${body[0]}`] : item(`**${c.title}**`, body);
    c.section === "races" ? put(c.race || "", c.sub || "Balance Changes", lines) : secs[c.section].push(...lines);
  }
  for (const p of props.filter((p) => p.patch === patch && (p.done || p.verdict === "next"))) {
    const it = itemOf(p), k = t("bal.kind." + (it && it.group || p.kind)), kind = p.kind === "race" ? "" : `[${k.charAt(0).toUpperCase() + k.slice(1)}] `, ch = dvChanges(p);
    // A change to the race itself without a title of its own is its lines alone, under the race's heading.
    const head = p.kind === "race" && !blSplit(p.text).n ? "" : `${kind}**${blTitle(p, it)}**`;
    put(blScopeOf(p), p.kind === "hero" ? "Heroes" : "Balance Changes", !head ? ch.map((l) => `* ${l}`) : ch.length === 1 ? [`* ${head}: ${ch[0]}`] : item(head, ch));
  }
  const pos = (r) => (order.indexOf(r) + 1) || 999, out = [`# ${patch}`];
  secs.global.length && out.push("## Global", ...secs.global);
  [...races].sort(([a], [b]) => pos(a) - pos(b)).forEach(([r, subs]) => {
    out.push(`## **${dvRaceName(r) || t("mp.sec.other")}**`);
    subs.forEach((ls, sub) => out.push(`### ${sub}`, ...ls));
  });
  [["fixes", "Bug Fixes"], ["other", "Other"], ["tech", "Technical"]].forEach(([k, h]) => secs[k].length && out.push(`## ${h}`, ...secs[k]));
  return out.length > 1 ? out.join("\n\n").replace(/\n\n(?=\s*\* )/g, "\n").replace(/(## [^\n]*)\n(?=\* )/g, "$1\n\n") : "";
}
function dvForm(c, patch) {
  c = c || { kind: "plan", title: "", text: "", patch: "", section: "global", race: "", sub: "", color: "" };
  const races = [...labRaceCodes(), ...Object.values(BL_SHARED)];
  return `<form class="dvform" data-form="${c.id || ""}">
    <div class="dvrow"><select class="bdsn" name="kind" aria-label="${esc(t("dev.kindL"))}">${["plan", "note"].map((k) => `<option value="${k}"${c.kind === k ? " selected" : ""}>${t("dev.kind." + k)}</option>`).join("")}</select>
      <span class="dvcols" role="radiogroup" aria-label="${esc(t("dev.colorL"))}">${DV_COLORS.map((k) => `<label class="dvsw c-${k || "none"}" title="${esc(t("dev.color." + (k || "none")))}"><input type="radio" name="color" value="${k}"${c.color === k ? " checked" : ""}><span></span></label>`).join("")}</span></div>
    <input class="bdsn" name="title" maxlength="200" required placeholder="${esc(t("dev.titlePh"))}" value="${esc(c.title)}">
    <textarea class="bdsn" name="text" rows="4" maxlength="20000" placeholder="${esc(t("dev.textPh"))}">${esc(c.text)}</textarea>
    <div class="dvrow"><label><span class="blcmph">${t("dev.patch")}</span><input class="bdsn dvpin" name="patch" maxlength="40" list="dvpatches" placeholder="${esc(patch || "1.60")}" value="${esc(c.patch)}"></label>
      <label><span class="blcmph">${t("dev.section")}</span><select class="bdsn" name="section">${DV_SECTIONS.map((k) => `<option value="${k}"${c.section === k ? " selected" : ""}>${t("dev.sec." + k)}</option>`).join("")}</select></label></div>
    <div class="dvrow dvrace"${c.section === "races" ? "" : " hidden"}><label><span class="blcmph">${t("dev.race")}</span><select class="bdsn" name="race"><option value="">—</option>${races.map((r) => `<option value="${r}"${c.race === r ? " selected" : ""}>${esc(dvRaceName(r))}</option>`).join("")}${c.race && !races.includes(c.race) ? `<option selected>${esc(c.race)}</option>` : ""}</select></label>
      <label><span class="blcmph">${t("dev.sub")}</span><input class="bdsn" name="sub" maxlength="60" list="dvsubs" placeholder="${esc(uiText("Изменения баланса","Balance Changes"))}" value="${esc(c.sub)}"></label></div>
    <div class="blformb"><span class="mgerr" role="alert"></span><button type="button" class="btn ghost2" data-cancel>${t("bal.cancel")}</button><button type="submit" class="btn primary">${t("bal.save")}</button></div></form>`;
}
async function dvBoard() {
  app.innerHTML = `<div class="wrap"><main class="page tlpage blpage dvpage"><a href="/balance" class="back">‹ ${t("bal.title")}</a><div id="dvbox">${loadingBox()}</div></main></div>`;
  const at = curPath(), here = () => route.current === "balance" && curPath() === at, box = $("#dvbox");
  if (!me()) return box.innerHTML = `<div class="panel empty tlsign"><p>${t("bal.signIn")}</p>${bnetButton(!0)}</div>`;
  if (blAccess() !== "developer") return box.innerHTML = `<div class="panel empty">${t("dev.noAccess")}</div>`;
  let patch = store.get("dvb.patch") || "", d;
  const itemMaps = new Map(), itemOf = (p) => p.kind !== "race" ? (itemMaps.get(blScopeOf(p)) || new Map()).get(p.code) : null;
  const load = async () => {
    d = await DVAPI("list?patch=" + encodeURIComponent(patch));
    // A board opened for the first time shows the patch last worked on.
    if (!patch && d.patches.length) patch = d.patches.find((x) => !(d.archived || []).includes(x)) || d.patches[0], d = await DVAPI("list?patch=" + encodeURIComponent(patch));
    await Promise.all([...new Set(d.proposals.filter((p) => p.kind !== "race" && !itemMaps.has(blScopeOf(p))).map(blScopeOf))]
      .map((s) => blScopeItems(s).then((bs) => itemMaps.set(s, new Map(bs.map((b) => [b.c, b])))).catch(() => itemMaps.set(s, new Map()))));
    d.proposals.forEach((p) => blRelink(p, itemMaps.get(blScopeOf(p))));
    // Remembered only once the board has loaded with it.
    store.set("dvb.patch", patch);
  };
  // Each proposal stands in one column: the board's patch, the backlog, the voting, or passed the voting.
  const inPatch = (p) => !!patch && p.patch === patch && (!!p.done || p.verdict === "next");
  const columnOf = (p) => inPatch(p) ? "patch" : p.verdict === "backlog" ? "plans" : p.open ? "voting" : "passed";
  try {
    await load();
  } catch (e) {
    return here() && (box.innerHTML = e.status === 403 ? `<div class="panel empty">${t("dev.noAccess")}</div>` : errorBox());
  }
  if (!here()) return;
  const sectionTag = (c) => c.section === "races" ? (c.race ? dvRaceName(c.race) : t("dev.sec.races")) + (c.sub ? " · " + c.sub : "") : t("dev.sec." + c.section);
  // "I'll take it": who does a card or a proposal; the button puts me on it, or takes me (or whoever) off.
  const mine = (x) => !!x.owner && x.owner === me();
  // The developer filter: everyone's, mine, one developer's, or what nobody has taken.
  const devs = d.developers || [], whoOk = (x) => !DV.who || (DV.who === "me" ? mine(x) : DV.who === "none" ? !x.owner : x.owner === DV.who);
  DV.who && !["me", "none"].includes(DV.who) && !devs.includes(DV.who) && (DV.who = "");
  const takeBtn = (x, a) => x.done ? "" : `<button type="button" class="btn ${mine(x) ? "primary" : "ghost2"}" data-${a}="take" aria-pressed="${mine(x)}" title="${esc(t(x.owner ? "dev.assignNow" : "dev.assign", { who: x.owner ? x.owner.split("#")[0] : "" }))}">✋</button>`;
  const ownerTag = (x) => x.owner ? `<span class="dvowner${mine(x) ? " me" : ""}" title="${esc(t("dev.owner"))}">👤 ${esc(x.owner.split("#")[0])}</span>` : "";
  const cardHtml = (c) => {
    if (DV.edit === c.id) return `<article class="panel dvcard dvediting">${dvForm(c, patch)}</article>`;
    const ck = dvChecks(c.text), plain = dvPlain(c.text), got = ck.filter((x) => x.on).length;
    return `<article class="panel dvcard k-${c.kind} c-${c.color || "none"}${c.done ? " done" : ""}" data-card="${c.id}" draggable="true">
      <div class="dvhead"><b class="dvtitle">${c.done ? "✓ " : ""}${esc(c.title)}</b></div><div class="dvacts">
        ${c.patch !== patch && patch && !c.done ? `<button type="button" class="btn ghost2" data-c="topatch" title="${esc(t("dev.toPatch", { p: patch }))}">→ ${esc(patch)}</button>` : ""}
        ${c.patch && !c.done ? `<button type="button" class="btn ghost2" data-c="unpatch" title="${esc(t("dev.unpatch"))}">↩</button>` : ""}
        ${takeBtn(c, "c")}
        <button type="button" class="btn ${c.done ? "primary" : "ghost2"}" data-c="done" aria-pressed="${!!c.done}" title="${esc(t(c.done ? "dev.undone" : "dev.done"))}">✓</button>
        <button type="button" class="btn ghost2" data-c="edit" title="${esc(t("bal.edit"))}" aria-label="${esc(t("bal.edit"))}">✎</button>
        <button type="button" class="btn ghost2 tldel" data-c="del" title="${esc(t("tl.delete"))}" aria-label="${esc(t("tl.delete"))}">✕</button></div>
      ${plain ? `<div class="md dvtext">${mdHtml(plain)}</div>` : ""}
      ${ck.length ? `<ul class="dvcheck">${ck.map((x, i) => `<li${x.on ? ' class="on"' : ""}><label><input type="checkbox" data-ck="${i}"${x.on ? " checked" : ""}><span>${mdInline(x.text)}</span></label></li>`).join("")}</ul>` : ""}
      <p class="dvmeta muted small">${ownerTag(c)}${ck.length ? `<span class="dvprog${got === ck.length ? " full" : ""}" title="${esc(t("dev.check", { n: got, m: ck.length }))}">☑ ${got}/${ck.length}</span>` : ""}${c.patch ? `<span class="blpatch">${esc(c.patch)}</span>` : ""}${c.kind === "plan" || c.patch ? `<span class="dvsec">${esc(sectionTag(c))}</span>` : ""}<span>${esc(c.by.split("#")[0])}${c.editedBy && c.editedBy !== c.by ? " · ✎ " + esc(c.editedBy.split("#")[0]) : ""} · ${fdate(c.updated)}</span></p></article>`;
  };
  // A voting about to end, and a proposal that passed a week or more ago with no decision since.
  const dvTimeBadge = (p) => {
    const day = 864e5, waits = !p.open && !p.done && !p.verdict ? Math.floor((d.now - p.closes) / day) : 0;
    return p.open && p.closes - d.now < day ? `<span class="dvbadge soon" title="${esc(t("dev.soonTitle"))}">${t("dev.soon")}</span>`
      : waits >= 7 ? `<span class="dvbadge waits" title="${esc(t("dev.waitsTitle", { n: waits }))}">${t("dev.waits", { n: waits })}</span>` : "";
  };
  // The search and the race filter: what a card or a proposal says, who wrote it, and its race or shared list.
  const norm = (s) => String(s || "").toLowerCase();
  const seen = (txt, r) => (!DV.race || r === DV.race) && (!DV.q || norm(txt).includes(norm(DV.q).trim()));
  const cShown = (c) => whoOk(c) && seen([c.title, c.text, c.by, c.patch].join("\n"), c.section === "races" ? c.race : "");
  const pShown = (p) => whoOk(p) && seen([blTitle(p, itemOf(p)), p.text, p.reason, p.by, p.note, p.patch].join("\n"), blScopeOf(p));
  const propHtml = (p) => {
    const it = itemOf(p), state = p.done ? `<span class="blstate accepted">✓ ${t("bal.done.badge")}</span>` : p.open ? `<span class="blstate open">${t("bal.voting")} · ${blLeft(p)}</span>`
      : p.verdict ? `<span class="blsv v-${p.verdict}">${t("bal.verdict." + p.verdict)}</span>` : `<span class="blstate ${p.result}">${t("bal.result." + p.result)}</span>`;
    // The developer may mark a proposal while it is still being voted on, as the Balance page allows.
    const here2 = inPatch(p), acts = [
      !here2 && patch && !p.done ? `<button type="button" class="btn ghost2" data-p="next" title="${esc(t("dev.toPatch", { p: patch }))}">→ ${esc(patch)}</button>` : "",
      p.verdict !== "backlog" && !p.done ? `<button type="button" class="btn ghost2" data-p="backlog" title="${esc(t("bal.verdict.backlog"))}">${t("dev.backlog")}</button>` : "",
      here2 && !p.done ? `<button type="button" class="btn ghost2" data-p="done" title="${esc(t("bal.done.mark"))}">✓</button>` : "",
      p.done ? `<button type="button" class="btn primary" data-p="undone" title="${esc(t("bal.done.undo"))}">✓</button>` : "", takeBtn(p, "p")].join("");
    return `<article class="panel dvcard dvprop${p.open ? "" : " " + p.result}" data-prop="${p.id}" draggable="true">
      <div class="dvhead"><a class="blsl dvtitle" href="/balance#p${p.id}" draggable="false"><span class="blsi">${blIcon(p, it, 28)}</span><b>${esc(blTitle(p, it))}</b></a></div>${acts ? `<div class="dvacts">${acts}</div>` : ""}
      <p class="dvmeta muted small">${p.race && p.kind !== "race" ? `<span>${esc(codeName(p.race))}</span>` : ""}${p.kind !== "race" ? `<span>${t("bal.kind." + (it && it.group || p.kind))}</span>` : ""}<span class="blmode m-${p.mode || "rebalance"}">${t("bal.mode." + (p.mode || "rebalance"))}</span>${p.patch ? `<span class="blpatch">${esc(p.patch)}</span>` : ""}</p>
      <div class="dvmeta">${state}${dvTimeBadge(p)}<span class="blsv2"><span class="blup">▲ ${p.votes.for}</span><span class="bldn">▼ ${p.votes.against}</span></span><span class="muted small">${esc(p.by.split("#")[0])}</span>${ownerTag(p)}</div>
      ${p.note ? `<p class="muted small dvnote">${esc(p.note)}</p>` : ""}</article>`;
  };
  const cardCol = (c) => patch && c.patch === patch ? "patch" : c.done ? "done" : c.patch ? "other" : c.kind === "note" ? "notes" : "plans";
  // Where a dragged card or proposal may go, and stays. A proposal goes anywhere but the notes:
  // back to the voting (open again for a week), to passed (the voting closes now), to the plans,
  // into the patch, or done — what is done in the board's patch stays in the patch's column, marked by its ✓.
  const dropsOf = (x) => x.c ? ["notes", "plans", patch && "patch", !x.c.done && x.c.patch !== patch && "done"].filter((k) => k && k !== cardCol(x.c))
    // Passed only with more votes for: the voting closed on anything else rejects it, and the board leaves rejected ones out.
    : ["plans", "voting", x.p.votes.for > x.p.votes.against && "passed", patch && "patch", patch && !x.p.done && "done"].filter((k) => k && k !== columnOf(x.p));
  const moveCard = async (c, k) => {
    if (k === "done") return DVAPI("done", { id: c.id, done: !0 });
    // A done card taken back to the notes or the plans is not done any more.
    const cur = c.done && k !== "patch" ? (await DVAPI("done", { id: c.id, done: !1 })).card : c;
    return DVAPI("save", { ...cur, id: c.id, kind: k === "notes" ? "note" : k === "plans" ? "plan" : cur.kind, patch: k === "patch" ? patch : "", updated: cur.updated });
  };
  const moveProp = async (p, k) => {
    if (k === "plans") return p.done && await BLAPI("done", { id: p.id, done: !1 }), BLAPI("verdict", { id: p.id, verdict: "backlog", note: p.note, patch: "" });
    if (k === "done") return BLAPI("done", { id: p.id, done: !0, patch });
    // Back to the voting: no mark, and a done or closed proposal opens again for a week (WIP).
    if (k === "voting") return p.verdict && await BLAPI("verdict", { id: p.id, verdict: null, note: "", patch: "" }), (p.done || !p.open) && BLAPI("wip", { id: p.id });
    // Passed the voting: not done, no mark, the voting closed now.
    if (k === "passed") return p.done && await BLAPI("done", { id: p.id, done: !1 }), p.verdict && await BLAPI("verdict", { id: p.id, verdict: null, note: "", patch: "" }), p.open && BLAPI("days", { id: p.id, close: !0 });
    return BLAPI("verdict", { id: p.id, verdict: "next", note: p.note, patch });
  };
  const render = () => {
    // A patch in the archive: what was done in it leaves the board (its notes still count it).
    // Opened (DV.arch), the board's archived patch shows what was done in it again, in its column.
    const arch = new Set(d.archived || []), open = DV.arch && arch.has(patch), gone = (x) => !!x.done && arch.has(x.patch) && !(open && x.patch === patch);
    const cards = d.cards.filter((c) => !gone(c)), props = d.proposals.filter((p) => !gone(p));
    const inArch = patch && arch.has(patch) ? d.cards.filter((x) => x.done && arch.has(x.patch)).filter((c) => c.patch === patch).length + d.proposals.filter((x) => x.done && arch.has(x.patch)).filter((p) => p.patch === patch).length : 0;
    const canArch = patch && !arch.has(patch) && (cards.some((c) => c.done && c.patch === patch) || props.some((p) => p.done && p.patch === patch));
    const cols = [
      ["notes", "📝", cards.filter((c) => c.kind === "note" && !c.done && !c.patch), [], "note"],
      ["plans", "🗺️", cards.filter((c) => c.kind === "plan" && !c.done && !c.patch), props.filter((p) => columnOf(p) === "plans"), "plan"],
      ["voting", "🗳️", [], props.filter((p) => columnOf(p) === "voting")],
      ["passed", "✅", [], props.filter((p) => columnOf(p) === "passed")],
      ["patch", "📦", cards.filter((c) => patch && c.patch === patch), props.filter((p) => columnOf(p) === "patch")],
      ["other", "🗂️", cards.filter((c) => c.patch && c.patch !== patch && !c.done), []],
      ["done", "✓", cards.filter((c) => c.done && c.patch !== patch), []]];
    const all = cols.reduce((n, c) => n + c[2].length + c[3].length, 0);
    cols.forEach((c) => (c[2] = c[2].filter(cShown), c[3] = c[3].filter(pShown)));
    const found = cols.reduce((n, c) => n + c[2].length + c[3].length, 0), races = [...labRaceCodes(), ...Object.values(BL_SHARED)];
    const md = patch ? dvNotes(patch, d.cards, d.proposals, itemOf) : "", cl = patch && d.changelogs[patch];
    box.classList.toggle("dvcompact", DV.compact);
    box.innerHTML = `<header class="panel thead"><span class="thead-i tlhico">${blSvg}</span><div><h1>${t("dev.title")}</h1><p>${t("dev.lead")}</p></div>
        <div class="tlacts"><label class="dvpatchsel"><span class="blcmph">${t("dev.patchNow")}</span><input class="bdsn" id="dvpatch" maxlength="24" list="dvpatches" value="${esc(patch)}" placeholder="1.60"></label>
          ${arch.size ? `<select class="bdsn" id="dvarchsel" aria-label="${esc(t("dev.archive"))}" title="${esc(t("dev.archive"))}"><option value="">🗄 ${t("dev.archive")} (${arch.size})</option>${[...arch].map((x) => `<option value="${esc(x)}">${esc(x)}</option>`).join("")}</select>` : ""}
          <button type="button" class="btn ${DV.note ? "primary" : "ghost2"}" id="dvnotebtn" aria-pressed="${DV.note}"${patch ? "" : " disabled"}>📄 ${t("dev.notes")}</button></div></header>
      <div class="dvbar"><input type="search" class="bdsn" id="dvq" placeholder="${esc(t("dev.search"))}" aria-label="${esc(t("dev.search"))}" value="${esc(DV.q)}">
        <select class="bdsn" id="dvrace" aria-label="${esc(t("dev.race"))}"><option value="">${t("dev.raceAll")}</option>${races.map((r) => `<option value="${r}"${DV.race === r ? " selected" : ""}>${esc(dvRaceName(r))}</option>`).join("")}</select>
        <button type="button" class="btn ${DV.compact ? "primary" : "ghost2"}" id="dvcompact" aria-pressed="${DV.compact}" title="${esc(t("dev.compactTitle"))}">${t("dev.compact")}</button>
        <select class="bdsn${DV.who ? " on" : ""}" id="dvwho" aria-label="${esc(t("dev.whoTitle"))}" title="${esc(t("dev.whoTitle"))}"><option value="">✋ ${t("dev.whoAll")}</option><option value="me"${DV.who === "me" ? " selected" : ""}>✋ ${t("dev.mine")}</option>${devs.filter((x) => x !== me()).map((x) => `<option value="${esc(x)}"${DV.who === x ? " selected" : ""}>👤 ${esc(x.split("#")[0])}</option>`).join("")}<option value="none"${DV.who === "none" ? " selected" : ""}>${t("dev.whoNone")}</option></select>
        ${DV.q.trim() || DV.race || DV.who ?`<span class="muted small">${t("dev.found", { n: found, m: all })}</span>` : ""}</div>
      <datalist id="dvpatches">${d.patches.map((x) => `<option value="${esc(x)}">`).join("")}</datalist><datalist id="dvsubs">${["Balance Changes", "Heroes", "Bug Fixes", "Reworks", "New"].map((x) => `<option value="${x}">`).join("")}</datalist>
      ${DV.note ? `<section class="panel dvpn"><div class="blsech"><h2>${t("dev.notesFor", { p: esc(patch) })}</h2><span class="muted small">${t("dev.notesHint")}</span></div>
        <div class="dvpnw"><div class="dvpvw"><span class="blcmph">${t("dev.preview")}</span><div class="panel md dvpv">${md ? mdHtml(md) : `<p class="muted">${t("dev.notesNone")}</p>`}</div></div>
          <label class="dvpvw"><span class="blcmph">Markdown</span><textarea class="bdsn dvmd" rows="16" spellcheck="false">${esc(md || "")}</textarea></label></div>
        <div class="blformb"><span class="mgerr" role="alert" id="dvnerr"></span>${md ? "" : `<span class="muted">${t("dev.notesNone")}</span>`}
          ${cl ? `<span class="muted small">${t("dev.clExists", { p: esc(patch), s: t("mp." + (cl === "published" ? "published" : "draft")) })}</span><a class="btn ghost2" href="/admin/map">${t("dev.clOpen")}</a>` : ""}
          <button type="button" class="btn ghost2" id="dvcopy">${t("bal.ok.copy")}</button>
          ${d.canChangelog && !cl ? `<button type="button" class="btn primary" id="dvdraft"${md ? "" : " disabled"}>${t("dev.clDraft")}</button>` : ""}</div></section>` : ""}
      <div class="dvboard">${cols.map(([k, e, cs, ps, add]) => `<section class="dvcol dv-${k}" data-col="${k}"><h3><span aria-hidden="true">${e}</span> ${k === "patch" ? (patch ? t("dev.col.patch", { p: esc(patch) }) : t("dev.col.nopatch")) : t("dev.col." + k)} <span class="muted small">${cs.length + ps.length}</span>${k === "patch" && canArch ? `<button type="button" class="btn ghost2 dvarch" data-arch="1" title="${esc(t("dev.archTitle", { p: patch }))}">🗄 ${t("dev.arch")}</button>` : ""}${add ? `<button type="button" class="btn ghost2 dvadd" data-add="${add}" aria-label="${esc(t("dev.add." + add))}" title="${esc(t("dev.add." + add))}">＋</button>` : ""}</h3>
        ${DV.edit === "new-" + add ? `<article class="panel dvcard dvediting">${dvForm({ kind: add, title: "", text: "", patch: "", section: "global", race: "", sub: "", color: "" }, patch)}</article>` : ""}
        ${k === "patch" && DV.edit === "new-patch" ? `<article class="panel dvcard dvediting">${dvForm({ kind: "plan", title: "", text: "", patch, section: "global", race: "", sub: "", color: "" }, patch)}</article>` : ""}
        ${k === "patch" && inArch ? `<p class="dvarchd muted small">🗄 ${t("dev.archived", { p: esc(patch), n: inArch })} <button type="button" class="btn ${open ? "primary" : "ghost2"}" id="dvarchopen" aria-pressed="${!!open}">${t(open ? "dev.archHide" : "dev.archShow")}</button><button type="button" class="btn ghost2" data-arch="0">${t("dev.unarch")}</button></p>` : ""}
        ${cs.map(cardHtml).join("")}${ps.map(propHtml).join("")}
        ${k === "patch" && patch ? `<button type="button" class="btn ghost2 dvaddp" data-add="patch">＋ ${t("dev.add.inPatch")}</button>` : ""}
        ${!cs.length && !ps.length && !(k === "patch" && inArch) && String(DV.edit || "") !== "new-" + (add || k) ? `<p class="muted small dvempty">${t("dev.empty." + k)}</p>` : ""}</section>`).join("")}</div>`;
    wire();
  };
  const reload = async () => {
    try {
      await load();
    } catch (e) {
      return here() && (box.innerHTML = errorBox());
    }
    here() && render();
  };
  const fail = (el, e) => { const m = el && el.querySelector(".mgerr"); m ? m.textContent = DVERR(e.message) : alert(DVERR(e.message)); };
  const wire = () => {
    const pin = $("#dvpatch");
    pin.onchange = () => (patch = pin.value.trim(), DV.edit = null, reload());
    $("#dvnotebtn").onclick = () => (DV.note = !DV.note, render());
    // The archive: an archived patch picked becomes the board's patch, opened.
    const archSel = $("#dvarchsel"), archOpen = $("#dvarchopen");
    archSel && (archSel.onchange = () => archSel.value && (patch = archSel.value, DV.arch = !0, DV.edit = null, reload()));
    archOpen && (archOpen.onclick = () => (DV.arch = !DV.arch, render()));
    box.querySelectorAll("[data-arch]").forEach((b) => b.onclick = async () => {
      const on = b.dataset.arch === "1";
      if (on && !confirm(t("dev.archSure", { p: patch }))) return;
      b.disabled = !0;
      try {
        await DVAPI("archive", { patch, archive: on }), await reload();
      } catch (e) {
        b.disabled = !1, fail(null, e);
      }
    });
    // The preview follows the Markdown as it is touched up before copying or saving.
    const mdBox = box.querySelector(".dvmd");
    mdBox && (mdBox.oninput = () => box.querySelector(".dvpv").innerHTML = mdBox.value.trim() ? mdHtml(mdBox.value) : `<p class="muted">${t("dev.notesNone")}</p>`);
    // Typing in the search redraws the board a moment later, keeping the caret; a card being edited keeps its form.
    const q = $("#dvq");
    q.oninput = () => (DV.q = q.value, clearTimeout(DV.qt), DV.edit == null && (DV.qt = setTimeout(() => {
      if (!here()) return;
      const at2 = q.selectionStart;
      render();
      const q2 = $("#dvq");
      q2.focus(), q2.setSelectionRange(at2, at2);
    }, 200)));
    $("#dvrace").onchange = (e) => (DV.race = e.target.value, store.set("dvb.race", DV.race), render());
    $("#dvwho").onchange = (e) => (DV.who = e.target.value, store.set("dvb.who", DV.who), render());
    $("#dvcompact").onclick =() => (DV.compact = !DV.compact, store.set("dvb.compact", DV.compact ? "1" : ""), render());
    $("#dvcopy") && ($("#dvcopy").onclick = async (e) => {
      const txt = box.querySelector(".dvmd").value;
      try {
        await navigator.clipboard.writeText(txt);
      } catch {
        const ta = Object.assign(document.createElement("textarea"), { value: txt });
        document.body.append(ta), ta.select(), document.execCommand("copy"), ta.remove();
      }
      e.target.textContent = t("bal.ok.copied"), setTimeout(() => e.target.textContent = t("bal.ok.copy"), 1500);
    });
    // An admin saves the notes as the version's draft changelog, sorted into its sections as "Paste Markdown" does.
    $("#dvdraft") && ($("#dvdraft").onclick = async (e) => {
      const md = box.querySelector(".dvmd").value, sections = mpImport(md).sections;
      e.target.disabled = !0;
      try {
        const r = await fetch("/map/save", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ version: patch, title: "", released: Date.now(), sections, download: "", published: !1 }) });
        const j = await r.json().catch(() => null);
        if (!r.ok || !j || !j.changelog) throw new Error(j && j.error || "other");
        location.assign("/admin/map/" + j.changelog.id);
      } catch (err) {
        e.target.disabled = !1, $("#dvnerr").textContent = err.message === "version_taken" ? t("dev.clTaken") : DVERR(err.message);
      }
    });
    box.querySelectorAll("[data-add]").forEach((b) => b.onclick = () => (DV.edit = "new-" + b.dataset.add, render(), box.querySelector(".dvediting [name=title]").focus()));
    box.querySelectorAll(".dvform").forEach((f) => {
      const sec = f.querySelector("[name=section]");
      sec.onchange = () => f.querySelector(".dvrace").hidden = sec.value !== "races";
      f.querySelector("[data-cancel]").onclick = () => (DV.edit = null, render());
      f.onsubmit = async (e) => {
        e.preventDefault();
        const v = Object.fromEntries(new FormData(f)), id = +f.dataset.form || null, old = id && d.cards.find((c) => c.id === id);
        f.querySelector("[type=submit]").disabled = !0;
        try {
          await DVAPI("save", { ...v, color: v.color || "", ...(id ? { id, updated: old.updated } : {}) });
          DV.edit = null, await reload();
        } catch (err) {
          f.querySelector("[type=submit]").disabled = !1, fail(f, err);
        }
      };
    });
    box.querySelectorAll("[data-card]").forEach((el) => {
      const c = d.cards.find((x) => x.id === +el.dataset.card);
      // A ticked task is saved at once, over the card as the board read it (someone's newer edit refuses it).
      el.querySelectorAll("[data-ck]").forEach((b) => b.onchange = async () => {
        el.querySelectorAll("[data-ck]").forEach((x) => x.disabled = !0);
        try {
          await DVAPI("save", { ...c, id: c.id, text: dvToggle(c.text, +b.dataset.ck), updated: c.updated });
        } catch (err) {
          alert(DVERR(err.message));
        }
        await reload();
      });
      el.querySelectorAll("[data-c]").forEach((b) => b.onclick = async () => {
        const a = b.dataset.c;
        if (a === "edit") return DV.edit = c.id, render();
        if (a === "del" && !confirm(t("dev.delConfirm"))) return;
        const own = a === "take" ? await dvOwnerPick(b, c, devs) : null;
        if (a === "take" && !own) return;
        b.disabled = !0;
        try {
          a === "del" ? await DVAPI("delete", { id: c.id })
            : a === "done" ? await DVAPI("done", { id: c.id, done: !c.done })
            : a === "take" ? await DVAPI("take", { card: c.id, ...own })
            : await DVAPI("save", { ...c, id: c.id, patch: a === "topatch" ? patch : "", updated: c.updated });
          await reload();
        } catch (err) {
          b.disabled = !1, fail(el, err);
        }
      });
    });
    // Dragged to another column, a card or a proposal is moved as that column's button would move it.
    const clear = () => (DV.drag = null, box.classList.remove("dvdragging"), box.querySelectorAll(".dvok,.dvover,.dvlift").forEach((x) => x.classList.remove("dvok", "dvover", "dvlift")));
    box.querySelectorAll("[draggable=true]").forEach((el) => {
      el.ondragstart = (e) => {
        const x = el.dataset.card ? { c: d.cards.find((c) => c.id === +el.dataset.card) } : { p: d.proposals.find((p) => p.id === +el.dataset.prop) };
        if (DV.edit != null || box.classList.contains("dvbusy") || e.target.closest("button, input, textarea, select")) return e.preventDefault();
        DV.drag = { ...x, to: dropsOf(x) }, e.dataTransfer.effectAllowed = "move", e.dataTransfer.setData("text/plain", el.dataset.card ? "card " + el.dataset.card : "proposal " + el.dataset.prop);
        el.classList.add("dvlift"), box.classList.add("dvdragging"), DV.drag.to.forEach((k) => box.querySelector(`[data-col="${k}"]`).classList.add("dvok"));
      };
      el.ondragend = clear;
    });
    box.querySelectorAll("[data-col]").forEach((col) => {
      const ok = () => DV.drag && DV.drag.to.includes(col.dataset.col);
      col.ondragover = (e) => ok() && (e.preventDefault(), e.dataTransfer.dropEffect = "move", col.classList.add("dvover"));
      col.ondragleave = (e) => col.contains(e.relatedTarget) || col.classList.remove("dvover");
      col.ondrop = async (e) => {
        if (!ok()) return;
        e.preventDefault();
        const x = DV.drag, k = col.dataset.col;
        clear(), box.classList.add("dvbusy");
        try {
          x.c ? await moveCard(x.c, k) : await moveProp(x.p, k);
        } catch (err) {
          alert(x.c ? DVERR(err.message) : BLERR(err.message));
        }
        box.classList.remove("dvbusy"), await reload();
      };
    });
    // Proposals move through the Balance page's own marks, so Trello and the log follow them.
    box.querySelectorAll("[data-prop]").forEach((el) => {
      const p = d.proposals.find((x) => x.id === +el.dataset.prop);
      // The site's navigation drops a link's #p<id>, which the Balance page scrolls to: kept here.
      el.querySelector("a.dvtitle").onclick = (e) => e.button || e.ctrlKey || e.metaKey || e.shiftKey || (e.preventDefault(), e.stopPropagation(),
        history.pushState(null, "", "/balance#p" + p.id), dispatchEvent(new Event("w3l:route")));
      el.querySelectorAll("[data-p]").forEach((b) => b.onclick = async () => {
        const a = b.dataset.p, own = a === "take" ? await dvOwnerPick(b, p, devs) : null;
        if (a === "take" && !own) return;
        b.disabled = !0;
        try {
          a === "take" ? await DVAPI("take", { proposal: p.id, ...own })
            : a === "next" ? await BLAPI("verdict", { id: p.id, verdict: "next", note: p.note, patch })
            : a === "backlog" ? await BLAPI("verdict", { id: p.id, verdict: "backlog", note: p.note, patch: "" })
            : await BLAPI("done", { id: p.id, done: a === "done", ...(a === "done" ? { patch } : {}) });
          await reload();
        } catch (err) {
          b.disabled = !1, alert(BLERR(err.message));
        }
      });
    });
  };
  render();
}
// Who does a card or a proposal: the ✋ button opens the developers, me first, the one on it
// marked, and "nobody" to take whoever off; the choice as the take call's body, null when closed.
function dvOwnerPick(btn, x, devs) {
  const old = document.querySelector(".dvownpick");
  if (old) { old.remove(); if (old.dataset.for === String(x.id) + btn.dataset.c + btn.dataset.p) return Promise.resolve(null); }
  const list = [...new Set([me(), ...devs].filter(Boolean))];
  if (list.length < 2) return Promise.resolve({ take: x.owner !== me() });
  return new Promise((done) => {
    const pop = document.createElement("div");
    pop.className = "dvownpick", pop.dataset.for = String(x.id) + btn.dataset.c + btn.dataset.p, pop.setAttribute("role", "menu");
    pop.innerHTML = `<span class="muted small">${t("dev.assignTo")}</span>${list.map((bt) => `<button type="button" role="menuitem" class="btn ghost2${x.owner === bt ? " on" : ""}" data-to="${esc(bt)}">${x.owner === bt ? "✓ " : ""}${bt === me() ? "✋ " + t("dev.me", { n: esc(bt.split("#")[0]) }) : "👤 " + esc(bt.split("#")[0])}</button>`).join("")}
      ${x.owner ? `<button type="button" role="menuitem" class="btn ghost2" data-to="">✕ ${t("dev.nobody")}</button>` : ""}`;
    const close = (v) => (pop.remove(), document.removeEventListener("pointerdown", away, !0), done(v));
    const away = (e) => !pop.contains(e.target) && e.target !== btn && close(null);
    pop.onclick = (e) => {
      const b = e.target.closest("[data-to]");
      if (!b) return;
      const to = b.dataset.to;
      close(to === x.owner ? null : to ? { take: !0, to } : { take: !1 });
    };
    btn.insertAdjacentElement("afterend", pop), document.addEventListener("pointerdown", away, !0);
  });
}
