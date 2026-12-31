import { ApiError, assertMutation, gameFrom, integer, json, rateLimit, readJson, requirePosting,
  requireStaff, textField } from './web-common.js';
import { rankedMapsSql } from './ranked-maps.js';
import { listed } from './match-history.js';
import { poolFrom } from './queries.js';
import { unratedCustom } from './mmr.js';
import { refreshIdentity } from './web-auth-identity.js';
import { shared } from './edge-cache.js';
import { jsonText } from './http.js';
import { expectedRevision, readEventSettings, saveEventSettings } from './web-tournament-store.js';
import { SEASONS } from './seasons.js';

export const SEASON_POLICY = Object.freeze({ minGames: 3, tzOffsetHours: 0 });
export function seasonRange(year, quarter) {
  integer(year, 2020, 2100, 'bad_season');
  integer(quarter, 1, 4, 'bad_season');
  const offset = SEASON_POLICY.tzOffsetHours * 3600000;
  return { from: Date.UTC(year, (quarter - 1) * 3, 1) - offset,
    to: Date.UTC(year, quarter * 3, 1) - offset };
}

// A season of src/seasons.js by its number. Its games are those validated in it, the
// moment its rating reset counts by, so its table is the rating itself.
export function ratingSeason(value) {
  const no = Number(value);
  integer(no, 0, SEASONS.length - 1, 'bad_season');
  const s = SEASONS[no];
  return { season: no, from: s.from ?? 0, to: s.to, name: s.name ?? null };
}

async function seasonStandings(ctx) {
  const params = ctx.url.searchParams, bySeason = params.has('season');
  // The calendar quarters of the old pages are still answered, for a page loaded before the seasons.
  const year = bySeason ? null : Number(params.get('year')), quarter = bySeason ? null : Number(params.get('quarter'));
  // Each rating has its own season: W3Champions games never count for the ladder one.
  const pool = poolFrom(ctx.url);
  const season = bySeason ? ratingSeason(params.get('season')) : null;
  const { from, to } = season ?? seasonRange(year, quarter);
  // A season's matches are found by the index matches_rated, which has the text of the moment: the days first, then the moment.
  const within = season ? `m.finalized_at>=date(?1) AND m.finalized_at<date(?2,'+1 day')
      AND julianday(m.finalized_at)>=julianday(?1) AND julianday(m.finalized_at)<julianday(?2)`
    : 'h.at>=julianday(?1) AND h.at<julianday(?2)';
  const cacheKey = season ? `season=${season.season}&from=${from}` : `year=${year}&quarter=${quarter}`;
  // The season's table is the same for every visitor and still the heaviest statement of the site for
  // its size, some twenty rows for each match of the season: the visitors of a data centre share one read a minute.
  // The site itself keeps what it was answered for a minute, so the table is never older than two.
  // A season some days over changes only by a correction, and is read once an hour. Its last games may have been waiting for
  // their result or their rating until then.
  const over = to + 3 * 86400000 < ctx.now;
  return jsonText(await shared(`/season/standings?game=${ctx.game}&${cacheKey}&pool=${pool}`, over ? 3600 : 60, async (alone) => {
  await alone();
  // One SQL snapshot includes the policy, complete settlements and match counts.
  // The match history (history_games) supplies the actual start time and excludes test games.
  // A settlement has its four events and four results, the database refuses any other.
  const row = await ctx.db.prepare(`WITH eligible AS MATERIALIZED (
    SELECT m.id,h.at,EXISTS(SELECT 1 FROM mmr_settlements WHERE match_id=m.id
      AND model=(SELECT model FROM mmr_policy WHERE id=1)) AS settled
    FROM matches m CROSS JOIN history_games h ON h.match_id=m.id
    WHERE m.status='validated' AND m.ranked=1 AND m.mmr_pool=?3 AND ${within}
      AND m.map_name IN ${rankedMapsSql} AND ${listed("h.map_name")} AND NOT ${unratedCustom("m")}
  ), counted AS (SELECT COUNT(*) AS eligible,COALESCE(SUM(settled),0) AS settled FROM eligible
  ), sums AS (
    SELECT e.player_id,SUM(COALESCE(e.delta_milli/1000.0,e.mmr_after-e.mmr_before)) AS delta,
      COUNT(*) AS games,SUM(r.result='WIN') AS wins,SUM(r.result='LOSS') AS losses,MAX(g.at) AS at
    FROM eligible g CROSS JOIN mmr_events e ON e.match_id=g.id
      CROSS JOIN reports r ON r.match_id=e.match_id AND r.player_id=e.player_id
    WHERE g.settled GROUP BY e.player_id
  ), totals AS (
    SELECT p.battletag AS tag,c.country_code,ROUND((SELECT initial FROM mmr_policy WHERE id=1)+s.delta,1) AS pts,
      s.games,s.wins,s.losses,ROUND((s.at-2440587.5)*86400000) AS last
    FROM sums s CROSS JOIN players p ON p.id=s.player_id LEFT JOIN player_countries c ON c.player_id=p.id
  ) SELECT initial,model,settled AS matches,eligible-settled AS pendingMatches,
    (SELECT json_group_array(json_object('tag',tag,'pts',pts,'games',games,'wins',wins,
      'losses',losses,'last',last,'country_code',country_code)) FROM totals) AS players
    FROM mmr_policy CROSS JOIN counted WHERE id=1`).bind(new Date(from).toISOString(), new Date(to).toISOString(), pool).first();
  if (!row) throw new ApiError(503, 'mmr_policy_unavailable');
  const players = JSON.parse(row.players).sort((a, b) =>
    Number(b.games >= SEASON_POLICY.minGames) - Number(a.games >= SEASON_POLICY.minGames) ||
    b.pts - a.pts || b.wins - a.wins || a.tag.localeCompare(b.tag));
  let rank = 0;
  for (const p of players) p.rank = p.games >= SEASON_POLICY.minGames ? ++rank : null;
  return JSON.stringify({ ...(season ? { season: season.season, name: season.name } : { year, quarter }), from, to, pool, game: ctx.game, matches: row.matches,
    pendingMatches: row.pendingMatches, computedAt: ctx.now, players,
    policy: { ...SEASON_POLICY, start: row.initial, model: row.model } });
  }, ctx.execution));
}

