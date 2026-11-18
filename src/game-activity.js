import { visibleMatches } from './match-history.js';

// Count people in public started games awaiting a result, not website sessions.
// UNION deduplicates players who appear in more than one pending game.
export async function gameActivity(db) {
  const counts = await db.prepare(`${visibleMatches}, pending AS (
    SELECT game_id,match_id FROM history WHERE status='pending'
  ), participants AS (
    SELECT gp.player_id FROM pending h JOIN bot_game_players gp ON gp.game_id=h.game_id
      WHERE gp.role='player'
    UNION
    SELECT mp.player_id FROM pending h JOIN match_players mp ON mp.match_id=h.match_id
      WHERE h.game_id IS NULL
  ) SELECT (SELECT COUNT(*) FROM participants) AS players,
    (SELECT COUNT(*) FROM pending) AS matches`).first();
  return { ...counts, updated_at: new Date().toISOString() };
}
