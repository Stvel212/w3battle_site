import { ApiError, boundedLimit, isBattleTag } from "./http.js";
import { regionView } from "./bot-input.js";
export const columns = `id,battletag,wins,losses,wins+losses AS games,
  CASE WHEN wins+losses=0 THEN NULL ELSE ROUND(100.0*wins/(wins+losses),1) END AS winrate`;
// Rank uses the full ratio. Rounding is only for display, never for sorting.
const standings = `SELECT id,RANK() OVER(ORDER BY 1.0*wins/(wins+losses) DESC) AS rank
  FROM players WHERE wins+losses>=3`;
export async function leaderboard(db, url) {
  const region = url.searchParams.get("region");
  const filters = {
    eu: "battle_net_region='eu'",
    americas: "battle_net_region IN ('us','use','usw')",
    asia: "battle_net_region='kr'",
    cn: "battle_net_region='cn'",
    unknown: "battle_net_region IS NULL",
  };
  if (region !== null && !Object.hasOwn(filters, region))
    throw new ApiError(400, "invalid_region");
  const { results } = await db
    .prepare(
      `WITH ranked AS (
        SELECT ${columns},RANK() OVER(ORDER BY 1.0*wins/(wins+losses) DESC) AS rank,
          (SELECT gp.battle_net_region FROM bot_game_players gp
           JOIN bot_games g ON g.id=gp.game_id
           WHERE gp.player_id=players.id AND gp.role='player' AND g.is_test=0
             AND gp.battle_net_region IS NOT NULL
           ORDER BY g.started_at DESC,g.id DESC LIMIT 1) AS battle_net_region
        FROM players WHERE wins+losses>=3
      ) SELECT * FROM ranked ${region === null ? "" : "WHERE " + filters[region]}
      ORDER BY 1.0*wins/(wins+losses) DESC,id LIMIT ?`,
    )
    .bind(boundedLimit(url, 100))
    .all();
  return { players: results.map((player) => ({ ...player, ...regionView(player.battle_net_region) })) };
}
export async function profile(db, url) {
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
  if (player.games >= 3)
    player.rank = (
      await db
        .prepare(
          `WITH standings AS (${standings}) SELECT rank FROM standings WHERE id=?`,
        )
        .bind(player.id)
        .first()
    ).rank;
  const { results } = await db
    .prepare(
      `SELECT m.id,m.map_name,m.map_version,m.status,m.created_at,m.finalized_at,
    r.result
    FROM match_players mp JOIN matches m ON m.id=mp.match_id
    LEFT JOIN reports r ON r.match_id=mp.match_id AND r.player_id=mp.player_id
    WHERE mp.player_id=? AND m.ranked=1 ORDER BY m.created_at DESC,m.id DESC LIMIT 10`,
    )
    .bind(player.id)
    .all();
  return { ...player, matches: results };
}
// One SQL statement gives the host a consistent snapshot of the whole roster.
export async function profiles(db, url) {
  const tags = url.searchParams.getAll("battletag");
  if (tags.length !== 4 || tags.some((tag) => !isBattleTag(tag)) ||
      new Set(tags.map((tag) => tag.toLowerCase())).size !== 4)
    throw new ApiError(400, "four_unique_battletags_required");
  const { results } = await db.prepare(`WITH standings AS (${standings}),
    roster(slot,battletag) AS (VALUES(0,?),(1,?),(2,?),(3,?))
    SELECT r.slot,r.battletag,COALESCE(p.wins,0) AS wins,
      COALESCE(p.losses,0) AS losses,s.rank
    FROM roster r LEFT JOIN players p ON p.battletag=r.battletag COLLATE NOCASE
      LEFT JOIN standings s ON s.id=p.id ORDER BY r.slot`).bind(...tags).all();
  return { version: 1, minimum_games: 3, players: results };
}
export async function recentMatches(db, url) {
  const { results } = await db
    .prepare(
      `SELECT m.id,m.map_name,m.map_version,m.status,m.created_at,m.finalized_at,
    (SELECT COUNT(*) FROM mmd_ballots b WHERE b.match_id=m.id) AS reports_received,
    (SELECT p.battletag FROM reports r JOIN players p ON p.id=r.player_id WHERE r.match_id=m.id AND r.result='WIN') AS winner
    FROM matches m WHERE m.ranked=1 ORDER BY m.created_at DESC,m.id DESC LIMIT ?`,
    )
    .bind(boundedLimit(url))
    .all();
  return { matches: results };
}
export async function summary(db) {
  return db
    .prepare(
      `SELECT
    (SELECT COUNT(*) FROM players WHERE wins+losses>=3) AS ranked_players,
    (SELECT COUNT(*) FROM matches WHERE ranked=1 AND status='validated') AS validated_matches,
    (SELECT COUNT(*) FROM matches WHERE ranked=1 AND status='pending') AS pending_matches`,
    )
    .first();
}
