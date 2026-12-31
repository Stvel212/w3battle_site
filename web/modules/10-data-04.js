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
// A page opened more than a minute after a ladder was read waited for all of it to be read again before
// it showed anything: 0.4 s on most pages and 1.1 s on the Ladder page (its ladder, then the other
// rating's and the season's tables). A copy under ten minutes old is now given at once while a newer
// one is read behind it; a caller whose page shows the copy itself passes `newer` and draws again when
// that one arrives and is not the same (most are: a ladder changes with a finished game). Right after
// the page's own correction (MS.exact) the caller waits, as before.
const HELD_FRESH = 60000, HELD_KEPT = 10 * 60000, heldDiffers = (a, b) => JSON.stringify(a) !== JSON.stringify(b);
function heldCopy(copy, at, read, newer, differs = heldDiffers) {
  const age = Date.now() - at;
  if (copy && age < HELD_FRESH) return Promise.resolve(copy);
  const next = read();
  if (!copy || !(age < HELD_KEPT) || typeof MS !== "undefined" && MS.exact) return next;
  next.then((rows) => {
    try {
      typeof newer === "function" && differs(copy, rows) && newer(rows);
    } catch (e) {
      console.error(e);
    }
  }, () => {
  });
  return Promise.resolve(copy);
}
// Callers that ask while the pages are on their way share that one request: the home page
// asked three times at once, each for every page.
let ladderLoading = null;
const readLadder = () => ladderLoading ||= lbPages("/v1/leaderboard?limit=100").then((all) => {
  try {
    sessionStorage.setItem("lb", JSON.stringify({ at: Date.now(), rows: all }));
  } catch {
  }
  ladderAt = Date.now();
  return LB = all;
}).finally(() => { ladderLoading = null; });
function loadLadder(newer) {
  if (!LB) try {
    // The copy of this tab from before the page was loaded again.
    const c = JSON.parse(sessionStorage.getItem("lb") || "null");
    c && Array.isArray(c.rows) && Date.now() - c.at < HELD_KEPT && (LB = c.rows, ladderAt = c.at);
  } catch {
  }
  return heldCopy(LB, ladderAt, readLadder, newer);
}
async function loadPlayer(tag) {
  const asked = getJSON("/v1/players?battletag=" + encodeURIComponent(tag)).then((r) => r.json());
  asked.catch(() => {});
  const fromLb = (await loadLadder().catch(() => [])).find((p) => sameTag(p.tag, tag));
  try {
    const p = await asked;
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
