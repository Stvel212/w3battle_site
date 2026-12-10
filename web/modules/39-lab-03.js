// The race pages' tooltips: shown beside a hovered icon, held by a click, lighting
// what the icon relates to.
function labTipWire(root) {
  // The artifacts page has a static card on the right instead of a floating tooltip.
  let lit = null, drawing = 0;
  const dock = root.querySelector("#labdock"), tip = dock || $("#labtip"), show = (btn) => {
    tip.innerHTML = LAB.tips[+btn.dataset.tip] || "", tip.hidden = !1, tip.scrollTop = 0, place(btn);
  }, place = (btn) => {
    if (dock) return;
    // No taller than the part of the window the page shows (a page scroll bar or a
    // zoomed view leaves less than 100vh).
    const vh = Math.min(innerHeight, document.documentElement.clientHeight, (window.visualViewport || {}).height || innerHeight) / pageZoom();
    placed = btn, tip.style.maxHeight = vh - 16 + "px";
    const r = zRect(btn), w = tip.offsetWidth, h = tip.offsetHeight;
    const vw = zCW();
    let x = r.right + 10, y = r.top;
    // Beside the icon, else on its left, else as far right as the window lets it.
    x + w > vw - 8 && (x = r.left - w - 10 >= 8 ? r.left - w - 10 : Math.max(8, vw - w - 8)), y + h > vh - 8 && (y = Math.max(8, vh - h - 8));
    tip.style.left = x + "px", tip.style.top = y + "px";
  }, light = (btn) => {
    const rel = btn && (LAB.rel || {})[btn.dataset.id];
    root.querySelectorAll(".labpanels .labico, .labarts .labico").forEach((b) => {
      const on = !!rel && rel.length > 1;
      b.classList.toggle("labdim", on && !rel.includes(b.dataset.id)), b.classList.toggle("labrel", on && b !== btn && rel.includes(b.dataset.id));
    });
    lit = btn, lines();
  }, lines = () => {
    // The artifacts' lines, measured in the next frame (after the classes above are drawn).
    const svg = root.querySelector(".labpath");
    svg && !drawing && (drawing = requestAnimationFrame(() => (drawing = 0, drawLines(svg))));
  }, drawLines = (svg) => {
    // From the bottom of each recipe to the top of its parts. zRect: on a page scaled by
    // `zoom` (old design, 1200-1920 px windows) the screen's pixels are not the SVG's.
    const box = zRect(svg), at = (id) => {
      const b = root.querySelector(`.labarts .labico[data-id="${CSS.escape(id)}"]`);
      return b && zRect(b);
    };
    svg.innerHTML = (lit && lit.isConnected && (LAB.edges || {})[lit.dataset.id] || []).map(([a, p]) => {
      const r = at(a), q = at(p);
      if (!r || !q) return "";
      const x1 = r.left + r.width / 2 - box.left, y1 = r.bottom - box.top, x2 = q.left + q.width / 2 - box.left, y2 = q.top - box.top, m = (y1 + y2) / 2;
      return `<path d="M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}"/>`;
    }).join("");
  }, hide = () => {
    LAB.pinned || (dock ? light(null) : (tip.hidden = !0, light(null)));
  };
  // A tooltip that grows after it is placed (a skill list opened, a font or picture
  // loaded) moves up to stay in the window, and past the window height it scrolls.
  let placed = null;
  const replace = () => placed && !tip.hidden && place(placed);
  // The lit artifact's lines follow the icons when the rows reflow: a window resized, a
  // row wrapped, a font or picture loaded.
  const arts = root.querySelector(".labarts");
  arts && typeof ResizeObserver !== "undefined" && new ResizeObserver(() => lit && lines()).observe(arts);
  dock || (tip.addEventListener("toggle", replace, !0), typeof ResizeObserver === "undefined" || new ResizeObserver(replace).observe(tip));
  // A tooltip taller than the window (a bonus hero's items) scrolls under the wheel while
  // the mouse stays on its icon: reaching the tooltip itself would close it. A wheel
  // counted in lines or pages (Firefox) moves as far as the browser's own scrolling.
  dock || root.addEventListener("wheel", (e) => {
    const max = tip.scrollHeight - tip.clientHeight, dy = e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? tip.clientHeight : 1);
    if (tip.hidden || max <= 0 || !e.target.closest(".labico") || (dy > 0 ? tip.scrollTop >= max : tip.scrollTop <= 0)) return;
    e.preventDefault(), tip.scrollTop += dy;
  }, { passive: !1 });
  root.querySelectorAll(".labico").forEach((btn) => {
    btn.onmouseenter = () => LAB.pinned || (show(btn), light(btn)), btn.onmouseleave = hide, btn.onclick = (e) => {
      e.stopPropagation(), LAB.pinned = LAB.pinned === btn ? null : btn, LAB.pinned ? (show(btn), light(btn)) : (dock || (tip.hidden = !0), light(null));
    };
  });
  document.addEventListener("click", (e) => {
    LAB.pinned && !tip.contains(e.target) && (LAB.pinned = null, dock || (tip.hidden = !0), light(null));
  });
  document.addEventListener("keydown", (e) => {
    e.key === "Escape" && (LAB.pinned = null, dock || (tip.hidden = !0), light(null));
  });
  dock || addEventListener("scroll", () => LAB.pinned || (tip.hidden = !0), { passive: !0 });
}
// A bonus's building: the abilities it gives (Dalaran's Assistance, Thieves' Guild)
// and the upgrades researched in it (Source of Magic, Kobold Slaves), each as an open
// list in the bonus's tooltip.
function labBonusBuilding(pack, x) {
  const plainOf = (s) => String(s || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(), seen = new Set([plainOf(x.description)]);
  const own = (x.spells || []).filter((s) => s && s.name && !seen.has(plainOf(s.description)) && seen.add(plainOf(s.description)));
  const gold = (u) => [kbLevels(u.cost) && `${t("kb.s.gold")}: ${kbLevels(u.cost)}`, kbLevels(u.timers) && `${t("kb.s.researchTime")}: ${kbLevels(u.timers)} ${t("kb.s.sec")}`].filter(Boolean).join(" · ");
  const ups = (x.research || []).filter((u) => u && u.name).map((u) => kbSkill(pack, { id: u.id, name: u.name, hotkey: u.hotkey, description: u.description })
    .replace(/<\/div><\/li>$/, `${gold(u) ? `<div class="kbmeta">${esc(gold(u))}</div>` : ""}</div></li>`));
  return (own.length ? kbHeroLists(pack, { skills: own }).replace("<details", "<details open") : "") +
    (ups.length ? `<details class="kbmore" open><summary>${t("kb.h.upgrades")} (${ups.length})</summary><ul class="kbskills">${ups.join("")}</ul></details>` : "");
}
// The effect of a patch: each race's winrate and pick rate in the games of one version beside
// an older one (the version before it unless chosen), the biggest winrate change first. A race
// with fewer than LAB_PE_MIN games in either version is dimmed and put last: its change says little.
const LAB_PE_MIN = 30;
function labPatchEffect(box, games) {
  const vers = [...new Set(games.map((m) => verKey(m.ver)).filter(verNum))].sort(verCmp);
  if (vers.length < 2) return void (box.hidden = !0);
  box.hidden = !1;
  vers.includes(LAB.peA) && LAB.peA !== vers[vers.length - 1] || (LAB.peA = vers[0]);
  const older = vers.slice(vers.indexOf(LAB.peA) + 1);
  older.includes(LAB.peB) || (LAB.peB = older[0]);
  const of = (v) => games.filter((m) => verKey(m.ver) === v), A = of(LAB.peA), B = of(LAB.peB), sa = raceStats(A).R, sb = raceStats(B).R;
  // Sorted by the header clicked (the biggest winrate change first to begin with); a race with too few games stays last.
  const S = LAB.peSort || (LAB.peSort = { k: "d", dir: -1 });
  ["race", "d", "dp"].includes(S.k) || (S.k = "d", S.dir = -1);
  const raw = labRaceCodes().map((c) => {
    const a = sa[c], b = sb[c], few = a.picks < LAB_PE_MIN || b.picks < LAB_PE_MIN, pa = pct(a.picks, A.length), pb = pct(b.picks, B.length);
    return { c, a, b, few, pa, pb, d: a.picks && b.picks ? Math.round((a.wr - b.wr) * 10) / 10 : null, dp: Math.round((pa - pb) * 10) / 10,
      v: { race: codeName(c), wb: b.picks ? b.wr : null, wa: a.picks ? a.wr : null, d: a.picks && b.picks ? Math.round((a.wr - b.wr) * 10) / 10 : null, pb, pa, dp: Math.round((pa - pb) * 10) / 10 } };
  });
  const val = (r) => r.v[S.k];
  const rows = raw.sort((x, y) => (val(x) == null) - (val(y) == null) || (S.k === "race" ? String(val(x)).localeCompare(String(val(y))) * S.dir : ((val(x) ?? 0) - (val(y) ?? 0)) * S.dir));
  const signed = (v, unit) => v == null ? "—" : `<b class="${v > 0 ? "lpeup" : v < 0 ? "lpedn" : ""}">${v > 0 ? "+" : v < 0 ? "−" : ""}${String(Math.abs(v)).replace(".", lang === "ru" ? "," : ".")}${unit}</b>`;
  const opts = (list, cur) => list.map((v) => `<option value="${esc(v)}"${v === cur ? " selected" : ""}>${esc(v)}</option>`).join("");
  // Two measures, each as: the older patch's value (grey, small), the change in the middle (green or red), the newer patch's value.
  const heads = [["race", t("lab.pe.race"), ""], ["d", t("lab.wr"), 1], ["dp", t("lab.pick"), 1]];
  const arrow = (k) => S.k === k ? (S.dir > 0 ? " ▲" : " ▼") : "";
  const thead = `<thead><tr>${heads.map(([k, label, sub]) => `<th data-s="${k}" class="${sub ? "lpem" : ""}" aria-sort="${S.k === k ? (S.dir > 0 ? "ascending" : "descending") : "none"}"><button type="button" class="lpesort">${esc(label)}${arrow(k)}</button>${sub ? `<span class="lpesub"><i>${esc(LAB.peB)}</i><i>Δ</i><i>${esc(LAB.peA)}</i></span>` : ""}</th>`).join("")}</tr></thead>`;
  const triple = (before, delta, after, gamesB, gamesA) => `<td class="lpem"><span class="lpe3"><span class="lpes" title="${esc(gamesB)}">${before}</span>${signed(delta, "")}<span class="lpes" title="${esc(gamesA)}">${after}</span></span></td>`;
  const row = (r) => `<tr${r.few ? ` title="${esc(t("lab.pe.few", { n: LAB_PE_MIN }))}"` : ""}><td><a class="lpec" href="/lab/race/${labSlug(r.c)}">${icon(r.c, 32)}<span>${esc(codeName(r.c))}</span></a></td>
    ${triple(fmtPct(r.b.wr), r.d, fmtPct(r.a.wr), fmtInt(r.b.picks), fmtInt(r.a.picks))}${triple(fmtPct(r.pb), r.dp, fmtPct(r.pa), fmtInt(r.b.picks), fmtInt(r.a.picks))}</tr>`;  // Four tables side by side, the sorted list cut in four.
  const per = Math.ceil(rows.length / 5), parts = [0, 1, 2, 3, 4].map((i) => rows.slice(i * per, (i + 1) * per)).filter((p) => p.length);
  box.innerHTML = `<div class="labhead labhead3"><p class="muted small labhint">${t("lab.pe.hint", { a: fmtInt(A.length), b: fmtInt(B.length), n: LAB_PE_MIN })}</p><h2 class="labh">${t("lab.pe.title")}</h2>
      <div class="labhr"><div class="labctl"><label>${t("lab.pe.patch")} <select id="lpea">${opts(vers.slice(0, -1), LAB.peA)}</select></label>
        <label>${t("lab.pe.vs")} <select id="lpeb">${opts(older, LAB.peB)}</select></label></div></div></div>
    <div class="lpegrid">${parts.map((p) => `<div class="tablewrap"><table class="kbtbl lpe">${thead}<tbody>${p.map(row).join("")}</tbody></table></div>`).join("")}</div>`;
  box.querySelectorAll("th[data-s]").forEach((th) => th.onclick = () => {
    const k = th.dataset.s;
    LAB.peSort = S.k === k ? { k, dir: -S.dir } : { k, dir: k === "race" ? 1 : -1 }, labPatchEffect(box, games);
  });  box.querySelector("#lpea").onchange = (e) => (LAB.peA = e.target.value, LAB.peB = "", labPatchEffect(box, games));
  box.querySelector("#lpeb").onchange = (e) => (LAB.peB = e.target.value, labPatchEffect(box, games));
}
