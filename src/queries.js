import { model } from "./mmr-model.js";
import { ApiError, isBattleTag } from "./http.js";
import { regionView } from "./bot-input.js";
import { pageRequest, pageWindow, pageOffset } from "./pagination.js";
import { gameColumns, visibleMatches } from "./match-history.js";
import { countryColumns } from "./player-country.js";
export { recentMatches } from "./match-history.js";
// Two separate ratings: 'ladder' (hosting-bot lobbies and custom games) and
// 'w3c' (W3Champions). players.wins/losses count every ranked game; the
// W3Champions part is kept apart, so the ladder record is the difference.
export const POOLS = Object.freeze({
  ladder: { mmr: "mmr", games: "mmr_games", wins: "(CASE WHEN mmr_season>0 THEN mmr_season_wins ELSE wins-w3c_wins END)", losses: "(CASE WHEN mmr_season>0 THEN mmr_season_losses ELSE losses-w3c_losses END)" },
  w3c: { mmr: "w3c_mmr", games: "w3c_mmr_games", wins: "(CASE WHEN w3c_mmr_season>0 THEN w3c_season_wins ELSE w3c_wins END)", losses: "(CASE WHEN w3c_mmr_season>0 THEN w3c_season_losses ELSE w3c_losses END)" },
});
export function poolFrom(url) {
  const pool = url.searchParams.get("pool") ?? "ladder";
  if (!Object.hasOwn(POOLS, pool)) throw new ApiError(400, "invalid_pool");
  return pool;
}
export const poolColumns = (pool) => {
  const c = POOLS[pool];
  return `id,battletag,${c.wins} AS wins,${c.losses} AS losses,${c.wins}+${c.losses} AS games,${countryColumns("players.id")},
  CAST(ROUND(${c.mmr}) AS INTEGER) AS mmr,${c.mmr} AS mmr_exact,${c.games} AS mmr_games,${c.games}<${model.provisional_games} AS provisional,
  CASE WHEN ${c.wins}+${c.losses}=0 THEN NULL ELSE ROUND(100.0*${c.wins}/(${c.wins}+${c.losses}),1) END AS winrate`;
};
export const columns = poolColumns("ladder");
// Rank uses the full MMR. Rounding is only for display, never for sorting.
const standingsOf = (pool) => `SELECT id,RANK() OVER(ORDER BY ${POOLS[pool].mmr} DESC) AS rank
  FROM players WHERE ${POOLS[pool].games}>=${model.provisional_games}`;
