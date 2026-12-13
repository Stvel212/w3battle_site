import { ApiError, gameFrom, integer, json, rateLimit, readJson, requirePosting, requireStaff, requireUser, textField } from './web-common.js';
import { authority, moderatedWrite } from './web-admin-mutations.js';
import { authorityRank, ownerIds, refreshIdentity, modPlatform, requireOutrank } from './web-auth-identity.js';
import { pastFor, pastImport, pastList } from './web-moderation-history.js';
import { reasonsOf } from './web-moderation-punish.js';
import { modStats } from './web-moderation-stats.js';
import { replayLink, replayView, reportReplayChat, reportReplayFile, stageMoves, stageReplay, takeStage, uploadReportReplay } from './web-moderation-replay.js';
import { autoModerate, autoSetting, cancelForReport, cancelPunishment, punish, punishmentsFor, setAuto } from './web-moderation-punish.js';
import {changeGameBan,gameBanList} from './game-ban-moderation.js';

// The Moderation page, by platform (W3Champions, Battle.net). Rules: for each platform one
// Markdown text per language, written by the admins and read by everyone. Reports: a signed-in player reports another player (a reason, what
// happened, on which platform, the game if there was one: a game can be named only by one who
// played in it, against another who played in it); the staff see the queue, take a report in work,
// resolve or reject it and leave an answer the reporter reads. The reporter sees their own
// reports. The reported player is never told who reported them, and learns of a report only
// when it is resolved against them: then they see what it said and the staff's answer, and may
// appeal once. An appeal is answered by another member of the staff than the one who decided
// the report (and than the one who filed it); while it waits, the report's status stays.
// As the rules' sections name them (§2 to §8), in their order; 'insult' is toxicity (§6).
export const REASONS = Object.freeze(['manipulation', 'teaming', 'remake', 'leave', 'insult', 'smurf', 'pause', 'cheat', 'other']);
export const STATUSES = Object.freeze(['new', 'work', 'resolved', 'rejected']);
export const PLATFORMS = Object.freeze(['w3c', 'bnet']);
export const APPEAL_DECISIONS = Object.freeze(['granted', 'denied']);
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

// To its author a report shows its status and whether an appeal overturned the decision, not the appeal itself.
// A report's punishment as the players see it: its term, mute or ban, and whether it was taken back; never who gave it.
const punView = r => r.pun_days == null ? null : { days: r.pun_days, kind: r.pun_kind || null, cancelled: !!r.pun_cancelled,
  ...(r.pun2_days == null ? {} : { second: { days: r.pun2_days, kind: r.pun2_kind || 'ban' } }) };
// To its author: the report, the answer and the punishment it was given.
const ownView = r => ({ id: r.id, platform: r.platform, target: r.target, reason: r.reason, reasons: reasonsOf(r), text: r.text, match: r.match_id || null, replay: replayView(r),
  status: r.status, answer: r.resolution, created: r.created_at, punishment: punView(r),
  decided: ['resolved', 'rejected'].includes(r.status) ? r.handled_at : null, overturned: r.appeal_status === 'granted' });
const appealView = r => r.appeal_at ? { text: r.appeal_text, at: r.appeal_at, status: r.appeal_status, answer: r.appeal_answer,
  decided: r.appeal_decided_at || null } : null;
// To the player it was decided against: what the report said, who filed it (the owner's choice) and the
// answer, the punishment it was given with its term, mute or ban; never who decided it.
const againstView = r => ({ id: r.id, platform: r.platform, reason: r.reason, reasons: reasonsOf(r), text: r.text, match: r.match_id || null,
  by: r.reporter_tag ? String(r.reporter_tag).split('#')[0] : null,
  punishment: punView(r), answer: r.resolution, decided: r.handled_at, appeal: appealView(r) });
