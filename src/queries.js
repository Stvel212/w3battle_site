import { model } from "./mmr-model.js";
import { ApiError, isBattleTag } from "./http.js";
import { regionView } from "./bot-input.js";
import { pageRequest, pageWindow, pageOffset } from "./pagination.js";
import { gameColumns, visibleMatches } from "./match-history.js";
import { countryColumns } from "./player-country.js";
export { recentMatches } from "./match-history.js";
export const columns = `id,battletag,wins,losses,wins+losses AS games,${countryColumns("players.id")},
  CAST(ROUND(mmr) AS INTEGER) AS mmr,mmr AS mmr_exact,mmr_games,mmr_games<${model.provisional_games} AS provisional,
  CASE WHEN wins+losses=0 THEN NULL ELSE ROUND(100.0*wins/(wins+losses),1) END AS winrate`;
// Rank uses the full MMR. Rounding is only for display, never for sorting.
const standings = `SELECT id,RANK() OVER(ORDER BY mmr DESC) AS rank
  FROM players WHERE mmr_games>=${model.provisional_games}`;
export async function leaderboard(db, url) {
  const requested = pageRequest(url, 100);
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
  const ranked = `WITH ranked AS (
        SELECT ${columns},RANK() OVER(ORDER BY mmr DESC) AS rank,
          (SELECT gp.battle_net_region FROM bot_game_players gp
           JOIN bot_games g ON g.id=gp.game_id
           WHERE gp.player_id=players.id AND gp.role='player' AND g.is_test=0
             AND gp.battle_net_region IS NOT NULL
           ORDER BY g.started_at DESC,g.id DESC LIMIT 1) AS battle_net_region
        FROM players WHERE mmr_games>=${model.provisional_games}
      )`;
  const filter = region === null ? "" : "WHERE " + filters[region];
  const { total } = await db.prepare(`${ranked} SELECT COUNT(*) AS total FROM ranked ${filter}`).first();
  const pagination = pageWindow(requested, total);
  const { results } = await db.prepare(`${ranked} SELECT * FROM ranked ${filter}
      ORDER BY mmr_exact DESC,id LIMIT ? OFFSET ?`)
    .bind(pagination.limit, pageOffset(pagination)).all();
  return { players: results.map((player) => ({ ...player, ...regionView(player.battle_net_region) })), pagination };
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
  const { total } = await db.prepare(`SELECT COUNT(*) AS total
    FROM match_players mp JOIN matches m ON m.id=mp.match_id
    WHERE mp.player_id=? AND m.ranked=1`).bind(player.id).first();
  const pagination = pageWindow(requested, total);
  const { results } = await db
    .prepare(
      `SELECT m.id,m.map_name,m.map_version,m.status,m.created_at,m.finalized_at,
    r.result,${gameColumns("m")}
    FROM match_players mp JOIN matches m ON m.id=mp.match_id
    LEFT JOIN reports r ON r.match_id=mp.match_id AND r.player_id=mp.player_id
    WHERE mp.player_id=? AND m.ranked=1 ORDER BY m.created_at DESC,m.id DESC LIMIT ? OFFSET ?`,
    )
    .bind(player.id, pagination.limit, pageOffset(pagination))
    .all();
  return { ...player, matches: results, pagination };
}
// One SQL statement gives the host a consistent snapshot of the whole roster.
export async function profiles(db, url) {
  const mmr = url.searchParams.get("rating") === "mmr";
  const ranking = mmr ? standings : `SELECT id,RANK() OVER(ORDER BY 1.0*wins/(wins+losses) DESC) AS rank
    FROM players WHERE wins+losses>=3`;
  const tags = url.searchParams.getAll("battletag");
  if (tags.length !== 4 || tags.some((tag) => !isBattleTag(tag)) ||
      new Set(tags.map((tag) => tag.toLowerCase())).size !== 4)
    throw new ApiError(400, "four_unique_battletags_required");
  const { results } = await db.prepare(`WITH standings AS (${ranking}),
    roster(slot,battletag) AS (VALUES(0,?),(1,?),(2,?),(3,?))
    SELECT r.slot,r.battletag,COALESCE(p.wins,0) AS wins,
      COALESCE(p.losses,0) AS losses,s.rank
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
    (SELECT COUNT(*) FROM matches WHERE ranked=1 AND status='validated') AS validated_matches,
    (SELECT COUNT(*) FROM history WHERE status='pending') AS pending_matches`,
    )
    .first();
}
