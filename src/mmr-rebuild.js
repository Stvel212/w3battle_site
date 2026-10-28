import { calculateFor, modelFor } from "./mmr-model.js";
import { ApiError } from "./http.js";
import { settleMmr } from "./mmr.js";

// Chronological replay of validated games from the initial rating. Each pool
// (ladder, w3c) is replayed on its own: a player's W3Champions games never move
// their ladder rating, and the reverse. Games must already be sorted.
export function replayPools(model, games) {
  const states = new Map(), settlements = [], key = (pool, id) => pool + ":" + id;
  for (const game of games) {
    const pool = game.pool ?? "ladder";
    const roster = game.players.map(p => ({ id: p.id, ...(states.get(key(pool, p.id)) ??
      { mmr: model.initial, sigma: model.sigma, games: 0 }) }));
    const updates = calculateFor(model.id, roster, game.winner);
    settlements.push([game.id, updates.map(p => [p.id, p.delta, p.factor, p.probability, p.delta_milli ?? null])]);
    for (const p of updates) states.set(key(pool, p.id), { mmr: model.precision ?
      (Math.round(p.mmr * model.precision) + p.delta_milli) / model.precision : p.mmr + p.delta,
      sigma: Math.max(model.sigma_floor, p.sigma * p.factor), games: p.games + 1 });
  }
  return { states, settlements };
}

// Whether the live ratings are the per-pool replay of the ledger: every settled
// match moved exactly its own pool's game counts.
export async function poolStatus(db) {
  const row = await db.prepare(`SELECT
    (SELECT COUNT(*) FROM matches WHERE ranked=1 AND status='validated' AND mmr_pool='ladder') AS ladder_matches,
    (SELECT COUNT(*) FROM matches WHERE ranked=1 AND status='validated' AND mmr_pool='w3c') AS w3c_matches,
    (SELECT COUNT(*) FROM mmr_settlements s JOIN matches m ON m.id=s.match_id WHERE m.mmr_pool='ladder') AS ladder_settled,
    (SELECT COUNT(*) FROM mmr_settlements s JOIN matches m ON m.id=s.match_id WHERE m.mmr_pool='w3c') AS w3c_settled,
    (SELECT COALESCE(SUM(mmr_games),0) FROM players) AS ladder_games,
    (SELECT COALESCE(SUM(w3c_mmr_games),0) FROM players) AS w3c_games,
    (SELECT COUNT(*) FROM players WHERE mmr_games>=3) AS ladder_ranked,
    (SELECT COUNT(*) FROM players WHERE w3c_mmr_games>=3) AS w3c_ranked`).first();
  return { ...row, separated: row.ladder_games === 4 * row.ladder_settled && row.w3c_games === 4 * row.w3c_settled };
}

const sqlTime = (ms) => new Date(ms).toISOString().slice(0, 19).replace("T", " ");

// The same audited replay as tools/rebuild-history.mjs, run from the admin
// page: one plan of every validated match, handed to the existing
// ranking_rebuilds trigger in a single batch. The trigger refuses a plan made
// before a newer settlement, so a game finishing meanwhile changes nothing.
export async function rebuildPools(db, { now, actor, game }) {
  await settleMmr(db);
  const head = await db.prepare(`SELECT (SELECT model FROM mmr_policy WHERE id=1) AS model,
    (SELECT revision FROM export_revision WHERE id=1) AS revision,
    (SELECT COUNT(*) FROM mmr_settlements) AS settled`).first();
  const model = modelFor(head.model);
  const { results } = await db.prepare(`SELECT m.id,m.mmr_pool AS pool,m.finalized_at,mp.slot,mp.player_id,r.result
    FROM matches m JOIN match_players mp ON mp.match_id=m.id
    LEFT JOIN reports r ON r.match_id=m.id AND r.player_id=mp.player_id
    WHERE m.ranked=1 AND m.status='validated' ORDER BY m.id,mp.slot`).all();
  const byId = new Map();
  for (const r of results) {
    const g = byId.get(r.id) ?? { id: r.id, pool: r.pool, ended: r.finalized_at ?? "", players: [] };
    g.players.push({ slot: r.slot, id: r.player_id, result: r.result });
    byId.set(r.id, g);
  }
  const games = [...byId.values()];
  for (const g of games) {
    if (g.players.length !== 4 || g.players.some((p, i) => p.slot !== i) ||
        g.players.filter(p => p.result === "WIN").length !== 1 || g.players.some(p => !["WIN", "LOSS"].includes(p.result)))
      throw new ApiError(409, "invalid_validated_match");
    g.winner = g.players.findIndex(p => p.result === "WIN");
  }
  games.sort((a, b) => a.ended.localeCompare(b.ended) || a.id.localeCompare(b.id));
  const { settlements } = replayPools(model, games);
  const plan = { model: model.id, cutoff: sqlTime(now), previous_settlements: head.settled, recoveries: [], settlements };
  const payload = JSON.stringify(plan);
  if (payload.length > 1_900_000) throw new ApiError(409, "rebuild_plan_too_large");
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(JSON.stringify({ baseline: head.revision, plan })));
  const id = [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, "0")).join("");
  // D1 caps one statement at 100 KB: the plan is staged in inert chunks and
  // joined by the final guarded insert, exactly like the command-line tool.
  const statements = [db.prepare("DELETE FROM ranking_rebuild_chunks WHERE id=?").bind(id)];
  for (let offset = 0; offset < payload.length; offset += 10_000)
    statements.push(db.prepare("INSERT INTO ranking_rebuild_chunks(id,ordinal,payload) VALUES(?,?,?)")
      .bind(id, offset / 10_000, payload.slice(offset, offset + 10_000)));
  statements.push(
    db.prepare(`INSERT INTO ranking_rebuilds(id,baseline_revision,plan)
      SELECT ?,?,group_concat(payload,'') FROM (SELECT payload FROM ranking_rebuild_chunks WHERE id=? ORDER BY ordinal)
      WHERE true ON CONFLICT(id) DO NOTHING`).bind(id, head.revision, id),
    db.prepare("DELETE FROM ranking_rebuild_chunks WHERE id=?").bind(id),
    db.prepare(`INSERT INTO web_audit(actor_id,game_id,action,target,details,created_at) VALUES(?,?,?,?,?,?)`)
      .bind(actor, game, "mmr.rebuild", "", `${games.length} matches, ${games.filter(g => g.pool === "w3c").length} W3Champions`, now));
  try {
    await db.batch(statements);
  } catch (error) {
    if (/stale_ranking_rebuild/.test(String(error?.message))) throw new ApiError(409, "rebuild_stale");
    throw error;
  }
  return { id, matches: games.length, w3c_matches: games.filter(g => g.pool === "w3c").length, ...(await poolStatus(db)) };
}
