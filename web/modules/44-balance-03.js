// The constructor of a card for Rework and Concept: a type of bonus (T1-T4, unique,
// hero, SU, orb) as a tile with its name inside, the unit it replaces filled in from
// the race, lines for the bonus numbers and the new abilities, and a live preview.
const BL_TYPES = [["t1", "T1", "unit:melee"], ["t2", "T2", "unit:range"], ["t3", "T3", "unit:mage"], ["t4", "T4", "unit:siege"],
  ["unique", "UNIQ", ""], ["hero", "HERO", "hero:0"], ["su", "SU", "hero:3"], ["orb", "ORB", ""]];
// An ability's category and the colour its name has in the cards the map's tooltips make.
const BL_ABIL = [["Damage Spell", "#ff0000"], ["Passive Skill", "#00ffff"], ["Aura Spell", "#ffff00"], ["Summoning Spell", "#a020f0"], ["Orb Effect", "#1c86ee"], ["Support Spell", "#ffff00"]];
const blAbilMod = () => `<div class="blabm"><div class="blabmh"><select class="bdsn blabcat" aria-label="${esc(t("bal.b.category"))}">${BL_ABIL.map(([n]) => `<option>${n}</option>`).join("")}</select>
    <input class="bdsn blabname" maxlength="60" placeholder="${esc(t("bal.b.abilName"))}"><button type="button" class="btn ghost2 blabx" aria-label="${esc(t("tl.delete"))}">✕</button></div>
  <textarea class="bdsn blabdesc" rows="2" placeholder="${esc(t("bal.b.abilDesc"))}"></textarea></div>`;
