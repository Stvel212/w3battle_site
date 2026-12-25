const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]), loc = () => lang === 'en' ? 'en-GB' : lang, fmtInt = (n) => new Intl.NumberFormat(loc()).format(n), pct = (a, b) => b ? Math.round(a / b * 1e3) / 10 : 0, fmtPct = (v) => v == null || isNaN(v) ? "—" : `${String(v).replace(".", lang === "ru" ? "," : ".")}%`;
function fmtDur(ms, approx) {
  if (ms == null || !isFinite(ms) || ms <= 0) return "—";
  const s = Math.round(ms / 1e3), m = Math.floor(s / 60), sec = s % 60;
  return `${approx ? "~" : ""}${m}:${String(sec).padStart(2, "0")}`;
}
const fmtMin = (ms) => ms ? `${Math.round(ms / 6e4)} ${t("common.min")}` : "—";
function fmtDate(iso, withTime = !0) {
  if (!iso) return "—";
  const d = /* @__PURE__ */ new Date(iso.replace(" ", "T") + (/[zZ]|[+-]\d\d:?\d\d$/.test(iso) ? "" : "Z"));
  return isNaN(d) ? "—" : withTime ? fmtWhen(d.getTime()) : timeFormat({ day: "numeric", month: "short" }, MSK).format(d);
}
function timeAgo(iso) {
  const d = new Date(iso), s = (Date.now() - d) / 1e3;
  if (!isFinite(s) || s < 0) return fmtDate(iso);
  const rtf = new Intl.RelativeTimeFormat(loc(), { numeric: "auto" });
  return s < 3600 ? rtf.format(-Math.max(1, Math.round(s / 60)), "minute") : s < 86400 ? rtf.format(-Math.round(s / 3600), "hour") : s < 86400 * 7 ? rtf.format(-Math.round(s / 86400), "day") : fmtDate(iso, !1);
}
const flag = (cc) => cc && /^[A-Z]{2}$/.test(cc) ? String.fromCodePoint(...[...cc].map((c) => 127397 + c.charCodeAt(0))) : "", nameOf = (tag) => esc(String(tag || "").split("#")[0]), tagNum = (tag) => {
  const i = String(tag || "").indexOf("#");
  return i > 0 ? esc(tag.slice(i)) : "";
}, raceSlug = (c) => G.races[c].en.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), raceCode = (s) => G.races && G.races[s] ? s : Object.keys(G.races || {}).find((c) => raceSlug(c) === String(s || "").toLowerCase()),
  // Race pages are addressed by the race's English name, not its code.
  href = (...p) => "/" + (p[0] === "race" && G.races && G.races[p[1]] ? [p[0], raceSlug(p[1]), ...p.slice(2)] : p).map((x) => encodeURIComponent(x)).join("/"), curPath = () => location.pathname, regionKey = (r) => ({ eu: "eu", us: "us", americas: "us", kr: "kr", asia: "kr", cn: "cn" })[r] || "unknown";

const PAGE_ROOTS = ["store", "members", "tree", "ladder", "matches", "match", "player", "races", "race", "stats", "guide", "me", "forum", "admin", "tournaments", "tournament", "lab", "tiers", "builds", "balance", "map", "prices", "moderation"];
function isProfilePath(path) { return /^\/(?:me\/?|player\/[^/]+\/?)$/.test(path); }
function cleanProfileTab(url) {
  if(!isProfilePath(url.pathname)||!['info','games','awards','friends','ignore','wall','activity','visits','services','settings'].includes(url.searchParams.get('tab')))url.searchParams.delete('tab');
  return url;
}
function cleanPageUrl(url) {
  cleanProfileTab(url);
  if(url.searchParams.get('game')===gameFromSearch(''))url.searchParams.delete('game');
  return url;
}
function isPagePath(path) {
  if (typeof path !== "string" || !path.startsWith("/") || path.startsWith("//")) return !1;
  const root = path.slice(1).split(/[/?#]/)[0];
  return root === "" || PAGE_ROOTS.includes(root);
}
// The visitor may open the next page while this one waits for its data. A page asks for `const here = pageHere();` at its
// start and after every wait goes on only `if (here())`: a page that was left must not write over the one now shown. Nor
// may the first drawing of a page add its part to the second one's (web/modules/99-boot-00.js): it would stand there twice.
function pageHere() {
  const page = route.current, at = curPath(), drawing = route.generation;
  return () => route.current === page && curPath() === at && route.generation === drawing;
}
// What the answer to a button leads to goes by the address alone: a page only drawn anew before the answer has come is still
// the one the visitor pressed the button on, and may show what was before it.
function addressHere() {
  const at = curPath();
  return () => curPath() === at;
}
function nav(target, replace) {
  const path = String(target || "/").replace(/^#\/?/, "/");
  if (!isPagePath(path)) return void location.assign(path);
  let search=location.search;
  const destination=new URL(path,location.origin),tab=destination.searchParams.get('tab'),params=new URLSearchParams(search);
  if(isProfilePath(destination.pathname)&&['info','games','awards','friends','ignore','wall','activity','visits','services','settings'].includes(tab))params.set('tab',tab);
  else if(destination.pathname!==location.pathname)params.delete('tab');
  if(!isProfilePath(destination.pathname))params.delete('tab');
  search=params.size?'?'+params:'';
  if(window.W3_NEW_DESIGN){
    const requested=new URL(path,location.origin).searchParams.get('pool');
    if(['ladder','w3c'].includes(requested)){const params=new URLSearchParams(search);params.set('pool',requested);search='?'+params;}
  }
  const clean=cleanPageUrl(new URL(path.replace(/[?#].*$/, "") + search,location.origin));
  const url = clean.pathname + clean.search;
  (url !== location.pathname + location.search || replace) && history[replace ? "replaceState" : "pushState"](null, "", url);
  window.dispatchEvent(new Event("w3l:route"));
}
