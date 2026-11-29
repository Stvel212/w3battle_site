import { ApiError } from './web-common.js';
import { authorityRank, ownerIds, roleRank, webIdentity, modPlatform } from './web-auth-identity.js';
import { onlineUsers } from './web-chat.js';
import { PERMANENT_MUTE } from './web-admin-mutations.js';

export function permissions(user) {
  const rank = roleRank(user.role);
  return { role: user.role, panel: rank >= 1, staff: rank >= 2, sections: rank >= 2,
    ban: rank >= 2, grantAdmin: authorityRank(user.role) >= 3, grantMod: rank >= 2 };
}

export function muteView(user, now) {
  return user.mute_until > now ? { bt: user.battletag, until: user.mute_until,
    reason: user.mute_reason, by: user.muted_by_tag || null, at: user.muted_at,
    forever: user.mute_until === PERMANENT_MUTE } : null;
}

function pageNumber(ctx, total, per) {
  const raw = ctx.url.searchParams.get('page') || '1';
  if (!/^[1-9]\d{0,8}$/.test(raw)) throw new ApiError(400, 'invalid_page');
  const pages = Math.max(1, Math.ceil(total / per));
  return { page: Math.min(Number(raw), pages), pages };
}

function search(ctx) {
  const query = (ctx.url.searchParams.get('q') || '').trim();
  if (query.length > 200) throw new ApiError(400, 'invalid_query');
  return query;
}

export async function staffList(ctx) {
  const { results } = await ctx.db.prepare(`SELECT u.*,
    (SELECT a.created_at FROM web_audit a WHERE a.target=u.battletag COLLATE NOCASE
      AND a.action IN ('role.admin','role.moderator') ORDER BY a.id DESC LIMIT 1) AS granted_at,
    (SELECT actor.battletag FROM web_audit a JOIN web_users actor ON actor.id=a.actor_id
      WHERE a.target=u.battletag COLLATE NOCASE AND a.action IN ('role.admin','role.moderator')
      ORDER BY a.id DESC LIMIT 1) AS granted_by
    FROM web_users u WHERE u.role IS NOT NULL OR u.id IN (SELECT value FROM json_each(?))
    ORDER BY u.battletag`).bind(JSON.stringify(ownerIds(ctx.env))).all();
  return results.map(row => {
    const u = webIdentity(row, ctx.env);
    return { bt: u.bt, role: u.role, fixed: u.role === 'owner', seen: u.seen_at, modPlatform: modPlatform(u),
      registered: true, by: u.role === 'owner' ? null : u.granted_by,
      at: u.role === 'owner' ? null : u.granted_at };
  }).sort((a, b) => roleRank(b.role) - roleRank(a.role) || a.bt.localeCompare(b.bt));
}

export async function userList(ctx) {
  const filter = ctx.url.searchParams.get('filter') || '', sort = ctx.url.searchParams.get('sort') || 'seen';
  if (!['', 'muted', 'staff', 'online'].includes(filter) || !['seen', 'since', 'posts', 'name'].includes(sort))
    throw new ApiError(400, 'invalid_filter');
  const values = [search(ctx)];
  let where = 'instr(lower(u.battletag),lower(?))>0';
  if (filter === 'muted') { where += ' AND u.mute_until>?'; values.push(ctx.now); }
  if (filter === 'online') { where += ' AND u.seen_at>?'; values.push(ctx.now - 120000); }
  if (filter === 'staff') {
    where += ' AND (u.role IS NOT NULL OR u.id IN (SELECT value FROM json_each(?)))';
    values.push(JSON.stringify(ownerIds(ctx.env)));
  }
  const { total } = await ctx.db.prepare(`SELECT COUNT(*) AS total FROM web_users u WHERE ${where}`).bind(...values).first();
  const { page, pages } = pageNumber(ctx, total, 30);
  const order = { seen: 'u.seen_at DESC', since: 'u.created_at DESC', posts: 'posts DESC', name: 'u.battletag' }[sort];
  const { results } = await ctx.db.prepare(`SELECT u.*,actor.battletag AS muted_by_tag,
    (SELECT COUNT(*) FROM web_forum_posts p WHERE p.user_id=u.id AND p.game_id=?) AS posts,
    (SELECT COUNT(*) FROM web_chat c WHERE c.user_id=u.id AND c.game_id=? AND c.deleted_at IS NULL) AS chat
    FROM web_users u LEFT JOIN web_users actor ON actor.id=u.muted_by
    WHERE ${where} ORDER BY ${order},u.id LIMIT 30 OFFSET ?`)
    .bind(ctx.game, ctx.game, ...values, (page - 1) * 30).all();
  return { users: results.map(row => {
    const user = webIdentity(row, ctx.env);
    return { bt: user.bt, streamer: Boolean(row.streamer), since: user.created_at, seen: user.seen_at, role: user.role,
      posts: user.posts, chat: user.chat, mute: muteView(user, ctx.now) };
  }), total, page, pages, perms: permissions(ctx.user) };
}