// The reports as againstView reads them: with their author's name and their punishment.
const AGAINST = `SELECT r.*,u.battletag AS reporter_tag,p.days AS pun_days,p.kind AS pun_kind,p.cancelled_at AS pun_cancelled,
  p2.days AS pun2_days,p2.kind AS pun2_kind
  FROM web_mod_reports r LEFT JOIN web_users u ON u.id=r.reporter_id LEFT JOIN web_mod_punishments p ON p.id=r.punishment_id
  LEFT JOIN web_mod_punishments p2 ON p2.id=(SELECT MIN(id) FROM web_mod_punishments WHERE with_id=p.id)`;
// Who may answer an appeal: not the one who decided the report, not the one who filed it.
const mayJudge = (r, user) => r.appeal_status === 'open' && r.handled_by !== user.id && r.reporter_id !== user.id;
const staffView = (r, user) => ({ ...ownView(r), by: r.reporter, handler: r.handler || null, handled: r.handled_at || null,
  updated: r.updated_at, appeal: r.appeal_at ? { ...appealView(r), judge: r.judge || null } : null, canJudge: mayJudge(r, user) });

// One form may report several players of one game, each for their own reason: `reports`, up to
// MAX_TOGETHER of them, share the platform, the game and the replay; each becomes a report of its own,
// decided and punished on its own. A form with one player may give it at the top level, as before.
const MAX_TOGETHER = 4;
async function file(ctx, body) {
  const user = requireUser(ctx);
  requirePosting(ctx);
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new ApiError(400, 'bad_report');
  const many = body.reports !== undefined;
  if (many && (!Array.isArray(body.reports) || !body.reports.length || body.reports.length > MAX_TOGETHER)) throw new ApiError(400, 'bad_report');
  const items = many ? body.reports : [body];
  if (!PLATFORMS.includes(body.platform)) throw new ApiError(400, 'bad_platform');
  const match = await reportedMatch(ctx, body.match), link = replayLink(body.replay);
  // A report from a game is its player's, on another of its players.
  if (match && !match.players.has(user.bt.toLowerCase())) throw new ApiError(403, 'not_in_game');
  const wanted = [];
  for (const item of items) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) throw new ApiError(400, 'bad_report');
    // One offence or several (toxicity and leaving, say), each once; the first is the report's `reason`.
    const reasons = item.reasons === undefined ? [item.reason] : item.reasons;
    if (!Array.isArray(reasons) || !reasons.length || reasons.length > REASONS.length || new Set(reasons).size !== reasons.length
      || !reasons.every(x => REASONS.includes(x))) throw new ApiError(400, 'bad_reason');
    const text = cleanText(item.text, MAX_TEXT, 'bad_text');
    if (text.length < 10) throw new ApiError(400, 'bad_text');
    const target = await reportedPlayer(ctx, item.battletag);
    if (target.toLowerCase() === user.bt.toLowerCase()) throw new ApiError(400, 'self');
    if (match && !match.players.has(target.toLowerCase())) throw new ApiError(400, 'target_not_in_game');
    if (wanted.some(w => w.target.toLowerCase() === target.toLowerCase())) throw new ApiError(400, 'same_player_twice');
    if (await ctx.db.prepare(`SELECT 1 FROM web_mod_reports WHERE reporter_id=? AND game_id=? AND target=?
      AND status IN ('new','work')`).bind(user.id, ctx.game, target).first()) throw new ApiError(409, 'report_open');
    wanted.push({ target, reason: reasons[0], reasons: reasons.length > 1 ? JSON.stringify(reasons) : null, text });
  }
  // The game named decides the platform, whatever the form said. A Battle.net report brings its replay,
  // one file for all the players of the form.
  const platform = match?.platform ?? body.platform;
  const stage = platform === 'bnet' && ctx.env.REPLAYS ? await takeStage(ctx, user, body.stage) : null;
  // The day's reports count each player: all of them go, or none.
  const used = await ctx.db.prepare('SELECT count,bucket FROM web_limits WHERE key=?').bind(`mod_report:${ctx.game}:${user.id}`).first();
  if ((used && used.bucket === Math.floor(ctx.now / DAY) ? used.count : 0) + wanted.length > REPORTS_A_DAY) throw new ApiError(429, 'rate_limited');
  for (let i = 0; i < wanted.length; i++) await rateLimit(ctx, 'mod_report', REPORTS_A_DAY, DAY);
  const results = await ctx.db.batch([...wanted.map(w => ctx.db.prepare(`INSERT INTO web_mod_reports(game_id,reporter_id,platform,target,reason,reasons,text,
    match_id,replay_link,replay_key,replay_name,replay_size,replay_chat_n,created_at,updated_at) SELECT ?,?,?,?,?,?,?,?,?,?,?,?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM web_mod_reports
      WHERE reporter_id=? AND game_id=? AND target=? AND status IN ('new','work')) RETURNING *`)
    .bind(ctx.game, user.id, platform, w.target, w.reason, w.reasons, w.text, match?.id ?? null, link, stage?.key ?? null, stage?.name ?? null,
      stage?.size ?? null, stage?.chat_n ?? null, ctx.now, ctx.now, user.id, ctx.game, w.target)), ...(stage ? stageMoves(ctx.db, stage, user) : [])]);
  const made = results.slice(0, wanted.length).map(r => r.results[0]).filter(Boolean);
  if (!made.length) throw new ApiError(409, 'report_open');
  // A W3Battle report may complete what the auto-moderation waits for (src/web-moderation-punish.js).
  const out = [];
  for (const report of made) {
    const auto = report.platform === 'bnet' ? await autoModerate(ctx, report.target) : null;
    out.push(ownView(auto ? await ctx.db.prepare('SELECT * FROM web_mod_reports WHERE id=?').bind(report.id).first() : report));
  }
  return { ok: true, report: out[0], reports: out };
}

