import { calculateFor, modelFor, selectable } from "./mmr-model.js";
import { ApiError } from "./http.js";
import { settleMmr, unratedCustom } from "./mmr.js";
import { seasonOfMoment } from "./seasons.js";

// Chronological replay of validated games from the initial rating. Each pool
// (ladder, w3c) is replayed on its own: a player's W3Champions games never move
// their ladder rating, and the reverse. Games must already be sorted.
// starts are the season starts (mmr_seasons): a game of a newer season than a
// player's rating rates them from the initial rating with no games, as the
// settlement trigger does.
export function replayPools(model, games, starts = []) {
  const states = new Map(), settlements = [], key = (pool, id) => pool + ":" + id;
  for (const game of games) {
    const pool = game.pool ?? "ladder", season = seasonOfMoment(game.ended, starts);
    const roster = game.players.map(p => {
      const state = states.get(key(pool, p.id));
      return { id: p.id, ...(state && state.season >= season ? state : { mmr: model.initial, sigma: model.sigma, games: 0 }) };
    });
    const updates = calculateFor(model.id, roster, game.winner, season);
    settlements.push([game.id, updates.map(p => [p.id, p.delta, p.factor, p.probability, p.delta_milli ?? null])]);
    for (const p of updates) states.set(key(pool, p.id), { mmr: model.precision ?
      (Math.round(p.mmr * model.precision) + p.delta_milli) / model.precision : p.mmr + p.delta,
      sigma: Math.max(model.sigma_floor, p.sigma * p.factor), games: p.games + 1, season });
  }
  return { states, settlements };
}

// Whether the live ratings are the per-pool replay of the ledger: every settled
// match moved exactly its own pool's game counts.
export async function poolStatus(db) {
  const row = await db.prepare(`SELECT
    (SELECT COUNT(*) FROM matches m WHERE m.ranked=1 AND m.status='validated' AND m.mmr_pool='ladder'
      AND NOT ${unratedCustom("m")}) AS ladder_matches,
    (SELECT COUNT(*) FROM matches WHERE ranked=1 AND status='validated' AND mmr_pool='w3c') AS w3c_matches,
    (SELECT COUNT(*) FROM mmr_settlements s JOIN matches m ON m.id=s.match_id WHERE m.mmr_pool='ladder') AS ladder_settled,
    (SELECT COUNT(*) FROM mmr_settlements s JOIN matches m ON m.id=s.match_id WHERE m.mmr_pool='w3c') AS w3c_settled,
    (SELECT COALESCE(SUM(mmr_games),0) FROM players) AS ladder_games,
    (SELECT COALESCE(SUM(w3c_mmr_games),0) FROM players) AS w3c_games,
    (SELECT COUNT(*) FROM mmr_events e JOIN matches m ON m.id=e.match_id JOIN players p ON p.id=e.player_id
      JOIN mmr_match_season z ON z.match_id=m.id WHERE m.mmr_pool='ladder' AND z.season>=p.mmr_season) AS ladder_season_games,
    (SELECT COUNT(*) FROM mmr_events e JOIN matches m ON m.id=e.match_id JOIN players p ON p.id=e.player_id
      JOIN mmr_match_season z ON z.match_id=m.id WHERE m.mmr_pool='w3c' AND z.season>=p.w3c_mmr_season) AS w3c_season_games,
    (SELECT COUNT(*) FROM players WHERE mmr_games>=3) AS ladder_ranked,
    (SELECT COUNT(*) FROM players WHERE w3c_mmr_games>=3) AS w3c_ranked,
    (SELECT model FROM mmr_policy WHERE id=1) AS model`).first();
  // A season start resets the game counts: each counts the games of its own season.
  const { ladder_season_games, w3c_season_games, ...status } = row;
  return { ...status, models: selectable, separated: row.ladder_games === ladder_season_games && row.w3c_games === w3c_season_games };
}

const sqlTime = (ms) => new Date(ms).toISOString().slice(0, 19).replace("T", " ");

const ANNUL_ERRORS = { stale_match_annulment: [409, "rebuild_stale"], stale_ranking_rebuild: [409, "rebuild_stale"],
  match_already_annulled: [409, "match_already_annulled"], match_not_annulled: [409, "match_not_annulled"],
  unknown_match: [404, "match_not_found"], match_annulled: [409, "match_annulled"] };

