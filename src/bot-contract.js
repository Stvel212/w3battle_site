export const botContract = {
  version: 1,
  event_versions: {
    1: "Existing ISO 8601 started_at events remain supported without changing their hashes.",
    2: "Use started_at_ms (UTC Unix milliseconds), game_number and nullable ladder_match_id. A linked session must belong to this collector and match the exact map, mode and four-player roster. The original game_name is displayed verbatim.",
  },
  authentication:
    "Authorization: Bearer <collector key>; keep this key on the bot, never inside a map",
  endpoints: {
    record_game: "POST /v1/bot/games",
    upload_replay: "POST /v1/bot/games/{game_id}/replay",
    replay: "GET /v1/bot/games/{game_id}/replay",
    replay_file: "GET /replays/{game_id}.w3g",
    game: "GET /v1/bot/games/{game_id}",
    players: "GET /v1/bot/players?limit=20&after=<URL-encoded BattleTag>",
    bans: "GET /v1/bans",
    player:
      "GET /v1/bot/player?battletag=<URL-encoded full BattleTag>&limit=20&before=<game_id>",
  },
  rules: {
    game_id:
      "Generate a UUID once per actual game; persist the exact event in a durable outbox before sending.",
    event:
      "Send game_started only after the game start is confirmed, never on Host, lobby join or countdown.",
    roster:
      "Snapshot humans at confirmed start, using full BattleTags. Exclude empty slots and computers; mark observers with role=observer.",
    counts:
      "One participation per human player per started game, across all maps. Observers and mode=test are excluded from live counts. Ranked wins and losses remain separate.",
    retry:
      "Identical events return 200 duplicate=true; new events return 201. Retry network errors, 408, 429 and 5xx with capped exponential backoff and jitter. Keep the original game_id, started_at and payload across restarts. Quarantine 400/409 for inspection; 401 needs a valid key.",
    immutable:
      "A game_id cannot be reused for a different bot, roster, name or metadata (409). Each bot_id belongs to one collector.",
    test_mode:
      "POST mode=test for isolated checks. GET mode=test requires its owning collector key. No test counts or players appear in live reads.",
    filters:
      "Optional bot_id on all reads; pagination cursors must be URL encoded.",
    region:
      "Copy each player's playerRegion from Warcraft III into battle_net_region (eu/us/use/usw/kr/cn), or null if unavailable. This is the Battle.net play region, not physical location. Never infer it from BattleTag digits or from the bot's own region.",
    replay:
      "Stay in the game until the score screen, then copy LastReplay.w3g into the outbox before the next lobby overwrites it. POST the raw file as Content-Type: application/octet-stream (at most 16 MiB) after the game's game_started was accepted, with the same collector key. The same bytes again return 200 duplicate=true; different bytes for the same game_id return 409. Retry like events. A bot that leaves on load records no usable replay. Live replays are public downloads and include the players' chat; the parsed summary never includes chat text.",
    bans:
      "GET /v1/bans with the collector key lists players banned from W3Battle games by the site's moderation: { now, bans: [{ battletag, until }] }, until in UTC Unix milliseconds or null for permanent. Refresh it every minute or so, compare BattleTags case-insensitively and kick a listed player on lobby join. A new ranked session or match with a listed player on its roster answers 403 { error: \"player_banned\", banned: [{ battletag, until }] } naming those players; nothing is registered. Do not retry it: remove them and register a new match id.",
    identity:
      "Full BattleTag identifies a player; display names are snapshots. Different BattleTag suffixes remain distinct. BattleTag renames are not automatically merged.",
  },
  blizzard: {
    region_source: "warcraft_client",
    arbitrary_battletag_continent_lookup:
      "not_available_in_documented_public_oauth_api",
    userinfo: "https://oauth.battle.net/userinfo",
    note: "OAuth userinfo identifies a consenting signed-in account; it does not provide a public geographical continent lookup for arbitrary BattleTags. No Blizzard OAuth token is required to copy playerRegion already supplied to the bot by Warcraft.",
  },
  example: {
    event: "game_started",
    game_id: "replace-with-a-persisted-uuid",
    bot_id: "shadow-reforged-01",
    bot_name: "Shadow Reforged",
    game_name: "Survival Chaos #42",
    map_name: "Survival Chaos Reborn",
    map_version: "1.59",
    started_at: "2026-10-13T08:00:00.000Z",
    mode: "test",
    players: [
      {
        slot: 0,
        battletag: "Example#1234",
        display_name: "Example",
        role: "player",
        battle_net_region: "eu",
      },
    ],
  },
};
