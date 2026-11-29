import { rankedMapsSql } from './ranked-maps.js';
import { staleAfter } from './stale-bot-games.js';
import { shared } from './edge-cache.js';

// Only W3Battle bot games. Never infer live presence from custom/W3C history.
// Expire stale games here too, independently of the background closure sweep.
export async function gameActivity(db, now = Date.now()) {
  const counts = await db.prepare(`WITH pending AS (
    SELECT g.id FROM bot_games g JOIN matches m ON m.id=g.ladder_match_id
    WHERE g.is_test=0 AND g.map_name IN ${rankedMapsSql} AND m.status='pending'
      AND julianday(g.started_at)>julianday(?) AND julianday(g.started_at)<=julianday(?)
  ), participants AS (
    SELECT DISTINCT gp.player_id FROM pending h JOIN bot_game_players gp ON gp.game_id=h.id
    WHERE gp.role='player'
  ) SELECT (SELECT COUNT(*) FROM participants) AS players,
    (SELECT COUNT(*) FROM pending) AS matches`).bind(new Date(now-staleAfter).toISOString(),new Date(now).toISOString()).first();
  return { ...counts, updated_at: new Date(now).toISOString() };
}

// Every open page asks for this count twice a minute, and counting walks the whole history
// (41,000 rows a time on the live site, ten thousand times a day). The minute's sweep now counts
// once and leaves the answer in the bucket; a request reads it from there, and counts by itself
// only when the sweep has left nothing for three minutes.
const kept = 'shared/activity-w3battle-v2.json', keptFor = 3 * 60000;
export async function refreshActivity(db, bucket, now = Date.now()) {
  if (!bucket) return;
  await bucket.put(kept, JSON.stringify(await gameActivity(db)),
    { httpMetadata: { contentType: 'application/json' }, customMetadata: { readAt: String(now) } });
}
export const activityAnswer = (db, bucket) => shared('/v1/activity-w3battle-v2', 15, async () => {
  const object = bucket && await bucket.get(kept).catch(() => null);
  if (object && Date.now() - Number(object.customMetadata?.readAt) < keptFor) return object.text();
  return JSON.stringify(await gameActivity(db));
});