// The card of a constructed bonus: type tile, name, replaced unit, numbers, abilities, extra info.
function blTextCard(tile, v) {
  const colour = (c) => (BL_ABIL.find(([n]) => n === c) || [])[1] || "inherit";
  return `<article class="kbcard blprev"><span class="bltype on big"><span>${esc(tile)}</span></span><div class="kbbody"><h3>${esc(v.name || t("bal.b.namePh"))}</h3>
      ${v.rep ? `<p class="muted small">${t("bal.b.replaces")}: ${esc(v.rep)}</p>` : ""}${v.stats.length ? `<ul class="blbul">${v.stats.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      ${v.abil.map((a) => `<div class="blabp"><b class="own-ink" style="--c:${colour(a.cat)};color:var(--c)">${esc(a.name)}</b> <span class="blabc">(${esc(a.cat)})</span>${a.desc ? `<div class="blabd">${esc(a.desc).replace(/\n/g, "<br>")}</div>` : ""}</div>`).join("")}
      ${v.info ? `<p class="blinfo"><span class="blcmph">${t("bal.b.info")}</span><br>${esc(v.info).replace(/\n/g, "<br>")}</p>` : ""}</div></article>`;
}
// The section labels of a saved constructor text are written in English; texts saved by the site in Russian are read too,
// so every viewer sees the whole card whatever language it was written in.
const BL_LAB = { replaces: ["Replaces", "Заменяет"], stats: ["Bonus numbers", "Показатели бонуса"], abil: ["New abilities", "Новые способности"], info: ["Additional info", "Дополнительная информация"] };
const blLab = (k) => [...BL_LAB[k], t("bal.b." + k)];
// Reads a saved constructor text back into a card; "" when the text is not one.
function blCardFields(text) {
  const L = String(text || "").split("\n"), m = /^\[([A-Z0-9]+)\]\s*(.*)$/.exec(L[0] || "");
  if (!m || !BL_TYPES.some(([, l]) => l === m[1])) return null;
  const v = { name: m[2], rep: "", stats: [], abil: [], info: "" }, reps = blLab("replaces").map((x) => x + ": "), is = (l, k) => blLab(k).some((x) => l === x + ":");
  let sec = "", i = 1;
  const hit = L[1] && reps.find((r) => L[1].startsWith(r));
  hit && (v.rep = L[1].slice(hit.length), i = 2);
  for (; i < L.length; i++) {
    const l = L[i];
    if (sec === "info") v.info += (v.info ? "\n" : "") + l;
    else if (is(l, "stats")) sec = "stats";
    else if (is(l, "abil")) sec = "abil";
    else if (is(l, "info")) sec = "info";
    else if (sec === "stats" && l.startsWith("- ")) v.stats.push(l.slice(2));
    // A line typed by hand in the editor is kept, not dropped: a number line before the sections or in the numbers is one more
    // number, a line in the abilities goes on the previous one's text.
    else if (!l.trim()) continue;
    else if (sec !== "abil") v.stats.push(l.trim());
    else if (!l.startsWith("- ") && v.abil.length) v.abil[v.abil.length - 1].desc += (v.abil[v.abil.length - 1].desc ? "\n" : "") + l;
    else if (sec === "abil" && l.startsWith("- ")) {
      const a = /^- (.*?) \(([^)]+)\)(?:: ([\s\S]*))?$/.exec(l);
      v.abil.push(a ? { name: a[1], cat: a[2], desc: a[3] || "" } : { name: l.slice(2), cat: "", desc: "" });
    }
  }
  return { tile: m[1], v };
}
const blParseCard = (text) => { const c = blCardFields(text); return c ? blTextCard(c.tile, c.v) : ""; };
// A constructor card as the markup of an editable card: type, replaced unit, numbers, abilities in their colours, extra info.
function blCtorMk({ tile, v }) {
  const colour = (c) => (BL_ABIL.find(([n]) => n === c) || [])[1] || "#ffffff", out = [`<span class="w3-colored" style="color:#ffcc00;">${t("bal.b.type")}:</span> ${tile}`];
  v.rep && out.push(`${t("bal.b.replaces")}: ${v.rep}`);
  v.stats.forEach((x) => out.push("• " + x));
  v.abil.forEach((a) => out.push(`<span class="w3-colored" style="color:${colour(a.cat)};">${a.name}</span>${a.cat ? " (" + a.cat + ")" : ""}${a.desc ? ": " + a.desc : ""}`));
  v.info && out.push(v.info.replace(/\n/g, "<br>"));
  return out.join("<br>");
}
function blBuilder(info, name, apart) {
  const opts = [["", "—"], ...(info ? info.units.map((u) => ["unit:" + u.k, u.name]) : []), ...(info ? info.heroes.map((h, i) => ["hero:" + i, h]) : [])];
  return `<div class="blbuild"><div class="bltypes" role="group" aria-label="${esc(t("bal.b.type"))}">${BL_TYPES.map(([k, l], i) => `<button type="button" class="bltype${i ? "" : " on"}" data-type="${k}" aria-pressed="${!i}" title="${esc(t("bal.type." + k))}"><span>${l}</span></button>`).join("")}</div>
    <label class="blbf"><span class="blcmph">${t("bal.b.name")}</span><input id="blbname" class="bdsn" maxlength="80" value="${esc(name || "")}" placeholder="${esc(t("bal.b.namePh"))}"></label>
    <label class="blbf"><span class="blcmph">${t("bal.b.replaces")}</span><select id="blbrep" class="bdsn">${opts.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join("")}</select></label>
    <label class="blbf"><span class="blcmph">${t("bal.b.stats")}</span><textarea id="blbstats" class="bdsn" rows="3" placeholder="${esc(t("bal.b.statsPh"))}"></textarea></label>
    <div class="blbf"><div class="blabh"><span class="blcmph">${t("bal.b.abil")}</span></div><button type="button" class="btn ghost2" id="blbadd">+ ${t("bal.b.add")}</button><div id="blbabils"></div></div>
    <label class="blbf"><span class="blcmph">${t("bal.b.info")}</span><textarea id="blbinfo" class="bdsn" rows="3" placeholder="${esc(t("bal.b.infoPh"))}"></textarea></label>
    ${apart ? "" : `<div id="blbprev"></div>`}</div>`;
}
// Wires the constructor inside box; returns what it holds as the proposal's text.
function blBuilderWire(box) {
  const q = (s) => box.querySelector(s), lines = (s) => s.split("\n").map((x) => x.trim()).filter(Boolean), colour = (c) => (BL_ABIL.find(([n]) => n === c) || [])[1] || "inherit";
  let type = BL_TYPES[0];
  const read = () => ({ name: q("#blbname").value.trim(), rep: q("#blbrep").value ? q("#blbrep").selectedOptions[0].textContent : "", stats: lines(q("#blbstats").value), info: q("#blbinfo").value.trim(),
    abil: [...box.querySelectorAll(".blabm")].map((m) => ({ cat: m.querySelector(".blabcat").value, name: m.querySelector(".blabname").value.trim(), desc: m.querySelector(".blabdesc").value.trim() })).filter((a) => a.name || a.desc) });
  const draw = () => {
    const v = read();
    box.querySelectorAll(".blabm").forEach((m) => m.querySelector(".blabcat").style.borderLeft = "4px solid " + colour(m.querySelector(".blabcat").value));
    q("#blbprev").innerHTML = blTextCard(type[1], v);
  };
  box.querySelectorAll(".bltype").forEach((b) => b.onclick = () => {
    type = BL_TYPES.find(([k]) => k === b.dataset.type), box.querySelectorAll(".bltype").forEach((x) => (x.classList.toggle("on", x === b), x.setAttribute("aria-pressed", x === b)));
    // The replaced unit follows the type; the helper can still change it.
    q("#blbrep").value = [...q("#blbrep").options].some((o) => o.value === type[2]) ? type[2] : "", draw();
  });
  ["#blbname", "#blbrep", "#blbstats", "#blbinfo"].forEach((s) => q(s).oninput = q(s).onchange = draw);
  // Abilities are modules of their own: add one, pick its category, name and text, or take it away.
  const abils = q("#blbabils");
  abils.addEventListener("input", draw), abils.addEventListener("change", draw);
  abils.addEventListener("click", (e) => {
    const x = e.target.closest(".blabx");
    x && (x.closest(".blabm").remove(), draw());
  });
  q("#blbadd").onclick = () => (abils.insertAdjacentHTML("beforeend", blAbilMod()), abils.lastElementChild.querySelector(".blabname").focus(), draw());
  q("#blbrep").value = [...q("#blbrep").options].some((o) => o.value === type[2]) ? type[2] : "";
  draw();
  return () => {
    const v = read();
    return [`[${type[1]}] ${v.name}`.trim(), v.rep ? `${BL_LAB.replaces[0]}: ${v.rep}` : "", v.stats.length ? BL_LAB.stats[0] + ":\n" + v.stats.map((x) => "- " + x).join("\n") : "",
      v.abil.length ? BL_LAB.abil[0] + ":\n" + v.abil.map((a) => `- ${a.name} (${a.cat})${a.desc ? ": " + a.desc : ""}`).join("\n") : "", v.info ? BL_LAB.info[0] + ":\n" + v.info : ""].filter(Boolean).join("\n");
  };
}
