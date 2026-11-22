// Balance: for helpers only. Every race with its bonuses and tower upgrades from the
// knowledge base; a helper opens one and proposes a change (how it is now, how it
// should be, why), the other helpers vote for it or against it
// with a reason for a week, then the votes close it (green: accepted, red: rejected).
// The developer marks what becomes of it and grants helpers. /balance, /balance/<race>, /balance/<race>/<bonus>,
// by English names (/balance/night-elf/moonwell); a rawcode still works.
// mode: what the proposal form builds (rebalance, rework, concept); cat: the proposals shown.
const BL = { state: "open", data: null, mode: "rebalance", cat: "all", grp: null }, BL_VERDICTS = ["next", "backlog", "wontfix", "cancel_other", "cancel_expired"], BL_STATUS_BTNS = ["cancelled", "rejected"], BL_MODES = ["rebalance", "rework", "concept"];
// Every item icon seen on the page by its code, so a card's chosen icon is found wherever it was loaded from.
const BLICO = new Map();
const blSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M5 20h14M4 8h16M4 8l-2.5 6h5zM20 8l-2.5 6h5z"/></svg>';
const BLERR = (e) => t("bal.err." + e) !== "bal.err." + e ? t("bal.err." + e) : t("tl.err.other");
const blAccess = () => AUTH.user && AUTH.user.balance || null;
// Who marked a proposal: a player, or Trello when the card was moved on the board.
const blBy = (by) => by ? `<a class="blvn" href="${href("player", by)}">${esc(by.split("#")[0])}</a>` : `<span class="blvn">${t("bal.trello.by")}</span>`;
async function BLAPI(pathq, body) {
  const r = await fetch("/balancevotes/" + pathq, body ? { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body) } : { headers: { Accept: "application/json" }, cache: "no-store" });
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
const blSlug = (s) => String(s || "").toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
// A tooltip as plain text with its line breaks, to start "how it is now" from.
const blPlain = (s) => String(s || "").replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]*>/g, "").split("\n")
  .map((l) => l.replace(/\s+/g, " ").trim()).join("\n").replace(/\n{3,}/g, "\n\n").trim();
// A race's bonuses and tower upgrades from the latest knowledge base:
// { kind, c, name, slug, desc, now, ico(size) }; one whose name is not unique in its
// race keeps its rawcode as the slug.
const blItem = (pack, kind) => (x) => ({ kind, raw: x, c: x.id, name: kbName(x), slug: blSlug(kbName(x)), desc: x.description || "",
  mk: [x.description || "", Array.isArray(x.cost) && x.cost.some((v) => v) ? t("bal.cost") + ": " + x.cost.filter((v) => v != null).join(" / ") : "",
    Array.isArray(x.timers) && x.timers.some((v) => v) ? t("kb.s.researchTime") + ": " + x.timers.filter((v) => v != null).join(" / ") : ""].filter(Boolean).join("<br>"),
  now: [kbName(x), blPlain(x.description), Array.isArray(x.cost) && x.cost.some((v) => v) ? t("bal.cost") + ": " + x.cost.filter((v) => v != null).join(" / ") : "",
    Array.isArray(x.timers) && x.timers.some((v) => v) ? t("kb.s.researchTime") + ": " + x.timers.filter((v) => v != null).join(" / ") : ""].filter(Boolean).join("\n"),
  ico: (s) => kbIcon(pack, x.id, s, kbName(x)),
  // The card as the Races tab shows it.
  card: () => kind === "hero" ? kbHeroCard(pack, x) : kind === "upgrade" ? kbUpgrade(pack, x) : kbCard(pack, x) });
const blUnique = (list) => list.map((b) => (!b.slug || list.filter((o) => o.slug === b.slug).length > 1) ? { ...b, slug: b.c } : b);
// The fourth hero, trained in the barracks, is the race's Super Unit: still a hero to the
// server, shown in a group of its own (group).
const blMagic = (list) => [...new Set((list || []).filter((x) => x && x.id).map((x) => x.id))].map((id) => {
  const lv = list.filter((x) => x.id === id), price = (k) => lv.length > 1 ? lv.map((x) => Array.isArray(x[k]) ? x[k][0] : x[k]) : lv[0][k];
  return { ...lv[0], name: String(lv[0].name || "").replace(/\s*\((?:<[^>]*>)*\s*Lv\.?\s*\d+\s*(?:<[^>]*>)*\)/i, ""),
    description: lv.map((x) => `<b>${w3Plain(x.name)}</b><br>${x.description || ""}`).join("<br><br>"), cost: price("cost"), timers: price("timers") };
});
// The map version Balance shows the races of: the one the site owner set (/balancevotes/version),
// otherwise the newest; "" is the base pack.
const blVerOk = (vers, v) => v === "" || vers.history.includes(v);
const blLatest = () => blLatest.p ||= Promise.all([kbFetch("versions"), BLAPI("version").catch(() => ({ version: null }))])
  .then(([vers, s]) => s.version != null && blVerOk(vers, s.version) ? s.version : vers.history.includes(vers.latest) ? vers.latest : "").catch(() => "");
