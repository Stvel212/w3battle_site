function mmrChart(hist, compact) {
  if (hist.length < 2) return `<div class="empty">${t("player.needGames")}</div>`;
  const pts = [hist[0].before, ...hist.map((h) => h.after)], W = compact ? 300 : 720, H = compact ? 140 : 220, pl = compact ? 36 : 44, pr = 14, pt = 14, pb = compact ? 18 : 26;
  let lo = Math.min(...pts), hi = Math.max(...pts);
  const pad = Math.max(8, (hi - lo) * 0.12);
  lo -= pad, hi += pad;
  const step = Math.max(5, Math.ceil((hi - lo) / 4 / 5) * 5);
  lo = Math.floor(lo / step) * step, hi = Math.ceil(hi / step) * step;
  const x = (i) => pl + i / (pts.length - 1) * (W - pl - pr), y = (v) => pt + (H - pt - pb) * (1 - (v - lo) / (hi - lo));
  let g = "";
  for (let v = lo; v <= hi + 0.01; v += step) g += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pl - 6}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="var(--muted)" font-family="var(--f-data)">${v}</text>`;
  const line = pts.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(""), area = `${line}L${x(pts.length - 1).toFixed(1)},${y(lo)}L${x(0)},${y(lo)}Z`, dots = hist.map((h, i) => `<a href="${href("match", h.m.id)}"><circle cx="${x(i + 1)}" cy="${y(h.after)}" r="${hist.length > 40 ? 3 : 4.5}" fill="${h.win ? "var(--good)" : "var(--bad)"}" stroke="var(--surface)" stroke-width="1.5"><title>${esc(gameRef(h.m))} · ${fmtDate(h.m.start)} · ${Math.round(h.before)} → ${Math.round(h.after)} (${fmtDelta(h.change)})</title></circle></a>`).join(""), last = hist[hist.length - 1];
  return `<div class="chart"><svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${esc(t("player.mmrChart"))}">${g}
    <path d="${area}" fill="var(--ember)" opacity=".12"/><path d="${line}" fill="none" stroke="var(--ember)" stroke-width="2.2" stroke-linejoin="round"/>${dots}
    <text x="${x(pts.length - 1) - 6}" y="${y(last.after) - 10}" text-anchor="end" font-size="12" font-weight="700" fill="var(--fg)" font-family="var(--f-data)">${Math.round(last.after)}</text></svg></div>`;
}
