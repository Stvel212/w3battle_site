function placesBar(places) {
  const n = places.reduce((a, b) => a + b, 0);
  return n ? `<span class="pbar" title="${places.map((v, i) => `${i + 1}: ${v}`).join(" · ")}">${places.map((v, i) => v ? `<i class="q${i + 1}" style="width:${v / n * 100}%"></i>` : "").join("")}</span>` : '<span class="muted">—</span>';
}
function formStrip(form) {
  return form.length ? `<span class="form">${form.map(({ m, p }) => `<a href="${href("match", m.id)}" class="${p.result === "WIN" ? "w" : "l"}" title="${esc(gameRef(m))} · ${p.place ? t("match.place") + " " + p.place : ""}">${p.result === "WIN" ? t("cab.W") : t("cab.L")}</a>`).join("")}</span>` : "";
}
