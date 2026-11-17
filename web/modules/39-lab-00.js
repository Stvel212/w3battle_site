// The knowledge base and statistics laid out like
// screborn.uk (a race strip, icon panels with tooltips, race charts), drawn from the
// same map data and recorded matches as the regular pages. /lab/race/<code>, /lab/stats, /lab/misc, /lab/artifacts,
// /lab/ultimates.
const LAB = { tips: [], pinned: null, mode: "metrics", sort: "wr", min: 1, race: null, rmode: "metrics", src: "w3c", ver: "", pc: [0, 100], mm: null, ref: 25, bsort: "wra", rsort: "rr", off: new Set() };
// The lobby MMR bounds of the statistics: typed MMR (mm, [from, to], either null
// for open) when set, else the percentiles pc of the sorted lobby MMRs; ±Infinity is open.
function labMmrBounds(sorted, pc, mm) {
  if (mm) return [mm[0] ?? -Infinity, mm[1] ?? Infinity];
  const [lo, hi] = pc, at = (p) => sorted[Math.min(sorted.length - 1, Math.floor(p / 100 * sorted.length))];
  return !sorted.length || lo === 0 && hi === 100 ? [-Infinity, Infinity] : [lo ? at(lo) : -Infinity, hi === 100 ? Infinity : at(hi)];
}
// Every race a player was offered, in order; all but the last were rerolled away.
function labOffers(p) {
  return p.rerolls && p.initRace ? [p.initRace, ...p.rerollRaces].slice(0, p.rerolls + 1) : [p.race];
}
// screborn's W3Champions games on Reborn 1.58 – 1.59a fix6, listed with the W3Champions games (tools/screborn-archive.mjs).
function labArchive() {
  return LAB.archive ||= fetch(KB_ROOT + "/archive.json").then((r) => r.json()).then(({ versions, codes, games }) => games.map((g, i) => {
    const c = (k) => k < 0 ? null : codes[k];
    return { id: "arch-" + i, src: "w3c", arch: !0, ver: versions[g[0]], status: "validated", hasStats: !0, t: g[1] * 1e3, dur: g[2] * 1e3, mmr: g[3] || null,
      players: g.slice(4).map((p, slot) => ({ slot, tag: "", race: c(p[0]), place: p[1] || null, alive: p[2] * 1e3, mmr: p[3] || null, rerolls: p[4],
        bonus: [c(p[5]), c(p[6])], aura: c(p[7]), ult: c(p[8]), initRace: c(p[9]), rerollRaces: p.slice(10).map(c) })) };
  })).catch((e) => {
    throw LAB.archive = null, e;
  });
}
// Races in the order the map's race picker shows them, faction by faction.
const LAB_PICK = ["A196", "A198", "A193", "A19J", "A197", "A19A", "A194", "A19C", "A19D", "A195", "A19E", "A19F", "A19G", "A19L",
  "A199", "A19B", "A19H", "A19K", "A190", "A191", "A192", "A19I"];
const labRaceCodes = () => FACTIONS.flatMap((f) => Object.keys(G.races).filter((c) => G.races[c].f === f))
  .sort((a, b) => (LAB_PICK.indexOf(a) + 1 || 99) - (LAB_PICK.indexOf(b) + 1 || 99));
