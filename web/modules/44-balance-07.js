// Upgrade prices (/prices, a page of its own in the Staff menu), for the balance helpers and developers: every race's main
// building upgrades (melee, armor, range) and tower upgrades with their starting price and the
// markup each level adds (all of them rise evenly), the levels and what all of them cost, and
// the open proposals on each. A helper sets a new start and markup, sees the levels it gives,
// and proposes it: an ordinary rebalance proposal on that upgrade, its price line changed.
const UC = { race: "", where: "", q: "", open: "" };
const ucSteps = (x) => {
  const c = (x.cost || []).filter((v) => v != null);
  return { c, start: c[0] || 0, step: c.length > 1 ? c[1] - c[0] : 0, total: c.reduce((s, v) => s + v, 0) };
};
const ucLevels = (start, step, n) => Array.from({ length: n }, (_, i) => start + step * i);
// The coin as the Races tab's tooltips draw it.
const ucCoin = () => kbStatIcon("cost", t("kb.s.gold")).replace('class="kbsi"', 'class="kbsi kbsm kbinl"'),
  ucClock = () => kbStatIcon("time", t("kb.s.researchTime")).replace('class="kbsi"', 'class="kbsi kbsm kbinl"');
const ucLine =(c) => t("bal.cost") + ": " + c.join(" / ");
async function ucPage() {
  app.innerHTML = `<div class="wrap"><main class="page tlpage blpage ucpage"><div id="ucbox">${loadingBox()}</div></main></div>`;
  const at = curPath(), here = () => route.current === "prices" && curPath() === at, box = $("#ucbox");
  if (!me()) return box.innerHTML = `<div class="panel empty tlsign"><p>${t("bal.signIn")}</p>${bnetButton(!0)}</div>`;
  if (!blAccess()) return box.innerHTML = `<div class="panel empty">${t("bal.noAccess")}</div>`;
  const races = labRaceCodes();
  let packs, list;
  try {
    // The newest data version: the base pack lacks some upgrades (the Dwarf's and Troll's building armor).
    const vers = await kbFetch("versions"), ver = vers.history.includes(vers.latest) ? vers.latest : "";
    [packs, list] = await Promise.all([Promise.all(races.map((r) => blItems(r, ver).then((items) => [r, items.filter((b) => b.kind === "upgrade" && Array.isArray(b.raw.cost) && b.raw.cost.some((v) => v))]))),
      BLAPI("list?state=all").then((d) => d.proposals)]);
  } catch (e) {
    return here() && (box.innerHTML = e.status === 403 ? `<div class="panel empty">${t("bal.noAccess")}</div>` : errorBox());
  }
  if (!here()) return;
  packs.forEach(([, items]) => items.forEach((b) => BLICO.set(b.c, b)));
  const openOf = (r, b) => list.filter((p) => p.open && !p.done && p.kind === "upgrade" && p.race === r && p.code === b.c);
  box.innerHTML = `<header class="panel thead"><span class="thead-i tlhico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></span><div><h1>${t("uc.title")}</h1><p>${t("uc.sub")}</p></div></header>
    <div class="tfilter kdbar"><select id="ucrace" aria-label="${esc(t("bd.race"))}"><option value="">${t("uc.allRaces")}</option>${races.map((c) => `<option value="${c}"${c === UC.race ? " selected" : ""}>${esc(codeName(c))}</option>`).join("")}</select>
      <select id="ucwhere" aria-label="${esc(t("uc.where"))}">${["", "main", "upgrade"].map((w) => `<option value="${w}"${w === UC.where ? " selected" : ""}>${t("uc.w." + (w || "all"))}</option>`).join("")}</select>
      <input type="search" id="ucq" placeholder="${esc(t("kd.search"))}" value="${esc(UC.q)}"></div>
    <div id="ucout"></div>`;
  const draw = () => {
    const q = UC.q.trim().toLowerCase();
    const html = packs.filter(([r]) => !UC.race || r === UC.race).map(([r, items]) => {
      const rows = items.filter((b) => (!UC.where || (b.group || b.kind) === UC.where) && (!q || b.name.toLowerCase().includes(q)))
        .sort((a, b) => (a.group === "main" ? 0 : 1) - (b.group === "main" ? 0 : 1));
      if (!rows.length) return "";
      return `<section class="panel ucrace"><h2>${icon(r, 32)} <a href="/balance/${raceSlug(r)}">${esc(codeName(r))}</a></h2><div class="uctable"><table class="mgt"><thead><tr><th>${t("uc.up")}</th><th class="num">${t("uc.levels")}</th><th class="num">${ucCoin()}${t("uc.start")}</th><th class="num">${ucCoin()}${t("uc.step")}</th><th class="num">${ucCoin()}${t("uc.total")}</th><th class="num">${ucClock()}${t("uc.time")}</th><th></th></tr></thead><tbody>
        ${rows.map((b) => {
          const s = ucSteps(b.raw), tm = ucSteps({ cost: b.raw.timers || [] }), open = openOf(r, b).length, key = r + ":" + b.c;
          return `<tr data-k="${esc(key)}"><td><a class="ucname" href="/balance/${raceSlug(r)}/${esc(b.slug)}" title="${esc(w3Plain(b.desc).slice(0, 400))}">${b.ico(28)}<span><small class="ucbld">${esc(b.bld || t("uc.w." + (b.group || b.kind)))}</small>${esc(b.name)}</span></a>${open ? ` <a class="bdn" href="/balance/${raceSlug(r)}/${esc(b.slug)}" title="${esc(t("uc.openN", { n: open }))}">${open}</a>` : ""}</td>
            <td class="num">${s.c.length}</td><td class="num"><b>${fmtInt(s.start)}</b></td><td class="num">+${fmtInt(s.step)}</td><td class="num">${fmtInt(s.total)}</td>
            <td class="num muted small">${tm.c.length ? `${tm.start}${tm.step ? ` +${tm.step}` : ""} ${t("uc.sec")}` : "—"}</td><td><button type="button" class="btn ghost2 sm" data-edit="${esc(key)}">${t("uc.propose")}</button></td></tr>
            ${UC.open === key ? `<tr class="ucform"><td colspan="7">${ucForm(b, s)}</td></tr>` : ""}`;
        }).join("")}</tbody></table></div></section>`;
    }).join("");
    $("#ucout").innerHTML = html || `<div class="panel empty">${t("uc.none")}</div>`;
    wire();
  };
  const wire = () => {
    box.querySelectorAll("[data-edit]").forEach((b) => b.onclick = () => (UC.open = UC.open === b.dataset.edit ? "" : b.dataset.edit, draw()));
    const f = $(".ucform");
    if (!f) return;
    const [r, code] = UC.open.split(":"), item = packs.find(([x]) => x === r)[1].find((b) => b.c === code), s = ucSteps(item.raw);
    const calc = () => {
      const st = Math.max(0, Math.round(+f.querySelector("#ucst").value || 0)), sp = Math.round(+f.querySelector("#ucsp").value || 0), c = ucLevels(st, sp, s.c.length), tot = c.reduce((a, v) => a + v, 0), d = tot - s.total;
      f.querySelector("#ucprev").innerHTML = `${c.map((v, i) => `<span class="${v > s.c[i] ? "lpeup" : v < s.c[i] ? "lpedn" : ""}">${fmtInt(v)}</span>`).join(" → ")}
        <span class="muted"> · ${t("uc.total")}: <b>${fmtInt(tot)}</b> (${d > 0 ? "+" : d < 0 ? "−" : "±"}${fmtInt(Math.abs(d))})</span>`;
      return { c, same: c.every((v, i) => v === s.c[i]), bad: c.some((v) => v < 0) };
    };
    f.querySelectorAll("input").forEach((i) => i.oninput = calc), calc();
    f.querySelector("#ucsend").onclick = async (e) => {
      const { c, same, bad } = calc(), err = f.querySelector(".mgerr");
      if (same) return err.textContent = t("uc.same");
      if (bad) return err.textContent = t("uc.negative");
      const before = item.now, text = before.split("\n").map((l) => l === ucLine(s.c) ? ucLine(c) : l).join("\n");
      e.target.disabled = !0;
      try {
        await BLAPI("propose", { kind: "upgrade", race: r, code: item.c, mode: "rebalance", before, text: text === before ? before + "\n" + ucLine(c) : text, reason: f.querySelector("#ucwhy").value.trim(), group: "" });
        list = (await BLAPI("list?state=all")).proposals, UC.open = "", draw(), adminToast(t("uc.sent"));
      } catch (x) {
        e.target.disabled = !1, err.textContent = BLERR(x.message);
      }
    };
  };
  $("#ucrace").onchange = (e) => (UC.race = e.target.value, draw());
  $("#ucwhere").onchange = (e) => (UC.where = e.target.value, draw());
  $("#ucq").oninput = (e) => (UC.q = e.target.value, draw(), $("#ucq").focus());
  draw();
}
function ucForm(b, s) {
  return `<div class="ucedit"><label>${t("uc.start")} <input type="number" id="ucst" min="0" step="5" value="${s.start}"></label>
    <label>${t("uc.step")} <input type="number" id="ucsp" step="5" value="${s.step}"></label>
    <p class="small ucprev"><span class="muted">${t("uc.now")}: ${s.c.map(fmtInt).join(" → ")}</span><br><span id="ucprev"></span></p>
    <label class="ucwhy"><span class="blcmph">${t("bal.reason")}</span><textarea id="ucwhy" class="bdsn" rows="2" placeholder="${esc(t("bal.reasonPh"))}"></textarea></label>
    <div class="blformb"><span class="muted small">${t("bal.week")}</span><span class="mgerr" role="alert"></span><button type="button" class="btn primary" id="ucsend">${t("bal.propose")}</button></div></div>`;
}
pages.prices = () => ucPage();
