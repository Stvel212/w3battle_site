// Knowledge base: map data (races, artifacts, ultimates, general rules) loaded on demand
// from the static files tools/kb-import.mjs writes to web/kb.
// Earlier map versions (tools/kb-versions.mjs) are served from /assets/kb-v1/<version>
// ("1.58b fix2" from 1.58b-fix2); "" is the latest.
// Their URLs carry the build's digest of /assets/kb-v1, served immutable: a rebuilt version is fetched anew.
const KB_ROOT = "__SITE_ASSETS__/kb", KB = { files: {} }, KB_REV = "?r=__KB_REVISION__";
const kbBase = (ver) => ver ? `/assets/kb-v1/${encodeURIComponent(ver.replace(/ /g, "-"))}` : KB_ROOT;
function kbFetch(name, ver = "") {
  const id = ver + "/" + name;
  return KB.files[id] || (KB.files[id] = window.fetch(kbBase(ver) + "/" + name + ".json" + (ver ? KB_REV : ""), { headers: { Accept: "application/json" } }).then((r) => {
    if (!r.ok) throw new Error("kb " + r.status);
    return r.json();
  }).then((pack) => (pack.base = kbBase(ver), pack.q = ver ? KB_REV : "", pack)).catch((e) => {
    delete KB.files[id];
    throw e;
  }));
}
async function kbRace(code, ver = "") {
  const idx = await kbFetch("index", ver), key = idx.races[code];
  if (!key) throw new Error("kb race " + code);
  return kbFetch(key, ver);
}
// Map tooltips carry a small subset of HTML: line breaks, rules and colored spans.
// Everything else is escaped. The numbers are put in the texts as the data is built (tools/kb-text-numbers.mjs);
// one nobody knows is still named there (<ACs8,Dur1>, <AHtc,DataC1,%> for a share in percent) and becomes an ellipsis.
// The end of a colour the map closed twice ("|r") shows nothing, as in the game.
// Changelogs also mark what was removed or added: <span class="diff removed|added">.
const W3_TOKEN = /<br\s*\/?>|<hr\s*\/?>|<span class="w3-colored" style="color:\s*#([0-9a-fA-F]{6})(?:[0-9a-fA-F]{2})?;?">|<span class="diff (added|removed)">|<span class="w3-size" style="font-size:(\d{1,2})px;">|(<span class="w3-bold">)|<\/span>|<[!-;=?-~]{4},[A-Za-z0-9]+(?:,%)?>/gi;
function fmtW3(s) {
  s = String(s ?? "").replace(/\|r/gi, "");
  let out = "", open = 0, last = 0, afterBr = !1;
  // The two spaces after a line break indent the lines under an ability, as in the game: kept as non-breaking spaces.
  const seg = (x) => esc(afterBr ? x.replace(/^ {2,}/, (sp) => "\u00a0".repeat(sp.length)) : x);
  for (const m of s.matchAll(W3_TOKEN)) {
    const x = s.slice(last, m.index);
    out += seg(x), last = m.index + m[0].length;
    const tok = m[0].toLowerCase();
    // Opening a coloured span right after the break keeps the indent for the text inside it.
    if (x) afterBr = !1;
    if (tok.startsWith("<br")) afterBr = !0, out += "<br>";
    else if (tok.startsWith("<hr")) out += '<hr class="w3hr">';
    else if (tok === "</span>") open > 0 && (out += "</span>", open--);
    else if (m[1]) out += `<span class="w3c" style="--c:#${m[1].toLowerCase()}">`, open++;
    else if (m[2]) out += `<span class="cl-${m[2].toLowerCase()}">`, open++;
    else if (m[3]) out += `<span style="font-size:${Math.min(40, Math.max(8, +m[3]))}px">`, open++;
    else if (m[4]) out += `<span style="font-weight:700">`, open++;
    else out += "…";
  }
  return out + seg(s.slice(last)) + "</span>".repeat(open);
}
const w3Plain = (s) => String(s ?? "").replace(/\|r/gi, "").replace(/<[!-;=?-~]{4},[A-Za-z0-9]+(?:,%)?>/g, "…").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
// A name without its level and hotkey. Some abilities come with the names of all their levels run together
// ("Bash - [Level 1],Bash - [Level 2],Bash - [Level 3]"): what stands before the first level is the name.
// Never cut at a comma: a bonus may have one of its own (Bwonsamdi, Loa of Death), and its address in Balance is made of the name.
const kbName = (o) => w3Plain(o && o.name).replace(/\s*-?\s*\[Level \d+\].*$/i, "").replace(/\s*-?\s*\[[^\]]{1,3}\]\s*$/, "").replace(/\s*\[[^\]]{1,3}\]\s*$/, "").trim() || (o && o.id) || "";
const kbKey = (o) => o && typeof o.hotkey === "string" && /^[A-Z]$/i.test(o.hotkey.trim()) ? o.hotkey.trim().toUpperCase() : "";
function kbIconId(pack, id) {
  const ic = pack && pack.icons || {};
  return ic[id] ? id : ic[id + "-1"] ? id + "-1" : id;
}
function kbIcon(pack, id, size = 40, title) {
  const ic = pack && pack.icons || {}, key = kbIconId(pack, id), r = ic[key], tt = esc(title || id);
  if (!r || !pack.sprite) return `<span class="kbi blank" style="width:${size}px;height:${size}px" role="img" aria-label="${tt}" title="${tt}">${esc(initials(title || id))}</span>`;
  const k = size / r[2], px = (v) => +(v * k).toFixed(2) + "px";
  return `<span class="kbi" role="img" aria-label="${tt}" title="${tt}" style="width:${size}px;height:${size}px;background-image:url(${pack.base || KB_ROOT}/img/${esc(pack.key)}.webp${pack.q || ""});background-size:${px(pack.sprite.w)} ${px(pack.sprite.h)};background-position:-${px(r[0])} -${px(r[1])}"></span>`;
}
const kbNum = (v) => v == null || v === "" || v === " - " || /NaN|undefined/.test(String(v)) ? "—" : typeof v == "number" ? fmtNum(Math.round(v * 100) / 100) : esc(String(v).trim());
function fmtNum(v) {
  return new Intl.NumberFormat(loc(), { maximumFractionDigits: 2 }).format(v);
}
const kbT = (group, v) => {
  const s = t("kb." + group + "." + v);
  return s === "kb." + group + "." + v ? esc(v) : s;
};
// Values that change by level ([50, 55, 60, null]) are shown as "50 / 55 / 60"; a constant once.
function kbLevels(arr, unit = "") {
  const a = (arr || []).filter((v) => v != null);
  if (!a.length) return "";
  return (a.every((v) => v === a[0]) ? [a[0]] : a).map((v) => kbNum(v) + unit).join(" / ");
}
// Hero cards label each stat with the game's own icon (web/img/stat-*.png) instead of its name.
const kbStatIcon = (key, label) => `<img class="kbsi${["atk", "def", "weapon", "baseSpeed"].includes(key) ? " kbsm" : ""}" src="__SITE_ASSETS__/img/stat-${key}.png" alt="${esc(label)}" title="${esc(label)}">`;
function kbStats(u, icons) {
  const rows = [], row = (key, label, v) => rows.push([icons ? kbStatIcon(key, label) : label, v]);
  u.cost && row("cost", t("kb.s.cost"), kbNum(u.cost));
  row("hp", t("kb.s.hp"), kbNum(u.hp) + (u.hpReg && u.hpReg !== " - " && +u.hpReg ? ` <span class="muted">+${kbNum(u.hpReg)} ${t("kb.s.reg")}</span>` : ""));
  u.mp != null && String(u.mp).trim() !== "-" && kbNum(u.mp) !== "—" && row("mp", t("kb.s.mp"), kbNum(u.mp) + (u.mpReg && +u.mpReg ? ` <span class="muted">+${kbNum(u.mpReg)} ${t("kb.s.reg")}</span>` : ""));
  row("def", t("kb.s.def"), `${kbNum(u.def)} <span class="muted">${kbT("def", u.defType)}</span>`);
  u.atk && String(u.atk).trim() !== "-" && row("atk", t("kb.s.atk"), `${kbNum(u.atk)} <span class="muted">${kbT("atk", u.atkType)}</span>`);
  u.weaponType && u.weaponType !== "_" && row("weapon", t("kb.s.weapon"), kbT("weapon", u.weaponType) + (u.atkRange ? ` · ${t("kb.s.range")} ${kbNum(u.atkRange)}` : ""));
  u.atkBase && row("baseSpeed", t("kb.s.baseSpeed"), kbNum(u.atkBase) + " " + t("kb.s.sec"));
  u.atkSpeed && row("speed", t("kb.s.speed"), kbNum(u.atkSpeed) + " " + t("kb.s.sec"));
  u.bounty && row("bounty", t("kb.s.bounty"), kbNum(u.bounty));
  return `<dl class="kbstats">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
}
function kbSpellMeta(s) {
  // Two fixed lines: cooldown and mana, then cast range (how far it is cast) and area
  // (what its effect covers), each named: Balkron asked to tell one from the other.
  const top = [], bottom = [];
  // A spell on one unit ("heal a friendly living unit") keeps the area of the spell it
  // copies (Holy Light: Healing Wave's bounce), which means nothing for it.
  const text = w3Plain(s.description);
  const single = /\b(?:a|one|target)\s+(?:friendly\s+|enemy\s+|allied\s+)?(?:living\s+|organic\s+|non-hero\s+)?(?:unit|hero)\b/i.test(text)
    && !/\b(?:area|aoe|around|nearby|radius|within|surrounding|bounces?|jumps?)\b/i.test(text);
  // A long list of levels breaks after a slash, but its last number never goes below alone, and the unit stays with it.
  const levels = (a) => kbLevels(a).replace(/ \//g, "&nbsp;/").replace(/\/ (?=[^/]*$)/, "/&nbsp;");
  const cd = levels(s.cooldown), cost = levels(s.cost), area = single ? "" : levels(s.area), range = levels(s.range);
  const lbl = (key, label, cls) => `${kbStatIcon(key, label).replace(cls, cls + " kbinl")} ${esc(label)}:`;
  cd && cd !== "0" && !/cooldown/i.test(s.description || "") && top.push(`${lbl("time", t("kb.s.cd"), 'class="kbsi')} ${cd}&nbsp;${t("kb.s.sec")}`);
  cost && cost !== "0" && top.push(`${lbl("mana", t("kb.s.mana"), 'class="kbsi')} ${cost}`);
  range && range !== "0" && bottom.push(`${lbl("weapon", t("kb.s.castRange"), 'class="kbsi kbsm')} ${range}`);
  area && area !== "0" && bottom.push(`${lbl("area", t("kb.s.area"), 'class="kbsi')} ${area}`);
  // A part ("Mana: 150 / 100 / 50") keeps together: the next one goes below when the card has no room for both, and
  // .kbmline then cuts off the dot before it.
  return [top, bottom].filter((p) => p.length).map((p) => `<div class="kbmeta kbmline">${p.map((x, i) => `<span>${i ? '<i class="kbdot"> · </i>' : ""}${x}</span>`).join("")}</div>`).join("");
}
// `color`: the colour the upgrade's own text names the spell in (Holy Light green).
function kbSkill(pack, s, color) {
  if (!s || !s.name && !s.description) return "";
  // A skill the map left unnamed shows its text alone, not its raw id.
  const nm = s.name ? kbName(s) : "";
  return `<li class="kbskill">${kbIcon(pack, s.id, 28, nm)}<div>${nm ? `<b${color ? ` class="own-ink" style="${ownInk(color)}"` : ""}>${esc(nm)}</b>` : ""}${kbKey(s) ? ` <kbd>${kbKey(s)}</kbd>` : ""}
    ${s.description ? `<div class="w3txt">${fmtW3(s.description)}</div>` : ""}${kbSpellMeta(s)}</div></li>`;
}
// One card per object: icon, name, hotkey, tooltip, then optional stats and extras.
function kbCard(pack, o, extra = "") {
  return `<article class="kbcard">${kbIcon(pack, o.id, 48, kbName(o))}<div class="kbbody">
    <h3>${esc(kbName(o))}${kbKey(o) ? ` <kbd>${kbKey(o)}</kbd>` : ""}</h3>
    ${o.description ? `<div class="w3txt">${fmtW3(o.description)}</div>` : ""}${extra}</div></article>`;
}
// The spells an upgrade lists are every ability that requires it, hidden copies the
// map's triggers cast included: only those an object of the race has are shown, or
// all of them when the race has none.
function kbUsedSpells(pack, list) {
  const spells = (list || []).filter((s) => s && (s.name || s.description));
  if (!pack.usedIds) {
    pack.usedIds = new Set();
    const walk = (o, key) => {
      if (Array.isArray(o)) return o.forEach((x) => walk(x, key));
      if (!o || typeof o !== "object" || key === "spells") return;
      typeof o.id === "string" && pack.usedIds.add(o.id);
      for (const [k, v] of Object.entries(o)) walk(v, k);
    };
    walk(pack.data);
  }
  const used = spells.filter((s) => pack.usedIds.has(s.id));
  return used.length ? used : spells;
}
// `gives`: the spells shown open under the upgrade instead of its folded list.
function kbUpgrade(pack, u, gives) {
  const n = Math.max((u.cost || []).length, (u.timers || []).length), lv = [];
  for (let i = 0; i < n; i++) lv.push(`<td class="n">${kbNum(u.cost && u.cost[i])}</td>`);
  const tm = [];
  for (let i = 0; i < n; i++) tm.push(`<td class="n">${kbNum(u.timers && u.timers[i])}</td>`);
  // The gold and time labels are the small coin and book icons (title: the label).
  const gold = kbStatIcon("cost", t("kb.s.gold")).replace('class="kbsi"', 'class="kbsi kbsm kbinl"'), time = kbStatIcon("time", t("kb.s.researchTime")).replace('class="kbsi"', 'class="kbsi kbsm kbinl"');
  const one = n === 1 ? `<div class="kbmeta">${gold} ${esc(t("kb.s.gold"))}: ${kbNum(u.cost && u.cost[0])}${u.timers && u.timers.length ? ` · ${time} ${esc(t("kb.s.researchTime"))}: ${kbNum(u.timers[0])} ${t("kb.s.sec")}` : ""}</div>` : "";
  // A spell the upgrade's text names takes the colour it is named in there; a spell an
  // earlier magic level gave (Lv3 lists Lv1's too), the colour of that level's text.
  const named = [u.description, ...((pack.data || {}).magic || []).map((m) => m.description)].join(" ");
  const colorOf = (sp) => {
    const nm = kbName(sp).replace(/\s*\((?:Lv\s*)?\d+\)\s*$/i, "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return nm ? new RegExp(`color:\\s*#([0-9a-f]{6})[0-9a-f]{0,2}"[^>]*>\\s*${nm}\\s*<`, "i").exec(named || "")?.[1] : null;
  };
  const tbl = n > 1 ? `<div class="kbscroll"><table class="kbtbl kbupt"><thead><tr><th>${t("kb.s.lv")}</th>${Array.from({ length: n }, (_, i) => `<th class="n">${i + 1}</th>`).join("")}</tr></thead>
    <tbody><tr><th>${gold}</th>${lv.join("")}</tr>${u.timers && u.timers.length ? `<tr><th>${time}</th>${tm.join("")}</tr>` : ""}</tbody></table></div>` : "";
  if (gives && gives.length) return kbCard(pack, u, one + tbl + `<ul class="kbskills kbgives">${gives.map((s) => kbSkill(pack, s, colorOf(s))).join("")}</ul>`);
  const spells = kbUsedSpells(pack, u.spells);
  return kbCard(pack, u, one + tbl + (spells.length ? `<details class="kbmore"><summary>${t("kb.h.skills")} (${spells.length})</summary><ul class="kbskills">${spells.map((s) => kbSkill(pack, s, colorOf(s))).join("")}</ul></details>` : ""));
}
function kbSection(title, body, hint) {
  return body ? `<section class="kbsec"><div class="sec-h"><h2>${title}</h2>${hint ? `<span class="muted small">${hint}</span>` : ""}</div>${body}</section>` : "";
}
const kbGrid = (items) => items.length ? `<div class="kbgrid">${items.join("")}</div>` : "";
// Tabs are plain links, so every tab has its own address and the back button works.
function kbTabs(items, cur, label) {
  return `<nav class="kbtabs" aria-label="${esc(label)}">${items.map(([k, text, url]) => `<a href="${url}"${k === cur ? ' aria-current="page"' : ""}>${text}</a>`).join("")}</nav>`;
}
