import { ApiError } from "./http.js";
import { DEFAULT_GAME } from "./web-common.js";

// W3Battle (Battle.net) punishments given on the site keep the player out of games: the hosting
// bots read the list (GET /v1/bans) and kick on lobby join, and the server refuses a new ranked
// match whose roster holds a banned player: a bot's session or match, and a custom game the map
// declared (custom-games.js; a W3Champions game is W3Champions' to judge). A ban runs while it is a W3Battle punishment, not
// cancelled, not a warning (days 0), and permanent (days -1) or created_at + days still ahead.
// Times are milliseconds, as web_mod_punishments keeps them.
const DAY = 86400000;
const RUNNING = `platform='bnet' AND cancelled_at IS NULL
  AND (days=-1 OR (days>0 AND created_at + days*${DAY} > ?))`;

// One row a player (lower-case BattleTag), the latest end; until null is permanent.
export async function activeBans(db, now = Date.now(), game = DEFAULT_GAME, tags = null) {
  const only = tags ? ` AND lower(target) IN (SELECT value FROM json_each(?))` : "";
  const values = [game, now, ...(tags ? [JSON.stringify([...new Set(tags.map(t => String(t).toLowerCase()))])] : [])];
  const { results } = await db.prepare(`WITH lifted AS (
      SELECT lower(target) AS tag,MAX(rowid) AS sequence,MAX(created_at) AS at FROM web_game_ban_events
      WHERE game_id=? AND action='unban' GROUP BY lower(target)
    ), candidates AS (
      SELECT p.target,CASE WHEN p.days=-1 THEN 1 ELSE 0 END AS permanent,
        CASE WHEN p.days>0 THEN p.created_at+p.days*${DAY} END AS ends
      FROM web_mod_punishments p LEFT JOIN lifted l ON l.tag=lower(p.target)
      WHERE p.game_id=? AND ${RUNNING} AND p.created_at>COALESCE(l.at,-1)
      UNION ALL SELECT e.target,0,e.until FROM web_game_ban_events e LEFT JOIN lifted l ON l.tag=lower(e.target)
      WHERE e.game_id=? AND e.action='ban' AND e.until>? AND e.rowid>COALESCE(l.sequence,0)
    ) SELECT target,MAX(permanent) AS permanent,MAX(ends) AS ends FROM candidates WHERE 1=1${only}
    GROUP BY lower(target) ORDER BY lower(target)`).bind(game,game,now,game,now,...(tags?[values[2]]:[])).all();
  return results.map(r => ({ battletag: r.target, until: r.permanent ? null : r.ends }));
}

export async function banList(db, now = Date.now()) {
  return { now, bans: await activeBans(db, now) };
}

// The banned among these BattleTags. A database before migration 0095 has no punishments:
// nobody is banned, games go on.
export async function bannedAmong(db, tags, now = Date.now()) {
  if (!tags.length) return [];
  try {
    return await activeBans(db, now, DEFAULT_GAME, tags);
  } catch (error) {
    if (/no such table/i.test(String(error?.message))) return [];
    throw error;
  }
}

// A new ranked registration is refused when anyone on its roster is banned. A match already
// registered (a retry of a session issued before the ban) and mode=test pass.
export async function refuseBanned(db, data, now = Date.now()) {
  if (data?.mode === "test" || !Array.isArray(data?.players)) return;
  if (typeof data.match_id === "string" &&
      await db.prepare("SELECT 1 FROM matches WHERE id=?").bind(data.match_id).first()) return;
  const tags = data.players.map(p => p?.battletag).filter(t => typeof t === "string");
  const banned = await bannedAmong(db, tags, now);
  if (banned.length) throw new ApiError(403, "player_banned", { banned });
}
