let FAV = null;
function favRaces(ms) {
  FAV = /* @__PURE__ */ new Map(), ms.forEach((m) => {
    m.hasStats && m.players.forEach((p) => {
      if (!p.race) return;
      const k = p.tag.toLowerCase(), r = FAV.get(k) || {}, x = r[p.race] || (r[p.race] = { n: 0, w: 0 });
      x.n++, p.place === 1 && x.w++, FAV.set(k, r);
    });
  });
}
function favCell(tag, n = 3) {
  if (!FAV) return '<span class="muted small">…</span>';
  const r = FAV.get(String(tag).toLowerCase());
  return r ? `<span class="fav">${Object.entries(r).sort((a, b) => b[1].n - a[1].n || b[1].w - a[1].w).slice(0, n).map(([c, x]) => `<span class="fv" title="${esc(codeName(c))}: ${esc(t("ladder.favTip", { n: x.n, w: x.w }))}">${icon(c, 24)}<b class="num">${x.n}</b></span>`).join("")}</span>` : '<span class="muted small">—</span>';
}
