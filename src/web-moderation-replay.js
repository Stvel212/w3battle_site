import { ApiError, integer, rateLimit, requirePosting, requireStaff, requireUser } from './web-common.js';
import { parseReplay, ReplayError } from './w3g.js';

// The replay a report brings. A W3Champions game: a link to it on w3champions.com (its match page or
// its replay), given with the report. A Battle.net game: the .w3g file, which a Battle.net report
// cannot go without. It goes up first (POST /moderation/replay/stage), waits a day at most for the
// report that takes it, and is kept in the replays' bucket. Its chat is read from it as it comes:
// every message with its time, its author and to whom it went, kept with the report
// (web_mod_replay_chats) and shown to those who may see the report (GET /moderation/replay/N/chat).
// The staff who may see the report download the file, and so does the one who filed it.
export const REPORT_REPLAY_MAX = 16 * 1024 * 1024;
const MAGIC = 'Warcraft III recorded game';

export function replayLink(value) {
  if (value == null || value === '') return null;
  if (typeof value !== 'string' || value.length > 500) throw new ApiError(400, 'bad_replay_link');
  let url;
  try { url = new URL(value.trim()); } catch { throw new ApiError(400, 'bad_replay_link'); }
  const host = url.hostname.toLowerCase();
  if (url.protocol !== 'https:' || url.username || url.password || !(host === 'w3champions.com' || host.endsWith('.w3champions.com')))
    throw new ApiError(400, 'bad_replay_link');
  return url.href;
}

// What a report shows of its replay; a file cleared away keeps its name, marked gone.
export const replayView = r => r.replay_link || r.replay_name
  ? { link: r.replay_link || null, file: r.replay_name ? { name: r.replay_name, size: r.replay_size, ...(r.replay_key ? {} : { gone: true }) } : null,
    chat: r.replay_chat_n ?? null } : null;

// A decided report's file is kept three months after the decision (or after its appeal's), then
// removed from the bucket; a report whose appeal waits keeps it. A few at a time, every hour.
export const REPLAY_KEEP = 90 * 86400000;
export async function sweepReportReplays(db, bucket, now = Date.now()) {
  if (!bucket) return 0;
  const { results } = await db.prepare(`SELECT id,replay_key FROM web_mod_reports WHERE replay_key IS NOT NULL AND status IN ('resolved','rejected')
    AND appeal_status IS NOT 'open' AND MAX(COALESCE(handled_at,0),COALESCE(appeal_decided_at,0))<? ORDER BY id LIMIT 25`).bind(now - REPLAY_KEEP).all();
  // A file the reports of one form share stays while another of them keeps it.
  for (const row of results) {
    await db.batch([db.prepare('UPDATE web_mod_reports SET replay_key=NULL WHERE id=? AND replay_key=?').bind(row.id, row.replay_key)]);
    if (!(await db.prepare('SELECT 1 FROM web_mod_reports WHERE replay_key=? LIMIT 1').bind(row.replay_key).first())) await bucket.delete(row.replay_key);
  }
  // The files put up for a report that never came.
  const stale = (await db.prepare('SELECT id,key FROM web_mod_replay_stage WHERE created_at<? ORDER BY id LIMIT 25').bind(now - STAGE_KEEP).all()).results;
  for (const row of stale) {
    await bucket.delete(row.key);
    await db.batch([db.prepare('DELETE FROM web_mod_replay_stage WHERE id=?').bind(row.id)]);
  }
  return results.length + stale.length;
}

const STAGE_KEEP = 86400000, STAGES_A_DAY = 20, MAX_CHAT_JSON = 900000;

