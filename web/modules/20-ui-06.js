const REG = /* @__PURE__ */ new Map();
let REG_OK = !1, regAsked = null;
function loadRegistered() { return regAsked = readRegistered(); }
async function readRegistered() {
  try {
    const r = await fetch("/chat/users", { headers: { Accept: "application/json" } });
    if (!r.ok) return;
    ((await r.json()).users || []).forEach((u) => REG.set(u.bt.toLowerCase(), u)), REG_OK = !0;
  } catch {
  }
}
const isReg = (tag) => REG.has(String(tag || "").toLowerCase()), regSince = (tag) => {
  const u = REG.get(String(tag || "").toLowerCase());
  return u && u.since ? fmtDate(new Date(u.since).toISOString(), !1) : "";
}, VB_OK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1 2.5 3v4.2c0 3.4 2.3 6.4 5.5 7.6 3.2-1.2 5.5-4.2 5.5-7.6V3z" fill="currentColor"/><path d="m5.3 8.1 1.9 1.9 3.6-3.8" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>', VB_NO = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8 3.2 3.6v3.6c0 3 2 5.6 4.8 6.7 2.8-1.1 4.8-3.7 4.8-6.7V3.6z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="2 1.6"/></svg>';
function regBadge(tag, showTag) {
  const tip = (s) => esc(showTag ? s + " · " + tag : s);
  return REG_OK ? isReg(tag) ? `<span class="vb ok" role="img" title="${tip(t("reg.yes"))}" aria-label="${tip(t("reg.yes"))}">${VB_OK}</span>${REG.get(String(tag).toLowerCase())?.streamer ? `<span class="streamer-mark">${uiText("Стример","Streamer")}</span>` : ""}` : `<span class="vb no" role="img" title="${tip(t("reg.no"))}" aria-label="${tip(t("reg.no"))}">${VB_NO}</span>` : "";
}
