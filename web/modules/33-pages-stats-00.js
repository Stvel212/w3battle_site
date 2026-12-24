const SF = { period: "all", ver: "", items: "bonus", min: 2, sort: "picks", isort: "picks", allItems: !1, pmin: 3, psort: "picks", allPairs: !1, mmin: "", mmax: "" };
// A game within the lobby MMR range of the statistics ("" for open); with a bound set,
// a game without a lobby MMR is left out.
function inMmrRange(v, lo, hi) {
  if (lo === "" && hi === "") return !0;
  return Number.isFinite(v) && (lo === "" || v >= +lo) && (hi === "" || v <= +hi);
}

// Versions grouped: the global patch (1.59), its letter patches (1.59a), fixes (1.59a_fix5) counted to their letter patch.
const verKey = (v) => { const s = String(v || "").trim(), x = /^v?(\d+)\.(\d+)([a-z]?)/i.exec(s) || /v(\d+)_(\d+)([a-z]?)(?![a-z\d])/i.exec(s) || /v(\d+)_(\d+)([a-z]?)fix/i.exec(s); return x ? x[1] + "." + x[2] + x[3].toLowerCase() : String(v || "").trim(); },
  verNum = (k) => { const x = /^(\d+)\.(\d+)([a-z]?)$/.exec(k); return x ? [+x[1], +x[2], x[3]] : null; },
  verCmp = (a, b) => { const A = verNum(a), B = verNum(b); return A && B ? B[0] - A[0] || B[1] - A[1] || (A[2] < B[2] ? 1 : A[2] > B[2] ? -1 : 0) : A ? -1 : B ? 1 : a < b ? 1 : -1; },
  verMatch = (ver, v) => !v || verKey(ver) === v;
// A game's map version as people write it: W3Champions sends its file name
// ("3SurvivalChaosRebornv1_59afix7", since 1.59b fix1 cut to "vivalChaosRebornv1_59bfix1").
const verLabel = (v) => {
  const s = String(v || "").trim(), x = /(\d+)[._](\d+)([a-z]?)(?:[ _-]*(fix\d*))?(?!\w)/i.exec(s.replace(/^.*?ChaosReborn/i, ""));
  return x ? `${x[1]}.${x[2]}${x[3].toLowerCase()}${x[4] ? " " + x[4].toLowerCase() : ""}` : s;
};
function verLatest(list) { return [...new Set(list.filter(Boolean).map(verKey))].filter(verNum).sort(verCmp)[0] || ""; }
function verOptions(list) {
  return [...new Set(list.filter(Boolean).map(verKey))].sort(verCmp).map((k) => `<option value="${esc(k)}">${esc(k)}</option>`).join("");
}
// The choice of a version before the games have brought theirs: as wide as it will be, with nothing to choose yet.
const verSoon = (id) => `<select id="${id}" aria-label="${esc(t("match.version"))}" disabled><option>…</option><option>${t("matches.allVer")}</option></select>`;
// Map versions of the knowledge base, newest first; fixes of one patch by their number.
const verSorted = (list) => [...list].sort((a, b) => verCmp(verKey(a), verKey(b)) || (+(/fix(\d+)/i.exec(b) || [])[1] || 0) - (+(/fix(\d+)/i.exec(a) || [])[1] || 0));
