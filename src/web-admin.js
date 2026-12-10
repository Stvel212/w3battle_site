import { ApiError, assertMutation, gameFrom, json, readJson, requirePosting, requireStaff } from './web-common.js';
import { annulledMatches, poolStatus, rebuildPools } from './mmr-rebuild.js';
import { refreshIdentity } from './web-auth-identity.js';
import { authority, moderatedWrite, targetUser, changeModPlatform, changeMute, changeRole, clearChat } from './web-admin-mutations.js';
import { logList, muteView, overview, permissions, staffList, userList } from './web-admin-read.js';
import { chatMessages } from './web-chat.js';
import { checkRankedMaps, rankedMaps } from './ranked-maps.js';
import { dataHealth, deliver, setAlertPerson } from './data-health.js';
import { getForumSections, setForumSections, recentForumPosts } from './web-forum-sections.js';
import { manualMatchPreview, manualMatchResult } from './manual-match-results.js';

export async function adminRoute(ctx) {
  const path = ctx.url.pathname;
  if (!['/admin/streamer', '/admin/me', '/admin/overview', '/admin/staff', '/admin/users', '/admin/mutes',
    '/admin/chat', '/admin/log', '/admin/role', '/admin/mod-platform', '/admin/mute', '/admin/chat/clear',
    '/admin/sections', '/admin/posts', '/admin/mmr-pools', '/admin/mmr-pools/rebuild', '/admin/mmr-pools/model',
    '/admin/annulments', '/admin/health', '/admin/alerts', '/admin/alerts/test', '/admin/matches/manual', '/admin/matches/annul', '/admin/matches/restore', '/admin/ranked-maps'].includes(path)) return null;
  ctx.game = gameFrom(ctx.url, { global: true });
  if (ctx.request.method !== 'GET') assertMutation(ctx.request);
  await refreshIdentity(ctx);
  requireStaff(ctx);
  if (path === '/admin/matches/manual') {
    requireStaff(ctx, 'admin');
    if (ctx.request.method === 'GET') return json(await manualMatchPreview(ctx.db, ctx.url.searchParams.get('q')));
    if (ctx.request.method !== 'POST') throw new ApiError(405, 'method_not_allowed');
    requirePosting(ctx);
    return json(await manualMatchResult(ctx, await readJson(ctx.request)));
  }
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
    if (path === '/admin/health') return json(await dataHealth(ctx.db, ctx.env, ctx.now));
    if (path === '/admin/ranked-maps') return json({ maps: await rankedMaps(ctx.db) });
    if (path === '/admin/annulments') return json({ matches: await annulledMatches(ctx.db), perms: permissions(ctx.user) });
    if (path === '/admin/mutes') {
      const { results } = await ctx.db.prepare(`SELECT u.*,a.battletag AS muted_by_tag FROM web_users u
        LEFT JOIN web_users a ON a.id=u.muted_by WHERE u.mute_until>? ORDER BY u.muted_at DESC,u.id`).bind(ctx.now).all();
      return json({ mutes: results.map(u => muteView(u, ctx.now)) });
    }
    throw new ApiError(405, 'method_not_allowed');
  }
  if (path === '/admin/streamer') {
    requirePosting(ctx);
    const body = await readJson(ctx.request);
    if (typeof body.enabled !== 'boolean') throw new ApiError(400, 'bad_streamer');
    const target = await targetUser(ctx, body.battletag);
    const guard = authority(ctx);
    await moderatedWrite(ctx, ctx.db.prepare('UPDATE web_users SET streamer=? WHERE id=? AND '+guard.sql)
      .bind(Number(body.enabled), target.id, ...guard.values), body.enabled ? 'streamer.grant' : 'streamer.remove', target.bt);
    return json({ok:true});
  }
  if (path === '/admin/role') {
    await changeRole(ctx, await readJson(ctx.request));
    return json({ ok: true, staff: await staffList(ctx) });
  }
  if (path === '/admin/mod-platform') {
    await changeModPlatform(ctx, await readJson(ctx.request));
    return json({ ok: true, staff: await staffList(ctx) });
  }
  if (path === '/admin/mute') return changeMute(ctx, await readJson(ctx.request));
  // Who gets the data warnings in Discord direct messages: the admins choose; a test to them all.
  if (path === '/admin/alerts') {
    requireStaff(ctx, 'admin');
    const body = await readJson(ctx.request);
    if (typeof body.on !== 'boolean') throw new ApiError(400, 'bad_alerts');
    const why = await setAlertPerson(ctx.db, await targetUser(ctx, body.battletag), body.on);
    if (why) throw new ApiError(400, why);
    return json({ ok: true, ...(await dataHealth(ctx.db, ctx.env, ctx.now)).alerts });
  }
  if (path === '/admin/alerts/test') {
    requireStaff(ctx, 'admin');
    return json(await deliver(ctx.db, { DISCORD_BOT_TOKEN: ctx.env.DISCORD_BOT_TOKEN }, [`🔔 A test of the W3Battle data warnings, sent by ${ctx.user.bt}.`]));
  }
  // Replays every validated match into its own rating (W3Ladder, W3Champions).
  if (path === '/admin/mmr-pools/rebuild') {
    requireStaff(ctx, 'admin');
    requirePosting(ctx);
    if ((await readJson(ctx.request))?.confirm !== true) throw new ApiError(400, 'confirm_required');
    return json({ ok: true, ...(await rebuildPools(ctx.db, { now: ctx.now, actor: ctx.user.id, game: ctx.game })) });
  }
  // Makes another rating model the active one and replays every validated
  // match under it, in one step: both change or neither does.
  if (path === '/admin/mmr-pools/model') {
    requireStaff(ctx, 'admin');
    requirePosting(ctx);
    const body = await readJson(ctx.request);
    if (body?.confirm !== true) throw new ApiError(400, 'confirm_required');
    if (typeof body.model !== 'string') throw new ApiError(400, 'invalid_mmr_model');
    return json({ ok: true, ...(await rebuildPools(ctx.db, { now: ctx.now, actor: ctx.user.id, game: ctx.game,
      model: body.model })) });
  }
  // Annuls a game (its results leave the records, both ratings are replayed
  // without it) or restores an annulled one.
  if (path === '/admin/matches/annul' || path === '/admin/matches/restore') {
    // Moderators too: every annulment has a reason and is logged with who made it.
    requireStaff(ctx);
    requirePosting(ctx);
    const body = await readJson(ctx.request);
    if (body?.confirm !== true) throw new ApiError(400, 'confirm_required');
    const matchId = typeof body.match_id === 'string' ? body.match_id.trim() : '';
    if (!matchId || matchId.length > 128) throw new ApiError(400, 'invalid_match_id');
    const reason = typeof body.reason === 'string' ? body.reason.trim().slice(0, 300) : '';
    const action = path.endsWith('/annul') ? 'annul' : 'restore';
    if (action === 'annul' && !reason) throw new ApiError(400, 'reason_required');
    return json({ ok: true, ...(await rebuildPools(ctx.db, { now: ctx.now, actor: ctx.user.id, game: ctx.game,
      change: { match_id: matchId, action, reason } })) });
  }
  // The maps a bot may host ranked, and which versions of each (the whole list).
  if (path === '/admin/ranked-maps') {
    requireStaff(ctx, 'admin');
    requirePosting(ctx);
    const maps = checkRankedMaps((await readJson(ctx.request))?.maps);
    await ctx.db.batch([ctx.db.prepare('DELETE FROM ranked_maps'),
      ...maps.map((m) => ctx.db.prepare('INSERT INTO ranked_maps(name,versions,session,updated_at) VALUES(?,?,?,?)')
        .bind(m.name, m.versions.join(','), m.session, ctx.now)),
      ctx.db.prepare(`INSERT INTO web_audit(actor_id,game_id,action,target,details,created_at) VALUES(?,?,?,?,?,?)`)
        .bind(ctx.user.id, ctx.game, 'ranked_maps', 'ranked maps',
          maps.map((m) => `${m.name} [${m.session}] ${m.versions.join(', ')}`).join('; ').slice(0, 500), ctx.now)]);
    return json({ ok: true, maps: await rankedMaps(ctx.db) });
  }
  if (path === '/admin/chat/clear') return clearChat(ctx, await readJson(ctx.request));
  if (path === '/admin/sections') {
    const body = await readJson(ctx.request);
    return json({ ok: true, cats: await setForumSections(ctx, body.cats, body.moves ?? {}) });
  }
  throw new ApiError(405, 'method_not_allowed');
}