// The version line under the Balance title; the owner picks the version there.
async function blVerBox(box, redraw) {
  if (!box) return;
  const [vers, ver] = await Promise.all([kbFetch("versions"), blLatest()]).catch(() => [null, ""]);
  if (!vers) return;
  const label = (v) => v || vers.current, owner = AUTH.user && AUTH.user.role === "owner";
  box.innerHTML = `${t("bal.version")}: ${owner ? `<select id="blversel" aria-label="${esc(t("bal.version"))}">${["", ...vers.history].map((v) => `<option value="${esc(v)}"${v === ver ? " selected" : ""}>${esc(label(v))}</option>`).join("")}</select> <span class="blvermsg"></span>` : `<b>${esc(label(ver))}</b>`}`;
  const sel = box.querySelector("#blversel");
  sel && (sel.onchange = async () => {
    try {
      await BLAPI("version", { version: sel.value });
      blLatest.p = null, redraw && redraw();
    } catch (er) {
      box.querySelector(".blvermsg").textContent = t("bal.versionErr");
    }
  });
}
async function blItems(race, ver = "") {
  const useVer = ver || await blLatest(), pack = await kbRace(race, useVer), d = pack.data, item = (kind) => blItem(pack, kind);
  // A newer map version may not list the abilities inside the bonus buildings: they come from the base pack then.
  const basePack = useVer ? await kbRace(race, "").catch(() => null) : null;
  // The buildings that research an upgrade (the ones listing it), by their names without the level.
  const hosts = new Map(), walk = (v) => {
    if (Array.isArray(v)) return v.forEach(walk);
    if (!v || typeof v !== "object") return;
    if (Array.isArray(v.upgrades) && v.name) v.upgrades.forEach((u) => { const s = hosts.get(u) || hosts.set(u, new Set()).get(u); s.add(kbName(v).replace(/\s*\(.*?\)\s*$/, "")); });
    else Object.values(v).forEach(walk);
  };
  walk(d.buildings);
  const bld = (x) => [...(hosts.get(x.id) || [])][0] || "";
  return blUnique([...(d.bonuses || []).map(item("bonus")), ...(d.towerUpgrades || []).map((x) => ({ ...item("upgrade")(x), bld: bld(x) })),
    // The main building's upgrades (melee, armor, range): upgrades to the server too, in a group of their own.
    ...Object.values(d.baseUpgrades || {}).filter((x) => x && x.id).map((x) => ({ ...item("upgrade")(x), group: "main", bld: bld(x) })),
    // The magic research (the casters' spells): the map lists each level apart, one research of them all here.
    ...blMagic(d.magic).map((x) => ({ ...item("upgrade")(x), group: "magic", bld: bld(x) })),
    ...(d.heroes || []).map((x, i) => ({ ...item("hero")(x), ...(i === 3 ? { group: "super" } : {}) })), ...[d.t1spell, d.t2spell].filter((x) => x && x.id).map(item("skill")),
    // The castle auras: fortress skills to the server (kind skill), a group of their own on the page.
    ...(d.auras || []).filter((x) => x && x.id).map((x) => ({ ...item("skill")(x), group: "aura" })),
    // The abilities inside a bonus building (Glory for Anime): fortress skills to the server too, in a group of their own, named after the bonus.
    ...(d.bonuses || []).filter((b) => b.id !== "nef0").flatMap((b) => {
      const own = (b.spells || []).length ? { pk: pack, sp: b.spells } : { pk: basePack, sp: basePack && ((basePack.data.bonuses || []).find((y) => y.id === b.id) || {}).spells };
      if (!own.pk || !(own.sp || []).length) return [];
      const plain = (s) => String(s || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(), seen = new Set([plain(b.description)]);
      return own.sp.filter((s) => s && s.id && s.name && !seen.has(plain(s.description)) && seen.add(plain(s.description)))
        .map((s) => { const it = blItem(own.pk, "skill")(s), nm = kbName(b).replace(/\s*\[.*$/, "") + ": " + it.name.replace(/\s*\[[^\]]*\]\s*$/, ""); return { ...it, name: nm, slug: blSlug(nm), group: "bspell" }; });
    }),
    // The items of the hero a bonus building replaces a hero with: fortress skills to the server too, in a group of their own, named after the hero (an item two heroes share is one).
    ...(() => {
      const seen = new Set();
      return (d.bonuses || []).flatMap((b) => {
        const un = (b.unit && (b.unit.items || []).length ? b : ((basePack && (basePack.data.bonuses || []).find((y) => y.id === b.id)) || b)).unit;
        return ((un && un.items) || []).filter((s) => s && s.id && !seen.has(s.id) && seen.add(s.id)).map((s) => {
          const it = blItem(pack, "skill")(s), nm = kbName(b).replace(/\s*\[.*$/, "") + ": " + it.name;
          return { ...it, name: nm, slug: blSlug(nm), group: "hitem" };
        });
      });
    })()]);
}
// The units and heroes of a race a reworked or new bonus can replace.
async function blRaceInfo(race) {
  const d = (await kbRace(race, await blLatest())).data, units = d.units || {};
  return { units: ["melee", "range", "mage", "siege", "air", "catapult"].filter((k) => units[k]).map((k) => ({ k, name: kbName(units[k]) })), heroes: (d.heroes || []).map(kbName) };
}
// What every race shares, by its address: /balance/shrines, /balance/ultimates.
const BL_SHARED = { shrines: "shrine", ultimates: "ultimate" };
async function blShared(kind) {
  const pack = await kbFetch(kind === "shrine" ? "misc" : "ultimates");
  return blUnique(((kind === "shrine" ? pack.data.shrines : pack.data.pickers) || []).map(blItem(pack, kind)));
}
// A proposal's items come from its race, or from the shared list of its kind.
const blScopeOf = (p) => p.race || p.kind, blScopeItems = (scope) => BL_SHARED[scope + "s"] ? blShared(scope) : blItems(scope);
// A proposal's name and icon as the compact view of a group shows them.
const blTitle = (p, item) => blSplit(p.text).n || (item ? item.name : p.kind === "race" ? codeName(p.race) : p.code);
const blIcon = (p, item, size) => { const pick = blSplit(p.text).i && BLICO.get(blSplit(p.text).i) || item; return pick ? pick.ico(size) : p.race ? icon(p.race, size) : ""; };
// The groups the authors made: one per author and name.
function blGroupsOf(list) {
  const map = new Map();
  for (const p of list) {
    if (!p.group) continue;
    const key = p.by + "|" + p.group.toLowerCase();
    map.has(key) || map.set(key, { by: p.by, name: p.group, items: [] });
    map.get(key).items.push(p);
  }
  return [...map.values()].sort((a, b) => Math.max(...b.items.map((p) => p.at)) - Math.max(...a.items.map((p) => p.at)));
}
// The group of a proposal picked from the author's own groups, or a new name typed.
const blGroupField = (author, cur) => {
  const names = [...(BL.byAuthor && BL.byAuthor.get(author) || [])];
  cur && !names.some((n) => n.toLowerCase() === cur.toLowerCase()) && names.push(cur);
  return `<span class="blgpick"><select class="bdsn" data-gsel><option value="">${t("bal.noGroup")}</option>${names.map((n) => `<option value="${esc(n)}"${n.toLowerCase() === String(cur || "").toLowerCase() ? " selected" : ""}>${esc(n)}</option>`).join("")}<option value="__new">＋ ${t("bal.newGroup")}</option></select><input class="bdsn" data-gin maxlength="60" hidden placeholder="${esc(t("bal.newGroupPh"))}"></span>`;
};
const blGroupValue = (root) => { const s = root.querySelector("[data-gsel]"); return s.value === "__new" ? root.querySelector("[data-gin]").value.trim() : s.value; };
function blGroupWire(root) {
  const s = root.querySelector("[data-gsel]"), i = root.querySelector("[data-gin]");
  s.onchange = () => { i.hidden = s.value !== "__new"; i.hidden || i.focus(); };
}
const blCount = (n) => n ? `<span class="bdn">${n}</span>` : "";
const blOpen = (list, f) => list.filter((p) => p.open && f(p)).length;
// A proposal with no time limit closes at the end of time (see UNLIMITED on the server).
const blUnlimited = (p) => p.closes > 8e15, blDays = (p) => blUnlimited(p) ? 7 : Math.max(1, Math.round((p.closes - p.at) / 864e5));
function blShort(p) {
  if (blUnlimited(p)) return t("bal.noLimit");
  const h = Math.max(0, Math.ceil((p.closes - Date.now()) / 36e5));
  return h >= 48 ? t("bal.daysShort", { n: Math.ceil(h / 24) }) : t("bal.hoursShort", { n: Math.max(1, h) });
}
function blLeft(p) {
  if (blUnlimited(p)) return t("bal.noLimit");
  const h = Math.max(0, Math.ceil((p.closes - Date.now()) / 36e5));
  return h >= 48 ? t("bal.daysLeft", { n: Math.ceil(h / 24) }) : t("bal.hoursLeft", { n: Math.max(1, h) });
}
// One proposal: subject, text, the tally, ballots (reasons against stand out), and
// the discussion, and the voting, verdict and delete controls the viewer has.
// The card text in the game's markup; a plain text from before gets its line breaks.
const blMk = (s) => /<br|<span|<hr/i.test(s) ? s : String(s).replace(/\n/g, "<br>");
// The two texts side by side with the changed words marked, as in the changelog: removed on the left, added on the right.
function blDiff(a, b) {
  const tok = (s) => [...s.matchAll(new RegExp(W3_TOKEN.source + "|\\s+|[^\\s<]+|<", "gi"))].map((m) => m[0]), x = tok(blMk(a)), y = tok(blMk(b)), n = x.length, m = y.length;
  if (n * m > 4e6) return [blMk(a), blMk(b)];
  const L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = x[i] === y[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const word = (s) => /^[^\s<]/.test(s) || s === "<", put = (s, cls) => word(s) ? `<span class="diff ${cls}">${s}</span>` : s;
  let l = "", r = "", i = 0, j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && x[i] === y[j]) l += x[i], r += y[j], i++, j++;
    else if (j >= m || (i < n && L[i + 1][j] >= L[i][j + 1])) l += put(x[i++], "removed");
    else r += put(y[j++], "added");
  }
  // The spaces between two changed words are filled too, so a changed phrase is one block.
  const join = (s) => s.replace(/<\/span>(\s+)<span class="diff (removed|added)">/g, "$1");
  return [join(l), join(r)];
}
// A proposal's card text may start with a line {"n": title, "i": icon code}: the title and the icon the author chose.
function blSplit(text) {
  const m = /^\{\{(\{.*\})\}\}\n?/.exec(String(text || ""));
  let meta = {};
  if (m) try { meta = JSON.parse(m[1]) || {}; } catch {}
  return { n: String(meta.n || ""), i: String(meta.i || ""), h: meta.h === 0 ? 0 : 1, mk: m ? text.slice(m[0].length) : String(text || "") };
}
// An item's card as the Races tab draws it, around the text of the proposal. `edit`: the title, the icon and the text can be changed.
function blCardOf(item, meta, mk, edit, map, mark) {
  const pick = meta.i && (map && map.get(meta.i) || BLICO.get(meta.i)) || item, name = meta.n || (item ? item.name : "");
  const nm = mark ? `<span class="diff ${mark}">${esc(name)}</span>`.replace(/<span class="diff (\w+)">/, (_, c) => `<span class="cl-${c}">`) : esc(name);
  const ico = pick ? pick.ico(48) : edit ? '<span class="blnoico">+</span>' : "";
  return `<article class="kbcard blprev"${edit ? ` data-icon="${esc(pick ? pick.c : "")}"` : ""}>${edit ? `<button type="button" class="blicon" title="${esc(uiText("Значок","Icon"))}">${ico}</button>` : ico}<div class="kbbody"><h3${edit ? ' class="blname" contenteditable="true" spellcheck="false"' : ""}>${edit ? esc(name) : nm}</h3><div class="w3txt blw3"${edit ? ' contenteditable="true" spellcheck="false"' : ""}>${fmtW3(mk)}</div></div></article>`;
}
// What the card holds as the proposal's text.
function blCardText(art) {
  const body = blSerial(art.querySelector(".blw3")), n = art.querySelector(".blname").innerText.replace(/\s+/g, " ").trim();
  const hl = art.closest(".blform, .bledit"), on = hl && hl.querySelector(".blhlc");
  return `{{${JSON.stringify({ n, i: art.dataset.icon || "", ...(on && !on.checked ? { h: 0 } : {}) })}}}\n` + body;
}
// An old proposal whose code is no longer an item of its race is found again by name: the title it was saved
// with, or the first lines of its text. Its code becomes the item's, so counts and searches see it.
function blRelink(p, map) {
  if (!map || !map.size || p.kind !== "race" && map.has(p.code)) return;
  const norm = (s) => String(s || "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ""), A = blSplit(p.before), B = blSplit(p.text);
  const head = (s) => blPlain(blMk(s).replace(/<br\s*\/?>/gi, "\n")).split("\n").filter(Boolean).slice(0, 2);
  const cands = [A.n, B.n, ...head(A.mk), ...head(B.mk), p.code].map(norm).filter(Boolean), items = [...map.values()];
  // A proposal filed under the race itself is moved to the item only on the exact name.
  const hit = items.find((x) => cands.includes(norm(x.name))) || p.kind !== "race" && items.find((x) => norm(x.name).length >= 5 && cands.some((c) => c.includes(norm(x.name))));
  hit && (p.code = hit.c, p.kind === "race" && (p.kind = hit.kind));
}
function blCard(p, item, itemMap) {
  const A0 = blSplit(p.before), B0 = blSplit(p.text), cardEdit = (p.mode || "rebalance") !== "concept" && !blParseCard(p.text) && p.before && p.text, beforeCard = (p.mode || "rebalance") !== "concept" && !!p.before, ctor = (p.mode || "rebalance") === "rework" ? blCardFields(p.text) : null, afterCard = cardEdit || !!ctor, afterData = ctor ? { ...B0, n: ctor.v.name, i: "", mk: blCtorMk(ctor) } : { ...B0, n: B0.n || (item ? item.name : p.code) };
  const dev = blAccess() === "developer", subj = p.kind === "race" ? `${icon(p.race, 32)}<b>${esc(codeName(p.race))}</b>`
    : `${item ? item.ico(32) : p.race ? icon(p.race, 32) : ""}<b>${esc(item ? item.name : p.code)}</b><span class="muted small">${p.race ? esc(codeName(p.race)) + " · " : ""}${t("bal.kind." + (item && item.group || p.kind))}</span>`;
  // A rebalance of an item shows its card from the Races tab as "Now".
  const cardNow = item && item.card && (p.mode || "rebalance") === "rebalance";
  const made = (p.mode || "rebalance") === "rebalance" ? "" : blParseCard(p.text);
  const state = p.status ? `<span class="blstate rejected">${t("bal.verdict." + p.status)}</span>` : p.open ? `<span class="blstate open">${blShort(p)}</span>` : `<span class="blstate ${p.result}">${t("bal.result." + p.result)}</span>`;
  const verdict = p.verdict ? `<div class="blverdict v-${p.verdict.mark}"><b>${p.verdict.mark === "next" ? '<svg class="blri blchk" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : p.verdict.mark === "wontfix" ? '<svg class="blri blchk" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' : ""}${t("bal.verdict." + p.verdict.mark)}</b>${p.patch && !p.done ? `<span class="blpatch">${esc(p.patch)}</span>` : ""}<span class="blballots blrow"><span class="blauthn"><svg class="blri" viewBox="0 0 24 24" aria-hidden="true">${NAV_ICO.builds}</svg>${blBy(p.verdict.by)}</span></span>${p.verdict.note ? `<span class="blvnote">${esc(p.verdict.note)}</span>` : ""}</div>` : "";
  // Votes: a compact row of the two buttons with their counts, and the voters in a row of their own.
  const ballots = p.ballots.length ? `<ul class="blballots blrow">${p.ballots.map((b) => `<li class="bl-${b.vote}"><svg class="blri" viewBox="0 0 24 24" aria-hidden="true"><title>${t("bal.role." + (b.access === "developer" ? "developer" : "helper"))}</title>${NAV_ICO[b.access === "developer" ? "builds" : "lab"]}</svg><a class="blvn" href="${href("player", b.by)}">${esc(b.by.split("#")[0])}</a></li>`).join("")}</ul>` : "";
  const voting = p.canVote ? `<div class="blvrow"><button type="button" class="blvb up${p.myVote === "for" ? " on" : ""}" data-v="for" title="${esc(t("bal.for"))}">▲ ${p.votes.for}</button>
      <button type="button" class="blvb dn${p.myVote === "against" ? " on" : ""}" data-v="against" title="${esc(t("bal.against"))}">▼ ${p.votes.against}</button>
      ${p.myVote ? `<button type="button" class="blvb" data-v="" title="${esc(t("bal.withdraw"))}" aria-label="${esc(t("bal.withdraw"))}">↺</button>` : ""}</div>
      <div class="blwhy" hidden><textarea class="bdsn" rows="2" maxlength="1000" placeholder="${esc(t("bal.whyPh"))}"></textarea><button type="button" class="btn primary" data-v="against!">${t("bal.sendAgainst")}</button></div>`
    : `<div class="blvrow"><span class="blvb static blfor">▲ ${p.votes.for}</span><span class="blvb static blag">▼ ${p.votes.against}</span></div>`;  // The author and developers correct the text in place.
  const grpset = p.mine || dev ? `<div class="blgrpset" hidden><span class="blcmph">${t("bal.group")}</span>${blGroupField(p.by, p.group || "")}<button type="button" class="btn ghost2" data-gsave>${t("bal.save")}</button></div>` : "";
  const editbox = p.canEdit ? `<div class="bledit" hidden><div class="bledrow">${grpset}<div class="bldays"><label><span class="blcmph">${t("bal.voteDays")}</span><input class="bdsn" type="number" min="1" max="365" data-days value="${blDays(p)}"${blUnlimited(p) ? " disabled" : ""}></label><label class="blunl"><input type="checkbox" data-unl${blUnlimited(p) ? " checked" : ""}> ${t("bal.noLimitOpt")}</label></div><label><span class="blcmph">${t("bal.cat")}</span><select class="bdsn" data-f="mode">${BL_MODES.map((m) => `<option value="${m}"${(p.mode || "rebalance") === m ? " selected" : ""}>${t("bal.mode." + m)}</option>`).join("")}</select></label></div>
      ${beforeCard || afterCard ? `${blTools(B0.h !== 0)}<div class="blcmp blcmpf"><div class="blbefore"><span class="blcmph">${t("bal.before")}</span>${beforeCard ? `<div class="blcardbox" data-f="before">${blCardOf(item, { ...A0, n: A0.n || (item ? item.name : p.code) }, A0.mk, !0, itemMap)}</div>` : `<textarea class="bdsn" data-f="before" rows="6">${esc(p.before)}</textarea>`}</div><span class="blarrow" aria-hidden="true">→</span><div class="blafter"><span class="blcmph">${t("bal.after")}</span>${afterCard ? `<div class="blcardbox" data-f="text">${blCardOf(item, afterData, afterData.mk, !0, itemMap)}</div>` : `<textarea class="bdsn" data-f="text" rows="8">${esc(p.text)}</textarea>`}</div></div>` : `<label><span class="blcmph">${t("bal.before")}</span><textarea class="bdsn" data-f="before" rows="4">${esc(p.before)}</textarea></label>
      <label><span class="blcmph">${t("bal.after")}</span><textarea class="bdsn" data-f="text" rows="6">${esc(p.text)}</textarea></label>`}
      <label><span class="blcmph">${t("bal.reason")}</span><textarea class="bdsn" data-f="reason" rows="2">${esc(p.reason)}</textarea></label>
      <div class="blformb"><button type="button" class="btn ghost2" data-edit-cancel>${t("bal.cancel")}</button><button type="button" class="btn primary" data-edit-save>${t("bal.save")}</button></div></div>` : "";
  const devbox = dev ? `<details class="bldev"><summary>${t("bal.mark")}</summary><div class="bldevf"><select class="bdsn" aria-label="${esc(t("bal.mark"))}"><option value="">${t("bal.noMark")}</option>${BL_VERDICTS.map((v) => `<option value="${v}"${p.verdict && p.verdict.mark === v ? " selected" : ""}>${t("bal.verdict." + v)}</option>`).join("")}</select>      <input class="bdsn blmarknote" maxlength="500" placeholder="${esc(t("bal.markNote"))}" value="${esc(p.verdict ? p.verdict.note : "")}"><button type="button" class="btn primary" data-mark>${t("bal.save")}</button></div></details>` : "";
  // The discussion: any helper, its author too, comments on it apart from voting.
  // Reasons given with a vote against join the discussion, in time order; the nick takes the colour of the vote.
  // An answer stands under the comment its thread started from, naming whom it answers.
  const all = [...p.notes.map((n) => ({ ...n, key: "n:" + n.id })), ...p.ballots.filter((b) => b.comment).map((b) => ({ by: b.by, access: b.access, at: b.at, text: b.comment, vote: b.vote, key: "v:" + b.by }))].sort((a, b) => a.at - b.at);
  const byKey = new Map(all.map((n) => [n.key, n])), rootOf = (n) => { let r = n, k = 0; while (r.replyTo && byKey.has(r.replyTo) && k++ < 50) r = byKey.get(r.replyTo); return r; };
  const kids = new Map();
  all.forEach((n) => { const r = rootOf(n); r !== n && (kids.get(r) || kids.set(r, []).get(r)).push(n); });
  const nli = (n, sub) => `<li class="${(() => { const b = n.vote ? n : p.ballots.find((x) => x.by === n.by); return b ? "nv-" + b.vote : ""; })()}${sub ? " blreply" : ""}" data-key="${esc(n.key)}"><svg class="blri" viewBox="0 0 24 24" aria-hidden="true"><title>${t("bal.role." + (n.access === "developer" ? "developer" : "helper"))}</title>${NAV_ICO[n.access === "developer" ? "builds" : "lab"]}</svg><a class="blvn" href="${href("player", n.by)}">${esc(n.by.split("#")[0])}</a>${sub && byKey.has(n.replyTo) ? `<span class="muted small blrto">↪ ${esc(byKey.get(n.replyTo).by.split("#")[0])}</span>` : ""}<span class="muted small">${fdate(n.at)}</span><button type="button" class="btn ghost2 blreplyb" data-reply="${esc(n.key)}" data-who="${esc(n.by.split("#")[0])}" title="${esc(t("bal.reply"))}">↩ ${t("bal.reply")}</button>${n.canDelete ? `<button type="button" class="btn ghost2 blunnote" data-unnote="${n.id}" aria-label="${esc(t("tl.delete"))}">✕</button>` : ""}<p>${esc(n.text)}</p></li>`;
  const notes = `<div class="blcomp blnotes"><span class="blcmph">${t("bal.discussion")}${all.length ? " · " + all.length : ""}</span>${all.length ? `<ul>${all.filter((n) => rootOf(n) === n).map((r) => nli(r) + (kids.get(r) || []).map((k) => nli(k, 1)).join("")).join("")}</ul>` : ""}
      <div class="blreplyto" hidden><span class="muted small"></span><button type="button" class="btn ghost2" data-unreply aria-label="${esc(t("bal.cancel"))}">✕</button></div>
      <div class="blnotef"><textarea class="bdsn" rows="1" maxlength="1000" placeholder="${esc(t("bal.notePh"))}"></textarea><button type="button" class="btn ghost2" data-note>${t("bal.send")}</button></div></div>`;
  return `<article class="panel blcard${p.open ? "" : " " + p.result}" id="p${p.id}" data-id="${p.id}">
    <div class="blhead"><span class="blsubj">${subj}</span>${dev ? `<input class="bdsn blpatchtop" maxlength="24" placeholder="${esc(t("bal.patchPh"))}" aria-label="${esc(t("bal.done.patch"))}" value="${esc(p.patch || "")}">` : ""}<span class="blmode m-${p.mode || "rebalance"}">${t("bal.mode." + (p.mode || "rebalance"))}</span>${state}<span class="blacts">${p.trello && dev ? `<a class="btn ghost2 bltrello" href="${esc(p.trello)}" target="_blank" rel="noopener" title="${esc(t("bal.trello.card"))}">Trello</a>` : ""}${dev ? `<details class="blstatmenu"><summary class="btn ${p.done || p.status ? "primary" : "ghost2"}">${t("bal.status")}</summary><div class="blstatlist"><button type="button" class="btn ${p.done ? "primary" : "ghost2"} bldonebtn" data-done="${p.done ? 1 : 0}" aria-pressed="${!!p.done}" title="${esc(t(p.done ? "bal.done.undo" : "bal.done.mark"))}">✓&nbsp; ${t("bal.done.tab")}</button>${BL_STATUS_BTNS.map((v) => `<button type="button" class="btn ${p.status === v ? "primary" : "ghost2"}" data-vbtn="${v}" aria-pressed="${p.status === v}" title="${esc(t("bal.verdict." + v))}">${v === "cancelled" ? "✋" : "✕"}&nbsp; ${t("bal.verdict." + v)}</button>`).join("")}</div></details>` : ""}${dev && (p.done || !p.open) ? `<button type="button" class="btn ghost2" data-wip title="${esc(t("bal.wipTitle"))}">WIP</button>` : ""}${p.canEdit || p.mine || dev ? `<button type="button" class="btn ghost2" data-edit>${t("bal.edit")}</button>` : ""}${p.canDelete ? `<button type="button" class="btn ghost2 tldel" data-del>${t("tl.delete")}</button>` : ""}</span></div>
    <p class="blauthor"><span class="blballots blrow"><span class="blauthn"><svg class="blri" viewBox="0 0 24 24" aria-hidden="true">${NAV_ICO[p.byAccess === "developer" ? "builds" : "lab"]}</svg><a class="blvn" href="${href("player", p.by)}">${esc(p.by.split("#")[0])}</a></span></span><span class="blmeta muted small">${p.group ? `<span class="blgtag">${esc(p.group)}</span> · ` : ""}${fdate(p.at)}${p.edited ? ` · ${t("bal.edited")} ${fdate(p.edited)}` : ""}</span></p>
    <div class="blshow">${!made && (p.mode || "rebalance") !== "concept" && p.before && p.text ? ((l, r) => { const A = A0, B = B0, nm = (m) => m.n || (item ? item.name : p.code), diff = B0.h !== 0 && nm(A) !== nm(B), map = itemMap; return `<div class="blcmp"><div class="blbefore"><span class="blcmph">${t("bal.before")}</span>${blCardOf(item, { ...A, n: nm(A) }, l, !1, map, diff ? "removed" : "")}</div><span class="blarrow" aria-hidden="true">→</span><div class="blafter"><span class="blcmph">${t("bal.after")}</span>${blCardOf(item, { ...B, n: nm(B) }, r, !1, map, diff ? "added" : "")}</div></div>`; })(...(B0.h === 0 ? [blMk(A0.mk), blMk(B0.mk)] : blDiff(A0.mk, B0.mk))) : p.before || cardNow ? `<div class="blcmp"><div class="blbefore"><span class="blcmph">${t("bal.before")}</span>${cardNow ? `<div class="blnow">${item.card()}</div>` : blCardOf(item, { ...A0, n: A0.n || (item ? item.name : p.code) }, A0.mk, !1, itemMap)}</div><span class="blarrow" aria-hidden="true">→</span><div class="blafter"><span class="blcmph">${t("bal.after")}</span>${made || `<p>${esc(p.text)}</p>`}</div></div>` : made || `<p class="bltext">${esc(p.text)}</p>`}</div>
    ${editbox}
    ${p.reason ? `<p class="blreason"><span class="blcmph"><b>${t("bal.reason")}</b> <span class="blhint">${uiText("(комментарий, дополнительная информация)","(comment, additional info)")}</span></span>${esc(p.reason)}</p>` : ""}
    <div class="blvbar">${voting}${ballots}</div>${p.done ? `<div class="blverdict v-done"><b><svg class="blri blchk" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>${t("bal.done.badge")}</b>${p.done.patch ? `<span class="blpatch">${esc(p.done.patch)}</span>` : ""}<span>${fdate(p.done.at)}</span><span class="blballots blrow"><span class="blauthn bl-for"><svg class="blri" viewBox="0 0 24 24" aria-hidden="true">${NAV_ICO.builds}</svg>${blBy(p.done.by)}</span></span></div>` : ""}${verdict}${notes}${devbox}
    ${p.canEdit ? "" : grpset}
    <div class="blfoot"><span class="mgerr" role="alert"></span></div></article>`;
}

// The editable card back to the game's markup: colours, sizes, bold and line breaks.
function blSerial(root) {
  const hex = (c) => { c = String(c || "").trim(); const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(c); return m ? "#" + [1, 2, 3].map((i) => (+m[i]).toString(16).padStart(2, "0")).join("") : /^#[0-9a-f]{6}$/i.test(c) ? c : ""; };
  const walk = (n) => {
    let s = "";
    n.childNodes.forEach((c) => {
      if (c.nodeType === 3) return void (s += c.nodeValue.replace(/\u00a0/g, " "));
      if (c.nodeType !== 1) return;
      const tag = c.tagName;
      if (tag === "BR") s += "<br>";
      else if (tag === "HR") s += "<hr>";
      else if (tag === "DIV" || tag === "P") { const inner = walk(c); s += (s && !s.endsWith("<br>") ? "<br>" : "") + inner; }
      else {
        let inner = walk(c);
        if (!inner) return;
        const col = hex(c.style.getPropertyValue("--c") || c.style.color || (tag === "FONT" ? c.getAttribute("color") : "")), px = parseInt(c.style.fontSize) || 0;
        if (px) inner = `<span class="w3-size" style="font-size:${px}px;">${inner}</span>`;
        if (col) inner = `<span class="w3-colored" style="color:${col};">${inner}</span>`;
        if (tag === "B" || tag === "STRONG" || c.style.fontWeight === "bold" || +c.style.fontWeight >= 600) inner = `<span class="w3-bold">${inner}</span>`;
        s += inner;
      }
    });
    return s;
  };
  return walk(root).replace(/(<br>)+$/, "").trim();
}
const BL_COLORS = ["#ffcc00", "#ff0000", "#ff8000", "#00ff00", "#00ffff", "#1c86ee", "#a020f0", "#ffdead", "#ffffff", "#9a9a9a"], BL_SIZES = [12, 14, 16, 18, 22, 28];
const blTools = (on = !0) => `<div class="bltool" role="toolbar"><label class="blhl"><input type="checkbox" class="blhlc"${on ? " checked" : ""}> ${uiText("Подсвечивать изменения","Highlight changes")}</label><button type="button" class="btn ghost2" data-cmd="bold"><b>B</b></button>${BL_COLORS.map((c) => `<button type="button" class="blsw" data-col="${c}" style="background:${c}" aria-label="${c}"></button>`).join("")}
  <select class="bdsn blsize" aria-label="${esc(uiText("Размер","Size"))}"><option value="">Aa</option>${BL_SIZES.map((n) => `<option>${n}</option>`).join("")}</select><button type="button" class="btn ghost2" data-cmd="removeFormat" aria-label="${esc(uiText("Очистить","Clear"))}">✕</button></div>`;
function blToolsWire(box) {
  box.querySelectorAll(".bltool").forEach(blToolWire);
}
function blToolWire(bar) {
  const ed = () => { const n = getSelection().anchorNode, el = n && (n.nodeType === 1 ? n : n.parentElement); return el && el.closest(".blw3"); };
  bar.addEventListener("mousedown", (e) => e.target.closest("select") || e.preventDefault());
  bar.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || !ed()) return;
    document.execCommand("styleWithCSS", false, true);
    b.dataset.col ? document.execCommand("foreColor", false, b.dataset.col) : document.execCommand(b.dataset.cmd);
  });
  bar.querySelector(".blsize").onchange = (e) => {
    const box2 = ed(), px = +e.target.value;
    if (!box2 || !px) return;
    document.execCommand("styleWithCSS", false, false), document.execCommand("fontSize", false, "7");
    box2.querySelectorAll('font[size="7"]').forEach((f) => { const sp = document.createElement("span"); sp.style.fontSize = px + "px", sp.innerHTML = f.innerHTML, f.replaceWith(sp); });
    e.target.value = "";
  };
  // Pressing a toolbar select loses the selection: keep the last one inside an editor.
  let saved = null;
  document.addEventListener("selectionchange", () => { if (ed()) saved = getSelection().getRangeAt(0).cloneRange(); });
  bar.querySelector(".blsize").addEventListener("mousedown", () => { if (saved) { const s = getSelection(); s.removeAllRanges(), s.addRange(saved); } });
}
