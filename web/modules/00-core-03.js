function codeName(c) {
  if (!c) return "—";
  const r = G.races[c];
  if (r) return lang === "ru" ? r.ru : r.en;
  const e = G.codes[c];
  return e ? e.n : c;
}
function icon(c, size = 32, title) {
  const e = G.codes[c], cls = size === 32 ? "" : ` s${size}`, tt = esc(title || codeName(c));
  if (e && e.x) {
    // An icon taken from a knowledge base sprite: [version, race file, left, top, sprite width, sprite height], cells of 64px.
    const [ver, file, left, top, sw, sh] = e.x, k = size / 64;
    return `<span class="ic${cls}" role="img" aria-label="${tt}" title="${tt}" style="background-image:url(/assets/kb-v1/${ver}/img/${file}.webp);background-size:${sw * k}px ${sh * k}px;background-position:-${left * k}px -${top * k}px"></span>`;
  }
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
// The site shows its time in Moscow (UTC+3, no summer time): dates, clock times, the days of the statistics and the date fields.
const DAY = 864e5, nowRef = () => Date.now(), MSK = "Europe/Moscow", MSK_OFF = 3 * 36e5, mskShift = (ms) => new Date(ms + MSK_OFF);
// The Moscow calendar day (YYYY-MM-DD) of a moment given in ms or as a stored time text.
const mskDay = (v) => { const ms = typeof v === "number" ? v : parseTimeC(v); return isNaN(ms) ? "" : mskShift(ms).toISOString().slice(0, 10); };
const mskHM = (ms) => mskShift(ms).toISOString().slice(11, 16);
// A datetime-local field holds Moscow time: the value for a moment, and the moment for a value.
const mskLocal = (ms) => ms ? mskShift(ms).toISOString().slice(0, 16) : "", mskFromLocal = (s) => s ? Date.parse(s + ":00Z") - MSK_OFF : 0;
function fmtDateNum(iso) {
  const ms = parseTimeC(iso);
  if (isNaN(ms)) return "—";
  const d = mskShift(ms), z = (n) => String(n).padStart(2, "0");
  return `${z(d.getUTCDate())}.${z(d.getUTCMonth() + 1)} ${z(d.getUTCHours())}:${z(d.getUTCMinutes())}`;
}
function parseTimeC(s) {
  return s ? Date.parse(s.replace(" ", "T") + (/[zZ]|[+-]\d\d:?\d\d$/.test(s) ? "" : "Z")) : NaN;
}
