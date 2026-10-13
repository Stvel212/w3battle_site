import { ApiError, boundedLimit, isBattleTag } from "./http.js";
export const columns = `id,battletag,rating,wins,losses,
  CASE WHEN wins+losses=0 THEN NULL ELSE ROUND(100.0*wins/(wins+losses),1) END AS winrate`;
export async function leaderboard(db, url) {
  const { results } = await db
    .prepare(
      `SELECT ${columns},RANK() OVER(ORDER BY rating DESC) AS rank
    FROM players WHERE wins+losses>0 ORDER BY rating DESC,id LIMIT ?`,
    )
    .bind(boundedLimit(url, 100))
    .all();
  return { players: results };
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
  if (player.wins + player.losses > 0)
    player.rank = (
      await db
        .prepare(
          "SELECT COUNT(*)+1 AS rank FROM players WHERE wins+losses>0 AND rating>?",
        )
        .bind(player.rating)
        .first()
    ).rank;
  const { results } = await db
    .prepare(
      `SELECT m.id,m.map_name,m.map_version,m.status,m.created_at,m.finalized_at,
    r.result,e.rating_after-e.rating_before AS rating_change
    FROM match_players mp JOIN matches m ON m.id=mp.match_id
    LEFT JOIN reports r ON r.match_id=mp.match_id AND r.player_id=mp.player_id
    LEFT JOIN rating_events e ON e.match_id=mp.match_id AND e.player_id=mp.player_id
    WHERE mp.player_id=? AND m.ranked=1 ORDER BY m.created_at DESC,m.id DESC LIMIT 10`,
    )
    .bind(player.id)
    .all();
  return { ...player, matches: results };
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
    (SELECT COUNT(*) FROM players WHERE wins+losses>0) AS ranked_players,
    (SELECT COUNT(*) FROM matches WHERE ranked=1 AND status='validated') AS validated_matches,
    (SELECT COUNT(*) FROM matches WHERE ranked=1 AND status='pending') AS pending_matches`,
    )
    .first();
}
