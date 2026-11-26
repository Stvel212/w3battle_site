// Only pending hosted games are recovered automatically. Historical void games
// require an explicit owner decision (0102_restore_match_4585.sql).
// The database trigger rechecks all evidence and applies the scoring ledger atomically.
export async function recoverCorroboratedResults(db, id = null) {
  let statement = db.prepare(`INSERT INTO corroborated_result_recoveries
    (match_id,winner_slot,missing_slot,witness_slot,statistics_payload)
    SELECT c.match_id,c.winner_slot,c.missing_slot,c.witness_slot,c.statistics_payload
    FROM corroborated_bot_results c JOIN matches m ON m.id=c.match_id
    WHERE m.status='pending' ${id === null ? '' : 'AND c.match_id=?'}
    ORDER BY m.created_at,c.match_id LIMIT 20
    ON CONFLICT(match_id) DO NOTHING`);
  if (id !== null) statement = statement.bind(id);
  const result = await db.batch([statement]);
  return result[0].meta.changes;
}
