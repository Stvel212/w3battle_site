import { ApiError, assertMutation, json, rateLimit, requirePosting, requireUser } from './web-common.js';

// A tournament's own picture of its game settings (the block "Game Settings" of the Info tab):
// a WebP in R2 under tournament-images/, named by a random id the tournament keeps in
// settingsImage. Anyone may read it; the staff upload one, an organizer for their tournament.
// The id ends with the picture's size, …-571x774: the page holds its place with that before the
// picture is there (tourSettingsPic, web/modules/38-tournaments-03.js). The first two have no size
// in their ids.
export const IMAGE_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(-[1-9]\d{0,4}x[1-9]\d{0,4})?$/;
const MAX = 2097152;

// The width and the height of a WebP, from its first chunk: each of the three kinds has them in a
// place of its own, two of them less by one. Nothing for what is no WebP, or larger than one can be.
function webpSize(bytes) {
  if (bytes.length < 30) return null;
  const view = new DataView(bytes.buffer), text = (from, to) => String.fromCharCode(...bytes.subarray(from, to));
  if (text(0, 4) !== 'RIFF' || text(8, 12) !== 'WEBP' || view.getUint32(4, true) !== bytes.length - 8) return null;
  const kind = text(12, 16), bits = view.getUint32(21, true);
  const size = kind === 'VP8X' ? [(view.getUint32(24, true) & 0xffffff) + 1, (view.getUint32(26, true) >>> 8) + 1]
    : kind === 'VP8L' && bytes[20] === 0x2f ? [(bits & 0x3fff) + 1, (bits >>> 14 & 0x3fff) + 1]
      : kind === 'VP8 ' && text(23, 26) === '\x9d\x01\x2a' ? [view.getUint16(26, true) & 0x3fff, view.getUint16(28, true) & 0x3fff] : [0, 0];
  return size.every(side => side >= 1 && side <= 16383) ? size : null;
}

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
  const sides = webpSize(bytes);
  if (!sides) throw new ApiError(400, 'bad_image');
  const id = `${crypto.randomUUID()}-${sides.join('x')}`;
  await bucket.put('tournament-images/' + id + '.webp', bytes, { httpMetadata: { contentType: 'image/webp' } });
  return json({ id });
}
