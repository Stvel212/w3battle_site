import { ApiError, assertMutation, gameFrom, json, readJson, requirePosting, requireStaff } from './web-common.js';
import { poolStatus, rebuildPools } from './mmr-rebuild.js';
import { refreshIdentity } from './web-auth-identity.js';
import { changeMute, changeRole, clearChat } from './web-admin-mutations.js';
import { logList, muteView, overview, permissions, staffList, userList } from './web-admin-read.js';
import { chatMessages } from './web-chat.js';
import { getForumSections, setForumSections, recentForumPosts } from './web-forum-sections.js';

export async function adminRoute(ctx) {
  const path = ctx.url.pathname;
  if (!['/admin/me', '/admin/overview', '/admin/staff', '/admin/users', '/admin/mutes',
    '/admin/chat', '/admin/log', '/admin/role', '/admin/mute', '/admin/chat/clear',
    '/admin/sections', '/admin/posts', '/admin/mmr-pools', '/admin/mmr-pools/rebuild'].includes(path)) return null;
  ctx.game = gameFrom(ctx.url, { global: true });
  if (ctx.request.method !== 'GET') assertMutation(ctx.request);
  await refreshIdentity(ctx);
  requireStaff(ctx);
  if (ctx.request.method === 'GET') {
    if (path === '/admin/me') return json({ battletag: ctx.user.bt, perms: permissions(ctx.user) });
    if (path === '/admin/overview') return json(await overview(ctx));
    if (path === '/admin/staff') return json({ staff: await staffList(ctx), perms: permissions(ctx.user) });
    if (path === '/admin/users') return json(await userList(ctx));
    if (path === '/admin/log') return json(await logList(ctx));
    if (path === '/admin/sections') return json({ cats: await getForumSections(ctx), perms: permissions(ctx.user) });
    if (path === '/admin/posts') return json(await recentForumPosts(ctx,
      ctx.url.searchParams.get('page') || 1, ctx.url.searchParams.get('q') || ''));
    if (path === '/admin/chat') return json({ messages: await chatMessages(ctx, { admin: true }) });
    if (path === '/admin/mmr-pools') return json(await poolStatus(ctx.db));
    if (path === '/admin/mutes') {
      const { results } = await ctx.db.prepare(`SELECT u.*,a.battletag AS muted_by_tag FROM web_users u
        LEFT JOIN web_users a ON a.id=u.muted_by WHERE u.mute_until>? ORDER BY u.muted_at DESC,u.id`).bind(ctx.now).all();
      return json({ mutes: results.map(u => muteView(u, ctx.now)) });
    }
    throw new ApiError(405, 'method_not_allowed');
  }
  if (path === '/admin/role') {
    await changeRole(ctx, await readJson(ctx.request));
    return json({ ok: true, staff: await staffList(ctx) });
  }
  if (path === '/admin/mute') return changeMute(ctx, await readJson(ctx.request));
  // Replays every validated match into its own rating (W3Ladder, W3Champions).
  if (path === '/admin/mmr-pools/rebuild') {
    requireStaff(ctx, 'admin');
    requirePosting(ctx);
    if ((await readJson(ctx.request))?.confirm !== true) throw new ApiError(400, 'confirm_required');
    return json({ ok: true, ...(await rebuildPools(ctx.db, { now: ctx.now, actor: ctx.user.id, game: ctx.game })) });
  }
  if (path === '/admin/chat/clear') return clearChat(ctx, await readJson(ctx.request));
  if (path === '/admin/sections') {
    const body = await readJson(ctx.request);
    return json({ ok: true, cats: await setForumSections(ctx, body.cats, body.moves ?? {}) });
  }
  throw new ApiError(405, 'method_not_allowed');
}
