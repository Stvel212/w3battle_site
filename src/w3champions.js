import { digest, isBattleTag } from "./http.js";
import { countryCodes } from "./player-country.js";
import { attachLate, attachPicks, attachStaged, findLinks } from "./w3c-link.js";
import { fillReplayStatistics } from "./w3c-replay.js";

// W3Champions hosts Survival Chaos Reborn as its own FFA mode. FLO renames every
// player "Player N" in game, so the map can never declare BattleTags there: the
// public match API of their website is the only source of the roster.
const endpoint = "https://website-backend.w3champions.com/api/matches";
const gameMode = 1002;
const pageSize = 50;
// About eight games an hour: four pages bridge a few hours of outage.
const pagesPerSweep = 4;
// The map's last receipts reach us after the game's end: a game this recent
// waits for the next sweep, so that it can still be linked to them.
const settleDelay = 10 * 60000;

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
        if (game && game.startedMs >= since && game.endedMs <= now - settleDelay) found.set(game.id, game);
      }
      // The API lists games by end, newest first: past one that ended before
      // activation, every later page holds only games that started before it.
      if (matches.length < pageSize || matches.some((m) => Date.parse(m?.endTime) < since)) break;
    }
    const known = new Set((await db.prepare("SELECT w3c_id FROM w3c_imports WHERE started_at>=?")
      .bind(new Date(since).toISOString()).all()).results.map((r) => r.w3c_id));
    const games = [...found.values()].filter((g) => !known.has(g.id))
      .sort((a, b) => a.startedMs - b.startedMs || (a.id < b.id ? -1 : 1));
    const links = await findLinks(db, games);
    for (const game of games) await isolated(() => importGame(db, game, now, links.get(game.id)));
    await isolated(() => recordRatings(db, [...found.values()], since));
    await isolated(() => linkLate(db, [...found.values()].filter((g) => known.has(g.id))));
    await isolated(() => attachLeftovers(db));
    await isolated(() => fillReplayStatistics(db, [...found.values()], fetcher, now));
  } catch {
    console.error("w3ladder_w3c_import_failed");
  }
}

async function isolated(step) {
  try {
    await step();
  } catch {
    console.error("w3ladder_w3c_import_failed");
  }
}

// Games imported before their declaration was linked (the map's card arrived in
// a format the link did not read yet, or after the sweep) get its details now.
async function linkLate(db, games) {
  if (!games.length) return;
  const open = new Set((await db.prepare(`SELECT w.w3c_id FROM w3c_imports w
    WHERE NOT EXISTS(SELECT 1 FROM ladder_sessions s WHERE s.match_id=w.match_id) AND w.started_at>=?`)
    .bind(new Date(Math.min(...games.map((g) => g.startedMs))).toISOString()).all()).results.map((r) => r.w3c_id));
  const pending = games.filter((g) => open.has(g.id));
  const links = await findLinks(db, pending);
  for (const game of pending) {
    const link = links.get(game.id);
    if (link) await isolated(() => attachLate(db, "w3c-" + game.id, link, game));
  }
}

// Receipts a failed attachment left staged, or that a linked game staged
// while its link was committing.
async function attachLeftovers(db) {
  const { results } = await db.prepare(`SELECT DISTINCT g.id,g.collector_id FROM custom_receipts r
    JOIN custom_games g ON g.id=r.game_id WHERE g.w3c_state='linked' LIMIT 16`).all();
  for (const game of results) await attachStaged(db, game.id, game.collector_id);
}

async function fetchPage(fetcher, page) {
  const url = `${endpoint}?offset=${page * pageSize}&gateway=20&pageSize=${pageSize}&gameMode=${gameMode}`;
  const response = await fetcher(url, { headers: { Accept: "application/json", "User-Agent": "w3battle.net match import" } });
  if (!response.ok) throw new Error("w3c_api_status");
  const body = await response.json();
  return Array.isArray(body?.matches) ? body.matches : [];
}

// Only what the ladder needs: id, times, map, the four BattleTags, their countries,
// the winner, and W3Champions' own rating before and after the game.
export function finishedGame(match) {
  if (!match || match.gameMode !== gameMode || typeof match.id !== "string" || !/^[0-9a-f]{24}$/.test(match.id))
    return null;
  const startedMs = Date.parse(match.startTime), endedMs = Date.parse(match.endTime);
  if (!Number.isFinite(startedMs) || !Number.isFinite(endedMs) || endedMs < startedMs) return null;
  const teams = Array.isArray(match.teams) ? match.teams : [];
  if (teams.length !== 4 || teams.some((t) => !Array.isArray(t?.players) || t.players.length !== 1)) return null;
  const players = teams.map((t) => ({ battletag: t.players[0].battleTag, won: t.players[0].won === true,
    rank: Number.isInteger(t.players[0].matchRanking) ? t.players[0].matchRanking : null,
    country: w3cCountry(t.players[0]), rating: w3cRating(t.players[0]) }));
  if (!players.every((p) => isBattleTag(p.battletag))) return null;
  if (new Set(players.map((p) => p.battletag.toLowerCase())).size !== 4) return null;
  if (players.filter((p) => p.won).length !== 1) return null;
  // The API orders teams by final rank and gives no lobby slot: unless the
  // map's declaration supplies them, slots follow the BattleTags, so a slot
  // never tells who won.
  players.sort((a, b) => a.battletag.toLowerCase() < b.battletag.toLowerCase() ? -1 : 1);
  const version = typeof match.map === "string" && /^[\w .+-]{1,80}$/.test(match.map) ? match.map : "w3c";
  return { id: match.id, startedMs, endedMs, version, players };
}

