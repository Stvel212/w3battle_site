// Knowledge base: the race tabs (overview, fortress, towers, bonuses, units, heroes).
const KB_RACE_TABS = ["overview", "fort", "towers", "bonuses", "units", "heroes", "stats"];
function kbUpgradeIndex(d) {
  const m = {};
  [...Object.values(d.baseUpgrades || {}), ...(d.towerUpgrades || []), ...(d.magic || [])].forEach((u) => u && u.id && (m[u.id] = u));
  return m;
}
// Levels of one building side by side: a column per level, a row per stat.
function kbLevelTable(list) {
  if (!list || !list.length) return "";
  const row = (label, f) => `<tr><th>${label}</th>${list.map((u) => `<td class="n">${f(u)}</td>`).join("")}</tr>`;
  return `<div class="kbscroll"><table class="kbtbl kblv"><thead><tr><th></th>${list.map((u) => `<th class="n">${esc(kbName(u))}</th>`).join("")}</tr></thead><tbody>
    ${row(t("kb.s.hp"), (u) => kbNum(u.hp) + (u.hpReg && +u.hpReg ? `<small> +${kbNum(u.hpReg)}</small>` : ""))}
    ${row(t("kb.s.def"), (u) => `${kbNum(u.def)} <small>${kbT("def", u.defType)}</small>`)}
    ${row(t("kb.s.atk"), (u) => `${kbNum(u.atk)} <small>${kbT("atk", u.atkType)}</small>`)}
    ${row(t("kb.s.range"), (u) => kbNum(u.atkRange))}
    ${row(t("kb.s.speed"), (u) => kbNum(u.atkSpeed))}
    ${list.some((u) => u.cost) ? row(t("kb.s.cost"), (u) => kbNum(u.cost)) : ""}
    ${row(t("kb.s.bounty"), (u) => kbNum(u.bounty))}</tbody></table></div>`;
}
function kbSkillList(pack, skills) {
  const list = (skills || []).filter((s) => s && (s.name || s.description));
  return list.length ? `<ul class="kbskills">${list.map((s) => kbSkill(pack, s)).join("")}</ul>` : "";
}
// Skills each level of a building gains, listed once per distinct skill.
function kbLevelSkills(pack, list) {
  const seen = new Set(), all = [];
  (list || []).forEach((u) => (u.skills || []).forEach((s) => {
    const k = kbName(s);
    s && (s.name || s.description) && !seen.has(k) && (seen.add(k), all.push(s));
  }));
  return kbSkillList(pack, all);
}
function kbUpgradeIcons(pack, ids, idx) {
  const list = (ids || []).filter((id) => idx[id]);
  return list.length ? `<div class="kbups"><span class="lbl">${t("kb.h.upgrades")}</span>${list.map((id) => kbIcon(pack, id, 28, kbName(idx[id]))).join("")}</div>` : "";
}
// `compact`: laid out as a hero card (cost and bounty beside the text, then bars and
// icon pairs), as the Races (beta) tooltips show it.
function kbUnitCard(pack, u, idx, compact) {
  const tags = (u.tags || []).filter((x) => typeof x == "string");
  const more = (tags.length ? `<div class="kbmeta">${t("kb.s.tags")}: ${tags.map(esc).join(", ")}</div>` : "") + kbUpgradeIcons(pack, u.upgrades, idx) +
    (kbSkillList(pack, u.skills) ? `<details class="kbmore"><summary>${t("kb.h.skills")}</summary>${kbSkillList(pack, u.skills)}</details>` : "");
  if (!compact) return kbCard(pack, u, kbStats(u) + more);
  return `<article class="kbcard kbunit">${kbIcon(pack, u.id, 48, kbName(u))}<div class="kbbody">
    <h3>${esc(kbName(u))}${kbKey(u) ? ` <kbd>${kbKey(u)}</kbd>` : ""}</h3>${kbHeroDesc(u)}${kbHeroStats(u)}${more}</div></article>`;
}
// A hero's numbers as in the game's own panel: hit point and mana bars stacked, then
// icon + value pairs, then the three attributes (the main one in gold). A unit has no
// attributes, and its attack cooldown is its own (a hero's grows with agility).
function kbHeroStats(h) {
  const has = (v) => v != null && String(v).trim() !== "-" && kbNum(v) !== "—", reg = (v) => v && v !== " - " && +v ? ` <small>+${kbNum(v)}/${t("kb.s.sec")}</small>` : "";
  const bar = (cls, key, label, v, r) => `<div class="kbbar ${cls}" title="${esc(label)}">${kbNum(v)}${reg(r)}</div>`;
  const pair = (key, label, v, tip) => `<div class="kbpair" title="${esc(tip || label)}">${kbStatIcon(key, label)}<span>${v}</span></div>`;
  const secs = (v) => kbNum(v) + " " + t("kb.s.sec");
  const pairs = [
    has(h.atk) && pair("atk", t("kb.s.atk"), kbNum(h.atk), `${t("kb.s.atk")}: ${kbT("atk", h.atkType)}`),
    pair("def", t("kb.s.def"), kbNum(h.def), `${t("kb.s.def")}: ${kbT("def", h.defType)}`),
    h.weaponType && h.weaponType !== "_" && pair("weapon", t("kb.s.weapon"), `${kbNum(h.atkRange)}`, `${kbT("weapon", h.weaponType)} · ${t("kb.s.range")}`),
    (h.atkBase || h.str == null && h.atkSpeed) && pair("baseSpeed", t("kb.s.baseSpeed"), secs(h.atkBase || h.atkSpeed))
  ].filter(Boolean).join("");
  const attr = h.str == null ? "" : ["str", "agi", "int"].map((a) => `<div class="kbattr${h.stat === a ? " main" : ""}" title="${esc(t("kb.s." + a) + (h.stat === a ? " · " + t("kb.s.main") : ""))}">${kbStatIcon(a, t("kb.s." + a))}<b>${kbNum(h[a])}<small>+${kbNum(h[a + "Lvl"])}</small></b></div>`).join("");
  return `<div class="kbhs"><div class="kbbars">${bar("hp", "hp", t("kb.s.hp"), h.hp, h.hpReg)}${has(h.mp) ? bar("mp", "mp", t("kb.s.mp"), h.mp, h.mpReg) : ""}</div>
    <div class="kbpairs">${pairs}</div>${attr ? `<div class="kbattrs">${attr}</div>` : ""}</div>`;
}
// The map's "Role: X" line sits beside the "Hero Unit" line; the cost and the bounty
// follow it, one per line, in that right-hand column.
const KB_ROLE_RE = /(?:<br\s*\/?>\s*)?<span class="w3-colored"[^>]*>\s*Roles?:\s*<\/span>(?:\s*<span class="w3-colored"[^>]*>[^<]*<\/span>)+\s*(?:<br\s*\/?>)?/i;
function kbHeroDesc(h) {
  const raw = String(h.description || ""), m = KB_ROLE_RE.exec(raw), body = m ? raw.slice(0, m.index) + raw.slice(m.index + m[0].length) : raw;
  const line = (key, label, v) => `<div class="kbhline" title="${esc(label)}">${kbStatIcon(key, label)}<span>${v}</span></div>`;
  const side = (m ? `<div class="kbhline">${fmtW3(m[0].replace(/^(?:<br\s*\/?>\s*)+|(?:<br\s*\/?>\s*)+$/gi, ""))}</div>` : "") +
    (h.cost ? line("cost", t("kb.s.cost"), kbNum(h.cost)) : "") + (h.bounty ? line("bounty", t("kb.s.bounty"), kbNum(h.bounty)) : "");
  // Only the lines before the first blank one sit beside the column, so it hugs them
  // instead of the widest line further down.
  const cut = /(?:<br\s*\/?>\s*){2,}/.exec(body), head = cut ? body.slice(0, cut.index) : body, rest = cut ? body.slice(cut.index + cut[0].length) : "";
  return body || side ? `<div class="kbhdesc"><div class="w3txt">${fmtW3(head)}</div>${side ? `<div class="w3txt kbhside">${side}</div>` : ""}</div>${rest ? `<div class="w3txt kbhrest">${fmtW3(rest)}</div>` : ""}` : "";
}
// The text and the numbers sit in two columns in the Races (beta) tooltip on wide screens.
// A hero's skills and the items a bonus hero comes by at its hero levels (Lv4/8/14/20),
// each a folded list.
function kbHeroLists(pack, h) {
  const skills = (h.skills || []).filter((s) => s && s.name), items = (h.items || []).filter((s) => s && s.name);
  return (skills.length ? `<details class="kbmore"><summary>${t("kb.h.skills")} (${skills.length})</summary><ul class="kbskills">${skills.map((s) => kbSkill(pack, s)).join("")}</ul></details>` : "") +
    (items.length ? `<details class="kbmore"><summary>${t("kb.h.items")} (${items.length})</summary><ul class="kbskills">${items.map((s) => kbSkill(pack, { ...s, name: `${t("kb.s.lv")} ${s.level}${s.choice ? ` (${t("kb.s.choice")})` : ""}: ${kbName(s)}` })).join("")}</ul></details>` : "");
}
function kbHeroCard(pack, h) {
  return `<article class="kbcard kbhero">${kbIcon(pack, h.id, 64, kbName(h))}<div class="kbbody">
    <h3>${esc(h.fullName ? w3Plain(h.fullName) : kbName(h))}${kbKey(h) ? ` <kbd>${kbKey(h)}</kbd>` : ""}</h3>
    <div class="kbhcols"><div class="kbhtext">${kbHeroDesc(h)}</div><div class="kbhnums">${kbHeroStats(h)}
    ${kbHeroLists(pack, h)}</div></div></div></article>`;
}
function kbRaceTab(pack, tab) {
  const d = pack.data, idx = kbUpgradeIndex(d), b = d.buildings || {};
  if (tab === "overview") {
    const spells = [d.t1spell, d.t2spell].filter((s) => s && s.name).map((s) => kbCard(pack, s, kbSpellMeta(s)));
    return kbSection(t("kb.h.spells"), kbGrid(spells)) + kbSection(t("kb.h.magic"), kbGrid((d.magic || []).map((u) => kbUpgrade(pack, u))));
  }
  if (tab === "fort") {
    const forts = b.fort || [];
    return kbSection(t("kb.h.fortLv"), `<div class="panel">${kbLevelTable(forts)}</div>${kbLevelSkills(pack, forts) ? `<div class="panel pad">${kbLevelSkills(pack, forts)}</div>` : ""}`) +
      kbSection(t("kb.h.auras"), kbGrid((d.auras || []).map((a) => kbCard(pack, a)))) +
      kbSection(t("kb.h.baseUp"), kbGrid(Object.values(d.baseUpgrades || {}).map((u) => kbUpgrade(pack, u))));
  }
  if (tab === "towers") {
    const tw = b.tower;
    return kbSection(t("kb.h.tower"), tw ? kbGrid([kbUnitCard(pack, tw, idx)]) : "") +
      kbSection(t("kb.h.towerUp"), kbGrid((d.towerUpgrades || []).map((u) => kbUpgrade(pack, u))));
  }
  if (tab === "bonuses") {
    const groups = (d.bonusBuildings || []).map((bb) => ({ bb, list: (d.bonuses || []).filter((x) => x.buildingId === bb.id) })).filter((g) => g.list.length);
    const rest = (d.bonuses || []).filter((x) => !(d.bonusBuildings || []).some((bb) => bb.id === x.buildingId));
    return kbSection(t("kb.h.bonusBld"), groups.map((g) => `<h3 class="kbsub">${kbIcon(pack, g.bb.id, 28, kbName(g.bb))}${esc(kbName(g.bb))}</h3>${kbGrid(g.list.map((x) => kbCard(pack, x)))}`).join("") + (rest.length ? kbGrid(rest.map((x) => kbCard(pack, x))) : ""));
  }
  if (tab === "units") {
    const order = ["melee", "range", "mage", "siege", "air", "catapult"], u = d.units || {};
    const barr = b.barrack || [];
    return kbSection(t("kb.h.barracks"), `<div class="panel">${kbLevelTable(barr)}</div>${kbLevelSkills(pack, barr) ? `<div class="panel pad">${kbLevelSkills(pack, barr)}</div>` : ""}`) +
      kbSection(t("kb.h.units"), kbGrid(order.filter((k) => u[k]).concat(Object.keys(u).filter((k) => !order.includes(k))).map((k) => kbUnitCard(pack, u[k], idx))));
  }
  if (tab === "heroes") return kbSection(t("kb.h.heroes"), `<div class="kbheroes">${(d.heroes || []).map((h) => kbHeroCard(pack, h)).join("")}</div>`);
  return "";
}
