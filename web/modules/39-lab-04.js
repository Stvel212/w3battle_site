// A race's page in the lab (/lab/race/<code>): its info column and command card panels.
function labRaceBody(code, pack, R, B, A, S) {
  const d = pack.data, b = d.buildings || {}, idx = kbUpgradeIndex(d), r = G.races[code], s = R && R[code];
  LAB.tips = [];
  // A tower upgrade has four levels: the fifth the map lists is a technical one, shown disabled in the game and never bought.
  const towerCap = (u) => ({ ...u, cost: (u.cost || []).slice(0, 4), timers: (u.timers || []).slice(0, 4) });
  const sum = (list) => list.reduce((a, v) => a + (+v || 0), 0), coin = kbStatIcon("cost", t("kb.s.gold")).replace('class="kbsi"', 'class="kbsi kbsm kbinl"');
  const total = (label, n) => n ? `<span class="labtotal" title="${esc(label)}">${coin}<b>${fmtInt(n)}</b></span>` : "";
  const fortTotal = sum((d.magic || []).flatMap((m) => m.cost || [])) + sum(Object.values(d.baseUpgrades || {}).flatMap((u) => (u && u.cost) || [])),
    towerTotal = sum((d.towerUpgrades || []).flatMap((u) => (u.cost || []).slice(0, 3)));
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
    <div class="labrname"><h1>${esc(uiText(r.ru,r.en))}</h1>${diffM ? `<div class="w3txt labrdiff">${fmtW3(diffM[0].replace(/^(?:<br\s*\/?>\s*)+/i, "").replace(/<\/span>\s*<span/i, "</span><br><span"))}</div>` : ""}</div>
    <a class="btn ghost labmore" href="${href("race", code)}">${t("lab.more")}</a></div>
    ${descText ? `<div class="w3txt">${fmtW3(descText)}</div>` : ""}
    ${lang === "ru" ? `<p class="labtrait">${esc(r.tr.ru)}</p>
    <p>${t("races.diff")}: <span class="diff d-${esc(r.diff)}">${esc(uiText(G.diff_ru[r.diff]||r.diff,r.diff))}</span></p>` : ""}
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
  // The units a unique bonus brings (Vulpera's Altar of Gold: the Golden Gargantuan), after them.
  (d.bonuses || []).forEach((x) => (x.units || []).forEach((u) => extra.push({ ...u, by: x, unique: !0 })));
  // The units a bonus puts in place of the race's own (Dwarf's Wildhammer Clan: Barbarian for the Zealot, …).
  (d.bonuses || []).forEach((x) => (x.swaps || []).forEach((u) => extra.push({ ...u, by: x, swap: !0 })));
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
  // A tower upgrade works on the units its "Affects:" names, or on every living one
  // ("All Organic non-Hero units": Dwarf's Shiny Treasure), which the wiki's own lists
  // of a unit's upgrades leave out. A unit with a mechanical upgrade is mechanical.
  const affects = (d.towerUpgrades || []).map((u) => [u.id, (/Affects:\s*(.*?)(?=\s(?:Lv\s?\d|\()|$)/i.exec(spaced(u.description)) || [])[1] || ""]),
    mech = new Set(affects.filter(([, a]) => /mechanical/i.test(a)).map(([id]) => id)), towers = new Set([fort, b.tower, barrack]);
  unitAll.filter((x) => !towers.has(x) && x.type === "unit").forEach((x) => {
    const own = x.upgrades || [], organic = !own.some((id) => mech.has(id)), name = String(x.name || "").toLowerCase();
    const named = (a) => !!name && (" " + a.toLowerCase().replace(/[^a-z' -]/g, " ") + " ").includes(" " + name + " ");
    const more = affects.filter(([id, a]) => !own.includes(id) && (organic && /\borganic\b/i.test(a) && /non-hero/i.test(a) || named(a))).map(([id]) => id);
    more.length && (x.upgrades = [...own, ...more]);
  });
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
    ...(x.unit ? [x.unit.id, ...(x.unit.upgrades || [])] : []), ...(x.units || []).map((u) => u.id), ...dops.filter((u) => (x.relatedID || []).includes(u.research)).map((u) => u.id)])]);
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
    `<p class="own-ink" style="${ownInk(esc(h.aspect.color || ""))}"><b>${esc(kbName(h.aspect))}</b>${(h.items || []).length ? "" : " —"}</p>${kbHeroLists(pack, { items: h.items }).replace("<details", "<details open")}`).join("")), LAB_ICO, LAB_KEYS[sus.length]);
  const named = (a, html) => html.replace("<h3>", `<h3 class="own-ink" style="${ownInk(esc(a.color || ""))}">`);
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
      ...aspects.length ? [[t("lab.aspects"), aspects.map(aspectIco)]] : []], total(t("lab.totalFort"), fortTotal)),
    labPanel(t("kb.tab.towers"), b.tower && labIco(pack, b.tower, unit(b.tower), LAB_HEAD), [[t("bd.towers"),
      // The tower's passive (when it has one) takes the first cell, the Anti-Hero Sentry is always the second.
      [...((b.tower && b.tower.skills) || []).filter((x) => !/^Anti-Hero Sentry/i.test(kbName(x))).map((x, i) => labIco(pack, x, labTipSkill(pack, x), LAB_ICO, x.hotkey || ["Q", "E", "R"][i])),
        ...((b.tower && b.tower.skills) || []).filter((x) => /^Anti-Hero Sentry/i.test(kbName(x))).map((x) => labIco(pack, x, labTipSkill(pack, x), LAB_ICO, "W")),
        ...(d.towerUpgrades || []).map((u) => labIco(pack, u, up(towerCap(u))))], ["Q", "W"]]], total(t("lab.totalTower"), towerTotal)),
    labPanel(t("kb.tab.bonuses"), "", [[t("lab.curBonuses"), (d.bonuses || []).map(bonusIco)]]),
    labPanel(t("lab.barracks"), barrack && labIco(pack, barrack, unit(barrack), LAB_HEAD), [
      [t("kb.h.units"), [...barrackSkills.map((x) => labIco(pack, x, labTipSkill(pack, x), LAB_ICO, /^Anti-Hero Sentry/i.test(kbName(x)) ? "W" : x.hotkey)),
        ...Object.entries(units).map(([k, u]) => labIco(pack, u, unit(u), LAB_ICO, unitKeys[k])),
        ...dops.map((u, i) => {
          const by = upAll.find((x) => x.id === u.research);
          return labIco(pack, u, unit(u) + `<p class="note">${t(by ? "lab.extraBy" : "lab.extra", { u: esc(kbName(by || {})) })}</p>`, LAB_ICO, i ? "" : "W");
        })]],
      [t("lab.bonusUnits"), extra.map((u) => labIco(pack, u, (/^[A-Z]/.test(u.icon || u.id) ? kbHeroCard(pack, u) +
        (u.replaces ? `<p class="note">${t("lab.replacesHero", { n: esc(u.replaces.fullName ? w3Plain(u.replaces.fullName) : kbName(u.replaces)) })}</p>` : "") : unit(u)) +
        (u.unique ? `<p class="note">${t("lab.uniqueBy", { u: esc(kbName(u.by)) })}</p>` : "") +
        (u.swap ? `<p class="note">${t("lab.swapBy", { n: esc(u.replaces), u: esc(kbName(u.by)) })}</p>` : ""), LAB_ICO, ""))],
      [t("kb.h.heroes"), ownHeroes.map((h) => labIco(pack, h, kbHeroCard(pack, h)))],
      ...sus.length ? [[t("lab.su"), [...sus.map((h, i) => labIco(pack, h, kbHeroCard(pack, h) + `<p class="note own-ink" style="${ownInk(esc(h.aspect.color || ""))}">${t("lab.aspectSu", { a: esc(kbName(h.aspect)) })}</p>`, LAB_ICO, LAB_KEYS[i])),
        ...suBonus.map(suBonusIco)]]] : []])
  ];
  return `<div class="labgrid">${left}<div class="labpanels">${panels.join("")}</div></div>`;
}
