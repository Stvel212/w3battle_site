import { ApiError, assertMutation, json, rateLimit, requirePosting, requireUser } from './web-common.js';

// A tournament's own picture of its game settings (the block "Game Settings" of the Info tab):
// a WebP in R2 under tournament-images/, named by a random id the tournament keeps in
// settingsImage. Anyone may read it; the staff upload one, an organizer for their tournament.
export const IMAGE_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const MAX = 2097152;

export async function tournamentImage(ctx, allowed) {
  const { request, url, env } = ctx, bucket = env.REPLAYS;
  if (!bucket) throw new ApiError(503, 'image_storage_unavailable');
  if (request.method === 'GET') {
    const id = url.searchParams.get('id') || '';
    if (!IMAGE_ID.test(id)) throw new ApiError(404, 'image_not_found');
    const object = await bucket.get('tournament-images/' + id + '.webp');
    if (!object) throw new ApiError(404, 'image_not_found');
    return new Response(object.body, { headers: { 'Content-Type': 'image/webp', 'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'public,max-age=31536000,immutable' } });
  }
  if (request.method !== 'POST') throw new ApiError(405, 'method_not_allowed');
  assertMutation(request); requireUser(ctx); requirePosting(ctx);
  await allowed(url.searchParams.get('tournament'));
  await rateLimit(ctx, 'tournament-image', 10);
  if (request.headers.get('Content-Type') !== 'image/webp') throw new ApiError(415, 'bad_image');
  const reader = request.body?.getReader();
  if (!reader) throw new ApiError(400, 'bad_image');
  const chunks = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > MAX) { await reader.cancel(); throw new ApiError(413, 'image_too_large'); }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let at = 0;
  for (const c of chunks) bytes.set(c, at), at += c.length;
  const head = new TextDecoder('ascii').decode(bytes.slice(0, 16));
  if (size < 20 || head.slice(0, 4) !== 'RIFF' || head.slice(8, 12) !== 'WEBP' || !['VP8 ', 'VP8L', 'VP8X'].includes(head.slice(12, 16))
    || new DataView(bytes.buffer).getUint32(4, true) !== size - 8) throw new ApiError(400, 'bad_image');
  const id = crypto.randomUUID();
  await bucket.put('tournament-images/' + id + '.webp', bytes, { httpMetadata: { contentType: 'image/webp' } });
  return json({ id });
}