function prizePlaces(places) {
  if (!Array.isArray(places) || places.length > 3) throw new ApiError(400, 'bad_prizes');
  const result = places.map(p => {
    if (!p || typeof p !== 'object' || Array.isArray(p)) throw new ApiError(400, 'bad_prizes');
    if (p.skin) throw new ApiError(400, 'shop_disabled');
    return { text: textField(p.text ?? '', 80, 'bad_prizes', 0), skin: '',
      note: textField(p.note ?? '', 160, 'bad_prizes', 0) };
  });
  while (result.length < 3) result.push({ text: '', skin: '', note: '' });
  return result;
}

export async function seasonRoute(context) {
  const { request, url } = context;
  if (!['/season/standings', '/season/prizes', '/admin/season-prizes'].includes(url.pathname)) return null;
  const ctx = { ...context, game: gameFrom(url) };
  await refreshIdentity(ctx);
  const admin = url.pathname === '/admin/season-prizes';
  if (admin) requireStaff(ctx);
  if (request.method === 'GET') {
    if (url.pathname === '/season/standings') return seasonStandings(ctx);
    const row = await readEventSettings(ctx, 'web_season_prizes', {});
    return json({ prizes: row.data, revision: row.revision });
  }
  assertMutation(request);
  if (!admin) throw new ApiError(405, 'method_not_allowed');
  requirePosting(ctx);
  const body = await readJson(request);
  const revision = expectedRevision(body);
  const key = body.key;
  // A season's own prizes are kept under S<number>; the calendar quarters' keys stay readable.
  if (typeof key !== 'string' || (key !== 'default' && !/^(20[2-9]\d|2100)-Q[1-4]$/.test(key) &&
      !(/^S(0|[1-9]\d{0,2})$/.test(key) && Number(key.slice(1)) < SEASONS.length)))
    throw new ApiError(400, 'bad_season');
  if (body.reset !== undefined && typeof body.reset !== 'boolean') throw new ApiError(400, 'bad_reset');
  await rateLimit(ctx, 'season-prizes');
  const current = await readEventSettings(ctx, 'web_season_prizes', {});
  expectedRevision(body, current.revision);
  if (body.reset) delete current.data[key];
  else current.data[key] = prizePlaces(body.places);
  const next = await saveEventSettings(ctx, 'web_season_prizes', current.data, revision, 'season.prizes');
  return json({ ok: true, prizes: current.data, revision: next });
}
