function twParents() {
  const h = /* @__PURE__ */ new Set([location.hostname]);
  try {
    for (const o of Array.from(location.ancestorOrigins || [])) h.add(new URL(o).hostname);
  } catch {
  }
  return [...h].filter(Boolean).map((x) => "parent=" + encodeURIComponent(x)).join("&");
}