// A race's address is its English name (/lab/race/night-elf); a rawcode still works.
const labSlug = raceSlug;
const labCode = (s) => G.races[s] ? s : labRaceCodes().find((c) => labSlug(c) === String(s || "").toLowerCase());
function labStrip(cur, base) {
  return `<nav class="labstrip" aria-label="${esc(t("nav.races"))}">${labRaceCodes().map((c) => `<a href="${base}${labSlug(c)}"${c === cur ? ' aria-current="page"' : ""} title="${esc(codeName(c))}">${icon(c, 50)}</a>`).join("")}</nav>`;
}
// An icon that shows its tooltip on hover and keeps it open on click (touch screens).
// The command card's keys, row by row: a hotkey names its cell.
const LAB_KEYS = ["Q", "W", "E", "R", "A", "S", "D", "F", "Z", "X", "C", "V"];
// Command card icons, and the building icon by a panel's title.
const LAB_ICO = 50, LAB_HEAD = 32;
function labIco(pack, o, html, size = LAB_ICO, hotkey = o && o.hotkey) {
  if (!o || !o.id) return "";
  const n = LAB.tips.push(html) - 1, hk = String(hotkey || "").replace(/<[^>]*>/g, "").trim().toUpperCase();
  return `<button type="button" class="labico" data-tip="${n}" data-id="${esc(o.id)}"${hk ? ` data-hk="${esc(hk)}"` : ""} aria-label="${esc(kbName(o))}">${kbIcon(pack, o.id, size, kbName(o))}</button>`;
}
// Icons on the game's 4x3 command card, as the game places them: each in its
// hotkey's cell, one whose cell is taken further down the same column, icons
// without a hotkey in the free cells; reserved cells stay empty unless a hotkey
// names them, and rows left empty are dropped.
function labCells(items, reserved = []) {
  const cells = Array(LAB_KEYS.length).fill(void 0), loose = [], pushed = [];
  reserved.forEach((k) => cells[LAB_KEYS.indexOf(k)] = null);
  items.forEach((html) => {
    const at = LAB_KEYS.indexOf(/data-hk="([^"]*)"/.exec(html)?.[1]);
    if (at < 0) loose.push(html);
    else if (cells[at]) pushed.push([at, html]);
    else cells[at] = html;
  });
  pushed.forEach(([at, html]) => {
    let i = at % 4;
    while (cells[i] !== void 0) i += 4;
    cells[i] = html;
  });
  loose.forEach((html) => {
    const i = cells.findIndex((c) => c === void 0);
    i < 0 ? cells.push(html) : cells[i] = html;
  });
  const rows = [];
  for (let i = 0; i < cells.length; i += 4) {
    const row = [0, 1, 2, 3].map((c) => cells[i + c]);
    row.some(Boolean) && rows.push(row.map((c) => c || '<span class="labgap"></span>').join(""));
  }
  return rows.join("");
}
const labTipSkill = (pack, s) => `<ul class="kbskills">${kbSkill(pack, s)}</ul>`;
// A panel: its building's icon by the title, then labelled groups of command card
// icons ([label, items, reserved cells]).
function labPanel(title, head, groups) {
  const body = groups.filter(([, items]) => items.length).map(([label, items, reserved]) =>
    `${label ? `<div class="lablbl">${label}</div>` : ""}<div class="labicons labcmd">${labCells(items, reserved)}</div>`).join("");
  return body ? `<section class="labcard"><h2 class="labh">${head ? `<span class="labhico">${head}</span>` : ""}${title}</h2>${body}</section>` : "";
}
function labRaceBody(code, pack, R, B, A, S) {
  const d = pack.data, b = d.buildings || {}, idx = kbUpgradeIndex(d), r = G.races[code], s = R && R[code];
  LAB.tips = [];
  const card = (o) => kbCard(pack, o), up = (u) => kbUpgrade(pack, u), unit = (u) => kbUnitCard(pack, u, idx, true);
  // A magic level shows the spells it and the levels before it give, open.
  const magicUp = (m, i) => {
    const seen = new Set(), gives = (d.magic || []).slice(0, i + 1).flatMap((x) => x.gives || []).filter((s) => !seen.has(s.id) && seen.add(s.id));
    return kbUpgrade(pack, m, gives);
  };
  // A bonus or an aura with its picks and win rate in this version's recorded games.
  const statIco = (x, stats, key, html) => {
    // The map file and the replays can name one bonus by two codes (Lavablood Hurler: x00| and x010): with no record under its own
    // code, take the record of the bonus of the same name that the games use.
    const alias = () => {
      if (x.type !== "bonus") return;
      const nm = kbName(x);
      for (const [c, v] of stats) if (c !== x.id && !(d.bonuses || []).some((y) => y.id === c) && G.codes[c] && G.codes[c].k === "bonus" && G.codes[c].n === nm) return v;
    }, st = stats.get(x.id) || alias(), total = [...stats.values()].reduce((n, v) => n + v.picks, 0) || 1;
    const bars = (st) => `<div class="labstat"><div class="labbar" title="${esc(t("stats.col.picks"))}"><i style="width:${(st.picks / total * 100).toFixed(1)}%">${st.rnd == null ? "" : `<u style="width:${(st.rnd / (st.picks || 1) * 100).toFixed(1)}%"></u>`}</i></div>
      <p class="labbarl">${t("stats.col.picks")}: ${st.picks} / ${total} · ${fmtPct(pct(st.picks, total))}${st.rnd == null ? "" : ` · <span class="labrnd">${t("lab.rolled")}: ${st.rnd}</span> · <span class="labpk">${t("lab.chosen")}: ${st.picks - st.rnd}</span>`}</p>
      <div class="labbar" title="${esc(t("stats.col.wr"))}"><i class="wr" style="width:${Math.min(100, st.wr).toFixed(1)}%">${st.rnd == null || !st.wins ? "" : `<u class="wp" style="width:${(st.pickWins / st.wins * 100).toFixed(1)}%"></u><u class="wrn" style="width:${(st.rndWins / st.wins * 100).toFixed(1)}%"></u>`}</i></div>
      <p class="labbarl">${t("lab.wrAll")}: ${st.wins} / ${st.picks} · ${fmtPct(st.wr)}${st.rnd == null ? "" : ` · <span class="labwp">${t("lab.chosen")}: ${st.pickWins}</span> · <span class="labwn">${t("lab.rolled")}: ${st.rndWins}</span>`}</p>
      </div>`;
    const badge = st ? `<span class="labwr" title="${esc(t("stats.col.wr"))}">${fmtPct(st.wr)}</span>` : "";
    // A bonus that brings a unit ("Wizard replaces Mage") shows that unit's numbers.
    const brought = (x.unit ? `<div class="labbunit"><b>${esc(kbName(x.unit))}</b>${kbHeroStats(x.unit)}${x.unit.learnt || x.unit.items ? kbHeroLists(pack, x.unit) : ""}</div>` : "") +
      labBonusBuilding(pack, x);
    return labIco(pack, x, (html ?? kbCard(pack, x, brought)) + (st ? bars(st) : ""), LAB_ICO, key).replace("</button>", badge + "</button>");
  };
  // The picker's button position from the map wins: a tooltip may name the wrong key.
  // Two bonuses on one position (Venthyr's Source of Magic and Glory for Anime): the
  // one whose hotkey is that key keeps it, the other takes its hotkey's free cell.
  const posKey = (x) => Array.isArray(x.pos) ? LAB_KEYS[x.pos[1] * 4 + x.pos[0]] : x.hotkey, bonusList = d.bonuses || [];
  const taken = new Set(bonusList.map(posKey));
  const bonusKey = (x) => {
    const k = posKey(x);
    return k !== x.hotkey && LAB_KEYS.includes(x.hotkey) && !taken.has(x.hotkey) && bonusList.some((y) => y !== x && posKey(y) === k) ? x.hotkey : k;
  };
  const bonusIco = (x) => statIco(x, B, bonusKey(x));
  // The barracks train each kind of unit from its own key.
  const unitKeys = { melee: "A", range: "S", mage: "D", siege: "F", air: "E", catapult: "R" }, units = d.units || {};
  // The barracks' own skills; the Item Damage Bonus (a note on items, not a command) is no unit here.
  const barrackSkills = (((b.barrack || []).find((x) => (x.skills || []).length) || {}).skills || []).filter((x) => x.id !== "ULVL" && !/^Item Damage Bonus/i.test(kbName(x)));
  const fort = (b.fort || [])[1] || (b.fort || [])[0], barrack = (b.barrack || [])[0];
  // The map's trailing "Difficulty: X" line moves under the race name.
  // Some races misspell it ("Dificulty") or list "Created:" / "Reworked:" lines after it.
  const diffRe = /(?:<br\s*\/?>\s*)*<span class="w3-colored"[^>]*>\s*Diff?icult?y:\s*<\/span>\s*<span class="w3-colored"[^>]*>[^<]*<\/span>/i, descRaw = String(d.description || ""), diffM = diffRe.exec(descRaw), descNoDiff = diffM ? descRaw.slice(0, diffM.index) + descRaw.slice(diffM.index + diffM[0].length) : descRaw, descText = descNoDiff.replace(/^\s*[^<\n]*?\s-\s[^<\n]*?\[\w\]\s*(?:<br\s*\/?>\s*)?/i, "");
  const left = `<section class="labcard labrace"><div class="labrhd"><span class="labrico">${icon(code, 75)}</span>
    <div class="labrname"><h1>${esc(lang === "ru" ? r.ru : r.en)}</h1>${diffM ? `<div class="w3txt labrdiff">${fmtW3(diffM[0].replace(/^(?:<br\s*\/?>\s*)+/i, "").replace(/<\/span>\s*<span/i, "</span><br><span"))}</div>` : ""}</div>
    <a class="btn ghost labmore" href="${href("race", code)}">${t("lab.more")}</a></div>
    ${descText ? `<div class="w3txt">${fmtW3(descText)}</div>` : ""}
    ${lang === "ru" ? `<p class="labtrait">${esc(r.tr.ru)}</p>
    <p>${t("races.diff")}: <span class="diff d-${esc(r.diff)}">${esc(lang === "ru" && G.diff_ru[r.diff] || r.diff)}</span></p>` : ""}
    <div class="labkv"><div><b>${s ? s.picks : "—"}</b><span>${t("races.k.picks")}</span></div><div><b>${s && s.picks ? fmtPct(s.wr) : "—"}</b><span>${t("races.k.wr")}</span></div>
      <div><b>${s ? fmtNum1(s.place) : "—"}</b><span>${t("races.k.place")}</span></div></div></section>`;
  // What each icon works with, lit while it is hovered or held: an upgrade, the
  // units it improves and the bonuses that unlock it; a unit and its upgrades;
  // a bonus and the upgrades it unlocks.
  // The buildings in the panel headers count as units: Steel Arrowheads lights the
  // castle, the tower and the barracks it gives damage to.
  // The units bonuses bring stand in the barracks after its own; one with no
  // picture of its own shows its bonus's.
  // They go in the order of the units they replace ("Marksman replaces Crossbowman"):
  // melee, ranged, casters, then tiers 2 to 4, and a hero last.
  // The replaced unit is the one most of whose name opens the text after "replaces"
  // (the map writes "Snap Dragon" for "Train Snap Dragon").
  const tier = Object.keys(unitKeys), spaced = (s) => String(s || "").replace(/<[^>]*>/g, " "), words = (s) => spaced(s).toLowerCase().replace(/[^a-z' ]/g, " ").split(" ").filter((w) => w && w !== "train" && w !== "team");
  const rank = (x) => {
    const after = /replaces\s+(.*)/i.exec(spaced(x.description)), head = after ? words(after[1]).slice(0, 3) : [];
    let best = -1, score = 0;
    tier.forEach((k, i) => {
      const w = units[k] ? words(kbName(units[k])) : [], s = w.length ? w.filter((v) => head.includes(v)).length / w.length + (head[0] === w[0] ? 0.01 : 0) : 0;
      s > score && (score = s, best = i);
    });
    return score >= 0.5 ? best : /^[A-Z]/.test(x.unit.id) ? tier.length + 1 : tier.length;
  };
  const extra = (d.bonuses || []).filter((x) => x.unit && x.unit.id).map((x) => [rank(x), x]).sort((p, q) => p[0] - q[0]).map(([, x]) => {
    const ic = pack.icons || {}, bn = kbName(x).trim(), un = kbName(x.unit).trim();
    // "Dark Troll Berserker" brings the unit "Berserker": the bonus's own name and picture, not another race's unit of that id.
    if (un && bn.length > un.length && bn.toLowerCase().endsWith(un.toLowerCase()) && (ic[x.id] || ic[x.id + "-1"])) return { ...x.unit, id: x.id, icon: x.id, name: bn, by: x };
    return ic[x.unit.id] || ic[x.unit.id + "-1"] ? { ...x.unit, by: x } : { ...x.unit, id: x.id, icon: x.unit.id, by: x };
  });
  // A hero a bonus brings stands among the bonus units, not the race's heroes, and
  // names the hero it replaces (Nefarian replaces Ashmaw, Maxnar's title).
  const brought = new Set((d.bonuses || []).map((x) => x.unit && x.unit.id).filter(Boolean)), ownHeroes = (d.heroes || []).filter((h) => !brought.has(h.id));
  const replacedHero = (x) => {
    const after = /replaces\s+(.*)/i.exec(spaced(x.description)), head = after ? words(after[1]).slice(0, 3) : [];
    return ownHeroes.find((h) => [h.name, h.fullName].some((n) => {
      const w = words(n);
      return w.length && w.every((v) => head.includes(v));
    }));
  };
  // The barracks' extra unit (Human: the Rifleman Call to Arms brings), in the cell the
  // command card leaves free.
  const dops = d.extraUnits || [];
  const unitAll = [...Object.values(units), fort, b.tower, barrack, ...extra, ...dops].filter(Boolean), upAll = [...Object.values(d.baseUpgrades || {}), ...(d.towerUpgrades || []), ...(d.magic || [])];
  LAB.rel = {};
  upAll.forEach((u) => LAB.rel[u.id] = [u.id, ...unitAll.filter((x) => (x.upgrades || []).includes(u.id)).map((x) => x.id),
    ...(d.bonuses || []).filter((x) => [...(x.relatedID || []), ...(x.unit && x.unit.upgrades || [])].includes(u.id)).map((x) => x.id)]);
  unitAll.forEach((x) => LAB.rel[x.id] = [x.id, ...(x.upgrades || [])]);
  extra.forEach((u) => {
    const h = /^[A-Z]/.test(u.icon || u.id) && replacedHero(u.by);
    h && (u.replaces = h, LAB.rel[u.id].push(h.id), LAB.rel[h.id] = [...new Set([...(LAB.rel[h.id] || [h.id]), u.id])]);
  });
  // A bonus that brings a unit names the upgrades that unit uses after "Upgrades used:".
  const byName = new Map(upAll.map((u) => [kbName(u).toLowerCase(), u.id]));
  const usedUps = (x) => {
    const text = String(x.description || "").split(/Upgrades used:/i)[1];
    if (!text) return [];
    // Names are split by markup (line breaks, colour spans) and end at the next heading.
    const names = text.split(/<[^>]*>|\r?\n/).map((s) => s.trim().toLowerCase()).filter(Boolean);
    return names.map((w) => byName.get(w)).filter(Boolean);
  };
  (d.bonuses || []).forEach((x) => LAB.rel[x.id] = [x.id, ...new Set([...(x.relatedID || []), ...usedUps(x),
    ...(x.unit ? [x.unit.id, ...(x.unit.upgrades || [])] : []), ...dops.filter((u) => (x.relatedID || []).includes(u.research)).map((u) => u.id)])]);
  // Draconid's Dragon Aspects (1.59 on): the pick decides the Special Unit and one Tower
  // upgrade, and each lights the other two.
  const aspects = d.aspects || [], sus = aspects.filter((a) => a.unit).map((a) => ({ ...a.unit, aspect: a }));
  aspects.forEach((a) => {
    const set = [a.id, a.unit && a.unit.id, a.tower].filter(Boolean);
    set.forEach((id) => LAB.rel[id] = [...new Set([...(LAB.rel[id] || [id]), ...set])]);
  });
  // The bonus that gives the Special Unit its artifacts (Galakrond) stands with the
  // aspects' Special Units and lists each one's artifacts.
  const suBonus = sus.length ? (d.bonuses || []).filter((x) => !x.unit && /gets (?:his|her|its) artifacts/i.test(spaced(x.description))) : [];
  suBonus.forEach((x) => LAB.rel[x.id] = [...new Set([...(LAB.rel[x.id] || [x.id]), ...sus.map((h) => h.id)])]);
  const suBonusIco = (x) => labIco(pack, x, kbCard(pack, x, `<p class="note">${t("lab.galakItems")}</p>` + sus.map((h) =>
    `<p style="color:#${esc(h.aspect.color || "")}"><b>${esc(kbName(h.aspect))}</b>${(h.items || []).length ? "" : " —"}</p>${kbHeroLists(pack, { items: h.items }).replace("<details", "<details open")}`).join("")), LAB_ICO, LAB_KEYS[sus.length]);
  const named = (a, html) => html.replace("<h3>", `<h3 style="color:#${esc(a.color || "")}">`);
  const aspectIco = (a) => {
    const tower = upAll.find((u) => u.id === a.tower);
    return statIco(a, S || new Map(), undefined, named(a, kbCard(pack, a, (tower ? `<p class="note">${t("lab.aspectTower", { u: esc(kbName(tower)) })}</p>` : "") +
      (a.unit ? `<div class="labbunit"><b>${esc(kbName(a.unit))}</b>${kbHeroStats(a.unit)}${kbHeroLists(pack, a.unit)}</div>` : ""))));
  };
  const panels = [
    labPanel(t("kb.tab.fort"), fort && labIco(pack, fort, unit(fort), LAB_HEAD), [
      [t("kb.h.auras"), (d.auras || []).map((a) => statIco(a, A))],
      // The fortress researches its magic levels from the top row, then its base upgrades.
      [t("kb.h.upgrades"), [...(d.magic || []).map((m, i) => labIco(pack, m, magicUp(m, i), LAB_ICO, LAB_KEYS[i])),
        // An upgrade the map gives no hotkey (Troll's Arcanite Armor) keeps the cell it always had.
        ...Object.entries(d.baseUpgrades || {}).map(([k, u]) => labIco(pack, u, up(u), LAB_ICO, u.hotkey || { melee: "A", range: "S", armor: "D", wall: "F" }[k] || u.hotkey))]],
      [t("kb.h.skills"), [d.t1spell, d.t2spell, d.ultiData].filter((x) => x && x.id).map((x) => labIco(pack, x, labTipSkill(pack, x)))],
      ...aspects.length ? [[t("lab.aspects"), aspects.map(aspectIco)]] : []]),
    labPanel(t("kb.tab.towers"), b.tower && labIco(pack, b.tower, unit(b.tower), LAB_HEAD), [[t("bd.towers"),
      // The tower's passive (when it has one) takes the first cell, the Anti-Hero Sentry is always the second.
      [...((b.tower && b.tower.skills) || []).filter((x) => !/^Anti-Hero Sentry/i.test(kbName(x))).map((x, i) => labIco(pack, x, labTipSkill(pack, x), LAB_ICO, x.hotkey || ["Q", "E", "R"][i])),
        ...((b.tower && b.tower.skills) || []).filter((x) => /^Anti-Hero Sentry/i.test(kbName(x))).map((x) => labIco(pack, x, labTipSkill(pack, x), LAB_ICO, "W")),
        ...(d.towerUpgrades || []).map((u) => labIco(pack, u, up(u)))], ["Q", "W"]]]),
    labPanel(t("kb.tab.bonuses"), "", [[t("lab.curBonuses"), (d.bonuses || []).map(bonusIco)]]),
    labPanel(t("lab.barracks"), barrack && labIco(pack, barrack, unit(barrack), LAB_HEAD), [
      [t("kb.h.units"), [...barrackSkills.map((x) => labIco(pack, x, labTipSkill(pack, x), LAB_ICO, /^Anti-Hero Sentry/i.test(kbName(x)) ? "W" : x.hotkey)),
        ...Object.entries(units).map(([k, u]) => labIco(pack, u, unit(u), LAB_ICO, unitKeys[k])),
        ...dops.map((u, i) => {
          const by = upAll.find((x) => x.id === u.research);
          return labIco(pack, u, unit(u) + `<p class="note">${t(by ? "lab.extraBy" : "lab.extra", { u: esc(kbName(by || {})) })}</p>`, LAB_ICO, i ? "" : "W");
        })]],
      [t("lab.bonusUnits"), extra.map((u) => labIco(pack, u, /^[A-Z]/.test(u.icon || u.id) ? kbHeroCard(pack, u) +
        (u.replaces ? `<p class="note">${t("lab.replacesHero", { n: esc(u.replaces.fullName ? w3Plain(u.replaces.fullName) : kbName(u.replaces)) })}</p>` : "") : unit(u), LAB_ICO, ""))],
      [t("kb.h.heroes"), ownHeroes.map((h) => labIco(pack, h, kbHeroCard(pack, h)))],
      ...sus.length ? [[t("lab.su"), [...sus.map((h, i) => labIco(pack, h, kbHeroCard(pack, h) + `<p class="note" style="color:#${esc(h.aspect.color || "")}">${t("lab.aspectSu", { a: esc(kbName(h.aspect)) })}</p>`, LAB_ICO, LAB_KEYS[i])),
        ...suBonus.map(suBonusIco)]]] : []])
  ];
  return `<div class="labgrid">${left}<div class="labpanels">${panels.join("")}</div></div>`;
}
// Draconid's aspects (map 1.59b cards on): picks, wins, and random (rnd) against chosen,
// keyed by the aspect's id in the race data, which lists them in the map's order.
function labAspectStats(ms, pack) {
  const ids = (pack.data.aspects || []).map((a) => a.id), M = new Map();
  ms.forEach((m) => m.hasStats && m.players.forEach((p) => {
    const id = p.aspect && ids[p.aspect - 1];
    if (!id) return;
    const r = M.get(id) || { picks: 0, wins: 0, rnd: 0, rndWins: 0, pickN: 0, pickWins: 0 }, won = p.place === 1;
    r.picks++, won && r.wins++, p.aspectRnd ? (r.rnd++, won && r.rndWins++) : (r.pickN++, won && r.pickWins++), M.set(id, r);
  }));
  return M.forEach((r) => r.wr = pct(r.wins, r.picks)), M;
}
function labItemStats(ms, kind) {
  const rnd = new Map();
  // A bonus is rolled first (bonus[0]) or chosen by the player second (bonus[1]).
  const pick = new Map(), add = (M, c, p) => {
    if (!c) return;
    const r = M.get(c) || { n: 0, w: 0 };
    r.n++, p.place === 1 && r.w++, M.set(c, r);
  };
  kind === "bonus" && ms.forEach((m) => m.players.forEach((p) => p.bonus && (add(rnd, p.bonus[0], p), add(pick, p.bonus[1], p))));
  const g = (M, c) => M.get(c) || { n: 0, w: 0 };
  return new Map(itemStats(ms, kind).map((x) => [x.c, kind === "bonus" ? { ...x, rnd: g(rnd, x.c).n, rndWins: g(rnd, x.c).w, pickN: g(pick, x.c).n, pickWins: g(pick, x.c).w } : { ...x, rnd: null }]));
}
pages.lab = async function(kind, code) {
  if (kind === "stats") return labStats();
  if (kind === "changelog") return labChangelog(code);
  if (kind === "misc" || kind === "artifacts" || kind === "ultimates") return labKbPage(kind);
  code = labCode(code) || labRaceCodes()[0]; // ?v=1.57f picks a version; none: versions.latest, else web/kb (ver "").
  const vers = await kbFetch("versions").catch(() => ({ history: [] })), want = new URLSearchParams(location.search).get("v") || "";
  const latest = vers.history.includes(vers.latest) ? vers.latest : "", ver = vers.history.includes(want) ? want : want && want === vers.current ? "" : latest;
  const q = ver === latest ? "" : "?v=" + encodeURIComponent(ver || vers.current), sel = ver === latest ? "" : ver || vers.current;
  const others = latest ? [vers.current, ...vers.history.filter((v) => v !== latest)].filter(Boolean) : vers.history;
  const path = "/lab/race/" + labSlug(code) + q;
  curPath() + location.search !== path && history.replaceState(history.state, "", path);
  const at = curPath(), here = () => route.current === "lab" && curPath() === at;
  app.innerHTML = `<div class="lab"><div class="wrap"><main class="page">
    <div class="labrow">${labStrip(code, "/lab/race/")}<label class="labver">${t("lab.version")} <select id="labkbv"><option value="">v${esc(latest || vers.current || "")} (${t("lab.latest")})</option>
        ${verSorted(others).map((v) => `<option value="${esc(v)}"${v === sel ? " selected" : ""}>v${esc(v)}</option>`).join("")}</select></label></div><div id="labbody">${loadingBox()}</div></main></div><div id="labtip" class="labtip" role="tooltip" hidden></div></div>`;
  // The site's links keep the query, so the chosen version follows from race to race.
  $("#labkbv").onchange = (e) => {
    history.pushState(null, "", "/lab/race/" + labSlug(code) + (e.target.value ? "?v=" + encodeURIComponent(e.target.value) : "")), dispatchEvent(new Event("w3l:route"));
  };
  let ms = [];
  try {
    ms = (await loadMatches(!0)).filter((m) => m.hasStats);
  } catch {
  }
  let pack;
  try {
    pack = await kbRace(code, ver);
  } catch {
    here() && ($("#labbody").innerHTML = ver ? `<div class="panel empty">${t("lab.noRace", { v: esc(ver) })}</div>` : errorBox());
    return;
  }
  if (!here()) return;
  // Only the games of the chosen map version count.
  const mv = String(ver || vers.current || pack.version || "").replace(/^v/i, "");
  const byVer = mv ? ms.filter((m) => String(m.ver || "").replace(/^v/i, "") === mv) : ms;
  // The latest data version may not match any recorded game's name: then all the games count.
  ms = byVer.length || ver ? byVer : ms;
  const own = ms.map((m) => ({ ...m, players: m.players.filter((p) => p.race === code) }));
  $("#labbody").innerHTML = labRaceBody(code, pack, raceStats(ms).R, labItemStats(own, "bonus"), labItemStats(own, "aura"), labAspectStats(own, pack));
  labTipWire($("#labbody"));
};
// The Draconid's Dragon Aspects in the games: for each aspect (1 blue, 2 black, 3 green) its share of the race's picks and of its wins, as the heights
// (percent of the bar) of the hatching in the race's pick and win bars. Null for any other race, or when no game recorded an aspect.
function labAspectShares(ms, c) {
  if (!G.races[c] || G.races[c].en !== "Draconid") return null;
  let n = 0, w = 0;
  const cnt = [0, 0, 0], win = [0, 0, 0];
  ms.forEach((m) => m.players.forEach((p) => {
    if (p.race !== c) return;
    const won = p.place === 1, a = p.aspect;
    n++, won && w++, a >= 1 && a <= 3 && (cnt[a - 1]++, won && win[a - 1]++);
  }));
  return cnt.some(Boolean) ? { pick: cnt.map((v) => v / (n || 1) * 100), wr: win.map((v) => v / (w || 1) * 100),
    // The tooltip's lines: each aspect with the games it was taken in and the win rate with it.
    rows: cnt.map((v, j) => ["lb-a" + (j + 1), t("lo.aspect" + (j + 1)), `${v} · ${fmtPct(pct(win[j], v))}`]) } : null;
}
// Paired columns (two values per item, 0..100) with the item's icon under them.
// With cut, the chart stops at the first mark (25/50/75/100%) the values reach.
function labColumns(items, keys, ref, cut) {
  if (!items.length) return `<div class="empty">${t("lab.noData")}</div>`;
  const mx = Math.max(0, ...items.flatMap((x) => keys.map((k) => x[k] || 0))), top = cut ? [25, 50, 75, 100].find((v) => mx <= v) || 100 : 100;
  const scale = cut ? ` style="--lab-h:calc(var(--lab-full, 300px) * ${top / 100});--lab-step:calc(var(--lab-full, 300px) / 4)"` : "";
  return `<div class="labchart"${scale}><div class="labaxis">${[100, 75, 50, 25, 0].filter((v) => v <= top).map((v) => `<span style="bottom:${v / top * 100}%">${v}%</span>`).join("")}</div>
    <div class="labcols k${keys.length}">${ref != null && ref <= top ? `<i class="labref" style="bottom:calc(var(--lab-ico, 30px) + ${ref / top} * var(--lab-h, 220px))"></i>` : ""}${items.map((x) => `<div class="labcol"${labColTip(x, [...(x.tipKeys || keys).map((k) => [`lb-${k}`, t("lab.ct." + k), fmtPct(x[k]), x.cnt ? x.cnt[k] : undefined]), ...(x.asp ? x.asp.rows : [])])}>
      <div class="labbars">${keys.map((k) => `<i class="lb-${k}${LAB.off.has("lb-" + k) ? " off" : ""}" style="height:${Math.max(0.5, Math.min(100, (x[k] || 0) / top * 100))}%">${k === "wra" && x.seg ? `<b class="lb-wrp${LAB.off.has("lb-wrp") ? " off" : ""}" style="height:${x.seg[0]}%"></b><b class="lb-wrr${LAB.off.has("lb-wrr") ? " off" : ""}" style="height:${x.seg[1]}%"></b>` : ""}${x.asp && x.asp[k] ? `<u class="labasp">${x.asp[k].map((h, j) => `<b class="lb-a${j + 1}${LAB.off.has("lb-a" + (j + 1)) ? " off" : ""}" style="height:${h.toFixed(2)}%"></b>`).join("")}</u>` : ""}<span>${x[k] == null ? "" : Math.round(x[k])}</span></i>`).join("")}</div>${x.icon}</div>`).join("")}</div></div>`;
}
// Four columns per item, the share of its games finished in each place.
function labPlaces(items, ref, cut) {
  return labColumns(items.map((x) => {
    const n = x.places.reduce((a, b) => a + b, 0) || 1;
    return { ...x, ...Object.fromEntries(x.places.map((v, i) => ["p" + (i + 1), pct(v, n)])) };
  }), ["p1", "p2", "p3", "p4"], ref, cut);
}
const labPlaceLegend = () => labLegend([1, 2, 3, 4].map((i) => ["lb-p" + i, String(i)]));
// A column's card on hover (or tap): the item's name and icon, each value by its
// colour, and the counts its title gives after the name ("Orc — 584 picks, 28.8%").
function labColTip(x, rows) {
  const [name, ...rest] = String(x.title || "").split(" — "), pic = String(x.icon || "").replace(/<\/?a\b[^>]*>/g, "");
  const html = `<div class="labct-h"><b>${esc(name)}</b>${pic}</div>${rows.map(([cls, label, v, n]) => `<div class="labct-r"><i class="${cls}"></i><span>${esc(label)}</span>${n === undefined ? "" : `<em>${esc(n)}</em>`}<b>${esc(v)}</b></div>`).join("")}${rest.length ? `<p>${esc(rest.join(" — "))}</p>` : ""}`;
  return ` data-ct="${esc(html)}" aria-label="${esc(x.title || name)}" tabindex="0"`;
}
// One card for every chart, wired once.
function labColTipWire() {
  if (LAB.ctWired) return;
  LAB.ctWired = !0;
  const card = document.createElement("div");
  card.className = "labct", card.hidden = !0, document.body.append(card);
  let cur = null;
  const show = (col) => {
    if (cur === col) return;
    cur = col, card.innerHTML = col.dataset.ct, card.hidden = !1;
    const r = col.getBoundingClientRect(), w = card.offsetWidth, h = card.offsetHeight;
    card.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.right + 8 + w > innerWidth ? r.left - w - 8 : r.right + 8)) + "px";
    card.style.top = Math.max(8, Math.min(innerHeight - h - 8, r.top + r.height / 2 - h / 2)) + "px";
  }, hide = () => {
    cur = null, card.hidden = !0;
  };
  document.addEventListener("mouseover", (e) => {
    const col = e.target.closest?.(".labcol[data-ct]");
    col ? show(col) : cur && hide();
  });
  document.addEventListener("focusin", (e) => {
    const col = e.target.closest?.(".labcol[data-ct]");
    col ? show(col) : cur && hide();
  });
  document.addEventListener("click", (e) => {
    const col = e.target.closest?.(".labcol[data-ct]");
    col ? show(col) : cur && hide();
  });
  addEventListener("scroll", () => cur && hide(), { passive: !0 });
}
// Each legend entry is a button that hides or shows its series on every chart.
const labLegend = (keys) => `<div class="lablegend">${keys.map(([k, label]) => `<button type="button" data-lk="${k}" aria-pressed="${!LAB.off.has(k)}"><i class="${k}"></i>${label}</button>`).join("")}</div>`;
document.addEventListener("click", (e) => {
  const b = e.target.closest?.(".lablegend [data-lk]");
  if (!b) return;
  const k = b.dataset.lk, off = !LAB.off.has(k);
  off ? LAB.off.add(k) : LAB.off.delete(k);
  document.querySelectorAll(`.labbars .${k}`).forEach((i) => i.classList.toggle("off", off));
  document.querySelectorAll(`.lablegend [data-lk="${k}"]`).forEach((x) => x.setAttribute("aria-pressed", !off));
});
// Metrics or places, as a switch between its two names (either name also picks it).
const labToggle = (id, cur) => `<span class="labswitchw" id="${id}"><button type="button" class="labswl" data-m="metrics">${t("lab.metrics")}</button><button type="button" class="labsw" role="switch" aria-checked="${cur === "places"}" aria-label="${esc(t("lab.places"))}"></button><button type="button" class="labswl" data-m="places">${t("lab.places")}</button></span>`;
const labToggleWire = (id, cur, set) => $("#" + id).onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const m = b.dataset.m || (cur() === "places" ? "metrics" : "places");
  $("#" + id + " .labsw").setAttribute("aria-checked", m === "places"), set(m);
};
// The Draconid's pack of the latest data version holds the pictures of the Dragon Aspects (RM0n blue, RM0o black, RM0p green); without it the stats show plates.
const LAB_ASPECT_IDS = ["RM0n", "RM0o", "RM0p"];
async function labAspectPack() {
  try {
    const code = labRaceCodes().find((c) => G.races[c].en === "Draconid"), vers = await kbFetch("versions"), ver = vers.history.includes(vers.latest) ? vers.latest : "";
    LAB.aspPack = await kbRace(code, ver);
  } catch {
    LAB.aspPack = null;
  }
}
const labAspectIcon = (j) => {
  const pack = LAB.aspPack, id = LAB_ASPECT_IDS[j - 1];
  return pack && pack.icons && pack.icons[id] ? kbIcon(pack, id, 43, t("lo.aspect" + j)) : `<span class="labaspb lb-a${j}" style="--c:#${ASPECT_COLOR[j]}">${esc(t("lo.aspect" + j).replace(/ ?(Aspect|аспект)$/i, ""))}</span>`;
};
async function labStats() {
  labColTipWire();
  app.innerHTML = `<div class="lab labstats"><div class="wrap"><main class="page">
    <section class="labcard"><div class="labtop"><div id="labf"></div><h1 class="labh big labtitle">${t("nav.stats")}</h1><h2 class="labh labmmh">${t("lab.byMmr")}</h2><div id="labkpi"></div>
      <div id="labpc"></div><div id="labmmr"></div></div>
      </section>
    <div id="labsb">${loadingBox()}</div></main></div></div>`;
  let all;
  try {
    [all] = await Promise.all([loadMatches(!0), loadLadderPool().catch(() => null), labAspectPack()]), all = all.filter((m) => m.hasStats);
  } catch {
    $("#labsb").innerHTML = errorBox();
    return;
  }
  const ofSrc = (m) => LAB.src === "all" || (m.src === "w3c") === (LAB.src === "w3c");
  // The older W3Champions games are fetched only once W3Champions is chosen.
  const withArchive = async () => {
    LAB.src === "battle" || all.some((m) => m.arch) || (all = all.concat(await labArchive().catch(() => [])));
  };
  // W3Champions and W3Battle games apart (or both together) first, then the versions of the chosen ones, named as recorded.
  const versions = (auto) => {
    const vers = all.filter(ofSrc).map((m) => m.ver), opts = verOptions(vers);
    auto ? LAB.ver = verLatest(vers) : opts.includes(`value="${LAB.ver}"`) || (LAB.ver = "");
    $("#labver").innerHTML = `<option value="">${t("matches.allVer")}</option>${opts}`, $("#labver").value = LAB.ver;
  };
  $("#labf").innerHTML = `<span class="seg" id="labsrc">${[["w3c", "W3Champions"], ["battle", "W3Battle"], ["all", t("lab.srcAll")]].map(([k, l]) => `<button type="button" data-src="${k}" aria-pressed="${LAB.src === k}">${l}</button>`).join("")}</span>
    <select id="labver" aria-label="${esc(t("match.version"))}"></select>`;
  $("#labsrc").onclick = (e) => {
    const b = e.target.closest("[data-src]");
    b && (LAB.src = b.dataset.src, $("#labsrc").querySelectorAll("[data-src]").forEach((x) => x.setAttribute("aria-pressed", x === b)), withArchive().then(() => (versions(!0), render())));
  };
  await withArchive();
  versions(!0), $("#labver").onchange = (e) => {
    LAB.ver = e.target.value, render();
  };
  function render() {
    const base = all.filter((m) => ofSrc(m) && verMatch(m.ver, LAB.ver)), mmrOf = (m) => m.mmr ?? lobbyMmr(m);
    // The chosen percentiles of the average lobby MMR, as MMR bounds among these games;
    // a narrower range leaves out the games without MMR.
    const sorted = base.map(mmrOf).filter(Number.isFinite).sort((a, b) => a - b);
    const [lo, hi] = LAB.pc, [from, to] = labMmrBounds(sorted, LAB.pc, LAB.mm), whole = from === -Infinity && to === Infinity;
    const ms = whole ? base : base.filter((m) => {
      const v = mmrOf(m);
      return Number.isFinite(v) && v >= from && v <= to;
    });
    const times = ms.map((m) => m.t).filter(Boolean).sort((a, b) => a - b), durs = ms.map((m) => m.dur).filter(Boolean), mmrs = ms.map(mmrOf).filter(Number.isFinite);
    const avg = (a) => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
    $("#labkpi").innerHTML = `<div class="labkv wide"><div><b>${fmtInt(ms.length)}</b><span>${t("lab.k.matches")}</span></div>
      <div><b>${times.length ? fmtDate(new Date(times[0]).toISOString()) : "—"}</b><span>${t("lab.k.first")}</span></div>
      <div><b>${times.length ? fmtDate(new Date(times[times.length - 1]).toISOString()) : "—"}</b><span>${t("lab.k.last")}</span></div>
      <div><b>${fmtMin(avg(durs))}</b><span>${t("lab.k.dur")}</span></div><div><b>${mmrs.length ? Math.round(avg(mmrs)) : "—"}</b><span>${t("lab.k.mmr")}</span></div></div>`;
    const { R, total } = raceStats(ms), games = ms.length || 1;
    $("#labsb").innerHTML = `<section class="labcard"><div class="labhead labhead3"><p class="muted small labhint" id="labhint"></p><h2 class="labh">${t("lab.allRaces")}</h2>
        <div class="labhr"><div class="labctl"><label>${t("lab.min")} <input id="labmin" type="number" min="1" max="999" value="${LAB.min}"></label>
          <label>${t("lab.ref")} <input id="labrref" type="number" min="0" max="100" value="${LAB.ref}"></label>
          <label>${t("lab.sort")} <select id="labsort">${["wr", "pick", "place", "p1", "p2", "p3", "p4"].map((k) => `<option value="${k}"${LAB.sort === k ? " selected" : ""}>${/^p\d$/.test(k) ? t("lab.place", { n: k[1] }) : t("lab.s." + k)}</option>`).join("")}</select></label></div>${labToggle("labm", LAB.mode)}</div></div>
        <div id="labrc"></div></section><section class="labcard" id="labpe"></section>
      <section class="labcard"><div class="labhead labhead3"><h2 class="labh">${t("lab.rerolls")}</h2><p class="muted small labrrn" id="labrrn"></p>
        <div class="labhr"><div class="labctl"><label>${t("lab.sort")} <select id="labrsort">${["rr", "buy"].map((k) => `<option value="${k}"${LAB.rsort === k ? " selected" : ""}>${t("lab.rs." + k)}</option>`).join("")}</select></label></div></div></div><div id="labrr"></div></section>
      <section class="labcard"><div class="labhead labhead3"><h2 class="labh">${t("lab.byRace")}</h2>
        <div class="labhr"><div class="labctl"><label>${t("lab.ref")} <input id="labbref" type="number" min="0" max="100" value="${LAB.ref}"></label>
          <label>${t("lab.sort")} <select id="labbsort">${["pick", "wra", "wrp", "wrr", "p1", "p2", "p3", "p4"].map((k) => `<option value="${k}"${LAB.bsort === k ? " selected" : ""}>${/^p\d$/.test(k) ? t("lab.place", { n: k[1] }) : t("lab.b." + k)}</option>`).join("")}</select></label></div>${labToggle("labrm", LAB.rmode)}</div></div>
        ${labStrip(LAB.race, "#").replace(/href="#([^"]*)"/g, 'href="#" data-race="$1"')}<div id="labrd"></div></section>
      <section class="labcard"><div class="labhead labhead3"><p class="muted small labhint">${t("stats.pairsHint")}</p><h2 class="labh">${t("stats.pairs")}</h2>
        <div class="labhr"><div class="labctl"><label>${t("lab.min")} <input id="labpmin" type="number" min="1" max="999" value="${LAB.pmin ?? 3}"></label>
          <label>${t("lab.sort")} <select id="labpsort">${[["picks", t("stats.col.picks")], ["wr", t("stats.col.wr")], ["place", t("stats.col.place")], ["eff", t("stats.pairEff")]].map(([k, l]) => `<option value="${k}"${(LAB.psort || "picks") === k ? " selected" : ""}>${l}</option>`).join("")}</select></label></div></div></div>
        <div id="labbp"></div></section>`;
    // Every pair of bonuses one player of the race chosen under "by race" took in a game, as a grid of tiles.
    function pairs() {
      const c = LAB.race, own = ms.map((m) => ({ ...m, players: m.players.filter((p) => p.race === c) }));
      // A row of the race's bonuses on top; a click keeps only the pairs with that bonus, a second click lets all back.
      const allPairs = bonusPairStats(own), bons = [...new Set(allPairs.flatMap((x) => [x.a, x.b]))].sort((a, b) => codeName(a).localeCompare(codeName(b)));
      bons.includes(LAB.pbonus) || (LAB.pbonus = null);
      const fb = LAB.pbonus, row = bons.length ? `<div class="labbpf">${bons.map((b) => `<button type="button" class="labbpb" data-pb="${esc(b)}" aria-pressed="${fb === b}" title="${esc(codeName(b))}">${icon(b, 32)}</button>`).join("")}</div>` : "";
      const min = LAB.pmin ?? 3, s = LAB.psort || "picks", list = allPairs.filter((x) => x.picks >= min && (!fb || x.a === fb || x.b === fb)).sort((a, b) => s === "wr" ? b.wr - a.wr || b.picks - a.picks : s === "eff" ? b.ci[0] - a.ci[0] || b.picks - a.picks : s === "place" ? (a.place ?? 9) - (b.place ?? 9) : b.picks - a.picks), cap = LAB.allPairs ? 400 : 60;
      $("#labbp").innerHTML = (c ? `<div class="labbph">${icon(c, 24)}<b>${esc(codeName(c))}</b></div>` : "") + row + (list.length ? `<div class="labbpg">${list.slice(0, cap).map((x) => `<div class="labbpt" title="${esc(`${codeName(x.a)} + ${codeName(x.b)} — ${x.wins} / ${x.picks}, ${x.wr.toFixed(1)}% ·${t("stats.col.place")} ${fmtNum1(x.place)}`)}">
          <span class="labbpi">${icon(x.a, 36)}${icon(x.b, 36)}</span><b>${x.wr.toFixed(1)}%</b><span class="small">${x.wins} / ${x.picks}</span><span class="muted small">⌀ ${fmtNum1(x.place)}</span></div>`).join("")}</div>${list.length > cap ? `<div class="pager"><button id="labpall">${t("stats.showAll", { n: list.length })}</button></div>` : ""}` : `<div class="empty">${t("stats.noItems")}</div>`);
      $("#labpall") && ($("#labpall").onclick = () => (LAB.allPairs = !0, pairs()));
      $("#labbp").querySelectorAll("[data-pb]").forEach((el) => el.onclick = () => {
        LAB.pbonus = LAB.pbonus === el.dataset.pb ? null : el.dataset.pb, LAB.allPairs = !1, pairs();
      });
    }
    $("#labpmin").onchange = (e) => {
      LAB.pmin = Math.max(1, +e.target.value || 1), pairs();
    }, $("#labpsort").onchange = (e) => {
      LAB.psort = e.target.value, pairs();
    };
    function races() {
      const list = Object.entries(R).filter(([, r]) => r.picks >= LAB.min).map(([c, r]) => ({ c, r, title: `${codeName(c)} — ${r.picks} ${t("races.picks")}, ${fmtPct(r.wr)}`, icon: `<a href="/lab/race/${labSlug(c)}">${icon(c, 43)}</a>`, pick: pct(r.picks, games), wr: r.wr, places: r.places, asp: labAspectShares(ms, c) }));
      // Place 1-4: the share of the race's games finished in that place.
      const share = (x, i) => x.places[i] / (x.places.reduce((s, v) => s + v, 0) || 1), pi = /^p\d$/.test(LAB.sort) ? LAB.sort[1] - 1 : -1;
      list.sort((a, b) => pi >= 0 ? share(b, pi) - share(a, pi) : LAB.sort === "pick" ? b.pick - a.pick : LAB.sort === "place" ? (a.r.place ?? 9) - (b.r.place ?? 9) : (b.wr ?? -1) - (a.wr ?? -1) || b.pick - a.pick);
      $("#labhint").textContent = t("lab.pickHint", { n: total });
      $("#labrc").innerHTML = LAB.mode === "places" ? labPlaces(list, LAB.ref, !0) + labPlaceLegend() :
        labColumns(list, ["pick", "wr"], LAB.ref, !0) + labLegend([["lb-pick", t("lab.pick")], ["lb-wr", t("lab.wr")]]);
    }
    // All games of the source and version, the chosen percentile range brighter.
    function mmrHist() {
      const buckets = {};
      sorted.forEach((v) => {
        const b = Math.floor(v / 50) * 50;
        buckets[b] = (buckets[b] || 0) + 1;
      });
      const ks = Object.keys(buckets).map(Number).sort((a, b) => a - b);
      $("#labmmr").innerHTML = ks.length ? columnChart(ks.map((k) => [String(k), buckets[k], k + 50 > from && k <= to]), t("lab.byMmr"), !0) : `<div class="empty">${t("lab.noData")}</div>`;
    }
    function percentiles() {
      if (!sorted.length) return void ($("#labpc").innerHTML = "");
      const top = Math.round(to === Infinity ? sorted[sorted.length - 1] : to), bottom = Math.round(from === -Infinity ? sorted[0] : from);
      $("#labpc").innerHTML = `<div class="labpc"><div class="labrange">
        <b class="labpv" id="labpv0"></b><b class="labpv" id="labpv1"></b>
        <input type="range" id="labpc0" min="0" max="100" step="5" value="${lo}" aria-label="${esc(t("lab.pcFrom"))}"><input type="range" id="labpc1" min="0" max="100" step="5" value="${hi}" aria-label="${esc(t("lab.pcTo"))}"></div>
        <span><i class="labinfo" tabindex="0" title="${esc(`${t("lab.pc")}: ${lo}–${hi} · MMR ${bottom}–${top}`)}">i</i></span>
        <span class="labmmrin"><label>${t("lab.mmrFrom")} <input id="labmm0" type="number" min="0" max="10000" step="50" inputmode="numeric" value="${bottom}"></label>
          <label>${t("lab.mmrTo")} <input id="labmm1" type="number" min="0" max="10000" step="50" inputmode="numeric" value="${top}"></label></span></div>`;
      // Typed MMR bounds replace the percentiles; the slider, or the reset, brings them back.
      const typed = (el, i) => el.onchange = () => {
        const v = /^\d{1,5}$/.test(el.value.trim()) ? Math.min(10000, +el.value) : null, mm = LAB.mm ? [...LAB.mm] : [null, null];
        mm[i] = v, LAB.mm = mm[0] == null && mm[1] == null ? null : mm, LAB.mm && (LAB.pc = [0, 100]), render();
      };
      typed($("#labmm0"), 0), typed($("#labmm1"), 1);
      $("#labmmx") && ($("#labmmx").onclick = () => (LAB.mm = null, LAB.pc = [0, 100], render()));
      // The values sit over the handles and follow them; the page is drawn again when one is let go.
      const a = $("#labpc0"), b = $("#labpc1"), mark = () => [a, b].forEach((el, i) => {
        const v = $("#labpv" + i);
        v.textContent = el.value, v.style.left = `calc(8px + (100% - 16px) * ${el.value / 100})`;
      });
      mark();
      [a, b].forEach((el) => {
        el.oninput = () => {
          el === a ? +a.value > +b.value && (a.value = b.value) : +b.value < +a.value && (b.value = a.value);
          mark();
        }, el.onchange = () => {
          LAB.pc = [+a.value, +b.value], LAB.mm = null, render();
        };
      });
    }
    // Per race: how often it was rerolled away when offered, and how many of its games
    // it was bought by a reroll (150 gold).
    function rerolls() {
      const ps = ms.flatMap((m) => m.players.filter((p) => p.race)), offers = {}, gone = {}, bought = {}, played = {};
      ps.forEach((p) => {
        played[p.race] = (played[p.race] || 0) + 1;
        labOffers(p).forEach((c, i, a) => {
          offers[c] = (offers[c] || 0) + 1, i < a.length - 1 ? gone[c] = (gone[c] || 0) + 1 : i && (bought[c] = (bought[c] || 0) + 1);
        });
      });
      const list = Object.keys(offers).map((c) => ({ c, n: offers[c], rr: pct(gone[c] || 0, offers[c]), buy: pct(bought[c] || 0, played[c] || 1) })).sort((a, b) => b[LAB.rsort] - a[LAB.rsort] || b.n - a.n);
      const any = ps.filter((p) => p.rerolls > 0).length;
      $("#labrrn").textContent = t("lab.rerollShare", { p: fmtPct(pct(any, ps.length || 1)), n: ps.length });
      $("#labrr").innerHTML =
        labColumns(list.map((x) => ({ title: `${codeName(x.c)} — ${t("lab.rerollTip", { n: x.n, g: gone[x.c] || 0 })} · ${t("lab.buyTip", { b: bought[x.c] || 0, n: played[x.c] || 0 })}`, icon: icon(x.c, 43), rr: x.rr, buy: x.buy })), ["rr", "buy"], null, !0) +
        labLegend([["lb-rr", t("lab.rerollLeg")], ["lb-buy", t("lab.buyLeg")]]);
    }
    function race() {
      const c = LAB.race && R[LAB.race] ? LAB.race : Object.entries(R).sort((a, b) => b[1].picks - a[1].picks)[0][0], r = R[c];
      LAB.race = c, LAB.allPairs = !1, pairs(), $("#labsb").querySelectorAll("[data-race]").forEach((a) => labCode(a.dataset.race) === c ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
      const mine = ms.filter((m) => m.players.some((p) => p.race === c)), own = mine.map((m) => ({ ...m, players: m.players.filter((p) => p.race === c) }));
      const ownP = own.flatMap((m) => m.players), aura = itemStats(own, "aura").sort((a, b) => b.picks - a.picks), ult = itemStats(own, "ult").sort((a, b) => b.picks - a.picks);
      const item = (x) => ({ title: `${codeName(x.c)} — ${x.picks} ${t("races.picks")}, ${fmtPct(x.wr)}`, icon: icon(x.c, 43), pick: pct(x.picks, r.picks || 1), wr: x.wr, places: [0, 0, 0, 0] });
      const head = `<div class="labrhead"><h4 class="labrbon">${t("lab.bonuses")}</h4>${icon(c, 56)}<div><h3><a href="/lab/race/${labSlug(c)}">${esc(codeName(c))}</a></h3><span class="muted">${r.picks} ${t("races.picks")} · ${fmtPct(r.wr)} ${t("races.wr")} · ${t("races.k.place")} ${fmtNum1(r.place)}</span></div></div>`;
      if (LAB.rmode === "places") {
        // Each bonus of the race with the places of the games it was in (rolled or picked).
        const bp = new Map();
        ownP.forEach((p) => new Set((p.bonus || []).filter(Boolean)).forEach((b) => {
          const x = bp.get(b) || { c: b, n: 0, places: [0, 0, 0, 0] };
          x.n++, p.place >= 1 && p.place <= 4 && x.places[p.place - 1]++, bp.set(b, x);
        }));
        // Sorted by a place: the share of the games that ended in it; otherwise by picks.
        const pi = /^p\d$/.test(LAB.bsort) ? LAB.bsort[1] - 1 : -1, share = (x) => x.places[pi] / (x.places.reduce((s, v) => s + v, 0) || 1), byPlace = (a, b) => pi >= 0 ? share(b) - share(a) || b.n - a.n : b.n - a.n;
        const bl = [...bp.values()].sort(byPlace).map((x) => ({ title: `${codeName(x.c)} — ${x.n} ${t("races.picks")}`, icon: icon(x.c, 43), places: x.places }));
        // The same for the auras and ultimates the race's players took.
        const placesOf = (key) => {
          const m = new Map();
          ownP.forEach((p) => {
            const c = p[key], x = c && (m.get(c) || { c, n: 0, places: [0, 0, 0, 0] });
            x && (x.n++, p.place >= 1 && p.place <= 4 && x.places[p.place - 1]++, m.set(c, x));
          });
          return [...m.values()].sort(byPlace).map((x) => ({ title: `${codeName(x.c)} — ${x.n} ${t("races.picks")}`, icon: icon(x.c, 43), places: x.places }));
        };
        const sub = (title, list) => `<div class="labsub"><h4>${title}</h4>${labPlaces(list, LAB.ref)}</div>`;
        $("#labrd").innerHTML = head + `<div class="labsub">${labPlaces(bl, LAB.ref, !0)}</div>` +
          `<div class="labsubs">${sub(t("stats.itab.aura"), placesOf("aura"))}${sub(t("stats.itab.ult"), placesOf("ult"))}</div>` + labPlaceLegend();
        return;
      }
      // Every bonus once: how often it was picked (2nd foundation), and its win rate
      // when picked and when it came at random (1st foundation).
      const B = new Map(), bonusOf = (c) => B.get(c) || (B.set(c, { c, pick: 0, pickW: 0, rnd: 0, rndW: 0 }), B.get(c));
      ownP.forEach((p) => {
        const won = p.place === 1, [rnd, picked] = p.bonus;
        rnd && (bonusOf(rnd).rnd++, won && bonusOf(rnd).rndW++), picked && (bonusOf(picked).pick++, won && bonusOf(picked).pickW++);
      });
      // The Draconid's aspects on each bonus: of the games the bonus was picked in, and of the wins with it, the share of each aspect (the tint on the bars),
      // and in the tooltip the games with the bonus (rolled or picked) under each aspect with the win rate.
      const BA = new Map();
      G.races[c] && G.races[c].en === "Draconid" && ownP.forEach((p) => {
        const a = p.aspect;
        if (!(a >= 1 && a <= 3)) return;
        const [r, pk] = p.bonus || [], won = p.place === 1;
        new Set([r, pk].filter(Boolean)).forEach((code) => {
          const x = BA.get(code) || { pk: [0, 0, 0], win: [0, 0, 0], n: [0, 0, 0], w: [0, 0, 0] };
          code === pk && x.pk[a - 1]++, x.n[a - 1]++, won && (x.win[a - 1]++, x.w[a - 1]++), BA.set(code, x);
        });
      });
      const aspOf = (b) => {
        const x = BA.get(b.c);
        return x && x.n.some(Boolean) ? { pick: x.pk.map((v) => v / (b.pick || 1) * 100), wra: x.win.map((v) => v / ((b.pickW + b.rndW) || 1) * 100),
          rows: x.n.map((v, j) => ["lb-a" + (j + 1), t("lo.aspect" + (j + 1)), fmtPct(pct(x.w[j], v)), v]) } : null;
      };
      const bonuses = [...B.values()].map((b) => ({ asp: aspOf(b), title: `${codeName(b.c)} — ${t("lab.chosen")}: ${b.pick}, ${fmtPct(pct(b.pickW, b.pick))} · ${t("lab.rolled")}: ${b.rnd}, ${fmtPct(pct(b.rndW, b.rnd))}`,
        icon: icon(b.c, 43), pick: pct(b.pick, ownP.length || 1), wrp: b.pick ? pct(b.pickW, b.pick) : null, wrr: b.rnd ? pct(b.rndW, b.rnd) : null,
        // Overall: the picked and the rolled games together, split by each one's share of the wins.
        wra: b.pick + b.rnd ? pct(b.pickW + b.rndW, b.pick + b.rnd) : null,
        seg: b.pickW + b.rndW ? [b.pickW / (b.pickW + b.rndW) * 100, b.rndW / (b.pickW + b.rndW) * 100] : [0, 0], tipKeys: ["wra", "wrp", "wrr"], cnt: { pick: b.pick, wra: b.pick + b.rnd, wrp: b.pick, wrr: b.rnd } }))
        .sort((x, y) => (y[LAB.bsort] ?? -1) - (x[LAB.bsort] ?? -1) || y.pick - x.pick);
      // The Draconid's aspects, counted like the bonuses: how often each was taken (of the race's games) and the win rate with it.
      const aspects = G.races[c] && G.races[c].en === "Draconid" ? [1, 2, 3].map((j) => {
        const g = ownP.filter((p) => p.aspect === j), wins = g.filter((p) => p.place === 1).length;
        return { n: g.length, title: `${t("lo.aspect" + j)} — ${g.length} ${t("races.picks")}, ${fmtPct(pct(wins, g.length))}`, icon: labAspectIcon(j),
          pick: pct(g.length, ownP.length || 1), wr: g.length ? pct(wins, g.length) : null };
      }) : [];
      const aspectBlock = aspects.some((x) => x.n) ? `<div class="labsub"><h4>${t("lab.aspects")}</h4>${labColumns(aspects, ["pick", "wr"], LAB.ref, !0)}${labLegend([["lb-pick", t("lab.pick")], ["lb-wr", t("lab.wr")]])}</div>` : "";
      const block = (title, list, keys, legend, ref) => `<div class="labsub"><h4>${title}</h4>${labColumns(list, keys, ref)}${legend}</div>`;
      $("#labrd").innerHTML = head + `<div class="labsub">${labColumns(bonuses.map((b) => ({ ...b, tipKeys: ["pick", "wra", "wrp", "wrr"] })), ["pick", "wra"], LAB.ref, !0)}${labLegend([["lb-pick", t("lab.b.pick")], ["lb-wrp", t("lab.chosen")], ["lb-wrr", t("lab.rolled")]])}</div>
        <div class="labsubs">
        ${block(t("stats.itab.aura"), aura.map(item), ["pick", "wr"], labLegend([["lb-pick", t("lab.pick")], ["lb-wr", t("lab.wr")]]), LAB.ref)}
        ${block(t("stats.itab.ult"), ult.map(item), ["pick", "wr"], labLegend([["lb-pick", t("lab.pick")], ["lb-wr", t("lab.wr")]]), LAB.ref)}</div>${aspectBlock}`;
    }
    races(), rerolls(), mmrHist(), percentiles(), total && race();
    // The patch's effect compares versions, so it takes every version of the source, in the same lobby MMR range.
    labPatchEffect($("#labpe"), all.filter((m) => ofSrc(m) && (whole || Number.isFinite(mmrOf(m)) && mmrOf(m) >= from && mmrOf(m) <= to)));
    labToggleWire("labm", () => LAB.mode, (m) => (LAB.mode = m, races())), labToggleWire("labrm", () => LAB.rmode, (m) => {
      // Back to the metrics, a sort by a place gives way to the picks.
      LAB.rmode = m, m === "metrics" && /^p\d$/.test(LAB.bsort) && (LAB.bsort = "wra", $("#labbsort").value = "wra"), total && race();
    });
    $("#labbref").onchange = (e) => {
      LAB.ref = Math.max(0, Math.min(100, +e.target.value || 0)), total && race();
    }, $("#labrsort").onchange = (e) => {
      LAB.rsort = e.target.value, rerolls();
    }, $("#labbsort").onchange = (e) => {
      // Sorting by a place shows the places, by pick or win rate the metrics.
      LAB.bsort = e.target.value, LAB.rmode = /^p\d$/.test(LAB.bsort) ? "places" : "metrics", $("#labrm .labsw").setAttribute("aria-checked", LAB.rmode === "places"), total && race();
    };
    $("#labrref").onchange = (e) => {
      LAB.ref = Math.max(0, Math.min(100, +e.target.value || 0)), races();
    }, $("#labmin").onchange = (e) => {
      LAB.min = Math.max(1, +e.target.value || 1), races();
    }, $("#labsort").onchange = (e) => {
      // Sorting by a place shows the places, by pick or win rate the metrics.
      LAB.sort = e.target.value, /^p\d$/.test(LAB.sort) ? LAB.mode = "places" : LAB.sort !== "place" && (LAB.mode = "metrics");
      $("#labm .labsw").setAttribute("aria-checked", LAB.mode === "places"), races();
    }, $("#labsb").querySelectorAll("[data-race]").forEach((a) => a.onclick = (e) => {
      e.preventDefault(), LAB.race = labCode(a.dataset.race), total && race();
    });
    total || ($("#labrd").innerHTML = `<div class="empty">${t("lab.noData")}</div>`);
  }
  render();
}
