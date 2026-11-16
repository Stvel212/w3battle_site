import { parseReplay } from "./w3g.js";
import { CARD_TABLES } from "./card-c02.js";
import { AURA_BY_REPLAY, RACE_BY_BONUS, RACE_BY_NAME, ULT_BY_REPLAY } from "./w3c-replay-codes.js";

// A W3Champions game the map's card has not reached five hours after its end (its
// declaration waits six) goes into w3c_gaps with what the map did send, then its
// replay, which W3Champions keeps, gives the races, bonuses, aura and ultimate from
// the W3MMD words the map writes into it. A few replays an hour, three tries a game.
const endpoint = "https://website-backend.w3champions.com/api/replays/";
const gapAfter = 5 * 3600000;
const perSweep = 4;
const maxAttempts = 3;
const retryAfter = 3600000;
const replayLimit = 16 * 1024 * 1024;

// W3MMD words are split on spaces a backslash does not escape.
const words = (s) => (s.match(/(?:\\.|[^ \\])+/g) || []).map((w) => w.replace(/\\(.)/g, "$1").replace(/^"(.*)"$/, "$1"));

// The replay's statistics on the import's seats (BattleTag -> slot), in the map
// card's shape; W3Champions gives the places, the winner and the length. null with
// the reason when the roster, the winner or a race does not read.
export function replayStatistics(replay, seats, game) {
  const vars = {}, rerolls = {}, winners = new Set();
  for (const line of replay.mmd || []) {
    const w = words(line);
    if (w[0] === "VarP" && w[3] === "=") (vars[w[1]] ||= {})[w[2]] = w[4];
    else if (w[0] === "Event" && w[1] === "reroll") (rerolls[w[2]] ||= []).push([w[3], w[4]]);
    else if (w[0] === "FlagP" && w[2] === "winner") winners.add(w[1]);
  }
  const pids = new Map(replay.players.filter((p) => !p.observer && p.battletag && p.slot >= 0 && p.slot <= 3)
    .map((p) => [p.battletag.toLowerCase(), String(p.slot)]));
  const byTag = new Map(game.players.map((p) => [p.battletag.toLowerCase(), p]));
  if (pids.size !== 4 || ![...pids.keys()].every((tag) => byTag.has(tag) && Number.isInteger(seats.get(tag))))
    return { error: "replay_roster" };
  const duration_ms = game.endedMs - game.startedMs, winner = game.players.find((p) => p.won);
  if (winners.size && !winners.has(pids.get(winner.battletag.toLowerCase()))) return { error: "replay_winner" };
  const players = [];
  for (const [tag, pid] of pids) {
    const v = vars[pid] || {}, rolls = rerolls[pid] || [], player = byTag.get(tag);
    const bonus = [v.bonus1, v.bonus2].filter((b) => CARD_TABLES.BONUS.includes(b));
    const byBonus = [...new Set(bonus.map((b) => RACE_BY_BONUS[b]).filter(Boolean))];
    const rolled = rolls.length ? RACE_BY_NAME[rolls[rolls.length - 1][1]] : null;
    const race = rolled ?? (byBonus.length === 1 ? byBonus[0] : null);
    if (!race || byBonus.length > 1 || (byBonus.length && byBonus[0] !== race)) return { error: "replay_race" };
    players.push({ slot: seats.get(tag), race, bonus, aura: AURA_BY_REPLAY[v.item3] ?? null, ultimate: ULT_BY_REPLAY[v.item2] ?? null,
      place: Number.isInteger(player.rank) ? player.rank + 1 : null, time_alive_ms: player.won ? duration_ms : null,
      rerolls: rolls.length, initial_race: rolls.length ? RACE_BY_NAME[rolls[0][0]] ?? null : null,
      reroll_races: rolls.map(([, to]) => RACE_BY_NAME[to]).filter(Boolean) });
  }
  return { winner_slot: seats.get(winner.battletag.toLowerCase()), duration_ms, players: players.sort((a, b) => a.slot - b.slot) };
}

