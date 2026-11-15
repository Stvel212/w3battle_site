import { ApiError, gameFrom, integer, json, readJson, requireUser } from './web-common.js';
import { balanceAccess, refreshIdentity } from './web-auth-identity.js';

// The bell: what happened to the user's balance proposals and comments in the last month,
// read from the balance tables themselves (no copies): an answer to their comment or to the
// reason of their vote, a comment or a vote on their proposal, its voting closed, the
// developer's mark on it, it done in a patch — for the helpers and developers only (the
// balance pages are theirs; access taken away hides them all). And for every player: their
// race builds marked useful. What is newer than the last time the user opened the bell is new.
export const NOTIFY_DAYS = 30, NOTIFY_LIMIT = 40;

// ?1 the user's id, ?2 their battletag, ?3 a month ago, ?4 now.
const EVENTS = `
  SELECT 'reply' AS kind, c.created_at AS at, p.id AS pid, u.battletag AS who, c.text AS text, NULL AS n
    FROM web_balance_comments c JOIN web_users u ON u.id=c.user_id JOIN web_balance_proposals p ON p.id=c.proposal_id
    WHERE c.deleted_at IS NULL AND c.user_id<>?1 AND c.created_at>?3
      AND (c.reply_to='v:'||?2 OR c.reply_to IN (SELECT 'n:'||m.id FROM web_balance_comments m WHERE m.user_id=?1))
  UNION ALL
  SELECT 'comment', c.created_at, p.id, u.battletag, c.text, NULL
    FROM web_balance_comments c JOIN web_users u ON u.id=c.user_id JOIN web_balance_proposals p ON p.id=c.proposal_id
    WHERE p.user_id=?1 AND c.deleted_at IS NULL AND c.user_id<>?1 AND c.created_at>?3
      AND NOT (c.reply_to IS NOT NULL AND (c.reply_to='v:'||?2 OR c.reply_to IN (SELECT 'n:'||m.id FROM web_balance_comments m WHERE m.user_id=?1)))
  UNION ALL
  SELECT 'vote', b.updated_at, p.id, u.battletag, b.comment, b.vote
    FROM web_balance_votes b JOIN web_users u ON u.id=b.user_id JOIN web_balance_proposals p ON p.id=b.proposal_id
    WHERE p.user_id=?1 AND b.user_id<>?1 AND b.updated_at>?3
  UNION ALL
  SELECT 'closed', p.closes_at, p.id, NULL, NULL,
      (SELECT COUNT(*) FROM web_balance_votes x WHERE x.proposal_id=p.id AND x.vote=1) - (SELECT COUNT(*) FROM web_balance_votes x WHERE x.proposal_id=p.id AND x.vote=-1)
    FROM web_balance_proposals p WHERE p.user_id=?1 AND p.closes_at<=?4 AND p.closes_at>?3
  UNION ALL
  SELECT 'verdict', p.verdict_at, p.id, v.battletag, p.verdict, NULL
    FROM web_balance_proposals p LEFT JOIN web_users v ON v.id=p.verdict_by
    WHERE p.user_id=?1 AND p.verdict IS NOT NULL AND p.verdict_at>?3 AND IFNULL(p.verdict_by,'')<>?1
  UNION ALL
  SELECT 'done', p.done_at, p.id, d.battletag, p.done_patch, NULL
    FROM web_balance_proposals p LEFT JOIN web_users d ON d.id=p.done_by
    WHERE p.user_id=?1 AND p.done_at>?3 AND IFNULL(p.done_by,'')<>?1`;

async function list(ctx) {
  const user = requireUser(ctx);
  const seen = (await ctx.db.prepare('SELECT notify_seen_at FROM web_users WHERE id=?').bind(user.id).first())?.notify_seen_at ?? 0;
  const items = await notifyItems({ db: ctx.db, now: ctx.now, game: ctx.game }, user, seen, ctx.now - NOTIFY_DAYS * 86400000);
  return { items, unseen: items.filter(i => i.new).length, seen };
}

// The user's notifications after `since`, newest first; those after `seen` marked new
// (the bell, and the Discord messages: src/discord-notify.js).
export async function notifyItems(ctx, user, seen, since) {
  const builds = (await ctx.db.prepare(`SELECT v.created_at AS at,u.battletag AS who,b.id,b.title,b.race FROM web_race_build_votes v
    JOIN web_race_builds b ON b.id=v.build_id JOIN web_users u ON u.id=v.user_id
    WHERE b.user_id=? AND v.user_id<>? AND v.created_at>? AND b.deleted_at IS NULL AND b.game_id=? ORDER BY v.created_at DESC LIMIT ?`)
    .bind(user.id, user.id, since, ctx.game, NOTIFY_LIMIT).all()).results
    .map(r => ({ kind: 'useful', at: r.at, by: r.who, text: '', build: { id: r.id, title: r.title, race: r.race }, new: r.at > seen }));
  const balance = balanceAccess(user) ? await balanceEvents(ctx, user, seen, since) : [];
  return [...balance, ...builds].sort((a, b) => b.at - a.at).slice(0, NOTIFY_LIMIT);
}

async function balanceEvents(ctx, user, seen, since) {
  const { results } = await ctx.db.prepare(`SELECT e.kind,e.at,e.pid,e.who,e.text,e.n,q.kind AS pkind,q.race,q.code,q.text AS ptext FROM (${EVENTS}) e
    JOIN web_balance_proposals q ON q.id=e.pid WHERE q.game_id=?5 AND q.deleted_at IS NULL ORDER BY e.at DESC LIMIT ?6`)
    .bind(user.id, user.battletag, since, ctx.now, ctx.game, NOTIFY_LIMIT).all();
  return results.map(r => ({ kind: r.kind, at: r.at, by: r.who ?? null, text: r.kind === 'vote' && !r.text ? '' : r.text ?? '',
    ...(r.kind === 'vote' ? { vote: r.n === 1 ? 'for' : 'against' } : r.kind === 'closed' ? { result: r.n > 0 ? 'accepted' : 'rejected' } : {}),
    proposal: { id: r.pid, kind: r.pkind, race: r.race, code: r.code, text: String(r.ptext || '').slice(0, 300) }, new: r.at > seen }));
}

// The bell opened: what it showed is no longer new. Never later than now, never back in time.
async function markSeen(ctx, body) {
  const user = requireUser(ctx);
  const at = Math.min(integer(body.at, 0, Number.MAX_SAFE_INTEGER, 'bad_seen'), ctx.now);
  await ctx.db.batch([ctx.db.prepare('UPDATE web_users SET notify_seen_at=MAX(notify_seen_at,?) WHERE id=?').bind(at, user.id)]);
  return { ok: true };
}

export async function notifyRoute(context) {
  const path = context.url.pathname;
  if (!path.startsWith('/notify/')) return null;
  const ctx = { ...context, game: gameFrom(context.url) };
  await refreshIdentity(ctx);
  const name = path.slice('/notify/'.length);
  if (ctx.request.method === 'GET' || ctx.request.method === 'HEAD') {
    if (name === 'list') return json(await list(ctx));
    throw new ApiError(404, 'not_found');
  }
  const body = await readJson(ctx.request, 1024);
  if (name === 'seen') return json(await markSeen(ctx, body));
  throw new ApiError(404, 'not_found');
}
