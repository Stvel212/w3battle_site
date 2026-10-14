import { ApiError, isBattleTag, isMatchId } from "./http.js";
import { startMetadata } from "./bot-match-link.js";

export const regionLabels = Object.freeze({
  eu: "Europe",
  us: "Americas",
  use: "Americas",
  usw: "Americas",
  kr: "Asia",
  cn: "China",
});
export const isBotId = (value) =>
  typeof value === "string" && /^[A-Za-z0-9_-]{1,64}$/.test(value);

function name(value, field, limit = 128) {
  if (
    typeof value !== "string" ||
    !value.trim() ||
    value.length > limit ||
    /[\x00-\x1f\x7f]/.test(value)
  )
    throw new ApiError(400, `invalid_${field}`);
  return value;
}

export function botGameInput(data) {
  const metadata = startMetadata(data);
  if (metadata.version === 2) {
    if (!Number.isSafeInteger(data.started_at_ms) || data.started_at_ms < 0 ||
        data.started_at_ms > Date.now() + 300000)
      throw new ApiError(400, "invalid_started_at");
    data = { ...data, started_at: new Date(data.started_at_ms).toISOString() };
  }
  if (data.event !== "game_started")
    throw new ApiError(400, "game_started_event_required");
  if (!isMatchId(data.game_id)) throw new ApiError(400, "invalid_game_id");
  if (!isBotId(data.bot_id)) throw new ApiError(400, "invalid_bot_id");
  if (data.mode !== undefined && !["live", "test"].includes(data.mode))
    throw new ApiError(400, "invalid_game_mode");
  if (
    typeof data.started_at !== "string" ||
    !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$/.test(data.started_at) ||
    !Number.isFinite(Date.parse(data.started_at))
  )
    throw new ApiError(400, "invalid_started_at");
  const startedAt = new Date(data.started_at).toISOString();
  if (
    startedAt.slice(0, 19) !== data.started_at.slice(0, 19) ||
    Date.parse(startedAt) > Date.now() + 300000
  )
    throw new ApiError(400, "invalid_started_at");
  if (
    !Array.isArray(data.players) ||
    data.players.length < 1 ||
    data.players.length > 24
  )
    throw new ApiError(400, "one_to_24_humans_required");
  const players = data.players
    .map((p) => {
      if (
        !p ||
        !Number.isInteger(p.slot) ||
        p.slot < 0 ||
        p.slot > 23 ||
        !isBattleTag(p.battletag) ||
        /\x7f/.test(p.battletag)
      )
        throw new ApiError(400, "invalid_player");
      const region =
        typeof p.battle_net_region === "string"
          ? p.battle_net_region.toLowerCase()
          : (p.battle_net_region ?? null);
      if (
        region !== null &&
        (typeof region !== "string" || !Object.hasOwn(regionLabels, region))
      )
        throw new ApiError(400, "invalid_battle_net_region");
      const role = p.role ?? "player";
      if (!["player", "observer"].includes(role))
        throw new ApiError(400, "invalid_role");
      return {
        slot: p.slot,
        battletag: p.battletag,
        display_name: name(
          p.display_name ?? p.battletag.split("#")[0],
          "display_name",
        ),
        role,
        battle_net_region: region,
      };
    })
    .sort((a, b) => a.slot - b.slot);
  if (
    new Set(players.map((p) => p.slot)).size !== players.length ||
    new Set(players.map((p) => p.battletag.toLowerCase())).size !==
      players.length
  )
    throw new ApiError(400, "duplicate_player_or_slot");
  return {
    id: data.game_id,
    bot_id: data.bot_id,
    bot_name: name(data.bot_name ?? "Shadow Reforged", "bot_name", 80),
    game_name: name(data.game_name, "game_name"),
    map_name: name(data.map_name, "map_name", 120),
    map_version:
      data.map_version == null
        ? null
        : name(data.map_version, "map_version", 80),
    started_at: startedAt,
    is_test: data.mode === "test" ? 1 : 0,
    players,
    ...metadata,
  };
}

export function regionView(code) {
  return {
    battle_net_region: code,
    region_label: regionLabels[code] ?? null,
    region_source: code ? "warcraft_client" : "unknown",
  };
}
