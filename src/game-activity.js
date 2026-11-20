import { visibleMatches } from './match-history.js';
import { shared } from './edge-cache.js';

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

// Every open page asks for this count twice a minute, and counting walks the whole history
// (41,000 rows a time on the live site, ten thousand times a day). The minute's sweep now counts
// once and leaves the answer in the bucket; a request reads it from there, and counts by itself
// only when the sweep has left nothing for three minutes.
const kept = 'shared/activity.json', keptFor = 3 * 60000;
export async function refreshActivity(db, bucket, now = Date.now()) {
  if (!bucket) return;
  await bucket.put(kept, JSON.stringify(await gameActivity(db)),
    { httpMetadata: { contentType: 'application/json' }, customMetadata: { readAt: String(now) } });
}
export const activityAnswer = (db, bucket) => shared('/v1/activity', 15, async () => {
  const object = bucket && await bucket.get(kept).catch(() => null);
  if (object && Date.now() - Number(object.customMetadata?.readAt) < keptFor) return object.text();
  return JSON.stringify(await gameActivity(db));
});
