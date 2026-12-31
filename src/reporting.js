import { ApiError, digest, isBattleTag, isMatchId, isSlot } from "./http.js";
import { parseMmd } from "./mmd.js";
import { matchStatistics } from "./match-statistics.js";
import { matchTimeline } from "./match-timeline.js";
import { gameColumns, w3cRating, w3cReplayUrl } from "./match-history.js";
import { replayUrl } from "./replays.js";
import { settleMmr } from "./mmr.js";
import { modelFor, placementForSeason } from "./mmr-model.js";
import { countryColumns } from "./player-country.js";
import { recoverCorroboratedResults } from "./corroborated-results.js";

export async function authenticate(request, db) {
  const header = request.headers.get("Authorization") ?? "";
  if (!/^Bearer [A-Za-z0-9_-]{43,128}$/.test(header))
    throw new ApiError(401, "collector_authentication_required");
  const key = await db
    .prepare("SELECT id FROM ingestion_keys WHERE token_hash=? AND enabled=1")
    .bind(await digest(header.slice(7)))
    .first();
  if (!key) throw new ApiError(401, "invalid_collector_key");
  return key.id;
}

// rate settles the ratings after a result this may have recovered. The site opens a dozen matches with the
// match history, and each looked through every validated match for an unrated one, with nothing written since
// the last look: a reader passes a rate that knows it (src/worker.js).
// status: the match's own, by whoever has just read it. Only a pending match can be recovered, and the search is a write.
export async function matchView(db, id, rate = () => settleMmr(db), status = "pending") {
  if (status === "pending") await recoverCorroboratedResults(db, id);
  await rate();
  const match = await db
    .prepare(
      `SELECT m.id,m.map_name,m.map_version,m.status,m.ranked,m.created_at,m.finalized_at,${gameColumns("m")},
      COALESCE(${replayUrl("(SELECT g.id FROM bot_games g WHERE g.ladder_match_id=m.id)")},${w3cReplayUrl("m.id")}) AS replay_url
    FROM matches m WHERE m.id=?`,
    )
    .bind(id)
    .first();
  if (!match) throw new ApiError(404, "match_not_found");
  const { results } = await db
    .prepare(
      `SELECT m.slot,p.battletag,${countryColumns("p.id")},b.outcome AS reported_result,
    b.received_at,r.result,COALESCE(e.delta_milli/1000.0,e.mmr_after-e.mmr_before) AS rating_change,
    e.mmr_before,e.mmr_after,COALESCE(e.delta_milli/1000.0,e.mmr_after-e.mmr_before) AS mmr_change,
    ${w3cRating("m.match_id","p.battletag")}
    FROM match_players m JOIN players p ON p.id=m.player_id
    LEFT JOIN mmd_ballots b ON b.match_id=m.match_id AND b.sender_slot=m.slot
    LEFT JOIN reports r ON r.match_id=m.match_id AND r.player_id=m.player_id
    LEFT JOIN mmr_events e ON e.match_id=m.match_id AND e.player_id=m.player_id
    WHERE m.match_id=? ORDER BY m.slot`,
    )
    .bind(id)
    .all();
  const statistics = await matchStatistics(db, id, results);
  const recovery = await db.prepare(`SELECT method,winner_slot,recovered_at
    FROM historical_result_recoveries WHERE match_id=?1 UNION ALL
    SELECT method,winner_slot,recovered_at FROM corroborated_result_recoveries WHERE match_id=?1`).bind(id).first();
  return {
    ...match,
    reports_received: results.filter((p) => p.received_at).length,
    reports_required: 4,
    players: results,
    recovery,
    statistics,
    timeline: await matchTimeline(db, id, statistics),
  };
}

// The rating each player came into these matches with, and its change: { match: { slot: [before, change] } }. A match that is
// not rated, or is a collector's own test, is not there. The site asks for all the games of a page at once: one by one,
// with everything there is to know of each, the 60 of a player's page took six seconds.
export const ratingsAtOnce = 60;
export async function matchRatings(db, ids) {
  if (!ids.length || ids.length > ratingsAtOnce || !ids.every(isMatchId)) throw new ApiError(400, "invalid_match_id");
  const { results } = await db.prepare(`SELECT m.id,mp.slot,e.mmr_before AS was,COALESCE(e.delta_milli/1000.0,e.mmr_after-e.mmr_before) AS change
    FROM json_each(?) asked CROSS JOIN matches m ON m.id=asked.value AND m.ranked=1 AND m.status='validated'
      CROSS JOIN mmr_events e ON e.match_id=m.id CROSS JOIN match_players mp ON mp.match_id=m.id AND mp.player_id=e.player_id`)
    .bind(JSON.stringify([...new Set(ids)])).all();
  const ratings = {};
  for (const { id, slot, was, change } of results) (ratings[id] ||= {})[slot] = [was, change];
  return { ratings };
}

