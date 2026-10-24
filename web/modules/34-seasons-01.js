function rankSeason(players) {
  const q = players.filter(p => p.games >= SEASON.MIN_GAMES).map(p => ({...p}));
  const nq = players.filter(p => p.games < SEASON.MIN_GAMES).map(p => ({...p, rank: null}));
  const ranked = q.every(p => Number.isInteger(p.rank));
  q.sort((a, b) => ranked ? a.rank - b.rank : b.pts - a.pts);
  if (!ranked) q.forEach((p, i) => { p.rank = i && p.pts === q[i - 1].pts ? q[i - 1].rank : i + 1; });
  nq.sort((a, b) => b.pts - a.pts || b.games - a.games);
  return {q, nq};
}
function countdown(ms) {
  if (ms <= 0) return "0";
  const s = Math.floor(ms / 1e3), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
  return t("season.left", { d, h: String(h).padStart(2, "0"), m: String(m).padStart(2, "0"), s: String(sec).padStart(2, "0") });
}
