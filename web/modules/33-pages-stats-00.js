const SF = { period: "all", ver: "", items: "bonus", min: 2, sort: "picks", isort: "picks", allItems: !1 };

// Versions grouped: the global patch (1.59), its letter patches (1.59a), fixes (1.59a_fix5) counted to their letter patch.
const verKey = (v) => { const s = String(v || "").trim(), x = /^v?(\d+)\.(\d+)([a-z]?)/i.exec(s) || /v(\d+)_(\d+)([a-z]?)(?![a-z\d])/i.exec(s) || /v(\d+)_(\d+)([a-z]?)fix/i.exec(s); return x ? x[1] + "." + x[2] + x[3].toLowerCase() : String(v || "").trim(); },
  verNum = (k) => { const x = /^(\d+)\.(\d+)([a-z]?)$/.exec(k); return x ? [+x[1], +x[2], x[3]] : null; },
  verCmp = (a, b) => { const A = verNum(a), B = verNum(b); return A && B ? B[0] - A[0] || B[1] - A[1] || (A[2] < B[2] ? 1 : A[2] > B[2] ? -1 : 0) : A ? -1 : B ? 1 : a < b ? 1 : -1; },
  verMatch = (ver, v) => !v || (v.startsWith("g:") ? verKey(ver).replace(/[a-z]$/, "") === v.slice(2) : verKey(ver) === v);
function verLatest(list) { return [...new Set(list.filter(Boolean).map(verKey))].filter(verNum).sort(verCmp)[0] || ""; }
function verOptions(list) {
  const vkeys = [...new Set(list.filter(Boolean).map(verKey))].sort(verCmp), vglob = [...new Set(vkeys.filter(verNum).map((k) => k.replace(/[a-z]$/, "")))].sort(verCmp);
  return vglob.map((g) => `<option value="g:${g}">${esc(g)}</option>${vkeys.filter((k) => k !== g && k.replace(/[a-z]$/, "") === g).map((k) => `<option value="${esc(k)}">&nbsp;&nbsp;${esc(k)}</option>`).join("")}`).join("") + vkeys.filter((k) => !verNum(k)).map((k) => `<option value="${esc(k)}">${esc(k)}</option>`).join("");
}
