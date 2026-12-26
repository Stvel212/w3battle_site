import { refillQueue } from "./mmr.js";

// The tables that triggers keep for the reads (migrations/0120_rows_read.sql) are looked over from time to time:
// the queue of the ratings every hour, for a match missing from it is never rated, the others once a day.
export async function lookOverKeptTables(db, now = Date.now()) {
  const clock = new Date(now).toISOString().slice(11, 16), failed = (what) => (e) => console.error(what, String(e && e.message || e).slice(0, 300));
  if (clock.endsWith(":30")) await refillQueue(db).catch(failed("w3ladder_mmr_queue_failed"));
  if (clock === "03:45") await checkKeptTables(db).catch(failed("w3ladder_kept_tables_failed"));
}

const games = "id,game_id,match_id,map_name,at,day", regions = "player_id,battle_net_region,started_at,game_id";
const history = `SELECT ${games} FROM history_lobbies UNION ALL SELECT ${games} FROM history_matches`;
const lastRegions = `SELECT ${regions} FROM player_last_regions`;
// As many rows, and none missing: then none is there twice either.
const differs = (kept, due) => `(SELECT COUNT(*) FROM (${kept}))<>(SELECT COUNT(*) FROM (${due})) OR EXISTS(${due} EXCEPT ${kept})`;

// The tables should not differ from what they are kept from. But a game the triggers have missed would stay out of
// the list of matches and out of its day for ever, so a table that differs is filled anew, and the log says it.
async function checkKeptTables(db) {
  const found = await db.prepare(`WITH due AS MATERIALIZED (${history}) SELECT
    ${differs(`SELECT ${games} FROM history_games`, "SELECT * FROM due")} AS history_games,
    ${differs("SELECT day,map_name,games FROM history_days WHERE games<>0", "SELECT day,map_name,COUNT(*) FROM due GROUP BY day,map_name")} AS history_days,
    ${differs(`SELECT ${regions} FROM player_regions`, lastRegions)} AS player_regions`).first();
  const wrong = Object.keys(found).filter((name) => found[name]);
  if (!wrong.length) return;
  console.error("w3ladder_kept_tables_differ", wrong.join());
  await db.batch([
    // The days are counted by the triggers of history_games as it fills. The answers made of them are kept by the revision.
    ...(found.history_games || found.history_days ? ["DELETE FROM history_games", "DELETE FROM history_days", `INSERT INTO history_games(${games}) ${history}`,
      "UPDATE export_revision SET revision=revision+1 WHERE id=1"] : []),
    ...(found.player_regions ? ["DELETE FROM player_regions", `INSERT INTO player_regions(${regions}) ${lastRegions}`] : []),
  ].map((sql) => db.prepare(sql)));
}
