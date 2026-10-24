function twParents() {
  const h = /* @__PURE__ */ new Set([location.hostname]);
  try {
    for (const o of Array.from(location.ancestorOrigins || [])) h.add(new URL(o).hostname);
  } catch {
  }
  return [...h].filter(Boolean).map((x) => "parent=" + encodeURIComponent(x)).join("&");
}
function strDur(ms) {
  const m = Math.max(1, Math.round((Date.now() - ms) / 6e4));
  return m < 60 ? `${m} ${lang === "ru" ? "мин" : "min"}` : `${Math.floor(m / 60)} ${lang === "ru" ? "ч" : "h"} ${m % 60} ${lang === "ru" ? "мин" : "min"}`;
}
