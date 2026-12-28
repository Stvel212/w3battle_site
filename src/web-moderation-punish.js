import { ApiError, integer, requirePosting, requireStaff } from './web-common.js';
import { PERMANENT_MUTE, authority, moderatedWrite } from './web-admin-mutations.js';
import { authorityRank, ownerIds, roleRank, giverRank, RANK_ROLES, requireOutrank } from './web-auth-identity.js';

// Punishments on reports. The term grows with the player's earlier offences (the owner, 2026-11-23):
// a warning, then 1, 3, 7, 14 days, 1, 3, 6 months, a year, then for ever. On W3Battle (Battle.net)
// no term is longer than 7 days. An offence is counted once a day: the channel's moderators often
// wrote several lines on one player on one day. A W3Champions punishment is given on W3Champions by
// the moderator; the site records it. A W3Battle one also mutes the player on the site (chat, forum,
// tournaments) if they have an account here and enters the legacy game-ban list.
// Direct game bans/unbans are independent (game-ban-moderation.js); a game-only unban preserves this mute.
export const LADDER = Object.freeze([0, 1, 3, 7, 14, 30, 90, 180, 365, -1]);
export const BNET_MAX = 7, AUTO_REPORTERS = 3, AUTO_GAMES = 2, AUTO_WINDOW = 7 * 86400000;
const DAY = 86400000, MAX_ANSWER = 500;
const isAdmin = user => ['admin', 'owner'].includes(user?.role);

export const termsFor = platform => platform === 'bnet' ? LADDER.filter(d => d >= 0 && d <= BNET_MAX) : LADDER;
const daysAt = (platform, step) => platform === 'bnet' ? (LADDER[step] === -1 ? BNET_MAX : Math.min(LADDER[step], BNET_MAX)) : LADDER[step];
// A chat offence is punished with a mute, an offence in the game with a ban (the rules' §1); for
// manipulation (§2) the rules say "a mute or a ban", and the moderator chooses on W3Champions.
const CHAT_OFFENCES = new Set(['insult', 'manipulation']);
export const EITHER_KIND = new Set(['manipulation']);
const GAME_OFFENCES = new Set(['leave', 'teaming', 'remake', 'smurf', 'pause', 'cheat']);
export const kindOf = (reason, kind) => kind === 'mute' || kind === 'ban' ? kind : CHAT_OFFENCES.has(reason) ? 'mute' : 'ban';
// A report's offences: all it names (`reasons`), or the one of a report filed before there could be more.
export function reasonsOf(r) {
  try {
    const list = JSON.parse(r.reasons);
    if (Array.isArray(list) && list.length) return list;
  } catch { /* none kept */ }
  return [r.reason];
}
// The rules keep two scales (§1): chat offences are muted, offences in the game banned, and the first
// of each is a warning. A report naming both is answered with both, a mute and a ban, in one decision.
export const bothKinds = reasons => reasons.some(x => CHAT_OFFENCES.has(x)) && reasons.some(x => GAME_OFFENCES.has(x));
// The moderator chooses mute or ban on W3Champions where the rules leave it open: manipulation alone.
export const choosesKind = (platform, reasons) => platform === 'w3c' && !bothKinds(reasons) && reasons.some(x => EITHER_KIND.has(x));
// Manipulation given as a ban, in a report naming another chat offence too (§2 and §6): that one is
// muted beside the ban, in the same decision, as a report naming both kinds.
export const muteBeside = (reasons, chosen) => chosen === 'ban' && reasons.some(x => CHAT_OFFENCES.has(x) && !EITHER_KIND.has(x));
// The offences a punishment of this kind answers, of those the report names (all of them, if none fits). `beside`: it is
// one of a decision's two. With no game offence there, the ban beside the mute is for §2, and the mute for the rest.
export const reasonsFor = (reasons, kind, beside = false) => {
  const fit = kind ? reasons.filter(x => CHAT_OFFENCES.has(x) === (kind === 'mute')
    && !(beside && kind === 'mute' && EITHER_KIND.has(x) && muteBeside(reasons, 'ban') && !bothKinds(reasons))) : [];
  // A ban with no game offence: the manipulation it was given for (§2 beside §6).
  const either = kind === 'ban' ? reasons.filter(x => EITHER_KIND.has(x)) : [];
  return fit.length ? fit : either.length ? either : reasons;
};
// A punishment from the Discord history: mute or ban by its words, or not known.
const pastKind = text => /mute|мут/i.test(text || '') ? 'mute' : /ban|бан/i.test(text || '') ? 'ban' : null;
const term = (days, reason, kind) => {
  const [ru, en] = kindOf(reason, kind) === 'mute' ? ['мут', 'mute'] : ['бан', 'ban'];
  return days === 0 ? ['предупреждение', 'a warning'] : days === -1 ? [`${ru} навсегда`, `a permanent ${en}`]
    : [`${ru} ${days} дн.`, `a ${days}-day ${en}`];
};
const dayOf = ms => new Date(ms).toISOString().slice(0, 10);
const key = () => crypto.randomUUID();

