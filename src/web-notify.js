import { ApiError, gameFrom, integer, json, readJson, requireUser } from './web-common.js';
import { balanceAccess, refreshIdentity } from './web-auth-identity.js';
import { reportNotices } from './web-moderation.js';

// The bell: what happened to the user's balance proposals and comments in the last month,
// read from the balance tables themselves (no copies): an answer to their comment or to the
// reason of their vote, a comment or a vote on their proposal, its voting closed, the
// developer's mark on it, it done in a patch — for the helpers and developers only (the
// balance pages are theirs; access taken away hides them all). And for every player: their
// race builds marked useful. What is newer than the last time the user opened the bell is new.
export const NOTIFY_DAYS = 30, NOTIFY_LIMIT = 40;

async function list(ctx) {
  const user = requireUser(ctx);
  const seen = (await ctx.db.prepare('SELECT notify_seen_at FROM web_users WHERE id=?').bind(user.id).first())?.notify_seen_at ?? 0;
  const items = await notifyItems({ db: ctx.db, now: ctx.now, game: ctx.game }, user, seen, ctx.now - NOTIFY_DAYS * 86400000);
  // Moderation, in the bell only (not in the Discord messages): reports that wait for the staff, the decision on one's own.
  const reports = await reportNotices(ctx, user, seen, ctx.now - NOTIFY_DAYS * 86400000);
  if (reports.length) { items.push(...reports); items.sort((a, b) => b.at - a.at); items.splice(NOTIFY_LIMIT); }
  if(ctx.url.searchParams.get('profiles')==='1'){
    const since=ctx.now-NOTIFY_DAYS*86400000;
    const requests=(await ctx.db.prepare(`SELECT u.battletag AS who,f.created_at AS at FROM web_profile_friends f JOIN web_users u ON u.id=f.sender_id
      WHERE (f.low_id=? OR f.high_id=?) AND f.sender_id<>? AND f.accepted=0 AND f.created_at>? ORDER BY f.created_at DESC LIMIT ?`)
      .bind(user.id,user.id,user.id,since,NOTIFY_LIMIT).all()).results;
    const wall=(await ctx.db.prepare(`SELECT u.battletag AS who,w.created_at AS at FROM web_profile_wall w JOIN web_users u ON u.id=w.author_id
      WHERE w.owner_id=? AND w.author_id<>? AND w.deleted_at IS NULL AND w.created_at>? ORDER BY w.created_at DESC LIMIT ?`)
      .bind(user.id,user.id,since,NOTIFY_LIMIT).all()).results;
    items.push(...requests.map(r=>({kind:'profile_friend',at:r.at,by:r.who,profileTab:'friends',new:r.at>seen})),...wall.map(r=>({kind:'profile_wall',at:r.at,by:r.who,profileTab:'wall',new:r.at>seen})));
    items.sort((a,b)=>b.at-a.at);items.splice(NOTIFY_LIMIT);
  }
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

// The events, read with plain queries each on its own index and put together here (one
// query of six unions was too much for the production database): an answer to the user's
// comment or to the reason of their vote, on any proposal; a comment or a vote on their
// proposal; its voting closed; the developer's mark; it done in a patch.
const ids = (xs) => JSON.stringify([...new Set(xs)]);
async function balanceEvents(ctx, user, seen, since) {
  const db = ctx.db;
  const mine = (await db.prepare(`SELECT id,kind,race,code,text,perks,shrine,closes_at,verdict,verdict_at,verdict_by,done_at,done_patch,done_by
    FROM web_balance_proposals WHERE user_id=? AND game_id=? AND deleted_at IS NULL`).bind(user.id, ctx.game).all()).results;
  const myNotes = new Set((await db.prepare('SELECT id FROM web_balance_comments WHERE user_id=?').bind(user.id).all()).results.map(r => 'n:' + r.id));
  const comments = (await db.prepare(`SELECT c.proposal_id,c.text,c.created_at,c.reply_to,u.battletag FROM web_balance_comments c JOIN web_users u ON u.id=c.user_id
    WHERE c.deleted_at IS NULL AND c.created_at>? AND c.user_id<>? ORDER BY c.created_at DESC LIMIT 2000`).bind(since, user.id).all()).results;
  const byId = new Map(mine.map(p => [p.id, p])), toMe = (c) => c.reply_to && (c.reply_to === 'v:' + user.battletag || myNotes.has(c.reply_to));
  const replies = comments.filter(toMe), onMine = comments.filter(c => !toMe(c) && byId.has(c.proposal_id));
  // The proposals of others the answers are in.
  const others = replies.map(c => c.proposal_id).filter(id => !byId.has(id));
  if (others.length) for (const p of (await db.prepare(`SELECT id,kind,race,code,text,perks,shrine FROM web_balance_proposals
    WHERE id IN (SELECT value FROM json_each(?)) AND game_id=? AND deleted_at IS NULL`).bind(ids(others), ctx.game).all()).results) byId.set(p.id, p);
  const votes = mine.length ? (await db.prepare(`SELECT b.proposal_id,b.user_id,b.vote,b.comment,b.updated_at,u.battletag FROM web_balance_votes b
    JOIN web_users u ON u.id=b.user_id WHERE b.proposal_id IN (SELECT value FROM json_each(?))`).bind(ids(mine.map(p => p.id))).all()).results : [];
  const marks = mine.flatMap(p => [p.verdict_by, p.done_by]).filter(Boolean);
  const names = new Map(marks.length ? (await db.prepare('SELECT id,battletag FROM web_users WHERE id IN (SELECT value FROM json_each(?))')
    .bind(ids(marks)).all()).results.map(r => [r.id, r.battletag]) : []);
  const out = [], add = (kind, at, pid, who, text, extra = {}) => {
    const q = byId.get(pid);
    q && out.push({ kind, at, by: who ?? null, text: text ?? '', ...extra,
      proposal: { id: q.id, kind: q.kind, race: q.race, code: q.code, text: String(q.text || '').slice(0, 300), perks: q.perks != null, shrine: q.shrine != null }, new: at > seen });
  };
  replies.forEach(c => add('reply', c.created_at, c.proposal_id, c.battletag, c.text));
  onMine.forEach(c => add('comment', c.created_at, c.proposal_id, c.battletag, c.text));
  votes.filter(v => v.user_id !== user.id && v.updated_at > since).forEach(v => add('vote', v.updated_at, v.proposal_id, v.battletag, v.comment || '', { vote: v.vote === 1 ? 'for' : 'against' }));
  for (const p of mine) {
    if (p.closes_at <= ctx.now && p.closes_at > since) {
      const n = votes.filter(v => v.proposal_id === p.id).reduce((s, v) => s + v.vote, 0);
      add('closed', p.closes_at, p.id, null, '', { result: n > 0 ? 'accepted' : 'rejected' });
    }
    p.verdict != null && p.verdict_at > since && p.verdict_by !== user.id && add('verdict', p.verdict_at, p.id, names.get(p.verdict_by), p.verdict);
    p.done_at > since && p.done_by !== user.id && add('done', p.done_at, p.id, names.get(p.done_by), p.done_patch);
  }
  return out.sort((x, y) => y.at - x.at).slice(0, NOTIFY_LIMIT);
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
