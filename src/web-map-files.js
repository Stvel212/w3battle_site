import { ApiError, audit, execute, integer, requirePosting, requireStaff } from './web-common.js';
import { security } from './http.js';

// The map files of a version on R2 (the REPLAYS bucket, under maps/): one for
// W3Champions and one for Battle.net. A map is about 100 MB and a request to the Worker
// holds at most 100 MB, so the admin's browser sends it in parts of PART bytes (R2's
// multipart upload: every part the same size but the last). Everyone downloads the files
// of published versions from /map/file/<id>/<name>, ranges included; admins those of drafts.
export const PLATFORMS = Object.freeze(['w3c', 'bnet', 'bot']);
export const PART = 10 * 1024 * 1024;
const MAX_SIZE = 512 * 1024 * 1024, NAME = /^[^\\/:*?"<>|\x00-\x1f\x7f]{1,110}\.w3[xm]$/i;

const bucket = env => {
  if (!env.REPLAYS) throw new ApiError(503, 'map_storage_unavailable');
  return env.REPLAYS;
};
const fileView = f => ({ id: f.id, name: f.name, size: f.size, downloads: f.downloads, uploaded: f.done_at,
  url: `/map/file/${f.id}/${encodeURIComponent(f.name)}` });

// The files of the changelogs listed, by changelog id and platform.
export async function filesOf(ctx, ids) {
  const out = new Map();
  if (!ids.length) return out;
  const { results } = await ctx.db.prepare(`SELECT id,changelog_id,platform,name,size,downloads,done_at FROM web_map_files
    WHERE changelog_id IN (${ids.map(() => '?').join(',')}) AND done_at IS NOT NULL AND deleted_at IS NULL`).bind(...ids).all();
  for (const f of results) (out.get(f.changelog_id) || out.set(f.changelog_id, {}).get(f.changelog_id))[f.platform] = fileView(f);
  return out;
}

async function changelog(ctx, id) {
  const row = await ctx.db.prepare(`SELECT id,version FROM web_map_changelogs WHERE id=? AND game_id=? AND deleted_at IS NULL`)
    .bind(id, ctx.game).first();
  if (!row) throw new ApiError(404, 'changelog_not_found');
  return row;
}
async function pending(ctx, id) {
  const row = await ctx.db.prepare(`SELECT f.* FROM web_map_files f JOIN web_map_changelogs c ON c.id=f.changelog_id
    WHERE f.id=? AND c.game_id=? AND f.upload_id IS NOT NULL AND f.done_at IS NULL AND f.deleted_at IS NULL`).bind(id, ctx.game).first();
  if (!row) throw new ApiError(404, 'upload_not_found');
  return row;
}
const admin = ctx => (requireStaff(ctx, 'admin'), requirePosting(ctx));

// POST /map/upload/start {id, platform, name, size}: the upload's id and the part size.
export async function uploadStart(ctx, body) {
  admin(ctx);
  const c = await changelog(ctx, integer(body?.id, 1, Number.MAX_SAFE_INTEGER));
  const platform = body.platform, name = typeof body.name === 'string' ? body.name.trim() : '';
  if (!PLATFORMS.includes(platform)) throw new ApiError(400, 'bad_platform');
  if (!NAME.test(name)) throw new ApiError(400, 'bad_map_name');
  const size = integer(body.size, 1, MAX_SIZE, 'map_too_large');
  const key = `maps/${ctx.game}/${c.id}/${platform}/${ctx.now}-${name.replace(/[^\w.-]+/g, '_')}`;
  const upload = await bucket(ctx.env).createMultipartUpload(key, { httpMetadata: { contentType: 'application/octet-stream' } });
  const row = await ctx.db.prepare(`INSERT INTO web_map_files(changelog_id,platform,r2_key,name,size,upload_id,user_id,created_at)
    VALUES(?,?,?,?,?,?,?,?) RETURNING id`).bind(c.id, platform, key, name, size, upload.uploadId, ctx.user.id, ctx.now).first();
  return { upload: row.id, part: PART, parts: Math.ceil(size / PART) };
}

// POST /map/upload/part?upload=<id>&n=<1…>: one part's bytes; every part is PART bytes
// but the last, which holds the rest.
export async function uploadPart(ctx) {
  admin(ctx);
  const q = ctx.url.searchParams, row = await pending(ctx, integer(Number(q.get('upload')), 1, Number.MAX_SAFE_INTEGER, 'upload_not_found'));
  const parts = Math.ceil(row.size / PART), n = integer(Number(q.get('n')), 1, parts, 'bad_part');
  const want = n < parts ? PART : row.size - PART * (parts - 1);
  if (Number(ctx.request.headers.get('Content-Length')) > want) throw new ApiError(400, 'bad_part');
  const bytes = await ctx.request.arrayBuffer();
  if (bytes.byteLength !== want) throw new ApiError(400, 'bad_part');
  const part = await bucket(ctx.env).resumeMultipartUpload(row.r2_key, row.upload_id).uploadPart(n, bytes);
  return { partNumber: part.partNumber, etag: part.etag };
}

// POST /map/upload/done {upload, parts: [{partNumber, etag}]}: the file goes live in
// place of the platform's file before, which is deleted.
export async function uploadDone(ctx, body) {
  admin(ctx);
  const row = await pending(ctx, integer(body?.upload, 1, Number.MAX_SAFE_INTEGER, 'upload_not_found')), count = Math.ceil(row.size / PART);
  const parts = Array.isArray(body.parts) ? body.parts : [];
  if (parts.length !== count || parts.some((p, i) => p?.partNumber !== i + 1 || typeof p.etag !== 'string' || p.etag.length > 200))
    throw new ApiError(400, 'bad_part');
  const r2 = bucket(ctx.env), object = await r2.resumeMultipartUpload(row.r2_key, row.upload_id)
    .complete(parts.map(p => ({ partNumber: p.partNumber, etag: p.etag })));
  if (object.size !== row.size) {
    await r2.delete(row.r2_key);
    throw new ApiError(400, 'bad_part');
  }
  const { results: old } = await ctx.db.prepare(`SELECT id,r2_key FROM web_map_files WHERE changelog_id=? AND platform=?
    AND done_at IS NOT NULL AND deleted_at IS NULL`).bind(row.changelog_id, row.platform).all();
  await ctx.db.batch([
    ctx.db.prepare(`UPDATE web_map_files SET deleted_at=? WHERE changelog_id=? AND platform=? AND done_at IS NOT NULL AND deleted_at IS NULL`)
      .bind(ctx.now, row.changelog_id, row.platform),
    ctx.db.prepare(`UPDATE web_map_files SET done_at=?,upload_id=NULL WHERE id=?`).bind(ctx.now, row.id)]);
  old.length && await r2.delete(old.map(o => o.r2_key));
  const c = await changelog(ctx, row.changelog_id);
  await audit(ctx, 'changelog.file', c.version, `${row.platform} ${row.name} ${row.size}`);
  return { ok: true, file: fileView({ ...row, done_at: ctx.now, downloads: 0 }) };
}

// POST /map/upload/abort {upload}: an upload given up.
export async function uploadAbort(ctx, body) {
  admin(ctx);
  const row = await pending(ctx, integer(body?.upload, 1, Number.MAX_SAFE_INTEGER, 'upload_not_found'));
  await bucket(ctx.env).resumeMultipartUpload(row.r2_key, row.upload_id).abort().catch(() => {});
  await execute(ctx.db, `UPDATE web_map_files SET deleted_at=? WHERE id=?`, ctx.now, row.id);
  return { ok: true };
}

// POST /map/file/delete {id, platform}: a version's file for a platform removed. With
// no platform, all of a version's files (the changelog deleted).
export async function deleteFiles(ctx, id, platform) {
  if (platform != null && !PLATFORMS.includes(platform)) throw new ApiError(400, 'bad_platform');
  const { results } = await ctx.db.prepare(`SELECT id,r2_key,platform,name FROM web_map_files WHERE changelog_id=? AND deleted_at IS NULL
    ${platform ? 'AND platform=?' : ''}`).bind(id, ...(platform ? [platform] : [])).all();
  if (!results.length) return 0;
  await execute(ctx.db, `UPDATE web_map_files SET deleted_at=? WHERE id IN (${results.map(() => '?').join(',')})`, ctx.now, ...results.map(r => r.id));
  ctx.env.REPLAYS && await ctx.env.REPLAYS.delete(results.map(r => r.r2_key)).catch(() => {});
  return results.length;
}
export async function deleteFile(ctx, body) {
  admin(ctx);
  const c = await changelog(ctx, integer(body?.id, 1, Number.MAX_SAFE_INTEGER));
  if (!PLATFORMS.includes(body.platform)) throw new ApiError(400, 'bad_platform');
  const n = await deleteFiles(ctx, c.id, body.platform);
  n && await audit(ctx, 'changelog.file_delete', c.version, body.platform);
  return { ok: true };
}

// GET /map/file/<id>/<name>: the file, whole or the range asked for.
export async function download(ctx, rest) {
  const id = /^(\d{1,15})(?:\/[^/]*)?$/.exec(rest)?.[1];
  const row = id && await ctx.db.prepare(`SELECT f.id,f.r2_key,f.name,f.size,c.published FROM web_map_files f
    JOIN web_map_changelogs c ON c.id=f.changelog_id WHERE f.id=? AND c.game_id=? AND f.done_at IS NOT NULL
    AND f.deleted_at IS NULL AND c.deleted_at IS NULL`).bind(Number(id), ctx.game).first();
  const staff = ['admin', 'owner'].includes(ctx.user?.role);
  if (!row || (!row.published && !staff)) throw new ApiError(404, 'map_file_not_found');
  const head = ctx.request.method === 'HEAD';
  let object;
  try {
    object = head ? await bucket(ctx.env).head(row.r2_key) : await bucket(ctx.env).get(row.r2_key, { range: ctx.request.headers });
  } catch {
    // A range past the end.
    return new Response(null, { status: 416, headers: { ...security, 'Content-Range': `bytes */${row.size}` } });
  }
  if (!object) throw new ApiError(404, 'map_file_not_found');
  const range = !head && ctx.request.headers.has('Range') && object.range ? object.range : null;
  const offset = range ? range.offset ?? (range.suffix != null ? row.size - range.suffix : 0) : 0;
  const length = range ? range.length ?? row.size - offset : row.size;
  const partial = range && (offset > 0 || length < row.size);
  // A download counts once, at its start.
  !head && offset === 0 && await execute(ctx.db, `UPDATE web_map_files SET downloads=downloads+1 WHERE id=?`, row.id);
  const ascii = row.name.replace(/[^\x20-\x7e]|"/g, '_');
  return new Response(head ? null : object.body, { status: partial ? 206 : 200, headers: { ...security,
    'Content-Type': 'application/octet-stream', 'Content-Length': String(length), 'Accept-Ranges': 'bytes',
    ...(partial ? { 'Content-Range': `bytes ${offset}-${offset + length - 1}/${row.size}` } : {}),
    'Content-Disposition': `attachment; filename="${ascii}"; filename*=UTF-8''${encodeURIComponent(row.name)}`,
    ETag: object.httpEtag, 'Cache-Control': row.published ? 'public, max-age=86400' : 'private, no-store' } });
}
