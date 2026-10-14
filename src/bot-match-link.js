import { ApiError, isMatchId } from "./http.js";

// V1 hashes stay unchanged. V2 adds an explicit link to the seeded roster.
export function startMetadata(data) {
  if (data.version === undefined || data.version === 1) return {};
  if (data.version !== 2) throw new ApiError(400, "unsupported_game_version");
  if (!Number.isSafeInteger(data.game_number) || data.game_number < 1 ||
      data.game_number > 4294967295)
    throw new ApiError(400, "invalid_game_number");
  if (data.ladder_match_id != null && !isMatchId(data.ladder_match_id))
    throw new ApiError(400, "invalid_ladder_match_id");
  return { version: 2, game_number: data.game_number,
    ladder_match_id: data.ladder_match_id ?? null };
}

export async function validateMatchLink(db, collector, game) {
  if (!game.ladder_match_id) return;
  const match = await db.prepare(`SELECT m.* FROM matches m
    JOIN ladder_sessions s ON s.match_id=m.id WHERE m.id=?`)
    .bind(game.ladder_match_id).first();
  if (!match || match.collector_id !== collector ||
      match.map_name !== game.map_name || match.map_version !== game.map_version ||
      match.ranked !== 1 - game.is_test)
    throw new ApiError(409, "ladder_match_mismatch");
  const { results } = await db.prepare(`SELECT mp.slot,p.battletag
    FROM match_players mp JOIN players p ON p.id=mp.player_id
    WHERE mp.match_id=? ORDER BY mp.slot`).bind(match.id).all();
  const players = game.players.filter((p) => p.role === "player");
  if (players.length !== results.length || players.some((p, i) =>
    p.slot !== results[i].slot || p.battletag.toLowerCase() !== results[i].battletag.toLowerCase()))
    throw new ApiError(409, "ladder_roster_mismatch");
  const linked = await db.prepare("SELECT id FROM bot_games WHERE ladder_match_id=?")
    .bind(match.id).first();
  if (linked && linked.id !== game.id) throw new ApiError(409, "ladder_match_already_started");
}
