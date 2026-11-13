import {replyQuote} from './web-chat-reply.js';
import {chatFile,extraAttachment,publishFile} from './web-chat-files.js';
import {privateChat} from './web-chat-private.js';
import { ApiError, assertMutation, gameFrom, integer, json, readJson, requirePosting, requireStaff, textField } from './web-common.js';
import { authorityRank, refreshIdentity, roleRank } from './web-auth-identity.js';
import { changeMute, deleteChat } from './web-admin-mutations.js';
import { countryColumns } from './player-country.js';
import { onlineUsers, presence } from './web-chat-presence.js';
import { attachment, forgetMedia, mediaFeatures, searchGifs, serveImage, uploadImage } from './web-chat-media.js';
import { changeLobbyAdmin, changeNameStyle, chatRoles, isLobbyAdmin, nameStyles } from './web-name-style.js';
import { newsRoute } from './web-news.js';
export { onlineUsers } from './web-chat-presence.js';

const withMedia = ({ media, ...row }) => {
  if (!media) return row;
  try { return { ...row, media: JSON.parse(media) }; } catch { return row; }
};

export async function chatMessages(ctx, { admin = false } = {}) {
  const raw = ctx.url.searchParams.get('after') ?? '0';
  if (!/^\d{1,16}$/.test(raw)) throw new ApiError(400, 'invalid_after');
  const after = integer(Number(raw), 0, Number.MAX_SAFE_INTEGER, 'invalid_after');
  const { results } = await ctx.db.prepare(`SELECT c.id,u.battletag AS bt,c.created_at AS at,c.text,c.media
    FROM web_chat c JOIN web_users u ON u.id=c.user_id
    WHERE c.game_id=? AND c.deleted_at IS NULL AND c.id>?
    ORDER BY c.id ${after && !admin ? 'ASC' : 'DESC'} LIMIT ?`)
    .bind(ctx.game, admin ? 0 : after, admin ? 300 : after ? 150 : 60).all();
  const rows = results.map(withMedia);
  return admin || after ? rows : rows.reverse();
}

async function sendChat(ctx) {
  const user = requirePosting(ctx), body = await readJson(ctx.request);
  const hasMedia = body.media !== undefined && body.media !== null;
  const text = textField(body.text ?? (hasMedia ? '' : undefined), 300, 'invalid_text', hasMedia ? 0 : 1);
  if (/[\x00-\x08\x0b-\x1f\x7f]/.test(text)) throw new ApiError(400, 'invalid_text');
  let media = await extraAttachment(ctx,body.media) || await attachment(ctx, body.media, user);
  const reply=await replyQuote(ctx,body.replyTo);
  if(reply)media={...(media||{t:'reply'}),reply};
  // The mute and cooldown checks are part of the insertion, not a check-then-write race.
  const message = await ctx.db.prepare(`INSERT INTO web_chat(game_id,user_id,text,created_at,media)
    SELECT ?,id,?,?,? FROM web_users WHERE id=? AND mute_until<=?
      AND NOT EXISTS(SELECT 1 FROM web_chat WHERE user_id=? AND created_at>?)
      AND (? IS NULL OR EXISTS(SELECT 1 FROM web_chat_media WHERE key=? AND user_id=? AND message_id IS NULL))
    RETURNING id,text,created_at AS at,media`)
    .bind(ctx.game, text, ctx.now, media ? JSON.stringify(media) : null, user.id, ctx.now, user.id, ctx.now - 3000,
      (media?.t==='img'?media.k:null), (media?.t==='img'?media.k:null), user.id).first();
  if (!message) {
    await refreshIdentity(ctx);
    requirePosting(ctx);
    throw new ApiError(429, 'too_fast');
  }
  await ctx.db.batch([ctx.db.prepare('UPDATE web_users SET seen_at=MAX(seen_at,?) WHERE id=?').bind(ctx.now, user.id),
    ...(media?.t==='img' ? [ctx.db.prepare('UPDATE web_chat_media SET message_id=? WHERE key=? AND message_id IS NULL').bind(message.id, media.k)] : [])]);
  await publishFile(ctx,media);
  return json({ message: withMedia({ ...message, bt: user.bt }) });
}