async function mine(ctx) {
  const user = requireUser(ctx);
  const { results } = await ctx.db.prepare(`${AGAINST} WHERE r.reporter_id=? AND r.game_id=?
    ORDER BY r.id DESC LIMIT 50`).bind(user.id, ctx.game).all();
  // Reports resolved against the player, and those they have appealed whatever became of them since.
  const against = (await ctx.db.prepare(`${AGAINST} WHERE r.target=? AND r.game_id=?
    AND (r.status='resolved' OR r.appeal_at IS NOT NULL) ORDER BY r.id DESC LIMIT 50`).bind(user.bt, ctx.game).all()).results;
  return { reports: results.map(ownView), against: against.map(againstView), reasons: REASONS, platforms: PLATFORMS, perDay: REPORTS_A_DAY };
}

// The player a report was resolved against appeals, once. A mute or a ban does not stop them:
// that is what an appeal is for.
async function appeal(ctx, body) {
  const user = requireUser(ctx);
  const id = integer(body?.id, 1, Number.MAX_SAFE_INTEGER);
  const text = cleanText(body.text, MAX_TEXT, 'bad_text');
  if (text.length < 10) throw new ApiError(400, 'bad_text');
  const row = await ctx.db.prepare('SELECT * FROM web_mod_reports WHERE id=? AND game_id=? AND target=?').bind(id, ctx.game, user.bt).first();
  if (!row || (row.status !== 'resolved' && !row.appeal_at)) throw new ApiError(404, 'report_not_found');
  if (row.appeal_at) throw new ApiError(409, 'appeal_exists');
  await rateLimit(ctx, 'mod_appeal', REPORTS_A_DAY, DAY);
  const [result] = await ctx.db.batch([ctx.db.prepare(`UPDATE web_mod_reports SET appeal_text=?,appeal_at=?,appeal_status='open',
    updated_at=MAX(?,updated_at+1) WHERE id=? AND game_id=? AND target=? AND status='resolved' AND appeal_at IS NULL RETURNING *`)
    .bind(text, ctx.now, ctx.now, id, ctx.game, user.bt)]);
  if (!result.results.length) throw new ApiError(409, 'appeal_exists');
  return { ok: true, report: againstView(await ctx.db.prepare(`${AGAINST} WHERE r.id=?`).bind(id).first()) };
}

