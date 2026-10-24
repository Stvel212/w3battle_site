import { ApiError, json, readJson } from './http.js';

export { ApiError, json, readJson };
export const DEFAULT_GAME = 'survival-chaos';
export const WEB_GAMES = Object.freeze([{ id: DEFAULT_GAME, name: 'Survival Chaos',
  engine: 'Warcraft III', ranked: true, races: true, players: 4 }]);
const ranks = new Map([['moderator', 1], ['admin', 2], ['owner', 3]]);

export function gameFrom(url, { global = false } = {}) {
  const game = url.searchParams.get('game') || DEFAULT_GAME;
  if (!WEB_GAMES.some(g => g.id === game) && !(global && game === 'global'))
    throw new ApiError(404, 'game_not_found');
  return game;
}

export function requireUser(ctx) {
  if (!ctx.user) throw new ApiError(401, 'not_signed_in');
  return ctx.user;
}

export function requireStaff(ctx, role = 'moderator') {
  const user = requireUser(ctx);
  if (!ranks.has(role) || (ranks.get(user.role) || 0) < ranks.get(role)) throw new ApiError(403, 'forbidden');
  return user;
}

export function requirePosting(ctx) {
  const user = requireUser(ctx);
  if (user.mute_until > ctx.now) throw new ApiError(403, 'muted');
  return user;
}

export function assertMutation(request) {
  if (request.method !== 'POST') throw new ApiError(405, 'method_not_allowed');
  const origin = request.headers.get('Origin');
  if (origin !== new URL(request.url).origin) throw new ApiError(403, 'bad_origin');
  if (request.headers.get('Sec-Fetch-Site') === 'cross-site')
    throw new ApiError(403, 'bad_origin');
}

export async function execute(db, sql, ...values) {
  const [result] = await db.batch([db.prepare(sql).bind(...values)]);
  return result;
}

export async function audit(ctx, action, target = '', details = '') {
  await execute(ctx.db, `INSERT INTO web_audit(actor_id,game_id,action,target,details,created_at)
    VALUES(?,?,?,?,?,?)`, ctx.user?.id || null, ctx.game, action, String(target).slice(0,160),
    String(details).slice(0,500), ctx.now);
}

export async function rateLimit(ctx, action, limit = 20, windowMs = 60000) {
  const user = requireUser(ctx), key = `${action}:${ctx.game}:${user.id}`;
  const bucket = Math.floor(ctx.now / windowMs);
  const row = await ctx.db.prepare(`INSERT INTO web_limits(key,bucket,count) VALUES(?,?,1)
    ON CONFLICT(key) DO UPDATE SET count=CASE WHEN bucket=excluded.bucket THEN count+1 ELSE 1 END,
      bucket=excluded.bucket RETURNING count`).bind(key,bucket).first();
  if (row.count > limit) throw new ApiError(429,'rate_limited');
}

export function textField(value, max, code = 'invalid_text', min = 1) {
  if (typeof value !== 'string' || value.trim().length < min || value.trim().length > max || /\x00/.test(value))
    throw new ApiError(400,code);
  return value.trim();
}

export function integer(value, min, max, code = 'invalid_id') {
  if (!Number.isSafeInteger(value) || value < min || value > max) throw new ApiError(400,code);
  return value;
}
