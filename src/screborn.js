// W3Champions gives the roster, places and MMR of its games, not the races and
// bonuses: the map's card reaches us only when a player runs our receiver.
// screborn.uk reads the replays of the same games and publishes them about once a
// day (around 10:00 UTC), by W3Champions match id. Games of the last two weeks
// without statistics are asked at most twice a day, a few each hour.
const endpoint = "https://api.screborn.uk/match/get/W3Champions/";
const perSweep = 30;
const retryAfter = 12 * 3600;
const window = 14 * 86400000;
const rawcode = (v) => typeof v === "string" && /^[A-Za-z0-9]{4}$/.test(v) ? v : null;

// screborn's match on our seats (by BattleTag), in the map card's own shape;
// null when the rosters differ or a field is not what the map writes.
export function screbornStatistics(match, seats) {
  const players = match?.players;
  const duration = match?.duration;
  if (!Array.isArray(players) || players.length !== 4 || !Number.isSafeInteger(duration) || duration <= 0 || duration > 86400000) return null;
  const rows = players.map((p) => {
    const slot = seats.get(String(p?.name ?? "").toLowerCase());
    const events = Array.isArray(p?.events) ? p.events : [];
    const reroll_races = events.filter((e) => /REROLL/.test(e?.type)).map((e) => rawcode(e.id)).filter(Boolean).slice(0, 2);
    const place = Number.isInteger(p?.place) && p.place >= 1 && p.place <= 4 ? p.place : null;
    return { slot, race: rawcode(p?.race), bonus: (Array.isArray(p?.bonus) ? p.bonus : []).map(rawcode).filter(Boolean).slice(0, 2),
      aura: rawcode(p?.aura), ultimate: rawcode(p?.ultimate), place,
      time_alive_ms: place && Number.isSafeInteger(p?.timeAlive) ? Math.min(p.timeAlive, duration) : null,
      rerolls: reroll_races.length, initial_race: rawcode(events.find((e) => e?.type === "INITIAL_RACE")?.id), reroll_races };
  });
  const places = rows.map((r) => r.place).filter(Boolean);
  const winners = rows.filter((r) => r.place === 1);
  if (new Set(rows.map((r) => r.slot)).size !== 4 || rows.some((r) => !Number.isInteger(r.slot) || !r.race) ||
      new Set(places).size !== places.length || winners.length !== 1) return null;
  return { winner_slot: winners[0].slot, duration_ms: duration, players: rows.sort((a, b) => a.slot - b.slot) };
}

// The hourly cron trigger; a failure waits for the next hour.
export async function fillScrebornStatistics(db, fetcher = fetch, now = Date.now()) {
  try {
    const at = Math.floor(now / 1000);
    const { results } = await db.prepare(`SELECT w.w3c_id,w.match_id FROM w3c_imports w
      WHERE w.ended_at>=? AND NOT EXISTS(SELECT 1 FROM screborn_statistics s WHERE s.match_id=w.match_id)
        AND NOT EXISTS(SELECT 1 FROM match_statistics st WHERE st.match_id=w.match_id)
        AND NOT EXISTS(SELECT 1 FROM screborn_lookups l WHERE l.w3c_id=w.w3c_id AND l.looked_up_at>?)
      ORDER BY w.ended_at LIMIT ?`).bind(new Date(now - window).toISOString(), at - retryAfter, perSweep).all();
    for (const game of results) {
      const response = await fetcher(endpoint + game.w3c_id, {
        headers: { Accept: "application/json", "User-Agent": "Survival Chaos Reborn (w3battle.net; +https://w3battle.net)" } });
      // A refusal or an outage leaves the rest for the next hour.
      if (!response.ok && response.status !== 404) break;
      const seats = new Map((await db.prepare(`SELECT mp.slot,p.battletag FROM match_players mp
        JOIN players p ON p.id=mp.player_id WHERE mp.match_id=?`).bind(game.match_id).all()).results
        .map((r) => [r.battletag.toLowerCase(), r.slot]));
      const stats = response.ok ? screbornStatistics(await response.json().catch(() => null), seats) : null;
      await db.batch([
        db.prepare(`INSERT INTO screborn_lookups(w3c_id,looked_up_at) VALUES(?,?)
          ON CONFLICT(w3c_id) DO UPDATE SET looked_up_at=excluded.looked_up_at`).bind(game.w3c_id, at),
        ...(stats ? [db.prepare(`INSERT INTO screborn_statistics(match_id,payload,imported_at) VALUES(?,?,?)
          ON CONFLICT(match_id) DO NOTHING`).bind(game.match_id, JSON.stringify(stats), at)] : []),
      ]);
    }
  } catch {
    console.error("w3ladder_screborn_statistics_failed");
  }
}

// The map's own statistics win; screborn's, then the game's W3Champions replay
// (src/w3c-replay.js), stand in for a game that has none.
export function withScreborn(view, payload, players, source = "screborn") {
  if (view.status !== "missing" || !payload) return view;
  const stats = JSON.parse(payload), scoredWinner = players.find((p) => p.result === "WIN");
  return scoredWinner && scoredWinner.slot !== stats.winner_slot ? view : { status: "reported", source, reporters: [], ...stats };
}
// The stand-in's payload and source for one match, as SQL columns.
export const standIn = (match) => `COALESCE((SELECT payload FROM screborn_statistics WHERE match_id=${match}),
    (SELECT payload FROM w3c_gaps WHERE match_id=${match} AND payload IS NOT NULL)) AS screborn_json,
  CASE WHEN EXISTS(SELECT 1 FROM screborn_statistics WHERE match_id=${match}) THEN 'screborn' ELSE 'w3c_replay' END AS stand_in_source`;
