import { ApiError, boundedLimit, isBattleTag, isMatchId } from "./http.js";
import { isBotId, regionView } from "./bot-input.js";

// Test data is visible only to its owning authenticated collector.
export function botScope(url, collector) {
  const mode = url.searchParams.get("mode") ?? "live";
  if (!["live", "test"].includes(mode))
    throw new ApiError(400, "invalid_game_mode");
  if (mode === "test" && !collector)
    throw new ApiError(401, "collector_authentication_required");
  const bot = url.searchParams.get("bot_id");
  if (bot !== null && !isBotId(bot)) throw new ApiError(400, "invalid_bot_id");
  const values = [mode === "test" ? 1 : 0];
  let sql = "g.is_test=?";
  if (mode === "test") {
    sql += " AND b.collector_id=?";
    values.push(collector);
  }
  if (bot !== null) {
    sql += " AND g.bot_id=?";
    values.push(bot);
  }
  return { sql, values };
}
const joins =
  "FROM bot_game_players gp JOIN bot_games g ON g.id=gp.game_id JOIN bots b ON b.id=g.bot_id";
const gameFields =
  "g.id AS game_id,g.bot_id,b.name AS bot_name,g.game_name,g.map_name,g.map_version,g.started_at";

export async function botPlayer(db, url, collector) {
  const tag = url.searchParams.get("battletag");
  if (!isBattleTag(tag)) throw new ApiError(400, "full_battletag_required");
  const scope = botScope(url, collector),
    limit = boundedLimit(url);
  const player = await db
    .prepare(
      `SELECT p.id,p.battletag,COUNT(*) AS games_played,
    MIN(g.started_at) AS first_played_at,MAX(g.started_at) AS last_played_at
    ${joins} JOIN players p ON p.id=gp.player_id
    WHERE p.battletag=? COLLATE NOCASE AND gp.role='player' AND ${scope.sql} GROUP BY p.id`,
    )
    .bind(tag, ...scope.values)
    .first();
  if (!player) throw new ApiError(404, "player_not_found");
  const names = await db
    .prepare(
      `SELECT DISTINCT gp.display_name ${joins} WHERE gp.player_id=? AND gp.role='player' AND ${scope.sql} ORDER BY gp.display_name LIMIT 100`,
    )
    .bind(player.id, ...scope.values)
    .all();
  // Keep the last known region. Delayed old events must not replace newer observations.
  const region = await db
    .prepare(
      `SELECT gp.battle_net_region,g.started_at ${joins}
    WHERE gp.player_id=? AND gp.role='player' AND gp.battle_net_region IS NOT NULL AND ${scope.sql}
    ORDER BY g.started_at DESC,g.id DESC LIMIT 1`,
    )
    .bind(player.id, ...scope.values)
    .first();
  const latest = await db
    .prepare(
      `SELECT gp.display_name ${joins} WHERE gp.player_id=? AND gp.role='player' AND ${scope.sql} ORDER BY g.started_at DESC,g.id DESC LIMIT 1`,
    )
    .bind(player.id, ...scope.values)
    .first();
  const before = url.searchParams.get("before");
  let cursorSql = "",
    cursorValues = [];
  if (before !== null) {
    if (!isMatchId(before)) throw new ApiError(400, "invalid_cursor");
    const row = await db
      .prepare(
        `SELECT g.started_at ${joins} WHERE gp.player_id=? AND gp.role='player' AND g.id=? AND ${scope.sql}`,
      )
      .bind(player.id, before, ...scope.values)
      .first();
    if (!row) throw new ApiError(400, "invalid_cursor");
    cursorSql = " AND (g.started_at<? OR (g.started_at=? AND g.id<?))";
    cursorValues = [row.started_at, row.started_at, before];
  }
  const { results } = await db
    .prepare(
      `SELECT ${gameFields},gp.slot,gp.display_name,gp.battle_net_region ${joins}
    WHERE gp.player_id=? AND gp.role='player' AND ${scope.sql}${cursorSql}
    ORDER BY g.started_at DESC,g.id DESC LIMIT ?`,
    )
    .bind(player.id, ...scope.values, ...cursorValues, limit + 1)
    .all();
  return {
    ...player,
    display_name: latest.display_name,
    names: names.results.map((r) => r.display_name),
    ...regionView(region?.battle_net_region ?? null),
    region_observed_at: region?.started_at ?? null,
    games: results
      .slice(0, limit)
      .map((g) => ({ ...g, ...regionView(g.battle_net_region) })),
    next_cursor: results.length > limit ? results[limit - 1].game_id : null,
  };
}

export async function botPlayers(db, url, collector) {
  const scope = botScope(url, collector),
    limit = boundedLimit(url);
  const after = url.searchParams.get("after") ?? "";
  if (after && !isBattleTag(after)) throw new ApiError(400, "invalid_cursor");
  const { results } = await db
    .prepare(
      `SELECT p.battletag,COUNT(*) AS games_played,MAX(g.started_at) AS last_played_at
    ${joins} JOIN players p ON p.id=gp.player_id WHERE gp.role='player' AND ${scope.sql}
    AND p.battletag>? COLLATE NOCASE GROUP BY p.id ORDER BY p.battletag COLLATE NOCASE LIMIT ?`,
    )
    .bind(...scope.values, after, limit + 1)
    .all();
  return {
    players: results.slice(0, limit),
    next_cursor: results.length > limit ? results[limit - 1].battletag : null,
  };
}

export async function botGame(db, url, collector, id) {
  if (!isMatchId(id)) throw new ApiError(404, "game_not_found");
  const scope = botScope(url, collector);
  const game = await db
    .prepare(
      `SELECT ${gameFields} FROM bot_games g JOIN bots b ON b.id=g.bot_id WHERE g.id=? AND ${scope.sql}`,
    )
    .bind(id, ...scope.values)
    .first();
  if (!game) throw new ApiError(404, "game_not_found");
  const { results } = await db
    .prepare(
      `SELECT p.battletag,gp.slot,gp.display_name,gp.role,gp.battle_net_region
    FROM bot_game_players gp JOIN players p ON p.id=gp.player_id WHERE gp.game_id=? ORDER BY gp.slot`,
    )
    .bind(id)
    .all();
  return {
    ...game,
    players: results.map((p) => ({ ...p, ...regionView(p.battle_net_region) })),
  };
}