// The same audited replay as tools/rebuild-history.mjs, run from the admin
// page: one plan of every validated match, handed to the existing
// ranking_rebuilds trigger in a single batch. The trigger refuses a plan made
// before a newer settlement, so a game finishing meanwhile changes nothing.
//
// With `change` ({ match_id, action: 'annul'|'restore', reason }) the same
// batch first annuls or restores that game, and the plan replays the history
// without it (or with it again). The action row carries the baseline, so the
// game and every rating change together or not at all.
//
// With `model` (one of the selectable models) the same batch first makes it
// the active one, and the plan replays the whole history under it. A plan that
// turns stale takes the switch back with it.
export async function rebuildPools(db, { now, actor, game, change = null, model: wanted = null }) {
  if (wanted !== null && !selectable.includes(wanted)) throw new ApiError(400, "invalid_mmr_model");
  await settleMmr(db);
  const head = await db.prepare(`SELECT (SELECT model FROM mmr_policy WHERE id=1) AS model,
    (SELECT revision FROM export_revision WHERE id=1) AS revision,
    (SELECT COUNT(*) FROM mmr_settlements) AS settled`).first();
  if (wanted === head.model) throw new ApiError(409, "mmr_model_active");
  const model = modelFor(wanted ?? head.model);
  // Only from the model the plan was made for. Any other switch meanwhile came
  // with its own replay, which moved the revision: the rebuild trigger then
  // refuses this plan and the batch, this update included, is rolled back.
  const adopt = wanted && db.prepare("UPDATE mmr_policy SET model=?,initial=? WHERE id=1 AND model=?")
    .bind(model.id, model.initial, head.model);
  let target = null;
  if (change) {
    target = await db.prepare(`SELECT m.id,m.status,m.ranked,a.previous_status,
      EXISTS(SELECT 1 FROM w3c_imports w WHERE w.match_id=m.id) AS w3c,
      ${unratedCustom("m")} AS unrated FROM matches m
      LEFT JOIN match_annulments a ON a.match_id=m.id WHERE m.id=?`).bind(change.match_id).first();
    if (!target) throw new ApiError(404, "match_not_found");
    // W3Champions games are its own record: nobody here annuls them.
    if (change.action === "annul" && target.w3c) throw new ApiError(409, "match_w3c");
    if (change.action === "annul" && target.previous_status != null) throw new ApiError(409, "match_already_annulled");
    if (change.action === "annul" && target.status === "void") throw new ApiError(409, "match_already_void");
    if (change.action === "restore" && target.previous_status == null) throw new ApiError(409, "match_not_annulled");
  }
  const rated = !!target && target.ranked === 1 && !target.unrated &&
    (change.action === "annul" ? target.status : target.previous_status) === "validated";
  const action = change && db.prepare(`INSERT INTO match_annulment_actions(match_id,action,baseline_revision,actor_id,reason,created_at)
    VALUES(?,?,?,?,?,?)`).bind(change.match_id, change.action, head.revision, actor, change.reason ?? "", now);
  const audit = (details) => db.prepare(`INSERT INTO web_audit(actor_id,game_id,action,target,details,created_at) VALUES(?,?,?,?,?,?)`)
    .bind(actor, game, change ? "match." + change.action : wanted ? "mmr.model" : "mmr.rebuild",
      change?.match_id ?? (wanted ? model.id : ""), details, now);
  if (change && !rated) {
    // An unrated game moves no rating: only the game and the records change.
    await run(db, [action, audit(change.reason ?? "")]);
    return { match_id: change.match_id, action: change.action, rated: false, ...(await poolStatus(db)) };
  }
  const { results } = await db.prepare(`SELECT m.id,m.mmr_pool AS pool,m.finalized_at,mp.slot,mp.player_id,r.result
    FROM matches m JOIN match_players mp ON mp.match_id=m.id
    LEFT JOIN reports r ON r.match_id=m.id AND r.player_id=mp.player_id
    WHERE m.ranked=1 AND (m.status='validated' OR m.id=?)
      AND NOT ${unratedCustom("m")} ORDER BY m.id,mp.slot`)
    .bind(change?.action === "restore" ? change.match_id : "").all();
  const byId = new Map();
  for (const r of results) {
    if (change?.action === "annul" && r.id === change.match_id) continue;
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
  const starts = (await db.prepare("SELECT starts_at FROM mmr_seasons ORDER BY id").all()).results.map(r => r.starts_at);
  const { settlements } = replayPools(model, games, starts);
  const plan = { model: model.id, cutoff: sqlTime(now), previous_settlements: head.settled, recoveries: [], settlements };
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(JSON.stringify({ baseline: head.revision, plan })));
  const id = [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, "0")).join("");
  // D1 caps one value at 2 MB and one statement at 100 KB, and a whole history
  // outgrows both: the settlements are staged as parts of whole settlements,
  // each a JSON array, and the plan row keeps only the header and the part
  // count. The trigger reads the parts in order and removes them. It all runs
  // in one batch, so a stale or failed recount leaves no part behind.
  const parts = splitSettlements(settlements);
  if (parts.length > MAX_PARTS) throw new ApiError(409, "rebuild_plan_too_large");
  const header = JSON.stringify({ ...plan, settlements: [], parts: parts.length });
  const statements = [...(adopt ? [adopt] : []), ...(action ? [action] : []),
    db.prepare("DELETE FROM ranking_rebuild_parts WHERE id=?").bind(id)];
  parts.forEach((part, ordinal) => statements.push(
    db.prepare("INSERT INTO ranking_rebuild_parts(id,ordinal,payload) VALUES(?,?,?)").bind(id, ordinal, part)));
  statements.push(
    // After an annulment the game's own update has moved the revision; the
    // action row already checked the baseline inside this same transaction.
    db.prepare(`INSERT INTO ranking_rebuilds(id,baseline_revision,plan)
      VALUES(?,${action ? "(SELECT revision FROM export_revision WHERE id=1)" : "?"},?)
      ON CONFLICT(id) DO NOTHING`).bind(...(action ? [id, header] : [id, head.revision, header])),
    db.prepare("DELETE FROM ranking_rebuild_parts WHERE id=?").bind(id),
    audit(change ? change.reason ?? "" : `${wanted ? head.model + " -> " + model.id + ", " : ""}${games.length} matches, ${games.filter(g => g.pool === "w3c").length} W3Champions`));
  await run(db, statements);
  return { id, ...(change ? { match_id: change.match_id, action: change.action, rated: true } : {}),
    ...(wanted ? { previous_model: head.model } : {}),
    matches: games.length, w3c_matches: games.filter(g => g.pool === "w3c").length, ...(await poolStatus(db)) };
}