// The log's kinds of action, by the actions or the prefixes ("role." etc.) they hold.
export const LOG_KINDS = Object.freeze({
  team: ['role.', 'modplat.', 'streamer.', 'lobby_admin.'],
  moderation: ['mute', 'unmute', 'ban', 'chat.', 'report.', 'appeal.', 'rules.', 'history.', 'punish.', 'game_ban.'],
  balance: ['balance.', 'balance_role.'],
  forum: ['forum.', 'news.', 'changelog.'],
  tours: ['tour.', 'season_prizes'],
  names: ['name.'],
  tiers: ['tierlist.', 'tiercard.', 'build.'],
  games: ['match.', 'mmr.', 'ranked_maps', 'host_bot.'],
});

export async function logList(ctx, limit) {
  const query = search(ctx), kind = ctx.url.searchParams.get('kind') || '';
  if (kind && !LOG_KINDS[kind]) throw new ApiError(400, 'invalid_kind');
  const prefixes = LOG_KINDS[kind] || [];
  const where = `a.game_id=? AND instr(lower(COALESCE(u.battletag,'')||' '||a.action||' '||a.target||' '||a.details),lower(?))>0`
    + (prefixes.length ? ` AND (${prefixes.map((p) => p.endsWith('.') ? 'substr(a.action,1,?)=?' : 'a.action=?').join(' OR ')})` : '');
  const values = [ctx.game, query, ...prefixes.flatMap((p) => p.endsWith('.') ? [p.length, p] : [p])];
  const { total } = await ctx.db.prepare(`SELECT COUNT(*) AS total FROM web_audit a
    LEFT JOIN web_users u ON u.id=a.actor_id WHERE ${where}`).bind(...values).first();
  const { page, pages } = pageNumber(ctx, total, 50);
  const { results } = await ctx.db.prepare(`SELECT a.id,a.created_at AS at,u.battletag AS by,a.action,a.target,a.details
    FROM web_audit a LEFT JOIN web_users u ON u.id=a.actor_id WHERE ${where}
    ORDER BY a.id DESC LIMIT ? OFFSET ?`).bind(...values, limit || 50, limit ? 0 : (page - 1) * 50).all();
  return { log: results, page, pages, total };
}

export async function overview(ctx) {
  const dayAgo = ctx.now - 86400000;
  const [users, forum, chat, mutes, staff, log, online] = await Promise.all([
    ctx.db.prepare(`SELECT COUNT(*) AS total,COALESCE(SUM(seen_at>?),0) AS today,
      COALESCE(SUM(created_at>?),0) AS newToday FROM web_users`).bind(dayAgo, dayAgo).first(),
    ctx.db.prepare(`SELECT (SELECT COUNT(*) FROM web_forum_topics WHERE game_id=?) AS topics,
      COUNT(*) AS posts,COUNT(DISTINCT user_id) AS authors FROM web_forum_posts WHERE game_id=?`).bind(ctx.game, ctx.game).first(),
    ctx.db.prepare(`SELECT COUNT(*) AS messages,COALESCE(SUM(created_at>?),0) AS today
      FROM web_chat WHERE game_id=? AND deleted_at IS NULL`).bind(dayAgo, ctx.game).first(),
    ctx.db.prepare('SELECT COUNT(*) AS count FROM web_users WHERE mute_until>?').bind(ctx.now).first(),
    staffList(ctx), logList(ctx, 8), onlineUsers(ctx),
  ]);
  return { perms: permissions(ctx.user), users, forum, chat, mutes: mutes.count, staff, log: log.log, online };
}
