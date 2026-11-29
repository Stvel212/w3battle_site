import { ApiError } from './http.js';

const ranks = new Map([['moderator', 1], ['admin', 2], ['owner', 3]]);
export const roleRank = role => ranks.get(role) || 0;
// Admins act with the owner's authority; only the owner's own account stays out of their reach.
export const authorityRank = role => role === 'admin' ? ranks.get('owner') : roleRank(role);

export function ownerIds(env) {
  return [...new Set([env.WEB_OWNER_BNET_IDS, env.WEB_ADDITIONAL_OWNER_BNET_IDS].filter(Boolean).join(',').split(/[\s,;]+/)
    .filter(id => /^[1-9]\d{0,19}$/.test(id)))];
}

export function webIdentity(row, env) {
  if (!row) return null;
  const role = ownerIds(env).includes(row.id) ? 'owner'
    : ['admin', 'moderator'].includes(row.role) ? row.role : null;
  return { ...row, bt: row.battletag, role };
}

// A punishment is changed (taken back, an appeal on it granted, a mute or a game ban lifted or set
// again) only by one of the same rank as the one who gave it, or higher: a moderator's by a moderator,
// an admin, the owner; an admin's by an admin or the owner; the owner's by the owner. The
// auto-moderation's, and one whose giver is no longer of the staff, by any member of the staff.
export const giverRank = (env, giver) => !giver?.id ? 0 : ownerIds(env).includes(giver.id) ? 3 : roleRank(giver.role);
export const RANK_ROLES = ['', 'moderator', 'admin', 'owner'];
export async function requireOutrank(ctx, giverId) {
  if (!giverId) return;
  const giver = await ctx.db.prepare('SELECT id,role FROM web_users WHERE id=?').bind(giverId).first();
  if (giverRank(ctx.env, giver || { id: giverId }) > roleRank(ctx.user.role)) throw new ApiError(403, 'higher_rank');
}

// The one platform a member of the staff moderates, or null for both; the owner moderates both.
export const MOD_PLATFORMS = Object.freeze(['w3c', 'bnet']);
export const modPlatform = user => user && user.role !== 'owner' && MOD_PLATFORMS.includes(user.mod_platform) ? user.mod_platform : null;
export function requirePlatform(user, platform) {
  const only = modPlatform(user);
  if (only && only !== platform) throw new ApiError(403, 'other_platform');
}

// Balance proposals: 'developer' (the map's developer, admins, the owner) or 'helper'.
export function balanceAccess(user) {
  if (!user) return null;
  if (['admin', 'owner'].includes(user.role) || user.balance_role === 'developer') return 'developer';
  return user.balance_role === 'helper' ? 'helper' : null;
}

// Re-read authority for direct feature calls and sessions issued before a role change.
export async function refreshIdentity(ctx) {
  ctx.user = ctx.user ? webIdentity(await ctx.db.prepare('SELECT * FROM web_users WHERE id=?')
    .bind(ctx.user.id).first(), ctx.env) : null;
  return ctx.user;
}

export function verifiedProfile(info) {
  const accountId = value => typeof value === 'string' && /^[1-9]\d{0,19}$/.test(value)
    ? value : Number.isSafeInteger(value) && value > 0 ? String(value) : null;
  const id = accountId(info?.id ?? info?.sub);
  if (!id || (info?.sub !== undefined && accountId(info.sub) !== id) ||
      typeof info?.battletag !== 'string' || info.battletag.length > 64 ||
      !/^[^\s\x00-\x1f\x7f#]{1,32}#\d{3,12}$/u.test(info.battletag))
    throw new ApiError(502, 'invalid_bnet_profile');
  return { id, battletag: info.battletag };
}
