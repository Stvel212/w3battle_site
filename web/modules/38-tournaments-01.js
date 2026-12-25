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
  if (f.format === "custom") return [];
  if (f.format === "de") {
    // The winners' and losers' lobbies share rounds; then the winners' final, the losers' final and a grand final.
    const out = [], up = (m) => sizes(m, L(m)).reduce((a, x) => a + Math.min(A, Math.max(1, x - 1)), 0);
    let W = Math.max(2, n), Lo = 0, wFin = null, lFin = null;
    for (let g = 0; g < 60; g++) {
      const wc = W > 0 ? L(W) : 0, lc = Lo > 0 ? L(Lo) : 0;
      if (!wc && !lc) break;
      const wn = wc ? up(W) : 0, ln = lc ? up(Lo) : 0, wd = W - wn, lf = wFin !== null && lc === 1;
      out.push({ stage: "de", lobbies: wc + lc });
      wc === 1 ? (wFin = wn, W = 0) : wc && (W = wn);
      lf ? (lFin = ln, Lo = 0) : Lo = ln + (wc ? wd : 0);
      if (wFin !== null && lFin === null && !Lo && (lFin = 0), wFin !== null && lFin !== null) break;
    }
    return out.push({ stage: "final", lobbies: 1 }), out;
  }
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
},
// The server stores "#n" for a bot lobby and the match id for any other game, and sends the match id beside either (`id`).
// So the link to a lobby is whole at once. The number another game goes by is in the match history alone: until that is
// read (gameLinks) its place is kept, and `last` says that nothing more will come.
tgame = (g, id, last) => {
  if (!g) return "";
  const ref = gameRefOf(g), whole = ref && id, m = !whole && MS.list && MS.list.find((x) => ref ? isGame(x, ref) : x.id === String(g));
  const to = m ? m.id : id, wait = !whole && !m && !last && !MS.done, name = m && m.num != null ? esc(gameRef(m)) : wait && !ref ? toCome("Custom #1234") : esc(g);
  const tag = to ? "a" : "span";
  return `<${tag} class="tgame"${wait ? ` data-game="${esc(g)}" data-id="${esc(id)}"` : ""}${to ? ` href="${href("match", to)}"` : ""}>${name}</${tag}>`;
}, tgo = (id, tab) => {
  const h = `/tournament/${id}/${tab}`;
  curPath() === h ? pages.tournament(String(id), tab) : nav(h);
},
// The answer to a button leads to the tab with what it changed, as long as the page of the button is still open (`here`:
// pageHere() asked before the wait). A page opened meanwhile stays as it is; another tab of the same tournament is drawn
// again where it stands, for it may show what was before the answer.
topen = (id) => (curPath() + "/").startsWith(`/tournament/${id}/`),
tback = (id, tab, here) => here() ? tgo(id, tab) : topen(id) && pages.tournament(...curPath().split("/").slice(2)), stageTitle = (x, stage, n) => stage === "final" ? t("tour.final") : stage === "swiss" ? t("tour.tourN", { n }) : stage === "group" ? t("tour.groupGame", { n }) : x.format === "groups" ? t("tour.playoffN", { n }) : t("tour.round", { n }), roundTitle = (x, i) => {
  const pl = x.plan[i] || {}, stage = x.rounds[i] && x.rounds[i].stage || pl.stage || "se", n = x.rounds[i] && x.rounds[i].stageN || x.plan.slice(0, i + 1).filter((r) => r.stage === stage).length;
  return stageTitle(x, stage, n);
};
