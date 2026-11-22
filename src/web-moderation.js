import { ApiError, gameFrom, integer, json, rateLimit, readJson, requirePosting, requireStaff, requireUser, textField } from './web-common.js';
import { authority, moderatedWrite } from './web-admin-mutations.js';
import { authorityRank, ownerIds, refreshIdentity } from './web-auth-identity.js';

// The Moderation page, by platform (W3Champions, Battle.net). Rules: for each platform one
// Markdown text per language, written by the admins and read by everyone. Reports: a signed-in player reports another player (a reason, what
// happened, on which platform, the game if there was one: a game can be named only by one who
// played in it, against another who played in it); the staff see the queue, take a report in work,
// resolve or reject it and leave an answer the reporter reads. The reporter sees their own
// reports and nothing else; the reported player is never told who reported them.
export const REASONS = Object.freeze(['insult', 'leave', 'cheat', 'teaming', 'other']);
export const STATUSES = Object.freeze(['new', 'work', 'resolved', 'rejected']);
export const PLATFORMS = Object.freeze(['w3c', 'bnet']);
// Reports a player may file in a day, and how many of theirs may wait for an answer at once.
export const REPORTS_A_DAY = 5, PER_PAGE = 30;
const MAX_RULES = 20000, MAX_TEXT = 2000, MAX_ANSWER = 500, DAY = 86400000;
const isAdmin = user => ['admin', 'owner'].includes(user?.role);

function cleanText(value, max, code) {
  if (value == null || value === '') return '';
  if (typeof value !== 'string' || value.length > max) throw new ApiError(400, code);
  const text = value.replace(/\r\n?/g, '\n').replace(/[ \t]+$/gm, '').replace(/^\n+|\s+$/g, '');
  if (/[\x00-\x08\x0b-\x1f\x7f]/.test(text)) throw new ApiError(400, code);
  return text;
}

async function rules(ctx) {
  const { results } = await ctx.db.prepare(`SELECT r.platform,r.text_ru,r.text_en,r.updated_at,u.battletag FROM web_mod_rules r
    LEFT JOIN web_users u ON u.id=r.user_id WHERE r.game_id=?`).bind(ctx.game).all();
  const staff = isAdmin(ctx.user), rows = new Map(results.map(r => [r.platform, r]));
  return { platforms: Object.fromEntries(PLATFORMS.map(platform => {
    const row = rows.get(platform);
    return [platform, { ru: row?.text_ru || '', en: row?.text_en || '', updated: row?.updated_at || 0,
      ...(staff ? { by: row?.battletag || null } : {}) }];
  })), canEdit: staff };
}

async function saveRules(ctx, body) {
  requireStaff(ctx, 'admin');
  requirePosting(ctx);
  // Both texts are sent, an empty one too: a text left out would be taken for one removed.
  if (!body || typeof body !== 'object' || Array.isArray(body) || typeof body.ru !== 'string' || typeof body.en !== 'string')
    throw new ApiError(400, 'bad_rules');
  if (!PLATFORMS.includes(body.platform)) throw new ApiError(400, 'bad_platform');
  const platform = body.platform, ru = cleanText(body.ru, MAX_RULES, 'bad_rules'), en = cleanText(body.en, MAX_RULES, 'bad_rules');
  // The edit applies only to the text the editor opened; each edit moves the stamp forward.
  const opened = integer(body.updated ?? 0, 0, Number.MAX_SAFE_INTEGER, 'bad_rules'), guard = authority(ctx, 2);
  // The first text is written where there is none yet; two admins writing it at once: the second finds it there.
  const write = opened === 0
    ? ctx.db.prepare(`INSERT INTO web_mod_rules(game_id,platform,text_ru,text_en,user_id,updated_at) SELECT ?,?,?,?,?,?
        WHERE NOT EXISTS(SELECT 1 FROM web_mod_rules WHERE game_id=? AND platform=?) AND ${guard.sql}`)
      .bind(ctx.game, platform, ru, en, ctx.user.id, Math.max(ctx.now, 1), ctx.game, platform, ...guard.values)
    : ctx.db.prepare(`UPDATE web_mod_rules SET text_ru=?,text_en=?,user_id=?,updated_at=MAX(?,updated_at+1)
        WHERE game_id=? AND platform=? AND updated_at=? AND ${guard.sql}`)
      .bind(ru, en, ctx.user.id, ctx.now, ctx.game, platform, opened, ...guard.values);
  let changed = 0;
  try {
    changed = await moderatedWrite(ctx, write, 'rules.save', 'rules', `${platform}: ru ${ru.length}, en ${en.length}`, { allowEmpty: true });
  } catch (error) {
    if (error instanceof ApiError || !/UNIQUE/i.test(String(error?.message))) throw error;
  }
  if (!changed) throw new ApiError(409, 'rules_changed');
  return { ok: true, ...(await rules(ctx)) };
}

