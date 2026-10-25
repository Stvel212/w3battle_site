import { digest, isBattleTag } from "./http.js";
import { countryCodes } from "./player-country.js";

// W3Champions hosts Survival Chaos Reborn as its own FFA mode. FLO renames every
// player "Player N" in game, so the map can never declare BattleTags there: the
// public match API of their website is the only source of the roster.
const endpoint = "https://website-backend.w3champions.com/api/matches";
const gameMode = 1002;
const pageSize = 50;
// About eight games an hour: four pages bridge a few hours of outage.
const pagesPerSweep = 4;

// The hourly cron trigger. A failure is logged and the next hour retries;
// nothing here can fail bot sessions or map receipts.
export async function importW3Champions(db, fetcher = fetch, now = Date.now()) {
  try {
    const state = await db.prepare("SELECT since FROM w3c_import_state WHERE id=1").first();
    if (!state) return;
    const since = Date.parse(state.since);
    const found = new Map();
    for (let page = 0; page < pagesPerSweep; page++) {
      const matches = await fetchPage(fetcher, page);
      for (const match of matches) {
        const game = finishedGame(match);
        if (game && game.startedMs >= since) found.set(game.id, game);
      }
      // The API lists games by end, newest first: past one that ended before
      // activation, every later page holds only games that started before it.
      if (matches.length < pageSize || matches.some((m) => Date.parse(m?.endTime) < since)) break;
    }
    const games = [...found.values()].sort((a, b) => a.startedMs - b.startedMs || (a.id < b.id ? -1 : 1));
    for (const game of games) await importGame(db, game, now);
  } catch {
    console.error("w3ladder_w3c_import_failed");
  }
}

async function fetchPage(fetcher, page) {
  const url = `${endpoint}?offset=${page * pageSize}&gateway=20&pageSize=${pageSize}&gameMode=${gameMode}`;
  const response = await fetcher(url, { headers: { Accept: "application/json", "User-Agent": "w3ladder.net match import" } });
  if (!response.ok) throw new Error("w3c_api_status");
  const body = await response.json();
  return Array.isArray(body?.matches) ? body.matches : [];
}

// Only what the ladder needs: id, times, map, the four BattleTags, their countries and the winner.
export function finishedGame(match) {
  if (!match || match.gameMode !== gameMode || typeof match.id !== "string" || !/^[0-9a-f]{24}$/.test(match.id))
    return null;
  const startedMs = Date.parse(match.startTime), endedMs = Date.parse(match.endTime);
  if (!Number.isFinite(startedMs) || !Number.isFinite(endedMs) || endedMs < startedMs) return null;
  const teams = Array.isArray(match.teams) ? match.teams : [];
  if (teams.length !== 4 || teams.some((t) => !Array.isArray(t?.players) || t.players.length !== 1)) return null;
  const players = teams.map((t) => ({ battletag: t.players[0].battleTag, won: t.players[0].won === true,
    country: w3cCountry(t.players[0]) }));
  if (!players.every((p) => isBattleTag(p.battletag))) return null;
  if (new Set(players.map((p) => p.battletag.toLowerCase())).size !== 4) return null;
  if (players.filter((p) => p.won).length !== 1) return null;
  // The API orders teams by final rank and gives no lobby slot: slots follow
  // the BattleTags, so a slot never tells who won.
  players.sort((a, b) => a.battletag.toLowerCase() < b.battletag.toLowerCase() ? -1 : 1);
  const version = typeof match.map === "string" && /^[\w .+-]{1,80}$/.test(match.map) ? match.map : "w3c";
  return { id: match.id, startedMs, endedMs, version, players };
}

// The flag W3Champions shows: the player's chosen country, else its estimate.
export function w3cCountry(player) {
  for (const value of [player?.countryCode, player?.location]) {
    const code = typeof value === "string" ? value.toUpperCase() : null;
    if (countryCodes.has(code)) return code;
  }
  return null;
}

// One batch per game: the import row claims the id and its number, then the
// roster and four ballots; the existing triggers validate and score it.
async function importGame(db, game, now) {
  const matchId = "w3c-" + game.id;
  const claimed = "EXISTS(SELECT 1 FROM w3c_imports WHERE w3c_id=? AND imported_at=?)";
  const observations = JSON.stringify(Object.fromEntries(game.players.map((p, slot) => [slot, p.won ? "WIN" : "LOSS"])));
  const hash = await digest(JSON.stringify({ w3c: game.id, observations }));
  const statements = [
    db.prepare(`INSERT INTO matches(id,map_version,map_name,ranked)
      SELECT ?,?,'Survival Chaos Reborn',1 WHERE NOT EXISTS(SELECT 1 FROM w3c_imports WHERE w3c_id=?)
      ON CONFLICT(id) DO NOTHING`).bind(matchId, game.version, game.id),
    db.prepare(`INSERT INTO w3c_imports(w3c_id,match_id,number,started_at,ended_at,imported_at)
      SELECT ?,?,(SELECT COALESCE(MAX(n),0)+1 FROM (SELECT MAX(number) AS n FROM w3c_imports
        UNION ALL SELECT MAX(number) FROM custom_games WHERE source='w3c')),?,?,?
      WHERE EXISTS(SELECT 1 FROM matches WHERE id=? AND status='pending')
      ON CONFLICT DO NOTHING`).bind(game.id, matchId, new Date(game.startedMs).toISOString(),
      new Date(game.endedMs).toISOString(), now, matchId),
  ];
  game.players.forEach((player, slot) => statements.push(
    db.prepare(`INSERT INTO players(id,battletag) SELECT ?,? WHERE ${claimed}
      ON CONFLICT(battletag) DO NOTHING`).bind(crypto.randomUUID(), player.battletag, game.id, now),
    db.prepare(`INSERT INTO match_players(match_id,player_id,slot,game_name)
      SELECT ?,p.id,?,? FROM players p WHERE p.battletag=? COLLATE NOCASE AND ${claimed}
      ON CONFLICT DO NOTHING`).bind(matchId, slot, player.battletag.split("#")[0], player.battletag, game.id, now),
    // Only a player we know no country for.
    db.prepare(`INSERT INTO player_countries(player_id,country_code,country_source,country_observed_at)
      SELECT p.id,?,'w3champions',? FROM players p WHERE ? IS NOT NULL AND p.battletag=? COLLATE NOCASE AND ${claimed}
      ON CONFLICT(player_id) DO NOTHING`).bind(player.country, Math.floor(now / 1000), player.country,
      player.battletag, game.id, now),
  ));
  game.players.forEach((player, slot) => statements.push(
    db.prepare(`INSERT INTO mmd_ballots(match_id,sender_slot,outcome,observations,payload_hash,source)
      SELECT ?,?,?,?,?,'derived_result' WHERE ${claimed} ON CONFLICT DO NOTHING`)
      .bind(matchId, slot, player.won ? "WIN" : "LOSS", observations, hash, game.id, now),
  ));
  await db.batch(statements);
}