export function registration(data) {
  if (!isMatchId(data.match_id)) throw new ApiError(400, "invalid_match_id");
  if (
    typeof data.map_version !== "string" ||
    !/^[\w .+-]{1,80}$/.test(data.map_version)
  )
    throw new ApiError(400, "invalid_map_version");
  const mapName = data.map_name ?? "Survival Chaos Reborn";
  if (
    typeof mapName !== "string" ||
    !mapName.trim() ||
    mapName.length > 120 ||
    /[\x00-\x1f]/.test(mapName)
  )
    throw new ApiError(400, "invalid_map_name");
  if (data.mode !== undefined && !["ranked", "test"].includes(data.mode))
    throw new ApiError(400, "invalid_match_mode");
  if (!Array.isArray(data.players) || data.players.length !== 4)
    throw new ApiError(400, "four_players_required");
  const players = data.players
    .map((p) => {
      if (!p || !isSlot(p.slot) || !isBattleTag(p.battletag))
        throw new ApiError(400, "invalid_player");
      const gameName = p.game_name ?? p.battletag.split("#")[0];
      if (
        typeof gameName !== "string" ||
        !gameName.length ||
        gameName.length > 128 ||
        /[\x00-\x1f]/.test(gameName)
      )
        throw new ApiError(400, "invalid_game_name");
      return { slot: p.slot, battletag: p.battletag, game_name: gameName };
    })
    .sort((a, b) => a.slot - b.slot);
  if (
    new Set(players.map((p) => p.slot)).size !== 4 ||
    new Set(players.map((p) => p.battletag.toLowerCase())).size !== 4
  )
    throw new ApiError(400, "duplicate_player_or_slot");
  return {
    id: data.match_id,
    map_name: mapName,
    map_version: data.map_version,
    ranked: data.mode === "test" ? 0 : 1,
    players,
  };
}

export async function registerMatch(db, collector, data) {
  await settleMmr(db);
  const r = registration(data),
    hash = await digest(JSON.stringify(r));
  const existing = await db
    .prepare("SELECT registration_hash,collector_id FROM matches WHERE id=?")
    .bind(r.id)
    .first();
  if (existing) {
    if (
      existing.collector_id !== collector ||
      existing.registration_hash !== hash
    )
      throw new ApiError(409, "match_registration_conflict");
    return { duplicate: true, match: await matchView(db, r.id) };
  }
  const statements = [
    db
      .prepare(
        `INSERT INTO matches(id,map_version,map_name,registration_hash,collector_id,ranked)
    VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING`,
      )
      .bind(r.id, r.map_version, r.map_name, hash, collector, r.ranked),
    ...rosterStatements(db, collector, r, hash),
  ];
  const result = await db.batch(statements);
  const stored = await db
    .prepare("SELECT registration_hash,collector_id FROM matches WHERE id=?")
    .bind(r.id)
    .first();
  if (stored.collector_id !== collector || stored.registration_hash !== hash)
    throw new ApiError(409, "match_registration_conflict");
  return {
    duplicate: result[0].meta.changes === 0,
    match: await matchView(db, r.id),
  };
}

// Shared with custom-game admission: the roster of a registered match.
export function rosterStatements(db, collector, r, hash) {
  const statements = [];
  for (const player of r.players) {
    // Conditional inserts keep a competing registration from altering the winning roster.
    statements.push(
      db
        .prepare(
          `INSERT INTO players(id,battletag)
      SELECT ?,? WHERE EXISTS(SELECT 1 FROM matches WHERE id=? AND registration_hash=? AND collector_id=?)
      ON CONFLICT(battletag) DO NOTHING`,
        )
        .bind(crypto.randomUUID(), player.battletag, r.id, hash, collector),
    );
    statements.push(
      db
        .prepare(
          `INSERT INTO match_players(match_id,player_id,slot,game_name)
      SELECT ?,p.id,?,? FROM players p WHERE p.battletag=? COLLATE NOCASE
      AND EXISTS(SELECT 1 FROM matches WHERE id=? AND registration_hash=? AND collector_id=?)
      ON CONFLICT(match_id,slot) DO NOTHING`,
        )
        .bind(
          r.id,
          player.slot,
          player.game_name,
          player.battletag,
          r.id,
          hash,
          collector,
        ),
    );
  }
  return statements;
}