// The players' earlier offences as days, by lower-case BattleTag and platform: the site's punishments
// not cancelled, and for W3Champions the channel's history (src/web-moderation-history.js). Each with
// its scale (`kind`): as given, or by its report's offence; one not known counts on both.
async function offences(ctx, tags) {
  const out = new Map(), wanted = JSON.stringify([...new Set(tags.map(t => t.toLowerCase()))]);
  const of = (tag, platform) => {
    const k = tag.toLowerCase() + ' ' + platform;
    return out.get(k) || out.set(k, []).get(k);
  };
  if (!tags.length) return out;
  for (const r of (await ctx.db.prepare(`SELECT p.id,p.target,p.platform,p.created_at,p.kind,
    (SELECT r.reason FROM web_mod_reports r WHERE r.punishment_id=COALESCE(p.with_id,p.id) ORDER BY r.id LIMIT 1) AS reason
    FROM web_mod_punishments p WHERE p.game_id=? AND p.cancelled_at IS NULL
    AND lower(p.target) IN (SELECT value FROM json_each(?))`).bind(ctx.game, wanted).all()).results)
    of(r.target, r.platform).push({ day: dayOf(r.created_at), id: r.id, kind: r.kind || (r.reason ? kindOf(r.reason) : null) });
  for (const r of (await ctx.db.prepare(`SELECT battletag,punishments FROM web_mod_past WHERE game_id=? AND punished>0
    AND lower(battletag) IN (SELECT value FROM json_each(?))`).bind(ctx.game, wanted).all()).results)
    for (const p of JSON.parse(r.punishments)) p.date && of(r.battletag, 'w3c').push({ day: p.date, id: null, kind: pastKind(p.text) });
  return out;
}
// kind: on that scale alone (offences of the other kind left out); none: on all of them.
function recommendation(list, platform, without, kind) {
  const days = [...new Set(list.filter(o => (o.id === null || o.id !== without) && (!kind || !o.kind || o.kind === kind)).map(o => o.day))].sort().reverse();
  const step = Math.min(days.length, LADDER.length - 1);
  return { step, days: daysAt(platform, step), count: days.length, before: days.slice(0, 5), terms: termsFor(platform) };
}

