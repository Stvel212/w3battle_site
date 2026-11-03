// Two counts per label as paired columns: W3Battle (ember) and W3Champions (gold).
function pairChart(items, label) {
  if (!items.length) return '<div class="empty">—</div>';
  const W = 720, H = 220, pl = 34, pr = 10, pt = 14, pb = 34, max = Math.max(1, ...items.flatMap((x) => [x[1], x[2]])), step = Math.max(1, Math.ceil(max / 4)), top = step * Math.ceil(max / step), bw = (W - pl - pr) / items.length, y = (v) => pt + (H - pt - pb) * (1 - v / top), every = items.length > 16 ? Math.ceil(items.length / 12) : 1;
  let g = "";
  for (let v = 0; v <= top; v += step) g += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)" stroke-width="1"/><text x="${pl - 6}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="var(--muted)" font-family="var(--f-data)">${v}</text>`;
  const cols = items.map(([lab, a, b], i) => {
    const x = pl + i * bw + bw * 0.12, w = bw * 0.38, bar = (v, dx, fill) => `<rect x="${x + dx}" y="${y(v)}" width="${w}" height="${Math.max(0, y(0) - y(v))}" rx="2" fill="${fill}" opacity="${v ? 0.9 : 0}"/>`;
    return `<g><title>${esc(lab)}: ${t("pool.ladder")} ${a} · ${t("pool.w3c")} ${b}</title>${bar(a, 0, "var(--ember)")}${bar(b, w, "var(--gold)")}
      ${i % every === 0 ? `<text x="${x + w}" y="${H - pb + 16}" text-anchor="middle" font-size="11" fill="var(--muted)" font-family="var(--f-data)">${esc(lab)}</text>` : ""}</g>`;
  }).join("");
  return `<div class="chart"><svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${esc(label)}" style="min-width:${Math.min(480, items.length * 22)}px">${g}${cols}</svg></div>`;
}
function columnChart(items, label, compact) {
  if (!items.length) return '<div class="empty">—</div>';
  const W = 720, H = compact ? 130 : 220, pl = 34, pr = 10, pt = compact ? 10 : 14, pb = compact ? 26 : 34, max = Math.max(1, ...items.map((x) => x[1])), step = compact ? max : Math.max(1, Math.ceil(max / 4)), top = step * Math.ceil(max / step), bw = (W - pl - pr) / items.length, y = (v) => pt + (H - pt - pb) * (1 - v / top), every = items.length > 16 ? Math.ceil(items.length / 12) : 1;
  let g = "";
  for (let v = 0; v <= top; v += step) g += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)" stroke-width="1"/><text x="${pl - 6}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="var(--muted)" font-family="var(--f-data)">${v}</text>`;
  // A third value false dims the column (outside a chosen range).
  const cols = items.map(([lab, v, on], i) => {
    const x = pl + i * bw + bw * 0.16, w = bw * 0.68;
    return `<g><title>${esc(lab)}: ${v}</title><rect x="${x}" y="${y(v)}" width="${w}" height="${Math.max(0, y(0) - y(v))}" rx="2" fill="var(--ember)" opacity="${v ? on === !1 ? 0.25 : 0.9 : 0}"/>
      ${i % every === 0 ? `<text x="${x + w / 2}" y="${H - pb + 16}" text-anchor="middle" font-size="11" fill="var(--muted)" font-family="var(--f-data)">${esc(lab)}</text>` : ""}</g>`;
  }).join("");
  return `<div class="chart"><svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${esc(label)}" style="min-width:${Math.min(480, items.length * 22)}px">${g}${cols}</svg></div>`;
}