const fileName = value => {
  const name = String(value || '').replace(/[\x00-\x1f\x7f"\\/]/g, '').trim().slice(0, 120);
  return /\.w3g$/i.test(name) ? name : 'replay.w3g';
};

async function readBody(request) {
  if (request.headers.get('Content-Type')?.split(';')[0].trim() !== 'application/octet-stream') throw new ApiError(415, 'replay_type');
  if (Number(request.headers.get('Content-Length')) > REPORT_REPLAY_MAX) throw new ApiError(413, 'replay_too_large');
  const reader = request.body?.getReader();
  if (!reader) throw new ApiError(400, 'replay_type');
  const chunks = [];
  let length = 0;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > REPORT_REPLAY_MAX) {
      await reader.cancel().catch(() => {});
      throw new ApiError(413, 'replay_too_large');
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
  return bytes;
}

// The file's bytes, checked as a replay and read: its players and its chat, as JSON for the database.
async function readReplay(ctx) {
  return replayChat(await readBody(ctx.request));
}
// How a player left: the game's result for them, or a lost connection (reason 1) when it gives none.
const leaveKind = p => p.observer || p.leave_result === 'observer_left' ? 'observer'
  : ['lost', 'won', 'draw'].includes(p.leave_result) ? p.leave_result : p.leave_reason === 1 ? 'disconnected' : 'left';
// How the chat is read: 2 adds the messages the replay's owner did not see (the map's chat events).
// A chat read before it is read again from the file, when the file is still kept.
const CHAT_READ = 2;
async function replayChat(bytes) {
  if (bytes.length < 68 || new TextDecoder('latin1').decode(bytes.subarray(0, MAGIC.length)) !== MAGIC) throw new ApiError(415, 'replay_type');
  let game;
  try {
    game = await parseReplay(bytes, { chat: true });
  } catch (error) {
    if (error instanceof ReplayError) throw new ApiError(415, 'replay_bad');
    throw error;
  }
  const players = game.players.map(p => ({ id: p.id, name: p.battletag || p.name || '', slot: p.slot, team: p.team, color: p.color, obs: p.observer || undefined,
    ...(p.left_at_ms == null ? {} : { left: p.left_at_ms, leave: leaveKind(p) }) }));
  const chat = game.chat;
  let text = JSON.stringify({ players, chat, duration: game.duration_ms, v: CHAT_READ });
  // A very long chat keeps its beginning, under the database's limit.
  while (text.length > MAX_CHAT_JSON && chat.length) chat.length = Math.floor(chat.length * 0.9), text = JSON.stringify({ players, chat, duration: game.duration_ms, cut: true, v: CHAT_READ });
  return { bytes, chat: text, n: chat.length };
}
const randomHex = () => [...crypto.getRandomValues(new Uint8Array(8))].map(b => b.toString(16).padStart(2, '0')).join('');

// POST /moderation/replay/stage?name=… with the file's bytes: the replay for a report about to be filed.
export async function stageReplay(ctx) {
  const user = requireUser(ctx);
  requirePosting(ctx);
  if (!ctx.env.REPLAYS) throw new ApiError(404, 'replays_disabled');
  await rateLimit(ctx, 'mod_replay', STAGES_A_DAY, STAGE_KEEP);
  const { bytes, chat, n } = await readReplay(ctx), name = fileName(ctx.url.searchParams.get('name'));
  const key = `moderation/${ctx.game}/s${user.id}-${randomHex()}.w3g`;
  await ctx.env.REPLAYS.put(key, bytes, { httpMetadata: { contentType: 'application/octet-stream' } });
  const [row] = await ctx.db.batch([ctx.db.prepare(`INSERT INTO web_mod_replay_stage(game_id,user_id,key,name,size,chat,chat_n,created_at)
    VALUES(?,?,?,?,?,?,?,?) RETURNING id`).bind(ctx.game, user.id, key, name, bytes.length, chat, n, ctx.now)]);
  return { ok: true, stage: row.results[0].id, replay: { name, size: bytes.length, chat: n } };
}

// The replay a Battle.net report takes: one its author put up for it, not yet taken.
export async function takeStage(ctx, user, id) {
  const stage = Number.isSafeInteger(id) && id > 0 ? await ctx.db.prepare(`SELECT id,key,name,size,chat_n FROM web_mod_replay_stage
    WHERE id=? AND user_id=? AND game_id=?`).bind(id, user.id, ctx.game).first() : null;
  if (!stage) throw new ApiError(400, 'replay_required');
  return stage;
}
// With the report's insert, in its batch: the chat goes over to the report, the stage goes.
export const stageMoves = (db, stage, user) => [
  db.prepare(`INSERT INTO web_mod_replay_chats(report_id,chat) SELECT r.id,s.chat FROM web_mod_replay_stage s
    JOIN web_mod_reports r ON r.replay_key=s.key WHERE s.id=? AND s.user_id=?`).bind(stage.id, user.id),
  db.prepare('DELETE FROM web_mod_replay_stage WHERE id=? AND EXISTS(SELECT 1 FROM web_mod_reports WHERE replay_key=?)').bind(stage.id, stage.key),
];

// POST /moderation/report/replay?id=N&name=… with the file's bytes: the replay for a report filed without one.
export async function uploadReportReplay(ctx) {
  const user = requireUser(ctx);
  if (!ctx.env.REPLAYS) throw new ApiError(404, 'replays_disabled');
  const id = integer(Number(ctx.url.searchParams.get('id') || 0), 1, Number.MAX_SAFE_INTEGER, 'report_not_found');
  const row = await ctx.db.prepare('SELECT id,status,replay_key,replay_name FROM web_mod_reports WHERE id=? AND game_id=? AND reporter_id=?')
    .bind(id, ctx.game, user.id).first();
  if (!row) throw new ApiError(404, 'report_not_found');
  if (row.replay_key || row.replay_name) throw new ApiError(409, 'replay_exists');
  if (!['new', 'work'].includes(row.status)) throw new ApiError(409, 'report_decided');
  const { bytes, chat, n } = await readReplay(ctx);
  const key = `moderation/${ctx.game}/${id}-${randomHex()}.w3g`, name = fileName(ctx.url.searchParams.get('name'));
  await ctx.env.REPLAYS.put(key, bytes, { httpMetadata: { contentType: 'application/octet-stream' } });
  const [done] = await ctx.db.batch([ctx.db.prepare(`UPDATE web_mod_reports SET replay_key=?,replay_name=?,replay_size=?,replay_chat_n=?,updated_at=MAX(?,updated_at+1)
    WHERE id=? AND reporter_id=? AND replay_key IS NULL AND status IN ('new','work')`).bind(key, name, bytes.length, n, ctx.now, id, user.id),
    ctx.db.prepare('INSERT OR REPLACE INTO web_mod_replay_chats(report_id,chat) SELECT id,? FROM web_mod_reports WHERE id=? AND replay_key=?').bind(chat, id, key)]);
  if (!done.meta.changes) {
    await ctx.env.REPLAYS.delete(key).catch(() => {});
    throw new ApiError(409, 'replay_exists');
  }
  return { ok: true, replay: { link: null, file: { name, size: bytes.length }, chat: n } };
}

// The report, if the one asking may see it: the staff within reach, and its author.
async function seenReport(ctx, id, reach, columns) {
  const user = requireUser(ctx);
  let staff = true;
  try { requireStaff(ctx); } catch { staff = false; }
  const seen = reach(ctx);
  return ctx.db.prepare(`SELECT ${columns} FROM web_mod_reports r WHERE r.id=? AND r.game_id=?
    AND (r.reporter_id=? OR (? AND ${seen.sql}))`).bind(id, ctx.game, user.id, staff ? 1 : 0, ...seen.values).first();
}

// GET /moderation/replay/N/chat: the replay's chat, to those who may see the report; it stays when the file is gone.
// A W3Champions report without a file: the chat of the game's replay, which W3Champions keeps, read once
// when it is first asked for and kept with the report from then on. The game is the one the report names
// (its import) or the one its link points to.
export const W3C_REPLAYS = 'https://website-backend.w3champions.com/api/replays/';
const W3C_TRIES_AN_HOUR = 30;
const REPORT_GAME = `r.id,r.target,r.platform,r.replay_link,r.replay_key,
    (SELECT w.w3c_id FROM w3c_imports w WHERE w.match_id=r.match_id) AS w3c_id,
    COALESCE((SELECT w.started_at FROM w3c_imports w WHERE w.match_id=r.match_id),
      (SELECT g.started_at FROM bot_games g WHERE g.id=r.match_id OR g.ladder_match_id=r.match_id LIMIT 1)) AS started`;
const w3cGame = row => row && row.platform === 'w3c' && !row.replay_key
  && (row.w3c_id || /(?:^|[/=])([0-9a-f]{24})(?:$|[/?#&])/i.exec(row.replay_link || '')?.[1]?.toLowerCase()) || null;
// The game's start, when the report names a game known here: the chat's real time.
const chatView = (row, chat) => ({ target: row.target, ...(Date.parse(row.started) ? { start: Date.parse(row.started) } : {}), ...JSON.parse(chat) });
export async function reportReplayChat(ctx, id, reach) {
  const row = await seenReport(ctx, id, reach, `${REPORT_GAME},(SELECT chat FROM web_mod_replay_chats WHERE report_id=r.id) AS chat`);
  const w3c = w3cGame(row);
  // A W3Champions game read before its Flo chat was understood kept no messages: it is read again.
  const kept = row?.chat ? JSON.parse(row.chat) : null;
  if (kept && !(w3c && !kept.chat?.length)) {
    const object = !(kept.v >= CHAT_READ) && row.replay_key && ctx.env.REPLAYS ? await ctx.env.REPLAYS.get(row.replay_key) : null;
    if (!object) return chatView(row, row.chat);
    const { chat } = await replayChat(new Uint8Array(await new Response(object.body).arrayBuffer()));
    await ctx.db.batch([ctx.db.prepare('INSERT OR REPLACE INTO web_mod_replay_chats(report_id,chat) VALUES(?,?)').bind(row.id, chat)]);
    return chatView(row, chat);
  }
  if (!w3c) throw new ApiError(404, 'replay_not_found');
  await rateLimit(ctx, 'mod_w3c_replay', W3C_TRIES_AN_HOUR, 3600000);
  let response;
  try {
    response = await fetch(W3C_REPLAYS + w3c, { headers: { 'User-Agent': 'w3battle-site' } });
  } catch {
    throw new ApiError(404, 'replay_not_found');
  }
  if (!response.ok || Number(response.headers.get('Content-Length')) > REPORT_REPLAY_MAX) {
    await response.body?.cancel().catch(() => {});
    throw new ApiError(404, 'replay_not_found');
  }
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes.length > REPORT_REPLAY_MAX) throw new ApiError(404, 'replay_not_found');
  const { chat } = await replayChat(bytes);
  await ctx.db.batch([ctx.db.prepare('INSERT OR REPLACE INTO web_mod_replay_chats(report_id,chat) VALUES(?,?)').bind(row.id, chat)]);
  return chatView(row, chat);
}

// GET /moderation/replay/N: the file, to the staff who may see the report and to its author;
// a W3Champions game's replay is downloaded from W3Champions itself.
export async function reportReplayFile(ctx, id, reach) {
  const row = await seenReport(ctx, id, reach, `${REPORT_GAME},r.replay_name`), w3c = w3cGame(row);
  if (w3c) return new Response(null, { status: 302, headers: { Location: W3C_REPLAYS + w3c, 'Cache-Control': 'private, no-store' } });
  const object = row?.replay_key && ctx.env.REPLAYS ? await ctx.env.REPLAYS.get(row.replay_key) : null;
  if (!object) throw new ApiError(404, 'replay_not_found');
  // A name in any language: plain letters for old browsers, the whole one encoded for the others.
  const name = row.replay_name || 'replay.w3g', plain = name.replace(/[^\x20-\x7e]/g, '_');
  return new Response(object.body, { headers: { 'Content-Type': 'application/octet-stream',
    'Content-Disposition': `attachment; filename="${plain}"; filename*=UTF-8''${encodeURIComponent(name)}`, 'Cache-Control': 'private, no-store',
    'X-Content-Type-Options': 'nosniff' } });
}