// What a member of the staff may see and handle: never a report on themselves, and a report
// on a member of the staff goes to the admins. Evaluated inside the write as well.
// A member of the staff for one platform sees and decides that platform's reports only.
function reach(ctx, alias = 'r') {
  const owners = JSON.stringify(ownerIds(ctx.env)), only = modPlatform(ctx.user);
  return { sql: `(NOT EXISTS(SELECT 1 FROM web_users t WHERE t.battletag=${alias}.target
      AND (t.id=? OR (?<3 AND (t.role IS NOT NULL OR t.id IN (SELECT value FROM json_each(?)))))) AND (? IS NULL OR ${alias}.platform=?))`,
  values: [ctx.user.id, authorityRank(ctx.user.role), owners, only, only] };
}

const QUEUE = `SELECT r.*,u.battletag AS reporter,h.battletag AS handler,j.battletag AS judge FROM web_mod_reports r
  JOIN web_users u ON u.id=r.reporter_id LEFT JOIN web_users h ON h.id=r.handled_by LEFT JOIN web_users j ON j.id=r.appeal_by`;

async function queue(ctx) {
  requireStaff(ctx);
  const q = ctx.url.searchParams, status = q.get('status') || '', platform = q.get('platform') || '', query = (q.get('q') || '').trim();
  // "appeal" in place of a status: the reports whose appeal waits for an answer.
  const appeals = status === 'appeal';
  if ((status && !appeals && !STATUSES.includes(status)) || (platform && !PLATFORMS.includes(platform)) || query.length > 200)
    throw new ApiError(400, 'invalid_filter');
  const raw = q.get('page') || '1';
  if (!/^[1-9]\d{0,8}$/.test(raw)) throw new ApiError(400, 'invalid_page');
  // The numbers by status are those of the platform chosen.
  const seen = reach(ctx), base = `r.game_id=? AND ${seen.sql}${platform ? ' AND r.platform=?' : ''}`,
    values = [ctx.game, ...seen.values, ...(platform ? [platform] : [])];
  const counts = Object.fromEntries(STATUSES.map(s => [s, 0]));
  for (const row of (await ctx.db.prepare(`SELECT r.status,COUNT(*) AS n FROM web_mod_reports r WHERE ${base}
    GROUP BY r.status`).bind(...values).all()).results) counts[row.status] = row.n;
  counts.appeal = (await ctx.db.prepare(`SELECT COUNT(*) AS n FROM web_mod_reports r WHERE ${base} AND r.appeal_status='open'`).bind(...values).first()).n;
  const where = `${base}${appeals ? " AND r.appeal_status='open'" : status ? ' AND r.status=?' : ''} AND instr(lower(r.target||' '||u.battletag||' '||r.text),lower(?))>0`;
  const filter = [...values, ...(status && !appeals ? [status] : []), query];
  const { total } = await ctx.db.prepare(`SELECT COUNT(*) AS total FROM web_mod_reports r
    JOIN web_users u ON u.id=r.reporter_id WHERE ${where}`).bind(...filter).first();
  const pages = Math.max(1, Math.ceil(total / PER_PAGE)), page = Math.min(Number(raw), pages);
  const { results } = await ctx.db.prepare(`${QUEUE} WHERE ${where} ORDER BY r.id DESC LIMIT ? OFFSET ?`)
    .bind(...filter, PER_PAGE, (page - 1) * PER_PAGE).all();
  // Beside each report, what is known of the player from before and from the site (src/web-moderation-history.js).
  // The file's history is of W3Champions alone (the owner, 2026-11-23): a Battle.net report has the site's
  // count and the Battle.net punishments given here.
  const known = await pastFor(ctx, results.map(r => r.target));
  const historyOf = r => {
    const h = known.get(r.target.toLowerCase());
    if (!h) return null;
    const { bnet, ...rest } = h;
    return r.platform === 'w3c' ? rest : { ...rest, punishments: bnet, reports: 0, reporters: 0, passedOn: 0 };
  };
  // And its punishment, or the term the site recommends for it.
  const punished = await punishmentsFor(ctx, results, reach);
  return { reports: results.map(r => ({ ...staffView(r, ctx.user), history: historyOf(r), ...punished.get(r.id) })),
    counts, total, page, pages, canRules: isAdmin(ctx.user), scope: modPlatform(ctx.user), auto: { ...(await autoSetting(ctx)), canSwitch: isAdmin(ctx.user) } };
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
  // While an appeal waits the report stays as it was decided: the appeal is answered first.
  if (row.appeal_status === 'open') throw new ApiError(409, 'appeal_open');
  if (body.status === row.status && answer === row.resolution) return { ok: true, report: staffView(row, ctx.user) };
  // A report punished on stays resolved while its punishment stands: taken back first (web-moderation-punish.js).
  const standing = `(punishment_id IS NULL OR EXISTS(SELECT 1 FROM web_mod_punishments p WHERE p.id=punishment_id AND p.cancelled_at IS NOT NULL))`;
  if (body.status !== 'resolved' && row.punishment_id
    && !(await ctx.db.prepare('SELECT cancelled_at FROM web_mod_punishments WHERE id=?').bind(row.punishment_id).first())?.cancelled_at)
    throw new ApiError(409, 'punished');
  // An answer rewritten under the same status leaves the report with the one who decided it:
  // who that is settles who may answer an appeal.
  const same = body.status === row.status;
  const changed = await moderatedWrite(ctx, ctx.db.prepare(`UPDATE web_mod_reports SET status=?,resolution=?,handled_by=?,
    handled_at=?,updated_at=MAX(?,updated_at+1) WHERE id=? AND game_id=? AND updated_at=? AND appeal_status IS NOT 'open'
    AND (?='resolved' OR ${standing}) AND ${inWrite.sql} AND ${guard.sql}`)
    .bind(body.status, answer, same ? row.handled_by : ctx.user.id, same ? row.handled_at : ctx.now, ctx.now, id, ctx.game, opened,
      body.status, ...inWrite.values, ...guard.values),
  'report.' + body.status, row.target, `#${id}${answer ? ' ' + answer : ''}`, { allowEmpty: true });
  if (!changed) throw new ApiError(409, 'report_changed');
  return { ok: true, report: staffView(await read(), ctx.user) };
}