// Settlements joined into JSON arrays of at most PART_BYTES characters each,
// never splitting one settlement.
export const PART_BYTES = 10_000;
const MAX_PARTS = 5_000;
export function splitSettlements(settlements, limit = PART_BYTES) {
  const parts = [];
  let current = [], size = 2;
  for (const settlement of settlements) {
    const text = JSON.stringify(settlement);
    if (current.length && size + text.length + 1 > limit) { parts.push("[" + current.join(",") + "]"); current = []; size = 2; }
    current.push(text);
    size += text.length + 1;
  }
  if (current.length) parts.push("[" + current.join(",") + "]");
  return parts;
}

async function run(db, statements) {
  try {
    await db.batch(statements);
  } catch (error) {
    const known = Object.keys(ANNUL_ERRORS).find((k) => String(error?.message).includes(k));
    if (known) throw new ApiError(...ANNUL_ERRORS[known]);
    throw error;
  }
}

// Annulled games, newest first, with who annulled them and why.
export async function annulledMatches(db, { limit = 100 } = {}) {
  const { results } = await db.prepare(`SELECT a.match_id,a.previous_status,a.reason,a.created_at,m.ranked,m.mmr_pool,
      m.map_name,m.created_at AS played_at,u.battletag AS actor
    FROM match_annulments a JOIN matches m ON m.id=a.match_id LEFT JOIN web_users u ON u.id=a.actor_id
    ORDER BY a.created_at DESC,a.match_id LIMIT ?`).bind(limit).all();
  return results;
}