export async function chatRoute(ctx) {
  const path = ctx.url.pathname;
  if(path.startsWith('/chat/files/'))return chatFile(ctx);
  if(path === '/chat/private')return privateChat(ctx);
  const mediaKey = path.startsWith('/chat/media/') ? path.slice('/chat/media/'.length) : null;
  if (mediaKey === null && !['/chat/messages', '/chat/users', '/chat/send', '/chat/delete', '/chat/mute', '/chat/presence',
    '/chat/upload', '/chat/gifs', '/chat/style', '/chat/lobby-admin', '/chat/news', '/chat/news/delete'].includes(path)) return null;
  ctx.game = gameFrom(ctx.url, { global: true });
  if (mediaKey !== null) {
    if (!['GET', 'HEAD'].includes(ctx.request.method)) throw new ApiError(405, 'method_not_allowed');
    return serveImage(ctx, mediaKey);
  }
  if (ctx.request.method !== 'GET') assertMutation(ctx.request);
  await refreshIdentity(ctx);
  if (path === '/chat/users' && ctx.request.method === 'GET') {
    const { results } = await ctx.db.prepare(`SELECT u.battletag AS bt,u.streamer,u.created_at AS since,${countryColumns('p.id')}
      FROM web_users u LEFT JOIN players p ON p.battletag=u.battletag ORDER BY u.created_at,u.id`).all();
    return json({ users: results });
  }
  if (path === '/chat/messages' && ctx.request.method === 'GET') {
    const messages = await chatMessages(ctx), online = await onlineUsers(ctx);
    return json({
      messages, maxLen: 300, online, features: mediaFeatures(ctx.env),
      styles: await nameStyles(ctx, [...messages.map(m => m.bt), ...online.users]),
      roles: await chatRoles(ctx, [...messages.map(m => m.bt), ...online.users]),
      me: ctx.user ? { battletag: ctx.user.bt, admin: roleRank(ctx.user.role) > 0, role: ctx.user.role } : null,
    });
  }
  if (path === '/chat/news' && ctx.request.method === 'GET') return newsRoute(ctx, path);
  if (path === '/chat/style' && ctx.request.method === 'GET') {
    requireStaff(ctx);
    const battletag = textField(ctx.url.searchParams.get('battletag'), 64, 'bad_battletag');
    return json({ battletag, style: (await nameStyles(ctx, [battletag]))[battletag] || {},
      ...(authorityRank(ctx.user.role) >= authorityRank('admin') ? { lobby_admin: await isLobbyAdmin(ctx, battletag) } : {}) });
  }
  if (path === '/chat/gifs' && ctx.request.method === 'GET') {
    requirePosting(ctx);
    return searchGifs(ctx);
  }
  assertMutation(ctx.request);
  if (path === '/chat/send') return sendChat(ctx);
  if (path === '/chat/presence') return presence(ctx);
  if (path === '/chat/upload') return uploadImage(ctx);
  if (path === '/chat/news' || path === '/chat/news/delete') return newsRoute(ctx, path);
  if (path === '/chat/style') return changeNameStyle(ctx, await readJson(ctx.request));
  if (path === '/chat/lobby-admin') return changeLobbyAdmin(ctx, await readJson(ctx.request));
  if (path === '/chat/delete') {
    const body = await readJson(ctx.request), response = await deleteChat(ctx, body);
    const row = await ctx.db.prepare('SELECT media FROM web_chat WHERE id=? AND deleted_at IS NOT NULL')
      .bind(Number(body.id) || 0).first();
    await forgetMedia(ctx, row?.media);
    return response;
  }
  if (path === '/chat/mute') return changeMute(ctx, await readJson(ctx.request));
  throw new ApiError(405, 'method_not_allowed');
}
