function fmtDelta(c) {
  if (!Number.isFinite(c)) return '—';
  const value = new Intl.NumberFormat(loc(), { maximumFractionDigits: 3 }).format(Math.abs(c));
  return c > 0 ? '+' + value : c < 0 ? '−' + value : '±0';
}
// Visible rating change: whole points. The exact value stays in the tooltip.
function fmtDeltaWhole(c) {
  if (!Number.isFinite(c)) return '—';
  // Round the magnitude so +0.5 and −0.5, +1.5 and −1.5 are symmetric.
  const r = Math.round(Math.abs(c));
  return c > 0 ? '+' + r : c < 0 ? '−' + r : '±0';
}
function deltaBadge(v) {
  if (!v) return "";
  const c = v[1];
  const number = n => new Intl.NumberFormat(loc(), { maximumFractionDigits: 3 }).format(n);
  return `<span class="dm ${c > 0 ? "up" : c < 0 ? "down" : ""}" title="MMR ${number(v[0])} → ${number(v[0] + c)} (${fmtDelta(c)})">${fmtDeltaWhole(c)}</span>`;
}
// W3Champions' own MMR for an imported game, beside the site's rating.
function w3cBadge(v) {
  return v ? `<span class="w3cmmr" title="${esc(t("match.w3cMmr"))}: ${v[0]} → ${v[0] + v[1]}"><span class="num muted small">W3C ${v[0]}</span>${deltaBadge(v)}</span>` : "";
}
let hydObs = null;
function hydrate(root) {
  const cards = [...(root || document).querySelectorAll("[data-mid]:not([data-hyd])")];
  if (!cards.length) return;
  const fill = (el) => {
    el.setAttribute("data-hyd", "1"), loadRating(el.dataset.mid).then((r) => {
      !r || !el.isConnected || el.querySelectorAll("[data-s]").forEach((s) => s.outerHTML = deltaBadge(r[s.dataset.s]));
    });
  };
  if (!("IntersectionObserver" in window)) return cards.forEach(fill);
  hydObs || (hydObs = new IntersectionObserver((es) => es.forEach((e) => {
    e.isIntersecting && (hydObs.unobserve(e.target), fill(e.target));
  }), { rootMargin: "300px" })), cards.forEach((c) => hydObs.observe(c));
}
// Animated names (.nfx-pulse, .nfx-flow in web/styles/integration.css) are redrawn by the browser on every
// frame, in view or not: with the chat scrolled away they still took 6-15 % of the frames. Out of view they
// are paused; back in view they are set to the page's clock, so one effect moves alike on every name.
const nfxSeen = typeof IntersectionObserver === "function" ? new IntersectionObserver((entries) => {
  for (const e of entries) {
    e.target.classList.toggle("nfx-off", !e.isIntersecting);
    if (e.isIntersecting && e.target.getAnimations) for (const a of e.target.getAnimations()) try {
      a.currentTime = document.timeline.currentTime;
    } catch {
    }
  }
}) : null;
function nfxWatch(root) {
  nfxSeen && (root || document).querySelectorAll(".nfx-pulse:not([data-nfx]),.nfx-rainbow:not([data-nfx]),.nfx-fire:not([data-nfx]),.nfx-ice:not([data-nfx]),.nfx-gold:not([data-nfx]),.nfx-role:not([data-nfx])").forEach((el) => {
    el.setAttribute("data-nfx", ""), nfxSeen.observe(el);
  });
}
