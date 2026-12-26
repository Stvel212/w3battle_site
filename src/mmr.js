import { calculateFor, modelFor } from "./mmr-model.js";
import { ApiError } from "./http.js";

// Battle.net custom games (Custom Game #N) decided from this moment move no rating; the
// ones before keep what they gave. One linked to a hosted bot lobby is that bot game and
// rates. migrations/0076_unrated_custom_games.sql has the same moment for rebuilds.
export const CUSTOM_UNRATED_SINCE = 1794852000000; // 2026-11-16T18:00:00Z
export const unratedCustom = (m) => `EXISTS(SELECT 1 FROM custom_games c WHERE c.id=${m}.id
  AND c.source='custom' AND c.status='admitted' AND c.decided_at>=${CUSTOM_UNRATED_SINCE}
  AND NOT EXISTS(SELECT 1 FROM bot_games g WHERE g.ladder_match_id=c.id))`;

// The matches waiting stand in mmr_queue, kept by triggers (migrations/0120_rows_read.sql), so the
// search costs the same however many games there are. A match in the queue is only a likely one: every
// condition is looked at here. CROSS JOIN keeps the queue first; by itself the planner may begin with the matches.
const pending = `SELECT m.id,m.mmr_pool FROM mmr_queue q CROSS JOIN matches m ON m.id=q.match_id
  WHERE m.ranked=1 AND m.status='validated'
    AND NOT ${unratedCustom("m")}
    AND NOT EXISTS(SELECT 1 FROM mmr_settlements s WHERE s.match_id=m.id)
  ORDER BY m.finalized_at,m.id LIMIT 1`;

// The queue is durable. A failed request never loses work: the next
// receipt/read/registration drains it, oldest first.
// The search nearly always finds nothing. A match becomes unrated by a write to the matches, a
// rebuild or a hosted game, and each of those moves the export revision. So a caller that reads on
// every request passes seen, a holder that lives as long as its database binding, and the search is
// skipped while the revision stands where the last search that found nothing left it. The holder is known to
// one instance of the worker only, and is filled when the search ends: with together
// (src/edge-cache.js) those who come meanwhile, here and in the other instances, wait for it instead
// of searching too. Instances that begin at one moment each search: they would be longer agreeing
// on one of them.
export async function settleMmr(db, seen, together) {
  if (!seen) return settleAll(db);
  // Read before the search: a write that lands during it only makes the next call search again.
  const { revision } = await db.prepare("SELECT revision FROM export_revision WHERE id=1").first();
  if (seen.revision === revision) return;
  const search = async () => { await settleAll(db); return ""; };
  await (together ? together("/settled?revision=" + revision, search) : search());
  seen.revision = revision;
}

async function settleAll(db) {
  for (let attempt = 0; attempt < 100; attempt++) {
    const next = await db.prepare(pending).first();
    if (!next) return;
    const policy = await db.prepare("SELECT model FROM mmr_policy WHERE id=1").first();
    const model = modelFor(policy?.model);
    // A match rates in its own pool: W3Champions games never move the ladder MMR.
    const w3c = next.mmr_pool === "w3c" ? 1 : 0;
    // A season (src/seasons.js) starts every rating again: a player whose rating stands in an
    // older season than the match rates it from the initial rating with no games, and a
    // pregame snapshot taken in an older season than the match is not used.
    const { results: rows } = await db.prepare(`SELECT mp.slot,p.id,z.season,
      CASE WHEN r.mmr IS NOT NULL AND (SELECT COUNT(*) FROM mmr_seasons
          WHERE starts_at<=replace(substr(m.created_at,1,19),'T',' '))>=z.season
        THEN r.mmr+?-r.initial WHEN ?=1 THEN p.w3c_mmr ELSE p.mmr END AS mmr,
      CASE WHEN r.mmr IS NOT NULL AND (SELECT COUNT(*) FROM mmr_seasons
          WHERE starts_at<=replace(substr(m.created_at,1,19),'T',' '))>=z.season
        THEN r.sigma WHEN ?=1 THEN p.w3c_mmr_sigma ELSE p.mmr_sigma END AS sigma,
      CASE WHEN ?=1 THEN p.w3c_mmr_games ELSE p.mmr_games END AS revision,r.games AS snapshot_games,b.result AS outcome,
      CASE WHEN ?=1 THEN p.w3c_mmr_season ELSE p.mmr_season END<z.season AS fresh
      FROM match_players mp JOIN players p ON p.id=mp.player_id JOIN matches m ON m.id=mp.match_id
      JOIN mmr_match_season z ON z.match_id=mp.match_id
      JOIN reports b ON b.match_id=mp.match_id AND b.player_id=mp.player_id
      LEFT JOIN mmr_rosters r ON r.match_id=mp.match_id AND r.player_id=mp.player_id
      WHERE mp.match_id=? ORDER BY mp.slot`).bind(model.initial,w3c,w3c,w3c,w3c,next.id).all();
    const results = rows.map(({ fresh, ...p }) => fresh ? { ...p, mmr: model.initial, sigma: model.sigma, fresh: 1 } : p);
    if (results.length !== 4 || results.some((p, i) => p.slot !== i) ||
        results.filter(p => p.outcome === "WIN").length !== 1 ||
        results.some(p => !["WIN", "LOSS"].includes(p.outcome)))
      throw new Error("invalid_validated_mmr_match");
    const historical = results.every(p => p.snapshot_games === null);
    if (!historical && results.some(p => p.snapshot_games === null))
      throw new Error("partial_mmr_snapshot");
    // Placement counts the games settled so far, as a replay does: lobbies
    // imported together are all frozen before the first of them settles.
    for (const p of results) { p.games = p.fresh ? 0 : p.revision; delete p.fresh; }
    const updates = calculateFor(model.id,results,results.findIndex(p => p.outcome === "WIN"),rows[0].season);
    // Compare revisions inside the insert, not in a JS read/write gap. Concurrent
    // requests, duplicate DNS receipts and overlapping player rosters cannot
    // overwrite each other's changes or apply a match twice.
    await db.batch([db.prepare(`INSERT INTO mmr_settlements(match_id,model,source,updates)
      SELECT ?,?,?,? WHERE ?=(SELECT id FROM (${pending})) AND ?=(SELECT model FROM mmr_policy WHERE id=1) AND
        (SELECT COUNT(*) FROM json_each(?) j JOIN players p
          ON p.id=json_extract(j.value,'$.id')
          AND CASE WHEN ?=1 THEN p.w3c_mmr_games ELSE p.mmr_games END=json_extract(j.value,'$.revision'))=4
      ON CONFLICT(match_id) DO NOTHING`).bind(next.id, model.id,
        historical ? "historical_replay" : "pregame", JSON.stringify(updates),
        next.id, model.id, JSON.stringify(results), w3c)]);
  }
  // Large migrations are resumable; never serve a partly replayed leaderboard.
  if (await db.prepare(pending).first()) throw new ApiError(503, "mmr_catching_up");
}

// Once an hour all the matches are searched, as every search did before the queue. It should find
// nothing; a match the triggers have missed is rated by it all the same, and the log says so.
export async function refillQueue(db) {
  const { results } = await db.prepare(`INSERT INTO mmr_queue(match_id) SELECT match_id FROM mmr_due
    WHERE match_id NOT IN (SELECT match_id FROM mmr_queue) RETURNING match_id`).all();
  if (!results.length) return;
  console.error("w3ladder_mmr_queue_missed", results.length, results[0].match_id);
  await settleMmr(db);
}
