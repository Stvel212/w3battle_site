function tplan(f, n) {
  const k = f.lobbySize, A = f.advance, L = (m) => m <= k ? 1 : Math.ceil(m / k), sizes = (m, g) => {
    const o = Array(g).fill(0);
    for (let i = 0; i < m; i++) {
      const r = Math.floor(i / g), j = i % g;
      o[r % 2 ? g - 1 - j : j]++;
    }
    return o;
  }, se = (m, stage) => {
    const p = [];
    for (let g = 0; g < 20 && m > 0; g++) {
      const l = L(m);
      if (p.push({ stage: l === 1 ? "final" : stage, lobbies: l }), l === 1) break;
      m = sizes(m, l).reduce((a, x) => a + Math.min(A, Math.max(1, x - 1)), 0);
    }
    return p;
  };
  if (n = Math.max(2, n), f.format === "swiss") {
    const p = Array.from({ length: f.swissRounds }, () => ({ stage: "swiss", lobbies: L(n) }));
    return f.finalTop && n > k && p.push({ stage: "final", lobbies: 1 }), p;
  }
  if (f.format === "groups") {
    const g = L(n), p = Array.from({ length: f.groupGames }, () => ({ stage: "group", lobbies: g }));
    return g > 1 && p.push(...se(sizes(n, g).reduce((a, x) => a + Math.min(f.groupAdvance, x), 0), "se")), p;
  }
  return se(n, "se");
}
const planText = (p) => {
  const c = {};
  return p.map((r) => (c[r.stage] = (c[r.stage] || 0) + 1, `${t("tour.stg." + r.stage)}${r.stage === "final" ? "" : " " + c[r.stage]}${r.lobbies > 1 ? ` (${t("tour.lobbiesN", { n: r.lobbies })})` : ""}`)).join(" → ");
}, tname = (bt) => `<a class="tn" href="${href("player", bt)}">${playerLabel(bt)}</a>`, tdot = (bt) => {
  let h = 0;
  for (const c of String(bt)) h = (h * 31 + c.charCodeAt(0)) % 360;
  return `<i class="tdot" style="--h:${h}"></i>`;
}, tgame = (g) => {
  if (!g) return "";
  // The server stores "#n" for a bot lobby and the match id for any other game.
  const ref = gameRefOf(g), m = MS.list && MS.list.find((x) => ref ? isGame(x, ref) : x.id === String(g));
  return m ? `<a class="tgame" href="${href("match", m.id)}">${esc(m.num == null ? g : gameRef(m))}</a>` : `<span class="tgame">${esc(g)}</span>`;
}, tgo = (id, tab) => {
  const h = `#/tournament/${id}/${tab}`;
  location.hash === h ? pages.tournament(String(id), tab) : location.hash = h;
}, stageTitle = (x, stage, n) => stage === "final" ? t("tour.final") : stage === "swiss" ? t("tour.tourN", { n }) : stage === "group" ? t("tour.groupGame", { n }) : x.format === "groups" ? t("tour.playoffN", { n }) : t("tour.round", { n }), roundTitle = (x, i) => {
  const pl = x.plan[i] || {}, stage = x.rounds[i] && x.rounds[i].stage || pl.stage || "se", n = x.rounds[i] && x.rounds[i].stageN || x.plan.slice(0, i + 1).filter((r) => r.stage === stage).length;
  return stageTitle(x, stage, n);
};
