import { DatabaseSync } from "node:sqlite";
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { modelFor } from "../src/mmr-model.js";
import { replayPools, splitSettlements } from "../src/mmr-rebuild.js";
import { unratedCustom } from "../src/mmr.js";

const poolStates = (states, pool) => new Map([...states].filter(([k]) => k.startsWith(pool + ":"))
  .map(([k, v]) => [k.slice(pool.length + 1), v]));

// Input is an exported production database. This tool never connects to D1.
export function planRebuild(db, { inferThreeLosses = false, cutoff, targetModel } = {}) {
  if (!/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(cutoff ?? ""))
    throw new Error("explicit_utc_cutoff_required");
  const current = db.prepare("SELECT model FROM mmr_policy WHERE id=1").get().model;
  const model = modelFor(targetModel ?? current);
  const change = model.id !== current;
  if (change && (inferThreeLosses || current !== "winner-pl-v1" || model.id !== "winner-pool-v2"))
    throw new Error("invalid_model_rebuild");
  const recoveries = [], games = [], skipped = [];
  const matches = db.prepare(`SELECT * FROM matches m WHERE m.ranked=1${db.prepare("SELECT 1 FROM sqlite_master WHERE name='custom_games'").get() ? ` AND NOT ${unratedCustom("m")}` : ""} ORDER BY created_at,id`).all();
  for (const match of matches) {
    const players = db.prepare(`SELECT mp.slot,mp.player_id AS id,r.result,b.outcome
      FROM match_players mp LEFT JOIN reports r ON r.match_id=mp.match_id AND r.player_id=mp.player_id
      LEFT JOIN mmd_ballots b ON b.match_id=mp.match_id AND b.sender_slot=mp.slot
      WHERE mp.match_id=? ORDER BY mp.slot`).all(match.id);
    if (players.length !== 4 || players.some((p,i) => p.slot !== i))
      throw new Error("invalid_roster:" + match.id);
    if (match.status === "validated") {
      if (players.filter(p => p.result === "WIN").length !== 1 ||
          players.some(p => !["WIN","LOSS"].includes(p.result)))
        throw new Error("invalid_validated_results:" + match.id);
      games.push({ id: match.id, ended: match.finalized_at, players, pool: match.mmr_pool ?? "ladder",
        winner: players.findIndex(p => p.result === "WIN") });
      continue;
    }
    const missing = players.filter(p => p.outcome === null);
    if (!inferThreeLosses || match.status !== "pending" || missing.length !== 1 ||
        players.filter(p => p.outcome === "LOSS").length !== 3) {
      skipped.push({ id: match.id, reason: "insufficient_terminal_results" });
      continue;
    }
    const winner = missing[0].slot;
    const facts = db.prepare(`SELECT
      (SELECT MAX(received_at) FROM mmd_ballots WHERE match_id=?) ended,
      (SELECT COUNT(*) FROM report_conflicts WHERE match_id=?) conflicts,
      (SELECT COUNT(*) FROM bot_games WHERE ladder_match_id=? AND is_test=0) started,
      (SELECT COUNT(*) FROM mmd_ballots b,json_each(b.observations) x
        WHERE b.match_id=? AND (x.value<>'LOSS' OR CAST(x.key AS INTEGER)=?)) contrary,
      (SELECT COUNT(*) FROM ladder_sessions s JOIN ladder_receipts r ON r.ticket=s.ticket
        WHERE s.match_id=? AND (r.event='v' OR r.event LIKE 'w%'
          OR (r.event='l' AND r.slot=?))) terminal,
      (SELECT COUNT(*) FROM match_statistics WHERE match_id=?
        AND json_extract(payload,'$.winner_slot') IS NOT ?) contrary_statistics,
      (SELECT COUNT(*) FROM ladder_sessions s JOIN ladder_departures d ON d.ticket=s.ticket
        WHERE s.match_id=? AND d.leaver_slot=?) winner_left`)
      .get(match.id,match.id,match.id,match.id,winner,match.id,winner,match.id,winner,match.id,winner);
    if (match.map_name !== "Survival Chaos Reforged Rank" || match.map_version !== "1.59" ||
        !facts.ended || facts.ended > cutoff || !facts.started || facts.conflicts || facts.contrary ||
        facts.terminal || facts.contrary_statistics || facts.winner_left || players.some(p => p.result &&
          (p.result !== "LOSS" || p.slot === winner))) {
      skipped.push({ id: match.id, reason: "recovery_evidence_not_sufficient" });
      continue;
    }
    recoveries.push([match.id,winner]);
    games.push({id:match.id,ended:facts.ended,players,winner,pool:match.mmr_pool ?? "ladder"});
  }
  games.sort((a,b) => a.ended.localeCompare(b.ended) || a.id.localeCompare(b.id));
  // The season starts (migrations/0104_mmr_seasons.sql); a database before them has none.
  const hasSeasons = db.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name='mmr_seasons'").get();
  const starts = hasSeasons ? db.prepare("SELECT starts_at FROM mmr_seasons ORDER BY id").all().map(r => r.starts_at) : [];
  const { states, settlements } = replayPools(model, games, starts);
  const plan = {model:model.id,cutoff,previous_settlements:db.prepare("SELECT COUNT(*) n FROM mmr_settlements").get().n,
    recoveries,settlements};
  const baseline = db.prepare("SELECT revision FROM export_revision WHERE id=1").get().revision;
  const id = createHash("sha256").update(JSON.stringify({baseline,plan})).digest("hex");
  const quote = s => "'" + s.replaceAll("'","''") + "'";
  const table = change ? "mmr_model_changes" : "ranking_rebuilds";
  const payload = JSON.stringify(plan);
  // D1 limits each SQL statement to 100,000 bytes and each row to 2 MB.
  // Staging rows are inert; only the final guarded insert mutates ratings.
  let sql = `INSERT INTO ${table}(id,baseline_revision,plan) VALUES(${quote(id)},${baseline},${quote(payload)}) ON CONFLICT(id) DO NOTHING;
`;
  if (Buffer.byteLength(sql) > 90_000 && !change) {
    // A recount stages its settlements as parts (migrations/0112): the plan
    // row keeps the header, the trigger reads the parts and removes them.
    const parts = splitSettlements(settlements);
    const header = JSON.stringify({...plan,settlements:[],parts:parts.length});
    sql = [`DELETE FROM ranking_rebuild_parts WHERE id=${quote(id)};`,
      ...parts.map((part,ordinal) => `INSERT INTO ranking_rebuild_parts(id,ordinal,payload) VALUES(${quote(id)},${ordinal},${quote(part)});`),
      `INSERT INTO ${table}(id,baseline_revision,plan) VALUES(${quote(id)},${baseline},${quote(header)}) ON CONFLICT(id) DO NOTHING;`,
      `DELETE FROM ranking_rebuild_parts WHERE id=${quote(id)};`].join("\n") + "\n";
  } else if (Buffer.byteLength(sql) > 90_000) {
    if (Buffer.byteLength(payload) > 1_900_000) throw new Error("rebuild_plan_exceeds_d1_row_limit");
    const statements = [`DELETE FROM ranking_rebuild_chunks WHERE id=${quote(id)};`];
    for (let offset=0; offset<payload.length; offset+=10_000)
      statements.push(`INSERT INTO ranking_rebuild_chunks(id,ordinal,payload) VALUES(${quote(id)},${offset/10_000},${quote(payload.slice(offset,offset+10_000))});`);
    statements.push(`INSERT INTO ${table}(id,baseline_revision,plan) SELECT ${quote(id)},${baseline},group_concat(payload,'') FROM (SELECT payload FROM ranking_rebuild_chunks WHERE id=${quote(id)} ORDER BY ordinal) WHERE true ON CONFLICT(id) DO NOTHING;`);
    statements.push(`DELETE FROM ranking_rebuild_chunks WHERE id=${quote(id)};`);
    sql = statements.join("\n") + "\n";
  }
  return {id,sql,plan,summary:{model:model.id,validated_before:games.length-recoveries.length,
    repaired:recoveries.length,validated_after:games.length,
    players:new Set(games.flatMap(g => g.players.map(p => p.id))).size,
    w3c_matches:games.filter(g => g.pool === "w3c").length,
    ranked_players:[...states].filter(([k,p])=>k.startsWith("ladder:")&&p.games>=model.provisional_games).length,
    w3c_ranked_players:[...states].filter(([k,p])=>k.startsWith("w3c:")&&p.games>=model.provisional_games).length,
    skipped:skipped.length,statement_bytes:Buffer.byteLength(sql)},
    states:poolStates(states,"ladder"),w3cStates:poolStates(states,"w3c"),skipped};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [database,output,cutoff,flag] = process.argv.slice(2);
  if (!database || !output || (flag && !["--infer-three-losses","--pooled"].includes(flag)))
    throw new Error("Usage: node tools/rebuild-history.mjs database.sqlite output.sql 'UTC cutoff' [--infer-three-losses|--pooled]");
  const db = new DatabaseSync(database,{readOnly:true});
  const result = planRebuild(db,{cutoff,inferThreeLosses:flag==="--infer-three-losses",
    targetModel:flag==="--pooled"?"winner-pool-v2":undefined});
  writeFileSync(output,result.sql);
  writeFileSync(output+".json",JSON.stringify({id:result.id,...result.summary,
    recoveries:result.plan.recoveries,skipped:result.skipped},null,2));
  console.log(JSON.stringify(result.summary));
  db.close();
}
