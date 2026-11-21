function seasonOf(ts) {
  const d = new Date(ts + SEASON.TZ_OFFSET_HOURS * 36e5);
  return { y: d.getUTCFullYear(), q: Math.floor(d.getUTCMonth() / 3) + 1 };
}
function seasonRange(y, q) {
  const off = SEASON.TZ_OFFSET_HOURS * 36e5;
  return { from: Date.UTC(y, (q - 1) * 3, 1) - off, to: Date.UTC(q === 4 ? y + 1 : y, q === 4 ? 0 : q * 3, 1) - off };
}
const seasonKey = (y, q) => `${y}-Q${q}`, SS = { cache: /* @__PURE__ */ new Map(), reading: /* @__PURE__ */ new Map() };
