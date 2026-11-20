const lbRow = (p) => ({ rank: p.rank, tag: p.battletag, wins: p.wins, losses: p.losses, games: p.games, mmr: p.mmr,
  prov: p.provisional, cc: p.country_code, region: p.battle_net_region, wr: p.winrate });
let LB = null, ladderAt = 0;
// Every page of a leaderboard: the first, then all the others at once (one after another took seconds).
async function lbPages(url) {
  const page = async (n) => (await getJSON(`${url}&page=${n}`)).json();
  const first = await page(1), total = Math.min(200, first.pagination ? first.pagination.total_pages || 1 : 1);
  const rest = await Promise.all(Array.from({ length: total - 1 }, (_, i) => page(i + 2)));
  return [first, ...rest].flatMap((j) => j.players.map(lbRow));
}
// Callers that ask while the pages are on their way share that one request: the home page
// asked three times at once, each for every page.
let ladderLoading = null;
function loadLadder() {
  if (LB && Date.now() - ladderAt < 60000) return Promise.resolve(LB);
  try {
    const c = JSON.parse(sessionStorage.getItem("lb") || "null");
    if (c && Date.now() - c.at < 6e4) { ladderAt = c.at; return Promise.resolve(LB = c.rows); }
  } catch {
  }
  return ladderLoading ||= lbPages("/v1/leaderboard?limit=100").then((all) => {
    try {
      sessionStorage.setItem("lb", JSON.stringify({ at: Date.now(), rows: all }));
    } catch {
    }
    ladderAt = Date.now();
    return LB = all;
  }).finally(() => { ladderLoading = null; });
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