export async function submitReport(db, collector, data, source = "collector_mmd") {
  if (!isMatchId(data.match_id) || !isSlot(data.sender_slot))
    throw new ApiError(400, "invalid_report_identity");
  if (data.format !== "w3mmd" || data.version !== 1)
    throw new ApiError(400, "unsupported_report_format");
  const match = await db
    .prepare("SELECT collector_id,status FROM matches WHERE id=?")
    .bind(data.match_id)
    .first();
  if (!match || match.collector_id !== collector)
    throw new ApiError(404, "match_not_found");
  const { results: roster } = await db
    .prepare("SELECT slot,game_name FROM match_players WHERE match_id=?")
    .bind(data.match_id)
    .all();
  const ballot = parseMmd(data.messages, data.sender_slot, roster),
    hash = await digest(JSON.stringify(ballot));
  // The conditional insert resolves same-slot races inside D1, not in a JS read/write gap.
  const result = await db.batch([
    db
      .prepare(
        `INSERT INTO mmd_ballots(match_id,sender_slot,outcome,observations,void_reason,payload_hash,messages,source)
      SELECT ?,?,?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM matches WHERE id=? AND status='pending')
      ON CONFLICT(match_id,sender_slot) DO NOTHING`,
      )
      .bind(
        data.match_id,
        data.sender_slot,
        ballot.outcome,
        JSON.stringify(ballot.observations),
        ballot.voidReason,
        hash,
        JSON.stringify(data.messages),
        source,
        data.match_id,
      ),
    db
      .prepare(
        `INSERT INTO report_conflicts(match_id,sender_slot,payload_hash)
      SELECT ?,?,? WHERE EXISTS(SELECT 1 FROM mmd_ballots WHERE match_id=? AND sender_slot=? AND payload_hash<>?)
      ON CONFLICT DO NOTHING`,
      )
      .bind(
        data.match_id,
        data.sender_slot,
        hash,
        data.match_id,
        data.sender_slot,
        hash,
      ),
    db
      .prepare(
        `UPDATE matches SET status='disputed',finalized_at=CURRENT_TIMESTAMP
      WHERE id=? AND status='pending' AND EXISTS(SELECT 1 FROM report_conflicts WHERE match_id=?)`,
      )
      .bind(data.match_id, data.match_id),
  ]);
  const stored = await db
    .prepare(
      "SELECT payload_hash FROM mmd_ballots WHERE match_id=? AND sender_slot=?",
    )
    .bind(data.match_id, data.sender_slot)
    .first();
  if (!stored) throw new ApiError(409, "match_closed");
  if (stored.payload_hash !== hash)
    throw new ApiError(409, "conflicting_report");
  return {
    duplicate: result[0].meta.changes === 0,
    match: await matchView(db, data.match_id),
  };
}

export function reportingContract(modelId, season = 0) {
  const base = modelFor(modelId);
  const model = base.id === 'winner-pair-v3' ? { ...base, placement: placementForSeason(season) } : base;
  return {
  format: "w3mmd",
  version: 1,
  authentication:
    "Bearer token, held only by the trusted collector; never embed it in a map",
  transport: {
    https: "collector_ready",
    dns: "external_receiver_required",
    map: "not_connected",
  },
  register: {
    method: "POST",
    path: "/v1/matches",
    body: {
      match_id: "unique-match-id-12-to-80-chars",
      map_version: "1.59",
      mode: "ranked",
      players: [0, 1, 2, 3].map((slot) => ({
        slot,
        battletag: `Player${slot}#1234`,
        game_name: `Player${slot}`,
      })),
    },
  },
  report: {
    method: "POST",
    path: "/v1/reports",
    body: {
      match_id: "same-registered-match-id",
      sender_slot: 0,
      format: "w3mmd",
      version: 1,
      messages: [
        "init version 1 1",
        "FlagP 0 winner",
        "FlagP 1 loser",
        "FlagP 2 loser",
        "FlagP 3 loser",
      ],
    },
  },
  policy: {
    players: 4,
    required_reports: 4,
    missing_ballot_fallback: "hosted ladder bot games only: exactly three consistent ballots, the winner's own WIN, and identical complete r8 cards from the started winner and a started losing player with its own LOSS. No conflicting reports, draw, annulment or existing settlement. Record matching_final_cards recovery without inventing a fourth ballot. Automatically applies only while pending.",
    ranking: model.id === "winner-pool-v2"
      ? "winner-only pooled MMR, descending; three identical losses fund the winner; equal exact MMR shares a rank"
      : model.id === "winner-pair-v3"
      ? `winner-only pairwise MMR, descending; each losing player pays the winner a stake by their two ratings; a player's first ${season > 0 ? 3 : 20} games count more for their own rating; equal exact MMR shares a rank`
      : "winner-only Plackett-Luce MMR, descending; equal exact MMR shares a rank",
    minimum_games: model.provisional_games,
    season,
    scheduled_season: { number: 1, starts_at: '2026-12-01T00:00:00.000Z', timezone: 'Europe/Moscow', initial_mmr: 1500, calibration_games: 3, reset_records: true, pools: ['ladder', 'w3c'] },
    mmr: model,
    incomplete: "pending; only confirmed departure losses are counted",
    conflicting: "disputed before finalization; existing departure losses are retained",
    finalized:
      "immutable; identical retry accepted, changed report rejected and recorded",
    remake: "void; existing departure losses are retained, other players are not scored",
    early_exit:
      "r1 sends own loser flag; r2 peers report departures, counted once immediately per match/player",
    identity:
      "registered BattleTag roster supplied by trusted host; MMD names alone are not authentication",
    dns_identity:
      "a shared 60-bit match ticket rejects unrelated traffic but does not authenticate individual players or prevent modified-client cheating",
    custom_games:
      "W3Champions and Battle.net custom games without a bot ticket send an r7 roster declaration; two or more identical valid declarations within 60 s admit the game, any differing one refuses it, a later one disputes a pending match; admitted games use these result and MMR rules",
    retries:
      "retry identical terminal ballot on network/5xx errors; never retry 4xx with altered results",
    test_mode:
      "mode=test validates the pipeline without affecting public rankings",
  },
  };
}
