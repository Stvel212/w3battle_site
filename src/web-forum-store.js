import { ApiError, gameFrom, requirePosting } from './web-common.js';

export const EDIT_MINUTES = 1440;
export const EDIT_MS = EDIT_MINUTES * 60000;
export const isStaff = user => ['moderator', 'admin', 'owner'].includes(user?.role);
export const isOwner = (env, id) => String(env.WEB_OWNER_BNET_IDS || '')
  .split(/[\s,;]+/).filter(value => /^[1-9]\d{0,19}$/.test(value)).includes(String(id));
export const userRole = (env, user) => isOwner(env, user.id) ? 'owner'
  : ['moderator', 'admin'].includes(user.role) ? user.role : null;

export async function forumContext(ctx) {
  const game = gameFrom(ctx.url, { global: true });
  const row = ctx.user && await ctx.db.prepare('SELECT * FROM web_users WHERE id=?')
    .bind(String(ctx.user.id)).first();
  return { ...ctx, game, user: row ? { ...row, bt: row.battletag, role: userRole(ctx.env, row) } : null };
}

export const staffSql = (ctx, alias = 'u', admin = false) =>
  `(${isOwner(ctx.env, ctx.user?.id) ? '1' : '0'}=1 OR ${alias}.role IN (${admin ? "'admin'" : "'moderator','admin'"}))`;

// Repeat authority checks in the writing statement: a session snapshot can become stale.
export function authority(ctx, extra = '1=1', values = []) {
  return {
    sql: `EXISTS (SELECT 1 FROM web_users u WHERE u.id=? AND u.mute_until<=? AND (${extra}))`,
    values: [ctx.user.id, ctx.now, ...values],
  };
}

export const query = (ctx, sql, ...values) => ctx.db.prepare(sql).bind(...values);
export async function rows(ctx, sql, ...values) {
  return (await query(ctx, sql, ...values).all()).results;
}
export function recordId(value) {
  if ((typeof value !== 'number' && typeof value !== 'string') || !/^[1-9]\d*$/.test(String(value))
    || !Number.isSafeInteger(Number(value))) throw new ApiError(404, 'not_found');
  return Number(value);
}
export function pageInfo(total, requested, per) {
  const pages = Math.max(1, Math.ceil(total / per));
  const n = Number(requested);
  const page = Math.min(pages, Number.isFinite(n) ? Math.max(1, Math.floor(n) || 1) : 1);
  return { total, page, pages, per };
}
export function content(value, title = false) {
  const code = title ? 'short_title' : 'empty';
  if (typeof value !== 'string' || value.trim().length < (title ? 3 : 2)) throw new ApiError(400, code);
  if (value.length > (title ? 100 : 8000)) throw new ApiError(400, title ? 'long_title' : 'too_long');
  if (/\x00/.test(value)) throw new ApiError(400, 'invalid_text');
  return value;
}
export async function topicRecord(ctx, id) {
  const row = await query(ctx, `SELECT t.*, (SELECT MIN(id) FROM web_forum_posts p
    WHERE p.game_id=t.game_id AND p.topic_id=t.id) AS first
    FROM web_forum_topics t WHERE t.game_id=? AND t.id=?`, ctx.game, recordId(id)).first();
  if (!row) throw new ApiError(404, 'not_found');
  return row;
}
export async function postRecord(ctx, id) {
  const row = await query(ctx, 'SELECT * FROM web_forum_posts WHERE game_id=? AND id=?',
    ctx.game, recordId(id)).first();
  if (!row) throw new ApiError(404, 'not_found');
  return row;
}
export function auditStatement(ctx, action, target, details, condition = 'changes()=1', values = []) {
  return query(ctx, `INSERT INTO web_audit(actor_id,game_id,action,target,details,created_at)
    SELECT ?,?,?,COALESCE((SELECT battletag FROM web_users WHERE id=?),''),?,? WHERE ${condition}`, ctx.user.id, ctx.game, action,
  String(target), String(details).slice(0, 500), ctx.now, ...values);
}
export async function mutationMiss(ctx, { topic, post, section, kind, edit = false, remove = false, staff = false } = {}) {
  ctx = await forumContext(ctx);
  requirePosting(ctx);
  if (staff && !isStaff(ctx.user)) throw new ApiError(403, 'forbidden');
  const tp = topic ? await topicRecord(ctx, topic) : null;
  const p = post ? await postRecord(ctx, post) : null;
  if (edit && !isStaff(ctx.user) && (p.user_id !== ctx.user.id || ctx.now - p.created_at >= EDIT_MS
    || (remove && tp.first === p.id))) throw new ApiError(403, 'forbidden');
  if (kind === 'reply' && tp.locked && !isStaff(ctx.user)) throw new ApiError(403, 'locked');
  if (section) {
    const s = await query(ctx, 'SELECT read_only FROM web_forum_sections WHERE game_id=? AND id=?', ctx.game, section).first();
    if (!s) throw new ApiError(400, 'bad_section');
    if (s.read_only && !isStaff(ctx.user)) throw new ApiError(403, 'read_only');
  }
  if (kind && !isStaff(ctx.user)) {
    const cd = await query(ctx, 'SELECT last_at FROM web_forum_cooldowns WHERE game_id=? AND user_id=? AND kind=?',
      ctx.game, ctx.user.id, kind).first();
    if (cd && cd.last_at > ctx.now - (kind === 'topic' ? 60000 : 10000)) throw new ApiError(429, 'too_fast');
  }
  throw new ApiError(409, 'conflict');
}
