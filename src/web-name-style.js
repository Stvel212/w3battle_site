import { ApiError, json, requirePosting, requireStaff } from './web-common.js';
import { ownerIds } from './web-auth-identity.js';
import { authority, moderatedWrite, targetUser } from './web-admin-mutations.js';

export const NAME_EFFECTS = Object.freeze(['glow', 'neon', 'rainbow', 'fire', 'ice', 'gold', 'pulse', 'shadow']);
export const NAME_TAGS = Object.freeze(['streamer', 'caster', 'champion', 'vip', 'veteran', 'mapmaker', 'tester', 'helper']);
const COLOR = /^#[0-9a-f]{6}$/;

function cleanLabel(value) {
  if (value == null) return null;
  if (typeof value !== 'string') throw new ApiError(400, 'bad_label');
  const label = value.trim();
  if (!label) return null;
  if ([...label].length > 16 || /[\x00-\x1f\x7f<>]/.test(label)) throw new ApiError(400, 'bad_label');
  return label;
}

// Any staff member decorates any registered account: name colour, effect and tags.
export async function changeNameStyle(ctx, body) {
  requireStaff(ctx);
  requirePosting(ctx);
  const target = await targetUser(ctx, body?.battletag);
  const color = body.color == null || body.color === '' ? null : String(body.color).toLowerCase();
  const effect = body.effect == null || body.effect === '' ? null : body.effect;
  if (color !== null && !COLOR.test(color)) throw new ApiError(400, 'bad_color');
  if (effect !== null && !NAME_EFFECTS.includes(effect)) throw new ApiError(400, 'bad_effect');
  const list = body.tags ?? [];
  if (!Array.isArray(list) || list.length > NAME_TAGS.length || list.some(t => !NAME_TAGS.includes(t)))
    throw new ApiError(400, 'bad_tags');
  const tags = NAME_TAGS.filter(t => list.includes(t)), label = cleanLabel(body.label);
  const stored = tags.length || label ? JSON.stringify({ tags, ...(label ? { label } : {}) }) : null;
  const guard = authority(ctx);
  await moderatedWrite(ctx, ctx.db.prepare(`UPDATE web_users SET name_color=?,name_effect=?,name_tags=?,name_style_by=?,name_style_at=?
    WHERE id=? AND ${guard.sql}`)
    .bind(color, effect, stored, ctx.user.id, ctx.now, target.id, ...guard.values),
  color || effect || stored ? 'name.style' : 'name.clear', target.bt,
  [color, effect, ...tags, label && `"${label}"`].filter(Boolean).join(' '));
  return json({ ok: true, battletag: target.bt, color, effect, tags, label });
}

// Admins and the owner make an account a lobby admin of the hosting bots.
export async function changeLobbyAdmin(ctx, body) {
  requireStaff(ctx, 'admin');
  requirePosting(ctx);
  const target = await targetUser(ctx, body?.battletag);
  if (typeof body.enabled !== 'boolean') throw new ApiError(400, 'bad_enabled');
  const guard = authority(ctx, 3);
  await moderatedWrite(ctx, ctx.db.prepare(`UPDATE web_users SET lobby_admin=? WHERE id=? AND ${guard.sql}`)
    .bind(body.enabled ? 1 : 0, target.id, ...guard.values),
  body.enabled ? 'lobby_admin.grant' : 'lobby_admin.revoke', target.bt);
  return json({ ok: true, battletag: target.bt, lobby_admin: body.enabled });
}

export async function isLobbyAdmin(ctx, battletag) {
  const row = await ctx.db.prepare('SELECT lobby_admin FROM web_users WHERE battletag=?').bind(battletag).first();
  return !!row?.lobby_admin;
}

// Public list the bots read: granted lobby admins, site admins and the owner.
export async function lobbyAdmins(db, env) {
  const { results } = await db.prepare(`SELECT battletag FROM web_users
    WHERE battletag IS NOT NULL AND (lobby_admin=1 OR role='admin' OR id IN (SELECT value FROM json_each(?)))
    ORDER BY battletag`).bind(JSON.stringify(ownerIds(env))).all();
  return { battletags: results.map(r => r.battletag) };
}

export async function nameStyles(ctx, battletags) {
  const tags = [...new Set(battletags.filter(t => typeof t === 'string'))].slice(0, 400);
  if (!tags.length) return {};
  const { results } = await ctx.db.prepare(`SELECT battletag,name_color,name_effect,name_tags FROM web_users
    WHERE (name_color IS NOT NULL OR name_effect IS NOT NULL OR name_tags IS NOT NULL)
    AND battletag IN (SELECT value FROM json_each(?))`).bind(JSON.stringify(tags)).all();
  return Object.fromEntries(results.map(r => {
    let extra = {};
    try { extra = r.name_tags ? JSON.parse(r.name_tags) : {}; } catch {}
    return [r.battletag, { ...(r.name_color ? { c: r.name_color } : {}), ...(r.name_effect ? { fx: r.name_effect } : {}),
      ...(extra.tags?.length ? { tags: extra.tags } : {}), ...(extra.label ? { label: extra.label } : {}) }];
  }));
}

export async function chatRoles(ctx, battletags) {
  const tags = [...new Set(battletags.filter(t => typeof t === 'string'))].slice(0, 400);
  if (!tags.length) return {};
  const owners = ownerIds(ctx.env);
  const { results } = await ctx.db.prepare(`SELECT id,battletag,role FROM web_users
    WHERE battletag IN (SELECT value FROM json_each(?))
    AND (role IN ('admin','moderator') OR id IN (SELECT value FROM json_each(?)))`)
    .bind(JSON.stringify(tags), JSON.stringify(owners)).all();
  return Object.fromEntries(results.map(r => [r.battletag, owners.includes(r.id) ? 'owner' : r.role]));
}
