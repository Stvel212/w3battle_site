import { ApiError, integer, json, requirePosting, requireStaff, textField } from './web-common.js';
import { authorityRank, ownerIds, requireOutrank, roleRank, webIdentity } from './web-auth-identity.js';

export const PERMANENT_MUTE = 8640000000000000;

// This predicate is evaluated inside the write, after any concurrent revocation.
export function authority(ctx, minimum = 1) {
  return { sql: `EXISTS(SELECT 1 FROM web_users actor WHERE actor.id=? AND
    (?=1 OR CASE actor.role WHEN 'admin' THEN 3 WHEN 'moderator' THEN 1 ELSE 0 END>=?)
    AND actor.mute_until<=?)`,
  values: [ctx.user.id, ownerIds(ctx.env).includes(ctx.user.id) ? 1 : 0, minimum, ctx.now] };
}

export async function moderatedWrite(ctx, statement, action, target, details = '', { allowEmpty = false } = {}) {
  const [result] = await ctx.db.batch([statement,
    ctx.db.prepare(`INSERT INTO web_audit(actor_id,game_id,action,target,details,created_at)
      SELECT ?,?,?,?,?,? WHERE changes()>0`)
      .bind(ctx.user.id, ctx.game, action, String(target).slice(0, 160), String(details).slice(0, 500), ctx.now),
  ]);
  if (!result.meta.changes && !allowEmpty) throw new ApiError(409, 'moderation_conflict');
  return result.meta.changes;
}

export async function targetUser(ctx, battletag) {
  const tag = textField(battletag, 64, 'bad_battletag');
  const user = webIdentity(await ctx.db.prepare('SELECT * FROM web_users WHERE battletag=?').bind(tag).first(), ctx.env);
  if (!user) throw new ApiError(404, 'user_not_found');
  return user;
}

function lowerTarget(ctx, target) {
  if (target.role === 'owner') throw new ApiError(403, 'owner_fixed');
  if (target.id === ctx.user.id) throw new ApiError(403, 'self');
  if (roleRank(target.role) >= authorityRank(ctx.user.role)) throw new ApiError(403, 'forbidden');
}

export async function changeRole(ctx, body) {
  requireStaff(ctx, 'admin');
  requirePosting(ctx);
  if (![null, 'admin', 'moderator'].includes(body.role)) throw new ApiError(400, 'bad_role');
  const target = await targetUser(ctx, body.battletag);
  lowerTarget(ctx, target);
  const guard = authority(ctx, 2);
  // Without a role there is no platform to moderate either.
  await moderatedWrite(ctx, ctx.db.prepare(`UPDATE web_users SET role=?,mod_platform=CASE WHEN ? IS NULL THEN NULL ELSE mod_platform END WHERE id=? AND role IS ? AND ${guard.sql}`)
    .bind(body.role, body.role, target.id, target.role, ...guard.values), body.role ? `role.${body.role}` : 'role.remove', target.bt);
}

// The platform a moderator or an admin moderates: W3Champions, Battle.net, or both (null).
// Set by those who may change their role.
export async function changeModPlatform(ctx, body) {
  requireStaff(ctx, 'admin');
  requirePosting(ctx);
  if (![null, 'w3c', 'bnet'].includes(body?.platform)) throw new ApiError(400, 'bad_platform');
  const target = await targetUser(ctx, body.battletag);
  lowerTarget(ctx, target);
  if (!target.role) throw new ApiError(400, 'not_staff');
  const guard = authority(ctx, 2);
  await moderatedWrite(ctx, ctx.db.prepare(`UPDATE web_users SET mod_platform=? WHERE id=? AND role IS ? AND ${guard.sql}`)
    .bind(body.platform, target.id, target.role, ...guard.values), `modplat.${body.platform || 'all'}`, target.bt, { allowEmpty: true });
}

export async function changeMute(ctx, body) {
  requireStaff(ctx);
  requirePosting(ctx);
  const target = await targetUser(ctx, body.battletag);
  lowerTarget(ctx, target);
  const minutes = integer(body.minutes, -1, 43200, 'bad_minutes');
  const reason = textField(body.reason ?? '', 200, 'bad_reason', 0);
  const minimum = Math.max(roleRank(target.role) + 1,
    minutes === -1 || target.mute_until === PERMANENT_MUTE ? 2 : 1);
  if (authorityRank(ctx.user.role) < minimum) throw new ApiError(403, 'forbidden');
  // A mute that runs is changed only by one of its giver's rank or higher.
  if (target.mute_until > ctx.now) await requireOutrank(ctx, target.muted_by);
  const until = minutes === -1 ? PERMANENT_MUTE : minutes === 0 ? 0 : ctx.now + minutes * 60000;
  const guard = authority(ctx, minimum);
  await moderatedWrite(ctx, ctx.db.prepare(`UPDATE web_users SET mute_until=?,mute_reason=?,muted_by=?,muted_at=?
    WHERE id=? AND role IS ? AND mute_until=? AND ${guard.sql}`)
    .bind(until, until ? reason : '', ctx.user.id, ctx.now, target.id, target.role, target.mute_until, ...guard.values),
  minutes === 0 ? 'unmute' : minutes === -1 ? 'ban' : 'mute', target.bt, `${minutes} minutes${reason ? ': ' + reason : ''}`);
  return json({ ok: true, until });
}

export async function deleteChat(ctx, body) {
  requireStaff(ctx);
  requirePosting(ctx);
  const id = integer(body.id, 1, Number.MAX_SAFE_INTEGER);
  const message = await ctx.db.prepare(`SELECT c.*,u.battletag FROM web_chat c JOIN web_users u ON u.id=c.user_id
    WHERE c.id=? AND c.game_id=? AND c.deleted_at IS NULL`).bind(id, ctx.game).first();
  if (!message) throw new ApiError(404, 'message_not_found');
  const guard = authority(ctx);
  await moderatedWrite(ctx, ctx.db.prepare(`UPDATE web_chat SET deleted_at=?
    WHERE id=? AND game_id=? AND deleted_at IS NULL AND ${guard.sql}`)
    .bind(ctx.now, id, ctx.game, ...guard.values), 'chat.delete', message.battletag, String(id));
  return json({ ok: true });
}

export async function clearChat(ctx, body) {
  requireStaff(ctx, 'admin');
  requirePosting(ctx);
  const target = await targetUser(ctx, body.battletag);
  lowerTarget(ctx, target);
  const guard = authority(ctx, 2);
  const deleted = await moderatedWrite(ctx, ctx.db.prepare(`UPDATE web_chat SET deleted_at=?
    WHERE user_id=? AND game_id=? AND deleted_at IS NULL AND ${guard.sql}
    AND EXISTS(SELECT 1 FROM web_users target WHERE target.id=? AND target.role IS ?)`)
    .bind(ctx.now, target.id, ctx.game, ...guard.values, target.id, target.role),
  'chat.clear', target.bt, '', { allowEmpty: true });
  return json({ ok: true, deleted });
}