// The MMR W3Champions shows for the game, or null when either side is missing.
export function w3cRating(player) {
  const before = player?.oldMmr, after = player?.currentMmr;
  const valid = (n) => Number.isFinite(n) && n >= 0 && n <= 10000;
  return valid(before) && valid(after) ? { before: Math.round(before), after: Math.round(after) } : null;
}

// Every swept game the import table holds gets its ratings once; the sweep also
// covers games imported before ratings were kept.
async function recordRatings(db, games, since) {
  const rated = new Set((await db.prepare(`SELECT DISTINCT r.w3c_id FROM w3c_import_ratings r
    JOIN w3c_imports w ON w.w3c_id=r.w3c_id WHERE w.started_at>=?`)
    .bind(new Date(since).toISOString()).all()).results.map((r) => r.w3c_id));
  const statements = games.filter((g) => !rated.has(g.id)).flatMap((g) => g.players.filter((p) => p.rating)
    .map((p) => db.prepare(`INSERT INTO w3c_import_ratings(w3c_id,battletag,mmr_before,mmr_after)
      SELECT ?,?,?,? WHERE EXISTS(SELECT 1 FROM w3c_imports WHERE w3c_id=?) ON CONFLICT DO NOTHING`)
      .bind(g.id, p.battletag, p.rating.before, p.rating.after, g.id)));
  if (statements.length) await db.batch(statements);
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
// roster and four ballots; the existing triggers validate and score it. A
// linked declaration seats the players in their map slots, opens the ladder
// session of its id and then hands its staged details to that session.
async function importGame(db, game, now, link) {
  const matchId = "w3c-" + game.id;
  const claimed = "EXISTS(SELECT 1 FROM w3c_imports WHERE w3c_id=? AND imported_at=?)";
  const seated = game.players.map((p, index) => ({ ...p, slot: link ? link.slots.get(p.battletag) : index }));
  const observations = JSON.stringify(Object.fromEntries(seated.map((p) => [p.slot, p.won ? "WIN" : "LOSS"])
    .sort(([a], [b]) => a - b)));
  const hash = await digest(JSON.stringify({ w3c: game.id, observations }));
  const statements = [
    db.prepare(`INSERT INTO matches(id,map_version,map_name,ranked,collector_id,mmr_pool)
      SELECT ?,?,'Survival Chaos Reborn',1,?,'w3c' WHERE NOT EXISTS(SELECT 1 FROM w3c_imports WHERE w3c_id=?)
      ON CONFLICT(id) DO NOTHING`).bind(matchId, game.version, link?.collector ?? null, game.id),
    db.prepare(`INSERT INTO w3c_imports(w3c_id,match_id,number,started_at,ended_at,imported_at)
      SELECT ?,?,(SELECT COALESCE(MAX(n),0)+1 FROM (SELECT MAX(number) AS n FROM w3c_imports
        UNION ALL SELECT MAX(number) FROM custom_games WHERE source='w3c')),?,?,?
      WHERE EXISTS(SELECT 1 FROM matches WHERE id=? AND status='pending')
      ON CONFLICT DO NOTHING`).bind(game.id, matchId, new Date(game.startedMs).toISOString(),
      new Date(game.endedMs).toISOString(), now, matchId),
  ];
  seated.forEach(({ slot, ...player }) => statements.push(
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
  seated.forEach(({ slot, ...player }) => statements.push(
    db.prepare(`INSERT INTO mmd_ballots(match_id,sender_slot,outcome,observations,payload_hash,source)
      SELECT ?,?,?,?,?,'derived_result' WHERE ${claimed} ON CONFLICT DO NOTHING`)
      .bind(matchId, slot, player.won ? "WIN" : "LOSS", observations, hash, game.id, now),
  ));
  if (link) statements.push(
    db.prepare(`INSERT INTO ladder_sessions(match_id,ticket,snapshot,expires_at)
      SELECT ?,?,?,? WHERE ${claimed} AND EXISTS(SELECT 1 FROM custom_games WHERE id=? AND w3c_state='waiting')
      ON CONFLICT DO NOTHING`).bind(matchId, link.id.slice(1), JSON.stringify({ source: "w3c" }),
      Math.floor(now / 1000) + 86400, game.id, now, link.id),
    db.prepare(`UPDATE custom_games SET w3c_state='linked',w3c_match_id=? WHERE id=? AND w3c_state='waiting'
      AND EXISTS(SELECT 1 FROM ladder_sessions WHERE ticket=? AND match_id=?)`)
      .bind(matchId, link.id, link.id.slice(1), matchId),
  );
  await db.batch(statements);
  if (link && await db.prepare("SELECT 1 FROM custom_games WHERE id=? AND w3c_match_id=?").bind(link.id, matchId).first()) {
    await attachStaged(db, link.id, link.collector);
    if (link.picks) await attachPicks(db, matchId, link, game);
  }
}