// An appeal is answered by another member of the staff than the one who decided the report,
// and than the one who filed it: checked here and again inside the write.
async function judge(ctx, body) {
  requireStaff(ctx);
  requirePosting(ctx);
  const id = integer(body?.id, 1, Number.MAX_SAFE_INTEGER);
  if (!APPEAL_DECISIONS.includes(body.decision)) throw new ApiError(400, 'bad_decision');
  const answer = cleanText(body.answer, MAX_ANSWER, 'bad_answer');
  const seen = reach(ctx), inWrite = reach(ctx, 'web_mod_reports'), guard = authority(ctx);
  const read = () => ctx.db.prepare(`${QUEUE} WHERE r.id=? AND r.game_id=? AND ${seen.sql}`).bind(id, ctx.game, ...seen.values).first();
  const row = await read();
  if (!row) throw new ApiError(404, 'report_not_found');
  if (row.appeal_status !== 'open') throw new ApiError(409, 'no_appeal');
  if (row.handled_by === ctx.user.id) throw new ApiError(403, 'same_moderator');
  if (row.reporter_id === ctx.user.id) throw new ApiError(403, 'own_report');
  // Nor one who resolved or rejected it earlier, before somebody else moved it again (the log remembers).
  if (await ctx.db.prepare(`SELECT 1 FROM web_audit WHERE actor_id=? AND game_id=? AND action IN ('report.resolved','report.rejected')
    AND (details=? OR substr(details,1,?)=?)`).bind(ctx.user.id, ctx.game, '#' + id, String(id).length + 2, '#' + id + ' ').first())
    throw new ApiError(403, 'same_moderator');
  // Granting it takes the punishment back: one the judge may change.
  if (body.decision === 'granted' && row.punishment_id) {
    const p = await ctx.db.prepare('SELECT by_id FROM web_mod_punishments WHERE id=? AND cancelled_at IS NULL').bind(row.punishment_id).first();
    if (p) await requireOutrank(ctx, p.by_id);
  }
  const opened = body.updated == null ? row.updated_at : integer(body.updated, 0, Number.MAX_SAFE_INTEGER, 'bad_report');
  if (opened !== row.updated_at) throw new ApiError(409, 'report_changed');
  const changed = await moderatedWrite(ctx, ctx.db.prepare(`UPDATE web_mod_reports SET appeal_status=?,appeal_answer=?,appeal_by=?,
    appeal_decided_at=?,updated_at=MAX(?,updated_at+1) WHERE id=? AND game_id=? AND updated_at=? AND appeal_status='open'
    AND handled_by IS NOT ? AND reporter_id<>? AND ${inWrite.sql} AND ${guard.sql}`)
    .bind(body.decision, answer, ctx.user.id, ctx.now, ctx.now, id, ctx.game, opened, ctx.user.id, ctx.user.id, ...inWrite.values, ...guard.values),
  'appeal.' + body.decision, row.target, `#${id}${answer ? ' ' + answer : ''}`, { allowEmpty: true });
  if (!changed) throw new ApiError(409, 'report_changed');
  // An appeal granted takes the report's punishment back, and the mute it set.
  if (body.decision === 'granted') await cancelForReport(ctx, id);
  return { ok: true, report: staffView(await read(), ctx.user) };
}

