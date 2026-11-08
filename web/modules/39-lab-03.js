// The race pages' tooltips: shown beside a hovered icon, held by a click, lighting
// what the icon relates to.
function labTipWire(root) {
  // The artifacts page has a static card on the right instead of a floating tooltip.
  const dock = root.querySelector("#labdock"), tip = dock || $("#labtip"), show = (btn) => {
    tip.innerHTML = LAB.tips[+btn.dataset.tip] || "", tip.hidden = !1, tip.scrollTop = 0, place(btn);
  }, place = (btn) => {
    if (dock) return;
    // No taller than the part of the window the page shows (a page scroll bar or a
    // zoomed view leaves less than 100vh).
    const vh = Math.min(innerHeight, document.documentElement.clientHeight, (window.visualViewport || {}).height || innerHeight);
    placed = btn, tip.style.maxHeight = vh - 16 + "px";
    const r = btn.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
    const vw = document.documentElement.clientWidth;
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
    // The artifacts' lines: from the bottom of each recipe to the top of its parts.
    const svg = root.querySelector(".labpath");
    if (svg) {
      const box = svg.getBoundingClientRect(), at = (id) => root.querySelector(`.labarts .labico[data-id="${CSS.escape(id)}"]`)?.getBoundingClientRect();
      svg.innerHTML = (btn && (LAB.edges || {})[btn.dataset.id] || []).map(([a, p]) => {
        const r = at(a), q = at(p);
        if (!r || !q) return "";
        const x1 = r.left + r.width / 2 - box.left, y1 = r.bottom - box.top, x2 = q.left + q.width / 2 - box.left, y2 = q.top - box.top, m = (y1 + y2) / 2;
        return `<path d="M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}"/>`;
      }).join("");
    }
  }, hide = () => {
    LAB.pinned || (dock ? light(null) : (tip.hidden = !0, light(null)));
  };
  // A tooltip that grows after it is placed (a skill list opened, a font or picture
  // loaded) moves up to stay in the window, and past the window height it scrolls.
  let placed = null;
  const replace = () => placed && !tip.hidden && place(placed);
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
