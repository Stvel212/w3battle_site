import { ApiError, assertMutation, gameFrom, integer, json, readJson, requirePosting, textField } from './web-common.js';
import { refreshIdentity, roleRank } from './web-auth-identity.js';
import { changeMute, deleteChat } from './web-admin-mutations.js';
import { countryColumns } from './player-country.js';
import { onlineUsers, presence } from './web-chat-presence.js';
export { onlineUsers } from './web-chat-presence.js';

export async function chatMessages(ctx, { admin = false } = {}) {
  const raw = ctx.url.searchParams.get('after') ?? '0';
  if (!/^\d{1,16}$/.test(raw)) throw new ApiError(400, 'invalid_after');
  const after = integer(Number(raw), 0, Number.MAX_SAFE_INTEGER, 'invalid_after');
  const { results } = await ctx.db.prepare(`SELECT c.id,u.battletag AS bt,c.created_at AS at,c.text
    FROM web_chat c JOIN web_users u ON u.id=c.user_id
    WHERE c.game_id=? AND c.deleted_at IS NULL AND c.id>?
    ORDER BY c.id ${after && !admin ? 'ASC' : 'DESC'} LIMIT ?`)
    .bind(ctx.game, admin ? 0 : after, admin ? 300 : after ? 150 : 60).all();
  return admin || after ? results : results.reverse();
}

async function sendChat(ctx) {
  const user = requirePosting(ctx), body = await readJson(ctx.request);
  const text = textField(body.text, 300, 'invalid_text');
  if (/[\x00-\x08\x0b-\x1f\x7f]/.test(text)) throw new ApiError(400, 'invalid_text');
  // The mute and cooldown checks are part of the insertion, not a check-then-write race.
  const message = await ctx.db.prepare(`INSERT INTO web_chat(game_id,user_id,text,created_at)
    SELECT ?,id,?,? FROM web_users WHERE id=? AND mute_until<=?
      AND NOT EXISTS(SELECT 1 FROM web_chat WHERE user_id=? AND created_at>?)
    RETURNING id,text,created_at AS at`)
    .bind(ctx.game, text, ctx.now, user.id, ctx.now, user.id, ctx.now - 3000).first();
  if (!message) {
    await refreshIdentity(ctx);
    requirePosting(ctx);
    throw new ApiError(429, 'too_fast');
  }
  await ctx.db.batch([ctx.db.prepare('UPDATE web_users SET seen_at=MAX(seen_at,?) WHERE id=?').bind(ctx.now, user.id)]);
  return json({ message: { ...message, bt: user.bt } });
}

export async function chatRoute(ctx) {
  const path = ctx.url.pathname;
  if (!['/chat/messages', '/chat/users', '/chat/send', '/chat/delete', '/chat/mute', '/chat/presence'].includes(path)) return null;
  ctx.game = gameFrom(ctx.url, { global: true });
  if (ctx.request.method !== 'GET') assertMutation(ctx.request);
  await refreshIdentity(ctx);
  if (path === '/chat/users' && ctx.request.method === 'GET') {
    const { results } = await ctx.db.prepare(`SELECT u.battletag AS bt,u.created_at AS since,${countryColumns('p.id')}
      FROM web_users u LEFT JOIN players p ON p.battletag=u.battletag ORDER BY u.created_at,u.id`).all();
    return json({ users: results });
  }
  if (path === '/chat/messages' && ctx.request.method === 'GET') return json({
    messages: await chatMessages(ctx), maxLen: 300, online: await onlineUsers(ctx),
    me: ctx.user ? { battletag: ctx.user.bt, admin: roleRank(ctx.user.role) > 0, role: ctx.user.role } : null,
  });
  assertMutation(ctx.request);
  if (path === '/chat/send') return sendChat(ctx);
  if (path === '/chat/presence') return presence(ctx);
  if (path === '/chat/delete') return deleteChat(ctx, await readJson(ctx.request));
  if (path === '/chat/mute') return changeMute(ctx, await readJson(ctx.request));
  throw new ApiError(405, 'method_not_allowed');
}