// For the bell (src/web-notify.js): to the staff, the reports that wait for someone to take
// them and the appeals they may answer; to a reporter, the decision on theirs; to the player a
// report was resolved against, that it was (so that they can appeal) and the answer to their appeal.
export async function reportNotices(ctx, user, seen, since) {
  const out = [];
  if (authorityRank(user.role) >= 1) {
    const mineToSee = reach({ ...ctx, user });
    for (const r of (await ctx.db.prepare(`SELECT r.id,r.platform,r.target,r.reason,r.created_at,u.battletag AS reporter FROM web_mod_reports r
      JOIN web_users u ON u.id=r.reporter_id WHERE r.game_id=? AND r.status='new' AND r.created_at>? AND r.reporter_id<>?
      AND ${mineToSee.sql} ORDER BY r.id DESC LIMIT 20`).bind(ctx.game, since, user.id, ...mineToSee.values).all()).results)
      out.push({ kind: 'report_new', at: r.created_at, by: r.reporter, text: '',
        report: { id: r.id, platform: r.platform, target: r.target, reason: r.reason }, new: r.created_at > seen });
    for (const r of (await ctx.db.prepare(`SELECT r.id,r.platform,r.target,r.appeal_at FROM web_mod_reports r
      WHERE r.game_id=? AND r.appeal_status='open' AND r.appeal_at>? AND r.handled_by IS NOT ? AND r.reporter_id<>?
      AND ${mineToSee.sql} ORDER BY r.appeal_at DESC LIMIT 20`).bind(ctx.game, since, user.id, user.id, ...mineToSee.values).all()).results)
      out.push({ kind: 'appeal_new', at: r.appeal_at, by: r.target, text: '',
        report: { id: r.id, platform: r.platform, target: r.target }, new: r.appeal_at > seen });
  }
  for (const r of (await ctx.db.prepare(`SELECT id,platform,reason,status,resolution,handled_at,appeal_at,appeal_status,appeal_answer,appeal_decided_at
    FROM web_mod_reports WHERE target=? AND game_id=? AND ((status='resolved' AND appeal_at IS NULL AND handled_at>?)
      OR (appeal_status IN ('granted','denied') AND appeal_decided_at>?)) ORDER BY id DESC LIMIT 20`)
    .bind(user.bt, ctx.game, since, since).all()).results) {
    const decided = r.appeal_status === 'granted' || r.appeal_status === 'denied';
    out.push(decided ? { kind: 'appeal_done', at: r.appeal_decided_at, by: null, text: r.appeal_answer,
      report: { id: r.id, platform: r.platform, reason: r.reason, status: r.appeal_status }, new: r.appeal_decided_at > seen }
      : { kind: 'report_against', at: r.handled_at, by: null, text: r.resolution,
        report: { id: r.id, platform: r.platform, reason: r.reason }, new: r.handled_at > seen });
  }
  for (const r of (await ctx.db.prepare(`SELECT id,platform,target,status,resolution,handled_at FROM web_mod_reports
    WHERE reporter_id=? AND game_id=? AND status IN ('resolved','rejected') AND handled_at>? AND handled_by IS NOT ?
    ORDER BY handled_at DESC LIMIT 20`).bind(user.id, ctx.game, since, user.id).all()).results)
    out.push({ kind: 'report_done', at: r.handled_at, by: null, text: r.resolution,
      report: { id: r.id, platform: r.platform, target: r.target, status: r.status }, new: r.handled_at > seen });
  return out;
}