// The reported player as the ladder or the site spells the name.
async function reportedPlayer(ctx, battletag) {
  const tag = textField(battletag, 64, 'bad_battletag');
  if (!/^[^\s\x00-\x1f\x7f#]{1,32}#\d{3,12}$/u.test(tag)) throw new ApiError(400, 'bad_battletag');
  const row = await ctx.db.prepare(`SELECT battletag FROM web_users WHERE battletag=?
    UNION ALL SELECT battletag FROM players WHERE battletag=? LIMIT 1`).bind(tag, tag).first();
  if (!row) throw new ApiError(404, 'user_not_found');
  return row.battletag;
}

// A game is named by its number or by the address of its page: a rated match, or a game the
// hosting bot recorded that has none (the history shows both, src/match-history.js). With it
// come its platform (a game read from W3Champions is W3Champions', every other one Battle.net's)
// and the BattleTags of those who played in it, in lower case.
async function reportedMatch(ctx, value) {
  if (value == null || value === '') return null;
  let id = textField(value, 300, 'invalid_match_id');
  const inAddress = /\/match\/([^/?#\s]+)/.exec(id);
  if (inAddress) { try { id = decodeURIComponent(inAddress[1]); } catch { throw new ApiError(400, 'invalid_match_id'); } }
  if (id.length > 128) throw new ApiError(400, 'invalid_match_id');
  const row = await ctx.db.prepare(`SELECT m.id,EXISTS(SELECT 1 FROM w3c_imports w WHERE w.match_id=m.id) AS w3c
    FROM matches m WHERE m.id=? UNION ALL SELECT g.id,0 FROM bot_games g WHERE g.id=? AND g.is_test=0 LIMIT 1`).bind(id, id).first();
  if (!row) throw new ApiError(404, 'match_not_found');
  const { results } = await ctx.db.prepare(`SELECT p.battletag FROM match_players mp JOIN players p ON p.id=mp.player_id WHERE mp.match_id=?
    UNION SELECT p.battletag FROM bot_game_players gp JOIN players p ON p.id=gp.player_id JOIN bot_games g ON g.id=gp.game_id
      WHERE gp.role='player' AND (g.id=? OR g.ladder_match_id=?)`).bind(row.id, row.id, row.id).all();
  return { id: row.id, platform: row.w3c ? 'w3c' : 'bnet', players: new Set(results.map(r => r.battletag.toLowerCase())) };
}

const ownView = r => ({ id: r.id, platform: r.platform, target: r.target, reason: r.reason, text: r.text, match: r.match_id || null,
  status: r.status, answer: r.resolution, created: r.created_at,
  decided: ['resolved', 'rejected'].includes(r.status) ? r.handled_at : null });
const staffView = r => ({ ...ownView(r), by: r.reporter, handler: r.handler || null, handled: r.handled_at || null,
  updated: r.updated_at });

async function file(ctx, body) {
  const user = requireUser(ctx);
  requirePosting(ctx);
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new ApiError(400, 'bad_report');
  if (!REASONS.includes(body.reason)) throw new ApiError(400, 'bad_reason');
  if (!PLATFORMS.includes(body.platform)) throw new ApiError(400, 'bad_platform');
  const text = cleanText(body.text, MAX_TEXT, 'bad_text');
  if (text.length < 10) throw new ApiError(400, 'bad_text');
  const target = await reportedPlayer(ctx, body.battletag);
  if (target.toLowerCase() === user.bt.toLowerCase()) throw new ApiError(400, 'self');
  const match = await reportedMatch(ctx, body.match);
  // A report from a game is its player's, on another of its players.
  if (match && !match.players.has(user.bt.toLowerCase())) throw new ApiError(403, 'not_in_game');
  if (match && !match.players.has(target.toLowerCase())) throw new ApiError(400, 'target_not_in_game');
  if (await ctx.db.prepare(`SELECT 1 FROM web_mod_reports WHERE reporter_id=? AND game_id=? AND target=?
    AND status IN ('new','work')`).bind(user.id, ctx.game, target).first()) throw new ApiError(409, 'report_open');
  await rateLimit(ctx, 'mod_report', REPORTS_A_DAY, DAY);
  const [result] = await ctx.db.batch([ctx.db.prepare(`INSERT INTO web_mod_reports(game_id,reporter_id,platform,target,reason,text,
    match_id,created_at,updated_at) SELECT ?,?,?,?,?,?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM web_mod_reports
      WHERE reporter_id=? AND game_id=? AND target=? AND status IN ('new','work')) RETURNING *`)
    // The game named decides the platform, whatever the form said.
    .bind(ctx.game, user.id, match?.platform ?? body.platform, target, body.reason, text, match?.id ?? null, ctx.now, ctx.now,
      user.id, ctx.game, target)]);
  if (!result.results.length) throw new ApiError(409, 'report_open');
  return { ok: true, report: ownView(result.results[0]) };
}

async function mine(ctx) {
  const user = requireUser(ctx);
  const { results } = await ctx.db.prepare(`SELECT * FROM web_mod_reports WHERE reporter_id=? AND game_id=?
    ORDER BY id DESC LIMIT 50`).bind(user.id, ctx.game).all();
  return { reports: results.map(ownView), reasons: REASONS, platforms: PLATFORMS, perDay: REPORTS_A_DAY };
}

// What a member of the staff may see and handle: never a report on themselves, and a report
// on a member of the staff goes to the admins. Evaluated inside the write as well.
function reach(ctx, alias = 'r') {
  const owners = JSON.stringify(ownerIds(ctx.env));
  return { sql: `NOT EXISTS(SELECT 1 FROM web_users t WHERE t.battletag=${alias}.target
      AND (t.id=? OR (?<3 AND (t.role IS NOT NULL OR t.id IN (SELECT value FROM json_each(?))))))`,
  values: [ctx.user.id, authorityRank(ctx.user.role), owners] };
}

const QUEUE = `SELECT r.*,u.battletag AS reporter,h.battletag AS handler FROM web_mod_reports r
  JOIN web_users u ON u.id=r.reporter_id LEFT JOIN web_users h ON h.id=r.handled_by`;

async function queue(ctx) {
  requireStaff(ctx);
  const q = ctx.url.searchParams, status = q.get('status') || '', platform = q.get('platform') || '', query = (q.get('q') || '').trim();
  if ((status && !STATUSES.includes(status)) || (platform && !PLATFORMS.includes(platform)) || query.length > 200)
    throw new ApiError(400, 'invalid_filter');
  const raw = q.get('page') || '1';
  if (!/^[1-9]\d{0,8}$/.test(raw)) throw new ApiError(400, 'invalid_page');
  // The numbers by status are those of the platform chosen.
  const seen = reach(ctx), base = `r.game_id=? AND ${seen.sql}${platform ? ' AND r.platform=?' : ''}`,
    values = [ctx.game, ...seen.values, ...(platform ? [platform] : [])];
  const counts = Object.fromEntries(STATUSES.map(s => [s, 0]));
  for (const row of (await ctx.db.prepare(`SELECT r.status,COUNT(*) AS n FROM web_mod_reports r WHERE ${base}
    GROUP BY r.status`).bind(...values).all()).results) counts[row.status] = row.n;
  const where = `${base}${status ? ' AND r.status=?' : ''} AND instr(lower(r.target||' '||u.battletag||' '||r.text),lower(?))>0`;
  const filter = [...values, ...(status ? [status] : []), query];
  const { total } = await ctx.db.prepare(`SELECT COUNT(*) AS total FROM web_mod_reports r
    JOIN web_users u ON u.id=r.reporter_id WHERE ${where}`).bind(...filter).first();
  const pages = Math.max(1, Math.ceil(total / PER_PAGE)), page = Math.min(Number(raw), pages);
  const { results } = await ctx.db.prepare(`${QUEUE} WHERE ${where} ORDER BY r.id DESC LIMIT ? OFFSET ?`)
    .bind(...filter, PER_PAGE, (page - 1) * PER_PAGE).all();
  return { reports: results.map(staffView), counts, total, page, pages, canRules: isAdmin(ctx.user) };
}

async function handle(ctx, body) {
  requireStaff(ctx);
  requirePosting(ctx);
  const id = integer(body?.id, 1, Number.MAX_SAFE_INTEGER);
  if (!STATUSES.includes(body.status)) throw new ApiError(400, 'bad_status');
  const answer = cleanText(body.answer, MAX_ANSWER, 'bad_answer');
  const seen = reach(ctx), inWrite = reach(ctx, 'web_mod_reports'), guard = authority(ctx);
  const read = () => ctx.db.prepare(`${QUEUE} WHERE r.id=? AND r.game_id=? AND ${seen.sql}`).bind(id, ctx.game, ...seen.values).first();
  const row = await read();
  if (!row) throw new ApiError(404, 'report_not_found');
  const opened = body.updated == null ? row.updated_at : integer(body.updated, 0, Number.MAX_SAFE_INTEGER, 'bad_report');
  if (opened !== row.updated_at) throw new ApiError(409, 'report_changed');
  if (body.status === row.status && answer === row.resolution) return { ok: true, report: staffView(row) };
  const changed = await moderatedWrite(ctx, ctx.db.prepare(`UPDATE web_mod_reports SET status=?,resolution=?,handled_by=?,
    handled_at=?,updated_at=MAX(?,updated_at+1) WHERE id=? AND game_id=? AND updated_at=? AND ${inWrite.sql} AND ${guard.sql}`)
    .bind(body.status, answer, ctx.user.id, ctx.now, ctx.now, id, ctx.game, opened, ...inWrite.values, ...guard.values),
  'report.' + body.status, row.target, `#${id}${answer ? ' ' + answer : ''}`, { allowEmpty: true });
  if (!changed) throw new ApiError(409, 'report_changed');
  return { ok: true, report: staffView(await read()) };
}

// For the bell (src/web-notify.js): to the staff, the reports that wait for someone to take
// them; to a reporter, the decision on theirs.
export async function reportNotices(ctx, user, seen, since) {
  const out = [];
  if (authorityRank(user.role) >= 1) {
    const mineToSee = reach({ ...ctx, user });
    for (const r of (await ctx.db.prepare(`SELECT r.id,r.platform,r.target,r.reason,r.created_at,u.battletag AS reporter FROM web_mod_reports r
      JOIN web_users u ON u.id=r.reporter_id WHERE r.game_id=? AND r.status='new' AND r.created_at>? AND r.reporter_id<>?
      AND ${mineToSee.sql} ORDER BY r.id DESC LIMIT 20`).bind(ctx.game, since, user.id, ...mineToSee.values).all()).results)
      out.push({ kind: 'report_new', at: r.created_at, by: r.reporter, text: '',
        report: { id: r.id, platform: r.platform, target: r.target, reason: r.reason }, new: r.created_at > seen });
  }
  for (const r of (await ctx.db.prepare(`SELECT id,platform,target,status,resolution,handled_at FROM web_mod_reports
    WHERE reporter_id=? AND game_id=? AND status IN ('resolved','rejected') AND handled_at>? AND handled_by<>?
    ORDER BY handled_at DESC LIMIT 20`).bind(user.id, ctx.game, since, user.id).all()).results)
    out.push({ kind: 'report_done', at: r.handled_at, by: null, text: r.resolution,
      report: { id: r.id, platform: r.platform, target: r.target, status: r.status }, new: r.handled_at > seen });
  return out;
}

export async function moderationRoute(context) {
  const path = context.url.pathname;
  if (!path.startsWith('/moderation/')) return null;
  const ctx = { ...context, game: gameFrom(context.url) };
  await refreshIdentity(ctx);
  const name = path.slice('/moderation/'.length);
  if (ctx.request.method === 'GET' || ctx.request.method === 'HEAD') {
    if (name === 'rules') return json(await rules(ctx));
    if (name === 'mine') return json(await mine(ctx));
    if (name === 'queue') return json(await queue(ctx));
    throw new ApiError(404, 'not_found');
  }
  if (name === 'rules') return json(await saveRules(ctx, await readJson(ctx.request, 262144)));
  if (name === 'report') return json(await file(ctx, await readJson(ctx.request)));
  if (name === 'handle') return json(await handle(ctx, await readJson(ctx.request)));
  throw new ApiError(404, 'not_found');
}
