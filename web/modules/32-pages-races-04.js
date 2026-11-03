// Knowledge base: artifacts, ultimates and the general rules (damage table, bounty, shrines, neutrals).
const KB_SECTIONS = ["races", "artifacts", "ultimates", "misc"];
const KB_ATK = ["normal", "pierce", "siege", "magic", "chaos", "hero", "spells"], KB_DEF = ["small", "medium", "large", "fort", "normal", "hero", "divine", "none"];
// The late-game schedule is set by map triggers, not object data: [minute, building armor, unit speed, unit damage].
const KB_TRIGGERS = [[70, "-10", "", ""], [80, "-20", "", ""], [90, "-30", "+10%", ""], [100, "-40", "+20%", "+30%"], [110, "-50", "+30%", "+60%"], [120, "-60", "+40%", "+90%"]];
// An artifact's recipes and what it goes into, as the lines under its card.
function kbArtRecipes(pack) {
  const items = pack.data.items || [], by = Object.fromEntries(items.map((x) => [x.id, x])), cm = pack.data.combineMap || {};
  const usedIn = {};
  Object.entries(cm).forEach(([id, recipes]) => recipes.forEach((r) => r.forEach((p) => (usedIn[p] = usedIn[p] || new Set()).add(id))));
  const chip = (id) => by[id] ? `<span class="kbchip">${kbIcon(pack, id, 24, kbName(by[id]))}${esc(kbName(by[id]))}</span>` : "";
  return (x) => (cm[x.id] || []).map((r) => `<div class="kbrec"><span class="lbl">${t("kb.h.recipes")}</span>${r.map(chip).join('<span class="kbplus">+</span>')}</div>`).join("") +
    (usedIn[x.id] ? `<div class="kbrec"><span class="lbl">${t("kb.h.usedIn")}</span>${[...usedIn[x.id]].map(chip).join("")}</div>` : "");
}
function kbArtifacts(pack) {
  const items = pack.data.items || [], recipes = kbArtRecipes(pack), card = (x) => kbCard(pack, x, recipes(x));
  return [1, 2, 3, 4].map((lv) => kbSection(t("kb.h.level", { n: lv }), kbGrid(items.filter((x) => x.level === lv).map(card)))).join("");
}
function kbUltimates(pack) {
  const d = pack.data, req = d.requires || {};
  return kbSection(t("kb.sec.ultimates"), kbGrid((d.pickers || []).map((p) => {
    const need = Object.entries(p.requires || {}).map(([id, n]) => `<span class="kbchip">${esc(req[id] || id)}${n > 1 ? ` × ${n}` : ""}</span>`).join("");
    const spells = (d.spells || {})[p.id] || [];
    return kbCard(pack, p, (need ? `<div class="kbrec"><span class="lbl">${t("kb.h.requires")}</span>${need}</div>` : "") +
      (spells.length ? `<details class="kbmore"><summary>${t("kb.h.ultSpells")} (${spells.length})</summary>${kbSkillList(pack, spells)}</details>` : ""));
  })));
}
function kbMisc(pack, racesPack) {
  const d = pack.data, dmg = d.damage || {};
  const cell = (v) => `<td class="n ${v > 100 ? "kbgood" : v < 100 ? "kbbad" : ""}">${v == null ? "—" : v + "%"}</td>`;
  const damage = `<div class="panel"><div class="kbscroll"><table class="kbtbl"><thead><tr><th></th>${KB_DEF.map((k) => `<th class="n">${kbT("def", k)}</th>`).join("")}</tr></thead>
    <tbody>${KB_ATK.filter((a) => dmg[a]).map((a) => `<tr><th>${kbT("atk", a)}</th>${dmg[a].map(cell).join("")}</tr>`).join("")}</tbody></table></div></div>`;
  const cols = ["melee", "range", "mage", "siege", "air", "catapult", "hero", "su", "tower", "fort", "barracks"];
  const bounty = d.bounty || {}, codes = Object.keys(bounty).sort((a, b) => FACTIONS.indexOf((G.races[a] || {}).f) - FACTIONS.indexOf((G.races[b] || {}).f) || codeName(a).localeCompare(codeName(b)));
  const bv = (v) => Array.isArray(v) ? (v.length ? v.map(kbNum).join(" / ") : "—") : kbNum(v);
  const bountyTbl = `<div class="panel"><div class="kbscroll"><table class="kbtbl"><thead><tr><th>${t("kb.h.race")}</th>${cols.map((c) => `<th class="n">${t("kb.bounty." + c)}</th>`).join("")}</tr></thead>
    <tbody>${codes.map((c) => `<tr><th><a href="${href("race", c)}">${esc(codeName(c))}</a></th>${cols.map((k) => `<td class="n">${bv(bounty[c][k])}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`;
  const trig = `<div class="panel"><div class="kbscroll"><table class="kbtbl"><thead><tr><th>${t("kb.s.minute")}</th><th class="n">${t("kb.s.bArmor")}</th><th class="n">${t("kb.s.uMs")}</th><th class="n">${t("kb.s.uDmg")}</th></tr></thead>
    <tbody>${KB_TRIGGERS.map((r) => `<tr><th>${r[0]}</th>${r.slice(1).map((v) => `<td class="n">${v || "—"}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`;
  const tier = { Q: 1, E: 2, W: 3 }, shr = d.shrines || [];
  const shrines = [1, 2, 3].map((n) => {
    const list = shr.filter((s) => tier[kbKey(s)] === n);
    return list.length ? `<h3 class="kbsub">${t("kb.h.tier", { n })}</h3>${kbGrid(list.map((s) => kbCard(pack, s, kbSpellMeta(s))))}` : "";
  }).join("");
  const neutrals = kbGrid((d.neutrals || []).map((x) => kbCard(pack, x, kbSkillList(pack, x.skills))));
  return kbSection(t("kb.h.damage"), damage, t("kb.h.damageHint")) + kbSection(t("kb.h.triggers"), trig, t("kb.h.triggersHint")) +
    kbSection(t("kb.h.shrines"), shrines, t("kb.h.shrineTimes")) + kbSection(t("kb.h.neutrals"), neutrals) + kbSection(t("kb.h.bounty"), bountyTbl);
}
function kbSectionTabs(cur) {
  return kbTabs(KB_SECTIONS.map((k) => [k, t("kb.sec." + k), k === "races" ? "/races" : href("races", k)]), cur, t("nav.races"));
}
// Renders one of the non-race sections into #kb.
async function kbRenderSection(sec) {
  const box = $("#kb");
  box.innerHTML = `<p class="muted">${t("kb.loading")}</p>`;
  try {
    const pack = await kbFetch(sec);
    if (route.current !== "races") return;
    box.innerHTML = (sec === "artifacts" ? kbArtifacts(pack) : sec === "ultimates" ? kbUltimates(pack) : kbMisc(pack)) +
      `<p class="note">${t("kb.note", { v: esc(pack.version) })}</p>`;
  } catch {
    route.current === "races" && (box.innerHTML = errorBox());
  }
}