// What the map sent for a game: its declarations that began near it, their state and receipts.
async function diagnose(db, game) {
  const { results } = await db.prepare(`SELECT g.id,g.status,g.reason,g.w3c_state,g.first_valid_at,
      (SELECT group_concat(k) FROM (SELECT DISTINCT ifnull(json_extract(r.body,'$.version'),1)||':'||json_extract(r.body,'$.event') AS k
        FROM custom_receipts r WHERE r.game_id=g.id)) AS kinds
    FROM custom_games g WHERE g.first_valid_at BETWEEN ? AND ? ORDER BY g.first_valid_at`)
    .bind(game.startedMs - 2 * 60000, game.startedMs + 15 * 60000).all();
  if (!results.length) return "no_declaration";
  return results.map((g) => `${g.id} ${g.status}${g.reason ? "/" + g.reason : ""}${g.w3c_state ? "/" + g.w3c_state : ""}`
    + ` +${Math.round((g.first_valid_at - game.startedMs) / 1000)}s [${g.kinds || ""}]`).join(" | ").slice(0, 1000);
}

// The hourly import's last step, on the games it listed (they carry W3Champions' ranks).
export async function fillReplayStatistics(db, games, fetcher = fetch, now = Date.now(), parse = parseReplay) {
  const due = games.filter((g) => g.endedMs <= now - gapAfter);
  if (!due.length) return;
  const { results } = await db.prepare(`SELECT w.w3c_id,w.match_id,gp.attempts,gp.tried_at FROM w3c_imports w
    LEFT JOIN w3c_gaps gp ON gp.w3c_id=w.w3c_id
    WHERE w.w3c_id IN (SELECT value FROM json_each(?))
      AND NOT EXISTS(SELECT 1 FROM match_statistics st WHERE st.match_id=w.match_id)
      AND NOT EXISTS(SELECT 1 FROM screborn_statistics s WHERE s.match_id=w.match_id)
      AND (gp.w3c_id IS NULL OR (gp.payload IS NULL AND gp.attempts<? AND COALESCE(gp.tried_at,0)<=?))
    ORDER BY w.ended_at LIMIT ?`).bind(JSON.stringify(due.map((g) => g.id)), maxAttempts, now - retryAfter, perSweep).all();
  for (const row of results) {
    const game = due.find((g) => g.id === row.w3c_id);
    if (row.attempts == null) await db.batch([db.prepare(`INSERT INTO w3c_gaps(w3c_id,match_id,noticed_at,reason) VALUES(?,?,?,?)
      ON CONFLICT DO NOTHING`).bind(row.w3c_id, row.match_id, now, await diagnose(db, game))]);
    const response = await fetcher(endpoint + row.w3c_id, { headers: { "User-Agent": "w3battle-site" } });
    // W3Champions refusing or down: the rest wait for the next hour, this try uncounted.
    if (response.status === 429 || response.status >= 500) break;
    let result;
    if (!response.ok) result = { error: "replay_" + response.status };
    else if (Number(response.headers.get("Content-Length")) > replayLimit) result = { error: "replay_too_large" };
    else {
      try {
        const replay = await parse(new Uint8Array(await response.arrayBuffer()));
        const seats = new Map((await db.prepare(`SELECT mp.slot,p.battletag FROM match_players mp
          JOIN players p ON p.id=mp.player_id WHERE mp.match_id=?`).bind(row.match_id).all()).results
          .map((r) => [r.battletag.toLowerCase(), r.slot]));
        result = replayStatistics(replay, seats, game);
      } catch {
        result = { error: "replay_unreadable" };
      }
    }
    await db.batch([db.prepare(`UPDATE w3c_gaps SET attempts=attempts+1,tried_at=?,outcome=?,payload=? WHERE w3c_id=?`)
      .bind(now, result.error ?? "replay", result.error ? null : JSON.stringify(result), row.w3c_id)]);
  }
}