const standings = standingsOf("ladder");
// The ladder is asked for page by page (the site asks for every page), and each page used to rank
// every player twice over, once to count them and once to cut the page: fourteen statements of
// 34,000 rows each for one visitor's look at the ladder. The whole ranking is now one read, and the
// pages and regions are cut from it here, so whoever keeps that read (the worker, for fifteen
// seconds) answers all of them from it.
const regions = {
  eu: (region) => region === "eu",
  americas: (region) => ["us", "use", "usw"].includes(region),
  asia: (region) => region === "kr",
  cn: (region) => region === "cn",
  unknown: (region) => region === null,
};
// What a request asks of the ladder; what the ladder cannot answer is refused before any read.
export function ladderRequest(url) {
  const requested = pageRequest(url, 100), pool = poolFrom(url), region = url.searchParams.get("region");
  if (region !== null && !Object.hasOwn(regions, region))
    throw new ApiError(400, "invalid_region");
  return { requested, pool, region };
}
// Every ranked player of a rating, best first. Triggers keep the region of each player's last
// hosted game in player_regions (migrations/0120_rows_read.sql).
export async function ladderPlayers(db, pool) {
  const c = POOLS[pool];
  const { results } = await db.prepare(`SELECT * FROM (
        SELECT ${poolColumns(pool)},RANK() OVER(ORDER BY ${c.mmr} DESC) AS rank,
          (SELECT battle_net_region FROM player_regions WHERE player_id=players.id) AS battle_net_region
        FROM players WHERE ${c.games}>=${model.provisional_games}
      ) ORDER BY mmr_exact DESC,id`).all();
  return results;
}
export function ladderPage(players, { requested, pool, region }) {
  const rows = region === null ? players : players.filter((player) => regions[region](player.battle_net_region));
  const pagination = pageWindow(requested, rows.length), offset = pageOffset(pagination);
  return { pool, players: rows.slice(offset, offset + pagination.limit)
    .map((player) => ({ ...player, ...regionView(player.battle_net_region) })), pagination };
}
export async function leaderboard(db, url) {
  const asked = ladderRequest(url);
  return ladderPage(await ladderPlayers(db, asked.pool), asked);
}
export async function profile(db, url) {
  const requested = pageRequest(url, 10);
  const tag = url.searchParams.get("battletag");
  if (!isBattleTag(tag)) throw new ApiError(400, "full_battletag_required");
  const player = await db
    .prepare(
      `SELECT ${columns} FROM players WHERE battletag=? COLLATE NOCASE
    AND (wins+losses>0 OR EXISTS(SELECT 1 FROM match_players mp JOIN matches m ON m.id=mp.match_id
      WHERE mp.player_id=players.id AND m.ranked=1))`,
    )
    .bind(tag)
    .first();
  if (!player) throw new ApiError(404, "player_not_found");
  player.rank = null;
  if (player.mmr_games >= model.provisional_games)
    player.rank = (
      await db
        .prepare(
          `WITH standings AS (${standings}) SELECT rank FROM standings WHERE id=?`,
        )
        .bind(player.id)
        .first()
    ).rank;
  // The W3Champions rating is a separate record of the same player.
  const w3c = await db.prepare(`SELECT ${poolColumns("w3c")} FROM players WHERE id=?`).bind(player.id).first();
  player.w3c = { mmr: w3c.mmr, mmr_exact: w3c.mmr_exact, mmr_games: w3c.mmr_games, provisional: w3c.provisional,
    wins: w3c.wins, losses: w3c.losses, games: w3c.games, winrate: w3c.winrate, rank: null };
  if (w3c.mmr_games >= model.provisional_games)
    player.w3c.rank = (await db.prepare(`WITH standings AS (${standingsOf("w3c")}) SELECT rank FROM standings WHERE id=?`)
      .bind(player.id).first()).rank;
  const { total } = await db.prepare(`SELECT COUNT(*) AS total
    FROM match_players mp JOIN matches m ON m.id=mp.match_id
    WHERE mp.player_id=? AND m.ranked=1`).bind(player.id).first();
  const pagination = pageWindow(requested, total);
  // The page is cut from the player's own matches first, then each of its few gets its name, number and
  // result. In one step the database went through everybody's matches by date until the page was full.
  const { results } = await db
    .prepare(
      `WITH page AS MATERIALIZED (
      SELECT mp.match_id,mp.player_id FROM match_players mp CROSS JOIN matches m ON m.id=mp.match_id
      WHERE mp.player_id=? AND m.ranked=1 ORDER BY m.created_at DESC,m.id DESC LIMIT ? OFFSET ?)
    SELECT m.id,m.map_name,m.map_version,m.status,m.created_at,m.finalized_at,m.mmr_pool,
    r.result,${gameColumns("m")}
    FROM page CROSS JOIN matches m ON m.id=page.match_id
    LEFT JOIN reports r ON r.match_id=page.match_id AND r.player_id=page.player_id
    ORDER BY m.created_at DESC,m.id DESC`,
    )
    .bind(player.id, pagination.limit, pageOffset(pagination))
    .all();
  return { ...player, matches: results, pagination };
}
// One SQL statement gives the host a consistent snapshot of the whole roster.
export async function profiles(db, url) {
  const mmr = url.searchParams.get("rating") === "mmr";
  // The bots host ladder lobbies: they show and match on the ladder record only.
  const ranking = mmr ? standings : `SELECT id,RANK() OVER(ORDER BY 1.0*(wins-w3c_wins)/(wins-w3c_wins+losses-w3c_losses) DESC) AS rank
    FROM players WHERE wins-w3c_wins+losses-w3c_losses>=3`;
  const tags = url.searchParams.getAll("battletag");
  if (tags.length !== 4 || tags.some((tag) => !isBattleTag(tag)) ||
      new Set(tags.map((tag) => tag.toLowerCase())).size !== 4)
    throw new ApiError(400, "four_unique_battletags_required");
  const { results } = await db.prepare(`WITH standings AS (${ranking}),
    roster(slot,battletag) AS (VALUES(0,?),(1,?),(2,?),(3,?))
    SELECT r.slot,r.battletag,COALESCE(CASE WHEN p.mmr_season>0 THEN p.mmr_season_wins ELSE p.wins-p.w3c_wins END,0) AS wins,
      COALESCE(CASE WHEN p.mmr_season>0 THEN p.mmr_season_losses ELSE p.losses-p.w3c_losses END,0) AS losses,s.rank
      ${mmr ? ",CAST(ROUND(COALESCE(p.mmr,(SELECT initial FROM mmr_policy WHERE id=1))) AS INTEGER) AS mmr,COALESCE(p.mmr_games,0) AS mmr_games" : ""}
    FROM roster r LEFT JOIN players p ON p.battletag=r.battletag COLLATE NOCASE
      LEFT JOIN standings s ON s.id=p.id ORDER BY r.slot`).bind(...tags).all();
  return { version: mmr ? 2 : 1, minimum_games: mmr ? model.provisional_games : 3, players: results };
}
export async function summary(db) {
  return db
    .prepare(
      `${visibleMatches} SELECT
    (SELECT COUNT(*) FROM players WHERE mmr_games>=${model.provisional_games}) AS ranked_players,
    (SELECT COUNT(*) FROM players WHERE w3c_mmr_games>=${model.provisional_games}) AS w3c_ranked_players,
    (SELECT COUNT(*) FROM matches WHERE ranked=1 AND status='validated') AS validated_matches,
    (SELECT COUNT(*) FROM history WHERE status='pending') AS pending_matches`,
    )
    .first();
}
