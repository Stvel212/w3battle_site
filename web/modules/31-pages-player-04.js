function progressBlock(p, lb, a) {
  const above = lb.filter(x => x.rank < p.rank).at(-1), below = lb.find(x => x.rank > p.rank), top10 = lb.find(x => x.rank >= 10), ref = nowRef(), today = a.rows.filter((x) => ref - x.m.t < DAY), progress = above ? Math.max(4, Math.min(100, (p.mmr - (below ? below.mmr : p.mmr - 50)) / Math.max(1, above.mmr - (below ? below.mmr : p.mmr - 50)) * 100)) : 100;
  return `<div class="panel cab"><div class="cab-rank">
    <div class="big-rank"><b>#${p.rank}</b><span>${t("cab.of", { n: lb.length })}</span></div>
    <div class="goal">
      <div class="goal-h"><span class="eyebrow">${t("cab.progress")}</span>${above ? `<span>${t("cab.toNext", { n: above.mmr - p.mmr + 1, r: above.rank })} · ${playerLabel(above.tag)}</span>` : `<span>${t("cab.top1")}</span>`}</div>
      <span class="track big"><i style="width:${progress}%"></i></span>
      <div class="goal-f muted small">${top10 && p.rank > 10 ? t("cab.toTop10", { n: top10.mmr - p.mmr + 1 }) : p.rank <= 10 ? t("cab.inTop10") : ""}${below ? ` · ${t("cab.lead", { n: p.mmr - below.mmr, who: playerLabel(below.tag) })}` : ""} · ${t("cab.today")}: ${today.length}</div>
    </div></div></div>`;
}
async function logout() {
  try {
    const response = await fetch("/auth/logout", { method: "POST", credentials: "same-origin" });
    if (!response.ok) throw new Error("logout_failed");
  } catch { adminToast(t("common.error")); return; }
  AUTH.user = null, shell(), route();
}
