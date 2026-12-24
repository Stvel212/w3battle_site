import { isBattleTag } from './http.js';
import { ApiError, gameFrom, json, WEB_GAMES } from './web-common.js';
import { treeSummary } from './web-community.js';

export async function publicWebRoute(request, env, db, url, execution) {
  if (!['/community/config', '/community/players', '/community/tree-summary', '/replays/'].includes(url.pathname)) return null;
  if (!['GET', 'HEAD'].includes(request.method)) throw new ApiError(405, 'method_not_allowed');
  gameFrom(url);
  if (url.pathname === '/community/config') return json({
    games: WEB_GAMES, shop: true,
    authentication: Boolean(env.BNET_CLIENT_ID && env.BNET_CLIENT_SECRET && env.BNET_REDIRECT_URI),
  });
  if (url.pathname === '/community/tree-summary') return json(await treeSummary(db, execution));
  // No replay storage is configured. Never advertise invented download URLs.
  if (url.pathname === '/replays/') return json([]);
  const tags = url.searchParams.getAll('tag');
  if (!tags.length || tags.length > 50 || tags.some(tag => !isBattleTag(tag)))
    throw new ApiError(400, 'invalid_battletags');
  const unique = [...new Set(tags.map(tag => tag.toLowerCase()))];
  const { results } = await db.prepare(`SELECT p.battletag,c.country_code
    FROM players p LEFT JOIN player_countries c ON c.player_id=p.id
    WHERE p.battletag COLLATE NOCASE IN (${unique.map(() => '?').join(',')})
    ORDER BY p.battletag COLLATE NOCASE`).bind(...unique).all();
  return json({ players: results }, 200, { 'Cache-Control': 'public, max-age=60' });
}