// Beside each report in the queue: its punishment if it has one, else the term the site recommends
// and the other reports on the player waiting on the same platform, which one punishment may answer
// with it: those on the same game, or filed within a day of it, offered first (`same`). And the
// player's site mute now, if they have one.
export async function punishmentsFor(ctx, reports, reach) {
  const ids = JSON.stringify([...new Set(reports.map(r => r.punishment_id).filter(Boolean))]);
  const rows = (await ctx.db.prepare(`SELECT p.*,u.battletag AS by_tag,u.id AS by_uid,u.role AS by_role,c.battletag AS cancelled_tag FROM web_mod_punishments p
    LEFT JOIN web_users u ON u.id=p.by_id LEFT JOIN web_users c ON c.id=p.cancelled_by
    WHERE p.id IN (SELECT value FROM json_each(?)) OR p.with_id IN (SELECT value FROM json_each(?))`).bind(ids, ids).all()).results;
  const given = new Map(rows.filter(p => !p.with_id).map(p => [p.id, p])), seconds = new Map(rows.filter(p => p.with_id).map(p => [p.with_id, p]));
  const known = await offences(ctx, reports.map(r => r.target));
  const tags = JSON.stringify([...new Set(reports.map(r => r.target.toLowerCase()))]), seen = reach(ctx, 'o');
  const accounts = new Map((await ctx.db.prepare(`SELECT lower(battletag) AS bt,mute_until FROM web_users WHERE lower(battletag) IN (SELECT value FROM json_each(?))`)
    .bind(tags).all()).results.map(r => [r.bt, r.mute_until > ctx.now ? r.mute_until : 0]));
  const open = (await ctx.db.prepare(`SELECT o.id,o.target,o.platform,o.match_id,o.created_at FROM web_mod_reports o WHERE o.game_id=?
    AND o.status IN ('new','work') AND o.punishment_id IS NULL AND o.appeal_status IS NOT 'open' AND lower(o.target) IN (SELECT value FROM json_each(?))
    AND ${seen.sql} ORDER BY o.id LIMIT 500`).bind(ctx.game, tags, ...seen.values).all()).results;
  const others = r => open.filter(o => o.id !== r.id && o.platform === r.platform && o.target.toLowerCase() === r.target.toLowerCase()).slice(0, 20)
    .map(o => ({ id: o.id, match: o.match_id || null, created: o.created_at,
      same: !!(r.match_id && o.match_id === r.match_id) || Math.abs(o.created_at - r.created_at) < DAY }));
  return new Map(reports.map(r => {
    const p = given.get(r.punishment_id), two = p && seconds.get(p.id);
    const punishment = p ? { id: p.id, days: p.days, kind: p.kind || null, step: p.step, auto: p.by_id === null, by: p.by_tag || null, at: p.created_at,
      muted: Math.max(p.until, two?.until || 0) > 0 ? Math.max(p.until, two?.until || 0) : 0, cancelled: p.cancelled_at || null, cancelledBy: p.cancelled_tag || null,
      lock: lockOf(ctx, p), ...(two ? { second: { id: two.id, days: two.days, kind: two.kind, step: two.step } } : {}) } : null;
    // The scale of the report's offence; for a report naming both, both scales, each recommending its own term.
    const list = known.get(r.target.toLowerCase() + ' ' + r.platform) || [], reasons = reasonsOf(r);
    const rec = !p && r.status !== 'rejected' ? { ...recommendation(list, r.platform, null, kindOf(reasons[0])),
      scales: { mute: recommendation(list, r.platform, null, 'mute'), ban: recommendation(list, r.platform, null, 'ban') }, both: bothKinds(reasons),
      account: accounts.has(r.target.toLowerCase()), also: others(r) } : null;
    return [r.id, { punishment, rec, muted: accounts.get(r.target.toLowerCase()) || 0 }];
  }));
}

// The site mute a W3Battle punishment sets: never shorter than one the player already has, never on
// a member of the staff the actor does not outrank (the auto-moderation outranks nobody).
function muteOf(ctx, target, days, actorRank) {
  if (!target || days === 0) return 0;
  const owner = ownerIds(ctx.env).includes(target.id), rank = owner ? 3 : roleRank(target.role);
  if (actorRank === 0 ? rank > 0 : rank >= actorRank) return 0;
  const until = days === -1 ? PERMANENT_MUTE : ctx.now + days * DAY;
  return target.mute_until === PERMANENT_MUTE || target.mute_until >= until ? 0 : until;
}
const muteWrite = (ctx, target, until, why, k, by) => ctx.db.prepare(`UPDATE web_users SET mute_until=?,mute_reason=?,muted_by=?,muted_at=?
  WHERE id=? AND mute_until=? AND EXISTS(SELECT 1 FROM web_mod_punishments WHERE key=?)`)
  .bind(until, why.slice(0, 200), by, ctx.now, target.id, target.mute_until, k);
