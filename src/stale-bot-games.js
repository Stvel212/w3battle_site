// A bot game is decided by four ballots (each player's own result, or another's word
// that it left). When the map never sends them (the game broke up while loading, or
// every client dropped at once), the game would stay pending for ever. First try
// the audited matching-card fallback; otherwise, six hours after
// its start it is closed as void, without MMR, with what the map had sent by then.
import { recoverCorroboratedResults } from "./corroborated-results.js";

export const staleAfter = 6 * 3600000;
const perSweep = 20;

export async function closeStaleBotGames(db, now = Date.now()) {
  const { results } = await db.prepare(`SELECT m.id FROM matches m JOIN bot_games g ON g.ladder_match_id=m.id
    WHERE m.status='pending' AND g.is_test=0 AND g.started_at<?
      AND NOT EXISTS(SELECT 1 FROM stale_match_closures c WHERE c.match_id=m.id)
    ORDER BY g.started_at LIMIT ?`).bind(new Date(now - staleAfter).toISOString(), perSweep).all();
  for (const { id } of results) {
    try {
      await recoverCorroboratedResults(db, id);
      await close(db, id);
    } catch (error) {
      console.error("w3ladder_stale_close_failed", String(error?.message || error).slice(0, 200));
    }
  }
}

async function close(db, id) {
  const ticket = "(SELECT ticket FROM ladder_sessions WHERE match_id=?)";
  const [receipts, ballots, departures, seats] = await Promise.all([
    db.prepare(`SELECT slot,event FROM ladder_receipts WHERE ticket=${ticket} ORDER BY slot,event`).bind(id).all(),
    db.prepare("SELECT sender_slot,outcome FROM mmd_ballots WHERE match_id=? ORDER BY sender_slot").bind(id).all(),
    db.prepare(`SELECT sender_slot,leaver_slot FROM ladder_departures WHERE ticket=${ticket}
      ORDER BY sender_slot,leaver_slot`).bind(id).all(),
    db.prepare("SELECT slot FROM match_players WHERE match_id=? ORDER BY slot").bind(id).all(),
  ]).then((r) => r.map((x) => x.results));
  const voted = new Set(ballots.map((b) => b.sender_slot));
  const detail = {
    started: receipts.filter((r) => r.event === "s").map((r) => r.slot),
    events: receipts.filter((r) => r.event !== "s").map((r) => `${r.slot}:${r.event}`),
    ballots: Object.fromEntries(ballots.map((b) => [b.sender_slot, b.outcome])),
    missing: seats.map((s) => s.slot).filter((slot) => !voted.has(slot)),
    departures: departures.map((d) => `${d.sender_slot}>${d.leaver_slot}`),
  };
  const reason = !receipts.length && !ballots.length && !departures.length ? "no_receipts"
    : !ballots.length && !departures.length && !detail.events.length ? "start_only" : "missing_ballots";
  await db.batch([
    db.prepare(`INSERT INTO stale_match_closures(match_id,reason,detail) SELECT ?,?,?
      WHERE EXISTS(SELECT 1 FROM matches WHERE id=? AND status='pending') ON CONFLICT DO NOTHING`)
      .bind(id, reason, JSON.stringify(detail), id),
    db.prepare(`UPDATE matches SET status='void',finalized_at=CURRENT_TIMESTAMP WHERE id=? AND status='pending'
      AND EXISTS(SELECT 1 FROM stale_match_closures WHERE match_id=?)`).bind(id, id),
  ]);
}
