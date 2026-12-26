// Only pending hosted games are recovered automatically. Historical void games
// require an explicit owner decision (0102_restore_match_4585.sql).
// The database trigger rechecks all evidence and applies the scoring ledger atomically.
export async function recoverCorroboratedResults(db, id) {
  const result = await db.batch([db.prepare(`INSERT INTO corroborated_result_recoveries
    (match_id,winner_slot,missing_slot,witness_slot,statistics_payload)
    SELECT c.match_id,c.winner_slot,c.missing_slot,c.witness_slot,c.statistics_payload
    FROM corroborated_bot_results c JOIN matches m ON m.id=c.match_id
    WHERE m.status='pending' AND c.match_id=?
    ON CONFLICT(match_id) DO NOTHING`).bind(id)]);
  return result[0].meta.changes;
}

// Every minute, for a game whose last evidence came with a request that failed after it. The view gathers
// the evidence of all the matches there are unless it is asked for one, so the games are found first: hosted
// ones of the last day, still pending, with the three ballots it wants. A game older than that has met
// closeStaleBotGames, which asks for its recovery too before it closes it.
const sweepBack = 24 * 3600000;
export async function sweepCorroboratedResults(db, now = Date.now()) {
  const { results } = await db.prepare(`SELECT m.id FROM bot_games g CROSS JOIN matches m ON m.id=g.ladder_match_id
    WHERE g.is_test=0 AND g.started_at>=? AND m.status='pending'
      AND (SELECT COUNT(*) FROM mmd_ballots WHERE match_id=m.id)=3
    ORDER BY m.created_at,m.id`).bind(new Date(now - sweepBack).toISOString()).all();
  let recovered = 0;
  for (const { id } of results) recovered += await recoverCorroboratedResults(db, id);
  return recovered;
}
