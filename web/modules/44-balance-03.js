// The constructor of a card for Rework and Concept: a type of bonus (T1-T4, unique,
// hero, SU, orb) as a tile with its name inside, the unit it replaces filled in from
// the race, lines for the bonus numbers and the new abilities, and a live preview.
const BL_TYPES = [["t1", "T1", "unit:melee"], ["t2", "T2", "unit:range"], ["t3", "T3", "unit:mage"], ["t4", "T4", "unit:siege"],
  ["unique", "UNIQ", ""], ["hero", "HERO", "hero:0"], ["su", "SU", "hero:3"], ["orb", "ORB", ""]];
function blBuilder(info, name) {
  const opts = [["", "—"], ...(info ? info.units.map((u) => ["unit:" + u.k, u.name]) : []), ...(info ? info.heroes.map((h, i) => ["hero:" + i, h]) : [])];
  return `<div class="blbuild"><div class="bltypes" role="group" aria-label="${esc(t("bal.b.type"))}">${BL_TYPES.map(([k, l], i) => `<button type="button" class="bltype${i ? "" : " on"}" data-type="${k}" aria-pressed="${!i}" title="${esc(t("bal.type." + k))}"><span>${l}</span></button>`).join("")}</div>
    <label class="blbf"><span class="blcmph">${t("bal.b.name")}</span><input id="blbname" class="bdsn" maxlength="80" value="${esc(name || "")}" placeholder="${esc(t("bal.b.namePh"))}"></label>
    <label class="blbf"><span class="blcmph">${t("bal.b.replaces")}</span><select id="blbrep" class="bdsn">${opts.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join("")}</select></label>
    <label class="blbf"><span class="blcmph">${t("bal.b.stats")}</span><textarea id="blbstats" class="bdsn" rows="3" maxlength="600" placeholder="${esc(t("bal.b.statsPh"))}"></textarea></label>
    <label class="blbf"><span class="blcmph">${t("bal.b.abil")}</span><textarea id="blbabil" class="bdsn" rows="3" maxlength="800" placeholder="${esc(t("bal.b.abilPh"))}"></textarea></label>
    <div id="blbprev"></div></div>`;
}
// Wires the constructor inside box; returns what it holds as the proposal's text.
function blBuilderWire(box) {
  const q = (s) => box.querySelector(s), lines = (s) => s.split("\n").map((x) => x.trim()).filter(Boolean);
  let type = BL_TYPES[0];
  const read = () => ({ name: q("#blbname").value.trim(), rep: q("#blbrep").value ? q("#blbrep").selectedOptions[0].textContent : "", stats: lines(q("#blbstats").value), abil: lines(q("#blbabil").value) });
  const draw = () => {
    const v = read(), list = (a) => a.length ? `<ul class="blbul">${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
    q("#blbprev").innerHTML = `<article class="kbcard blprev"><span class="bltype on big"><span>${type[1]}</span></span><div class="kbbody"><h3>${esc(v.name || t("bal.b.namePh"))}</h3>
      ${v.rep ? `<p class="muted small">${t("bal.b.replaces")}: ${esc(v.rep)}</p>` : ""}${list(v.stats)}${v.abil.length ? `<span class="blcmph">${t("bal.b.abil")}</span>${list(v.abil)}` : ""}</div></article>`;
  };
  box.querySelectorAll(".bltype").forEach((b) => b.onclick = () => {
    type = BL_TYPES.find(([k]) => k === b.dataset.type), box.querySelectorAll(".bltype").forEach((x) => (x.classList.toggle("on", x === b), x.setAttribute("aria-pressed", x === b)));
    // The replaced unit follows the type; the helper can still change it.
    const want = [...q("#blbrep").options].some((o) => o.value === type[2]) ? type[2] : "";
    q("#blbrep").value = want, draw();
  });
  ["#blbname", "#blbrep", "#blbstats", "#blbabil"].forEach((s) => q(s).oninput = q(s).onchange = draw);
  q("#blbrep").value = [...q("#blbrep").options].some((o) => o.value === type[2]) ? type[2] : "";
  draw();
  return () => {
    const v = read();
    return [`[${type[1]}] ${v.name}`.trim(), v.rep ? `${t("bal.b.replaces")}: ${v.rep}` : "", v.stats.length ? t("bal.b.stats") + ":\n" + v.stats.map((x) => "- " + x).join("\n") : "",
      v.abil.length ? t("bal.b.abil") + ":\n" + v.abil.map((x) => "- " + x).join("\n") : ""].filter(Boolean).join("\n");
  };
}
