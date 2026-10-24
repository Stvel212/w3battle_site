function wrCell(wr, ci, n) {
  return n ? `<span class="wrci" title="${esc(t("stats.ciHint", { a: Math.round(ci[0]), b: Math.round(ci[1]) }))}"><span class="num">${fmtPct(wr)}</span>
    <span class="ci"><i class="rng" style="left:${ci[0]}%;width:${Math.max(1, ci[1] - ci[0])}%"></i><i class="pt" style="left:${wr}%"></i><i class="half"></i></span></span>` : '<span class="muted">—</span>';
}
