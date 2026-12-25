function codeName(c) {
  if (!c) return "—";
  const r = G.races[c];
  if (r) return uiText(r.ru,r.en);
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
// A race's icon out of the sheet of the races alone, 26 KB (tools/race-icons.mjs), for a page that shows no other icons of
// the game: icon() makes the browser load the sheet of them all, 1.25 MB. A race that is not in it yet is drawn by icon().
const RACE_ICONS = Object.keys(G.races);
function raceIcon(c, size) {
  const at = RACE_ICONS.indexOf(c), name = esc(codeName(c));
  return at < 0 ? icon(c, size) : `<span class="ic s${size}" role="img" aria-label="${name}" title="${name}" style="background-image:url(/assets/races/icons-v1.webp);background-size:${RACE_ICONS.length * size}px ${size}px;background-position:-${at * size}px 0"></span>`;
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
// The days of the statistics, the seasons and the date-only labels are Moscow days (UTC+3, no summer time). A moment
// (a game, a post, a tournament start) is shown in UTC with the viewer's own time in brackets: see fmtWhen.
const DAY = 864e5, nowRef = () => Date.now(), MSK = "Europe/Moscow", MSK_OFF = 3 * 36e5, mskShift = (ms) => new Date(ms + MSK_OFF);
// The Moscow calendar day (YYYY-MM-DD) of a moment given in ms or as a stored time text.
const mskDay = (v) => { const ms = typeof v === "number" ? v : parseTimeC(v); return isNaN(ms) ? "" : mskShift(ms).toISOString().slice(0, 10); };
// The viewer's own time zone, as the browser has it.
const VIEW_TZ = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC"; } catch { return "UTC"; } })();
// Date formatters, one for each language, zone and set of fields. Making one costs far more than using it, and a
// moment needs up to five: the chat's sixty lines made some 200 at every poll.
const TIME_FORMATS = new Map();
function timeFormat(fields, zone) {
  const key = loc() + "|" + zone + "|" + JSON.stringify(fields);
  let f = TIME_FORMATS.get(key);
  if (!f) TIME_FORMATS.set(key, f = new Intl.DateTimeFormat(loc(), { ...fields, timeZone: zone }));
  return f;
}
// A moment in UTC, and in brackets the viewer's own time; the brackets carry the date when the viewer's day is another,
// and are left out for a viewer on UTC. opts: date (false: the clock only), year, long (the month in full), sec, num (dd.mm).
function fmtWhen(ms, opts = {}, tz = VIEW_TZ) {
  if (ms == null || ms === "" || isNaN(ms)) return "—";
  const d = new Date(+ms), clock = { hour: "2-digit", minute: "2-digit", hourCycle: "h23", ...(opts.sec ? { second: "2-digit" } : {}) };
  const day = opts.num ? { day: "2-digit", month: "2-digit" } : { day: "numeric", month: opts.long ? "long" : "short", ...(opts.year ? { year: "numeric" } : {}) };
  const f = (o, zone) => timeFormat(o, zone).format(d);
  const utc = f(opts.date === false ? clock : { ...day, ...clock }, "UTC") + " UTC";
  const key = (zone) => f({ year: "numeric", month: "2-digit", day: "2-digit", ...clock }, zone);
  if (key(tz) === key("UTC")) return utc;
  const sameDay = f({ year: "numeric", month: "2-digit", day: "2-digit" }, tz) === f({ year: "numeric", month: "2-digit", day: "2-digit" }, "UTC");
  return `${utc} (${f(sameDay ? clock : { ...(opts.num ? { day: "2-digit", month: "2-digit" } : { day: "numeric", month: "short" }), ...clock }, tz)})`;
}
// A datetime-local field holds the viewer's own time: the value for a moment, and the moment for a value.
const ownLocal = (ms) => { if (!ms) return ""; const d = new Date(ms), z = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}T${z(d.getHours())}:${z(d.getMinutes())}`; };
const ownFromLocal = (s) => { const ms = s ? new Date(s).getTime() : 0; return isNaN(ms) ? 0 : ms; };
// The viewer's offset from UTC, as "UTC+3" (for the captions of the time fields).
const ownOffset = () => { const m = -new Date().getTimezoneOffset(); return "UTC" + (m ? (m > 0 ? "+" : "−") + Math.floor(Math.abs(m) / 60) + (Math.abs(m) % 60 ? ":" + String(Math.abs(m) % 60).padStart(2, "0") : "") : ""); };
const fmtDateNum = (iso) => fmtWhen(parseTimeC(iso), { num: true });
function parseTimeC(s) {
  return s ? Date.parse(s.replace(" ", "T") + (/[zZ]|[+-]\d\d:?\d\d$/.test(s) ? "" : "Z")) : NaN;
}
