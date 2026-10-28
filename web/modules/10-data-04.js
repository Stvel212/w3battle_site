const lbRow = (p) => ({ rank: p.rank, tag: p.battletag, wins: p.wins, losses: p.losses, games: p.games, mmr: p.mmr,
  prov: p.provisional, cc: p.country_code, region: p.battle_net_region, wr: p.winrate });
let LB = null, ladderAt = 0;
async function loadLadder() {
  if (LB && Date.now() - ladderAt < 60000) return LB;
  try {
    const c = JSON.parse(sessionStorage.getItem("lb") || "null");
    if (c && Date.now() - c.at < 6e4) { ladderAt = c.at; return LB = c.rows; }
  } catch {
  }
  const all = [];
  for (let page = 1; page <= 200; page++) {
    const j = await (await getJSON(`/v1/leaderboard?limit=100&page=${page}`)).json();
    if (j.players.forEach((p) => all.push(lbRow(p))), !j.pagination || page >= j.pagination.total_pages) break;
  }
  try {
    sessionStorage.setItem("lb", JSON.stringify({ at: Date.now(), rows: all }));
  } catch {
  }
  ladderAt = Date.now();
  return LB = all;
}
async function loadPlayer(tag) {
  const fromLb = (await loadLadder().catch(() => [])).find((p) => sameTag(p.tag, tag));
  try {
    const p = await (await getJSON("/v1/players?battletag=" + encodeURIComponent(tag))).json();
    return {
      rank: p.rank,
      tag: p.battletag,
      wins: p.wins,
      losses: p.losses,
      games: p.games,
      mmr: p.mmr,
      prov: p.provisional,
      cc: p.country_code,
      region: p.battle_net_region || fromLb && fromLb.region,
      wr: p.winrate,
      w3c: p.w3c && p.w3c.mmr_games ? { mmr: p.w3c.mmr, rank: p.w3c.rank, wins: p.w3c.wins, losses: p.w3c.losses,
        games: p.w3c.games, wr: p.w3c.winrate, prov: p.w3c.provisional } : null
    };
  } catch (e) {
    if (e.status === 404 || e.status === 400) return fromLb || null;
    if (fromLb) return fromLb;
    throw e;
  }
}