const targetRow = (ctx, tag) => ctx.db.prepare('SELECT id,role,mute_until FROM web_users WHERE battletag=?').bind(tag).first();

// The rank that may change a punishment, when the one asking is below it; null when they may.
function lockOf(ctx, p) {
  const rank = giverRank(ctx.env, p.by_uid ? { id: p.by_uid, role: p.by_role } : null);
  return rank > roleRank(ctx.user.role) ? RANK_ROLES[rank] : null;
}

// A member of the staff punishes on a report: the term recommended or another of the platform's,
// and the report is resolved with it. One decision a report, checked inside the write: one punishment,
// or for a report naming both a chat offence and one in the game a mute (`days`) and a ban (`days2`).
export async function punish(ctx, body, reach, read) {
  requireStaff(ctx);
  requirePosting(ctx);
  const id = integer(body?.id, 1, Number.MAX_SAFE_INTEGER);
  if (body.kind != null && !['mute', 'ban'].includes(body.kind)) throw new ApiError(400, 'bad_term');
  const row = await read(id);
  if (!row) throw new ApiError(404, 'report_not_found');
  if (row.punishment_id) throw new ApiError(409, 'already_punished');
  if (row.appeal_status === 'open') throw new ApiError(409, 'appeal_open');
  const opened = body.updated == null ? row.updated_at : integer(body.updated, 0, Number.MAX_SAFE_INTEGER, 'bad_report');
  if (opened !== row.updated_at) throw new ApiError(409, 'report_changed');
  const reasons = reasonsOf(row);
  const chosen = choosesKind(row.platform, reasons) && ['mute', 'ban'].includes(body.kind) ? body.kind : null;
  // A ban for §2 with §6 beside it: the mute is `days`, the ban `days2`.
  const both = bothKinds(reasons) || (muteBeside(reasons, chosen) && body.days2 != null);
  const kind = both ? 'mute' : chosen || kindOf(reasons[0]);
  const list = (await offences(ctx, [row.target])).get(row.target.toLowerCase() + ' ' + row.platform) || [];
  const rec = recommendation(list, row.platform, null, kind), rec2 = both ? recommendation(list, row.platform, null, 'ban') : null;
  const termOf = (value, r) => {
    const d = value == null ? r.days : integer(value, -1, 365, 'bad_term');
    if (!termsFor(row.platform).includes(d)) throw new ApiError(400, 'bad_term');
    // A permanent ban is the admins'.
    if (d === -1 && !isAdmin(ctx.user)) throw new ApiError(403, 'forbidden');
    return d;
  };
  const days = termOf(body.days, rec), days2 = both ? termOf(body.days2, rec2) : null;
  const answer = typeof body.answer === 'string' ? body.answer.replace(/\r\n?/g, '\n').trim() : '';
  if (answer.length > MAX_ANSWER || /[\x00-\x08\x0b-\x1f\x7f]/.test(answer)) throw new ApiError(400, 'bad_answer');
  const step = days === rec.days ? rec.step : LADDER.indexOf(days), step2 = both ? (days2 === rec2.days ? rec2.step : LADDER.indexOf(days2)) : null;
  // The other reports on the same case this punishment answers too: the player's, on the platform, waiting.
  if (body.also != null && (!Array.isArray(body.also) || body.also.length > 20)) throw new ApiError(400, 'bad_report');
  const also = [...new Set((body.also || []).map(x => integer(x, 1, Number.MAX_SAFE_INTEGER, 'bad_report')))].filter(x => x !== id);
  for (const other of also) {
    const o = await read(other);
    if (!o || o.target.toLowerCase() !== row.target.toLowerCase() || o.platform !== row.platform || o.punishment_id
      || o.appeal_status === 'open' || !['new', 'work'].includes(o.status)) throw new ApiError(409, 'report_changed');
  }
  // On W3Battle the site mute is the longer of the two terms; the punishment with it carries it.
  const target = row.platform === 'bnet' ? await targetRow(ctx, row.target) : null, rank = authorityRank(ctx.user.role);
  const longer = both && (days2 === -1 || (days !== -1 && days2 > days));
  const until = row.platform === 'bnet' && !longer ? muteOf(ctx, target, days, rank) : 0;
  const until2 = row.platform === 'bnet' && longer ? muteOf(ctx, target, days2, rank) : 0;
  const k = key(), k2 = key(), inWrite = reach(ctx, 'web_mod_reports'), guard = authority(ctx);
  const said = term(days, reasons[0], kind)[1] + (both && (days || days2) ? ' + ' + term(days2, 'leave', 'ban')[1] : '');
  const [made] = await ctx.db.batch([
    ctx.db.prepare(`INSERT INTO web_mod_punishments(key,game_id,platform,target,step,days,by_id,until,created_at,kind)
      SELECT ?,?,?,?,?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM web_mod_reports WHERE id=? AND game_id=? AND updated_at=? AND punishment_id IS NULL
        AND appeal_status IS NOT 'open' AND ${inWrite.sql}) AND ${guard.sql}`)
      .bind(k, ctx.game, row.platform, row.target, step, days, ctx.user.id, until, ctx.now, kind, id, ctx.game, opened, ...inWrite.values, ...guard.values),
    ...(both ? [ctx.db.prepare(`INSERT INTO web_mod_punishments(key,game_id,platform,target,step,days,by_id,until,created_at,kind,with_id)
      SELECT ?,?,?,?,?,?,?,?,?,'ban',id FROM web_mod_punishments WHERE key=?`)
      .bind(k2, ctx.game, row.platform, row.target, step2, days2, ctx.user.id, until2, ctx.now, k)] : []),
    ...(until ? [muteWrite(ctx, target, until, `#${id}: ${said}`, k, ctx.user.id)] : []),
    ...(until2 ? [muteWrite(ctx, target, until2, `#${id}: ${said}`, k2, ctx.user.id)] : []),
    ctx.db.prepare(`UPDATE web_mod_reports SET status='resolved',resolution=?,handled_by=?,handled_at=?,updated_at=MAX(?,updated_at+1),
      punishment_id=(SELECT id FROM web_mod_punishments WHERE key=?) WHERE id=? AND EXISTS(SELECT 1 FROM web_mod_punishments WHERE key=?)`)
      .bind(answer, ctx.user.id, ctx.now, ctx.now, k, id, k),
    ...(also.length ? [ctx.db.prepare(`UPDATE web_mod_reports SET status='resolved',resolution=?,handled_by=?,handled_at=?,updated_at=MAX(?,updated_at+1),
      punishment_id=(SELECT id FROM web_mod_punishments WHERE key=?) WHERE id IN (SELECT value FROM json_each(?)) AND game_id=? AND punishment_id IS NULL
      AND status IN ('new','work') AND appeal_status IS NOT 'open' AND ${inWrite.sql} AND EXISTS(SELECT 1 FROM web_mod_punishments WHERE key=?)`)
      .bind(answer, ctx.user.id, ctx.now, ctx.now, k, JSON.stringify(also), ctx.game, ...inWrite.values, k)] : []),
    ctx.db.prepare(`INSERT INTO web_audit(actor_id,game_id,action,target,details,created_at) SELECT ?,?,?,?,?,?
      WHERE EXISTS(SELECT 1 FROM web_mod_punishments WHERE key=?)`)
      .bind(ctx.user.id, ctx.game, 'punish.give', row.target, `#${id}${also.map(x => ', #' + x).join('')} ${row.platform}: ${said}${until || until2 ? ', muted' : ''}`, ctx.now, k),
  ]);
  if (!made.meta.changes) throw new ApiError(409, 'report_changed');
  return { ok: true };
}

