function codeName(c) {
  if (!c) return "—";
  const r = G.races[c];
  if (r) return lang === "ru" ? r.ru : r.en;
  const e = G.codes[c];
  return e ? e.n : c;
}
function icon(c, size = 32, title) {
  const e = G.codes[c], cls = size === 32 ? "" : ` s${size}`, tt = esc(title || codeName(c));
  if (!e || e.i == null) return `<span class="ic blank${cls}" title="${tt}" role="img" aria-label="${tt}">${esc(initials(codeName(c)))}</span>`;
  const col = e.i % G.cols, row = Math.floor(e.i / G.cols);
  return `<span class="ic${cls}" role="img" aria-label="${tt}" title="${tt}" style="background-size:${G.cols * size}px auto;background-position:-${col * size}px -${row * size}px"></span>`;
}
function initials(n) {
  const w = String(n || "?").replace(/\(.*?\)/g, "").split(/[\s'-]+/).filter((x) => /^[\p{L}\d]/u.test(x));
  return ((w[0] || "?")[0] + (w[1] ? w[1][0] : (w[0] || "")[1] || "")).toUpperCase();
}
const fmtNum1 = (v) => v == null || isNaN(v) ? "—" : v.toFixed(2).replace(".", lang === "ru" ? "," : "."), sameTag = (a, b) => String(a || "").toLowerCase() === String(b || "").toLowerCase();
function wilson(w, n) {
  if (!n) return [0, 0];
  const z = 1.96, p = w / n, d = 1 + z * z / n, c = (p + z * z / (2 * n)) / d, h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d;
  return [Math.max(0, c - h) * 100, Math.min(1, c + h) * 100];
}
const DAY = 864e5, nowRef = () => Date.now();
function fmtDateNum(iso) {
  const d = new Date(parseTimeC(iso));
  if (isNaN(d)) return "—";
  const z = (n) => String(n).padStart(2, "0");
  return `${z(d.getDate())}.${z(d.getMonth() + 1)} ${z(d.getHours())}:${z(d.getMinutes())}`;
}
function parseTimeC(s) {
  return s ? Date.parse(s.replace(" ", "T") + (/[zZ]|[+-]\d\d:?\d\d$/.test(s) ? "" : "Z")) : NaN;
}
