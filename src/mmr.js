import { calculateFor, modelFor } from "./mmr-model.js";
import { ApiError } from "./http.js";

const pending = `SELECT m.id FROM matches m
  WHERE m.ranked=1 AND m.status='validated'
    AND NOT EXISTS(SELECT 1 FROM mmr_settlements s WHERE s.match_id=m.id)
  ORDER BY m.finalized_at,m.id LIMIT 1`;

// The immutable validated matches are the durable queue. A failed request never
// loses work: the next receipt/read/registration drains it, oldest first.
export async function settleMmr(db) {
  for (let attempt = 0; attempt < 100; attempt++) {
    const next = await db.prepare(pending).first();
    if (!next) return;
    const policy = await db.prepare("SELECT model FROM mmr_policy WHERE id=1").first();
    const model = modelFor(policy?.model);
    const { results } = await db.prepare(`SELECT mp.slot,p.id,
      CASE WHEN r.mmr IS NULL THEN p.mmr ELSE r.mmr+?-r.initial END AS mmr,
      COALESCE(r.sigma,p.mmr_sigma) AS sigma,
      p.mmr_games AS revision,r.games AS snapshot_games,b.result AS outcome
      FROM match_players mp JOIN players p ON p.id=mp.player_id
      JOIN reports b ON b.match_id=mp.match_id AND b.player_id=mp.player_id
      LEFT JOIN mmr_rosters r ON r.match_id=mp.match_id AND r.player_id=mp.player_id
      WHERE mp.match_id=? ORDER BY mp.slot`).bind(model.initial,next.id).all();
    if (results.length !== 4 || results.some((p, i) => p.slot !== i) ||
        results.filter(p => p.outcome === "WIN").length !== 1 ||
        results.some(p => !["WIN", "LOSS"].includes(p.outcome)))
      throw new Error("invalid_validated_mmr_match");
    const historical = results.every(p => p.snapshot_games === null);
    if (!historical && results.some(p => p.snapshot_games === null))
      throw new Error("partial_mmr_snapshot");
    const updates = calculateFor(model.id,results,results.findIndex(p => p.outcome === "WIN"));
    // Compare revisions inside the insert, not in a JS read/write gap. Concurrent
    // requests, duplicate DNS receipts and overlapping player rosters cannot
    // overwrite each other's changes or apply a match twice.
    await db.batch([db.prepare(`INSERT INTO mmr_settlements(match_id,model,source,updates)
      SELECT ?,?,?,? WHERE ?=(${pending}) AND ?=(SELECT model FROM mmr_policy WHERE id=1) AND
        (SELECT COUNT(*) FROM json_each(?) j JOIN players p
          ON p.id=json_extract(j.value,'$.id')
          AND p.mmr_games=json_extract(j.value,'$.revision'))=4
      ON CONFLICT(match_id) DO NOTHING`).bind(next.id, model.id,
        historical ? "historical_replay" : "pregame", JSON.stringify(updates),
        next.id, model.id, JSON.stringify(results))]);
  }
  // Large migrations are resumable; never serve a partly replayed leaderboard.
  if (await db.prepare(pending).first()) throw new ApiError(503, "mmr_catching_up");
}