// The reports waiting for the staff member asking: new ones and open appeals, among those they may see.
async function waiting(ctx) {
  requireStaff(ctx);
  const seen = reach(ctx);
  const row = await ctx.db.prepare(`SELECT COALESCE(SUM(r.status='new'),0) AS fresh,COALESCE(SUM(r.appeal_status='open'),0) AS appeals
    FROM web_mod_reports r WHERE r.game_id=? AND ${seen.sql}`).bind(ctx.game, ...seen.values).first();
  return { new: row.fresh, appeal: row.appeals };
}

export async function moderationRoute(context) {
  const path = context.url.pathname;
  if (!path.startsWith('/moderation/')) return null;
  const ctx = { ...context, game: gameFrom(context.url) };
  await refreshIdentity(ctx);
  const name = path.slice('/moderation/'.length);
  if (ctx.request.method === 'GET' || ctx.request.method === 'HEAD') {
    if (name === 'game-bans') return json(await gameBanList(ctx));
    if (name === 'rules') return json(await rules(ctx));
    if (name === 'mine') return json(await mine(ctx));
    if (name === 'queue') return json(await queue(ctx));
    if (name === 'history') return json(await pastList(ctx));
    if (name === 'count') return json(await waiting(ctx));
    if (name === 'stats') return json(await modStats(ctx));
    const replay = /^replay\/(\d{1,15})(\/chat)?$/.exec(name);
    if (replay) return replay[2] ? json(await reportReplayChat(ctx, Number(replay[1]), reach)) : reportReplayFile(ctx, Number(replay[1]), reach);
    throw new ApiError(404, 'not_found');
  }
  if(name==='game-bans')return json(await changeGameBan(ctx,await readJson(ctx.request)));
  if (name === 'rules') return json(await saveRules(ctx, await readJson(ctx.request, 262144)));
  // The replay's bytes, not JSON.
  if (name === 'report/replay') return json(await uploadReportReplay(ctx));
  if (name === 'replay/stage') return json(await stageReplay(ctx));
  if (name === 'report') return json(await file(ctx, await readJson(ctx.request)));
  if (name === 'handle') return json(await handle(ctx, await readJson(ctx.request)));
  if (name === 'appeal') return json(await appeal(ctx, await readJson(ctx.request)));
  if (name === 'appeal/decide') return json(await judge(ctx, await readJson(ctx.request)));
  if (name === 'punish') {
    const seen = reach(ctx);
    return json(await punish(ctx, await readJson(ctx.request), reach,
      id => ctx.db.prepare(`${QUEUE} WHERE r.id=? AND r.game_id=? AND ${seen.sql}`).bind(id, ctx.game, ...seen.values).first()));
  }
  if (name === 'punish/cancel') return json(await cancelPunishment(ctx, await readJson(ctx.request), reach));
  if (name === 'auto') return json(await setAuto(ctx, await readJson(ctx.request)));
  if (name === 'history/import') return json(await pastImport(ctx, await readJson(ctx.request, 262144)));
  throw new ApiError(404, 'not_found');
}