// Taking a punishment back lifts the site mute it set, if that mute is still the one it set.
// Taken back by the staff (a wrong term, say), the reports it answered are free for another one;
// an appeal granted leaves them with it, marked as taken back.
async function lift(ctx, p, actorId, action, details, free = false) {
  await ctx.db.batch([
    ctx.db.prepare(`UPDATE web_users SET mute_until=0,mute_reason='' WHERE battletag=? AND ?>0 AND mute_until=?
      AND EXISTS(SELECT 1 FROM web_mod_punishments WHERE id=? AND cancelled_at IS NULL)`).bind(p.target, p.until, p.until, p.id),
    ...(free ? [ctx.db.prepare(`UPDATE web_mod_reports SET punishment_id=NULL,updated_at=MAX(?,updated_at+1) WHERE punishment_id=?
      AND EXISTS(SELECT 1 FROM web_mod_punishments WHERE id=? AND cancelled_at IS NULL)`).bind(ctx.now, p.id, p.id)] : []),
    ctx.db.prepare('UPDATE web_mod_punishments SET cancelled_at=?,cancelled_by=? WHERE id=? AND cancelled_at IS NULL').bind(ctx.now, actorId, p.id),
    ctx.db.prepare(`INSERT INTO web_audit(actor_id,game_id,action,target,details,created_at) SELECT ?,?,?,?,?,? WHERE changes()>0`)
      .bind(actorId, ctx.game, action, p.target, details, ctx.now),
  ]);
}
export async function cancelPunishment(ctx, body, reach) {
  requireStaff(ctx);
  requirePosting(ctx);
  const id = integer(body?.id, 1, Number.MAX_SAFE_INTEGER), seen = reach(ctx, 'p');
  const p = await ctx.db.prepare(`SELECT p.* FROM web_mod_punishments p WHERE p.id=? AND p.game_id=? AND ${seen.sql}`).bind(id, ctx.game, ...seen.values).first();
  if (!p) throw new ApiError(404, 'punishment_not_found');
  if (p.cancelled_at) throw new ApiError(409, 'already_cancelled');
  if (p.days === -1 && !isAdmin(ctx.user)) throw new ApiError(403, 'forbidden');
  await requireOutrank(ctx, p.by_id);
  // One decision: its mute and its ban are taken back together, the second first, then the report is free.
  const lead = p.with_id ? await ctx.db.prepare('SELECT * FROM web_mod_punishments WHERE id=?').bind(p.with_id).first() : p;
  for (const s of await pairOf(ctx, lead)) await lift(ctx, s, ctx.user.id, 'punish.cancel', `#${s.id}: ${term(s.days, null, s.kind)[1]}`);
  if (!lead.cancelled_at) await lift(ctx, lead, ctx.user.id, 'punish.cancel', `#${lead.id}: ${term(lead.days, null, lead.kind)[1]}`, true);
  return { ok: true };
}
// An appeal granted takes the report's punishment back.
export async function cancelForReport(ctx, reportId) {
  const p = await ctx.db.prepare(`SELECT p.* FROM web_mod_punishments p JOIN web_mod_reports r ON r.punishment_id=p.id
    WHERE r.id=? AND p.cancelled_at IS NULL`).bind(reportId).first();
  if (!p) return;
  for (const s of await pairOf(ctx, p)) await lift(ctx, s, ctx.user.id, 'punish.cancel', `#${s.id}: ${term(s.days, null, s.kind)[1]} (appeal #${reportId})`);
  await lift(ctx, p, ctx.user.id, 'punish.cancel', `#${p.id}: ${term(p.days, null, p.kind)[1]} (appeal #${reportId})`);
}
// The second punishment of a decision, if it has one standing.
const pairOf = async (ctx, lead) => (await ctx.db.prepare('SELECT * FROM web_mod_punishments WHERE with_id=? AND cancelled_at IS NULL').bind(lead.id).all()).results;

