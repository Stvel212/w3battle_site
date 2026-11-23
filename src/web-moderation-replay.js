import { ApiError, integer, requireStaff, requireUser } from './web-common.js';

// The replay a report brings. A W3Champions game: a link to it on w3champions.com (its match page or
// its replay), given with the report. A Battle.net game: the .w3g file, uploaded by the reporter
// right after the report is filed, once, while it waits for an answer; kept in the replays' bucket.
// The staff who may see the report download it, and so does the one who filed it.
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
  ? { link: r.replay_link || null, file: r.replay_name ? { name: r.replay_name, size: r.replay_size, ...(r.replay_key ? {} : { gone: true }) } : null } : null;

// A decided report's file is kept three months after the decision (or after its appeal's), then
// removed from the bucket; a report whose appeal waits keeps it. A few at a time, every hour.
export const REPLAY_KEEP = 90 * 86400000;
export async function sweepReportReplays(db, bucket, now = Date.now()) {
  if (!bucket) return 0;
  const { results } = await db.prepare(`SELECT id,replay_key FROM web_mod_reports WHERE replay_key IS NOT NULL AND status IN ('resolved','rejected')
    AND appeal_status IS NOT 'open' AND MAX(COALESCE(handled_at,0),COALESCE(appeal_decided_at,0))<? ORDER BY id LIMIT 25`).bind(now - REPLAY_KEEP).all();
  for (const row of results) {
    await bucket.delete(row.replay_key);
    await db.batch([db.prepare('UPDATE web_mod_reports SET replay_key=NULL WHERE id=? AND replay_key=?').bind(row.id, row.replay_key)]);
  }
  return results.length;
}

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

// POST /moderation/report/replay?id=N&name=… with the file's bytes.
export async function uploadReportReplay(ctx) {
  const user = requireUser(ctx);
  if (!ctx.env.REPLAYS) throw new ApiError(404, 'replays_disabled');
  const id = integer(Number(ctx.url.searchParams.get('id') || 0), 1, Number.MAX_SAFE_INTEGER, 'report_not_found');
  const row = await ctx.db.prepare('SELECT id,status,replay_key,replay_name FROM web_mod_reports WHERE id=? AND game_id=? AND reporter_id=?')
    .bind(id, ctx.game, user.id).first();
  if (!row) throw new ApiError(404, 'report_not_found');
  if (row.replay_key || row.replay_name) throw new ApiError(409, 'replay_exists');
  if (!['new', 'work'].includes(row.status)) throw new ApiError(409, 'report_decided');
  const bytes = await readBody(ctx.request);
  if (bytes.length < 68 || new TextDecoder('latin1').decode(bytes.subarray(0, MAGIC.length)) !== MAGIC) throw new ApiError(415, 'replay_type');
  const random = [...crypto.getRandomValues(new Uint8Array(8))].map(b => b.toString(16).padStart(2, '0')).join('');
  const key = `moderation/${ctx.game}/${id}-${random}.w3g`, name = fileName(ctx.url.searchParams.get('name'));
  await ctx.env.REPLAYS.put(key, bytes, { httpMetadata: { contentType: 'application/octet-stream' } });
  const [done] = await ctx.db.batch([ctx.db.prepare(`UPDATE web_mod_reports SET replay_key=?,replay_name=?,replay_size=?,updated_at=MAX(?,updated_at+1)
    WHERE id=? AND reporter_id=? AND replay_key IS NULL AND status IN ('new','work')`).bind(key, name, bytes.length, ctx.now, id, user.id)]);
  if (!done.meta.changes) {
    await ctx.env.REPLAYS.delete(key).catch(() => {});
    throw new ApiError(409, 'replay_exists');
  }
  return { ok: true, replay: { link: null, file: { name, size: bytes.length } } };
}

// GET /moderation/replay/N: the file, to the staff who may see the report and to its author.
export async function reportReplayFile(ctx, id, reach) {
  const user = requireUser(ctx);
  let staff = true;
  try { requireStaff(ctx); } catch { staff = false; }
  const seen = reach(ctx);
  const row = await ctx.db.prepare(`SELECT r.replay_key,r.replay_name FROM web_mod_reports r WHERE r.id=? AND r.game_id=?
    AND (r.reporter_id=? OR (? AND ${seen.sql}))`).bind(id, ctx.game, user.id, staff ? 1 : 0, ...seen.values).first();
  const object = row?.replay_key && ctx.env.REPLAYS ? await ctx.env.REPLAYS.get(row.replay_key) : null;
  if (!object) throw new ApiError(404, 'replay_not_found');
  // A name in any language: plain letters for old browsers, the whole one encoded for the others.
  const name = row.replay_name || 'replay.w3g', plain = name.replace(/[^\x20-\x7e]/g, '_');
  return new Response(object.body, { headers: { 'Content-Type': 'application/octet-stream',
    'Content-Disposition': `attachment; filename="${plain}"; filename*=UTF-8''${encodeURIComponent(name)}`, 'Cache-Control': 'private, no-store',
    'X-Content-Type-Options': 'nosniff' } });
}