// The W3Battle auto-moderation, when the admins have turned it on: once at least three players,
// each from a game they played with the reported player, in at least two different games, have
// reports on them waiting within a week, the site gives the recommended term (at most 7 days) and
// resolves those reports. The reported player may appeal as usual. Never on a member of the staff.
export async function autoSetting(ctx) {
  const row = await ctx.db.prepare('SELECT auto_bnet FROM web_mod_settings WHERE game_id=?').bind(ctx.game).first();
  return { bnet: row?.auto_bnet === 1 };
}
export async function setAuto(ctx, body) {
  requireStaff(ctx, 'admin');
  requirePosting(ctx);
  if (typeof body?.bnet !== 'boolean') throw new ApiError(400, 'bad_setting');
  const on = body.bnet ? 1 : 0, guard = authority(ctx, 2);
  await moderatedWrite(ctx, ctx.db.prepare(`INSERT INTO web_mod_settings(game_id,auto_bnet,updated_by,updated_at) SELECT ?,?,?,? WHERE ${guard.sql}
    ON CONFLICT(game_id) DO UPDATE SET auto_bnet=excluded.auto_bnet,updated_by=excluded.updated_by,updated_at=excluded.updated_at
    WHERE web_mod_settings.auto_bnet<>excluded.auto_bnet`).bind(ctx.game, on, ctx.user.id, ctx.now, ...guard.values),
  on ? 'punish.auto_on' : 'punish.auto_off', 'W3Battle', '', { allowEmpty: true });
  return { ok: true, auto: await autoSetting(ctx) };
}
export async function autoModerate(ctx, tag) {
  if (!(await autoSetting(ctx)).bnet) return null;
  const since = ctx.now - AUTO_WINDOW, owners = JSON.stringify(ownerIds(ctx.env));
  const waiting = `FROM web_mod_reports WHERE game_id=? AND target=? AND platform='bnet' AND status IN ('new','work') AND punishment_id IS NULL
    AND match_id IS NOT NULL AND appeal_status IS NULL AND created_at>=?`;
  const enough = `(SELECT COUNT(DISTINCT reporter_id) ${waiting})>=? AND (SELECT COUNT(DISTINCT match_id) ${waiting})>=?
    AND NOT EXISTS(SELECT 1 FROM web_users t WHERE t.battletag=? AND (t.role IS NOT NULL OR t.id IN (SELECT value FROM json_each(?))))
    AND EXISTS(SELECT 1 FROM web_mod_settings WHERE game_id=? AND auto_bnet=1)`;
  const args = [ctx.game, tag, since, AUTO_REPORTERS, ctx.game, tag, since, AUTO_GAMES, tag, owners, ctx.game];
  const rec = recommendation((await offences(ctx, [tag])).get(tag.toLowerCase() + ' bnet') || [], 'bnet', null);
  const target = await targetRow(ctx, tag), until = muteOf(ctx, target, rec.days, 0), k = key(), [ru, en] = term(rec.days);
  const [made] = await ctx.db.batch([
    ctx.db.prepare(`INSERT INTO web_mod_punishments(key,game_id,platform,target,step,days,by_id,until,created_at)
      SELECT ?,?,'bnet',?,?,?,NULL,?,? WHERE ${enough}`).bind(k, ctx.game, tag, rec.step, rec.days, until, ctx.now, ...args),
    ...(until ? [muteWrite(ctx, target, until, `W3Battle auto-moderation: ${en}`, k, null)] : []),
    ctx.db.prepare(`UPDATE web_mod_reports SET status='resolved',resolution=?,handled_by=NULL,handled_at=?,updated_at=MAX(?,updated_at+1),
      punishment_id=(SELECT id FROM web_mod_punishments WHERE key=?) WHERE id IN (SELECT id ${waiting})
      AND EXISTS(SELECT 1 FROM web_mod_punishments WHERE key=?)`)
      .bind(`Автомодерация W3Battle: ${ru}. / W3Battle auto-moderation: ${en}.`, ctx.now, ctx.now, k, ctx.game, tag, since, k),
    ctx.db.prepare(`INSERT INTO web_audit(actor_id,game_id,action,target,details,created_at) SELECT NULL,?,?,?,?,?
      WHERE EXISTS(SELECT 1 FROM web_mod_punishments WHERE key=?)`)
      .bind(ctx.game, 'punish.auto', tag, `bnet: ${en}${until ? ', muted' : ''}`, ctx.now, k),
  ]);
  return made.meta.changes ? { days: rec.days } : null;
}
