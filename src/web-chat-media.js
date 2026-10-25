import { ApiError, json, requirePosting } from './web-common.js';
import { security } from './http.js';

export const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
const MAX_SIDE = 8192;
const UPLOADS_PER_WINDOW = 12, UPLOAD_WINDOW_MS = 10 * 60000;
const KEY = /^chat\/[0-9a-f]{32}\.(?:jpg|png|webp|gif)$/;
const GIF_ID = /^[A-Za-z0-9]{5,40}$/;
const EXT = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' };

export function mediaFeatures(env) {
  return { images: Boolean(env.CHAT_MEDIA), gifs: Boolean(env.GIPHY_API_KEY) };
}

const u16be = (b, i) => (b[i] << 8) | b[i + 1];
const u16le = (b, i) => b[i] | (b[i + 1] << 8);
const u24le = (b, i) => b[i] | (b[i + 1] << 8) | (b[i + 2] << 16);
const u32be = (b, i) => ((b[i] << 24) >>> 0) + (b[i + 1] << 16) + (b[i + 2] << 8) + b[i + 3];
const ascii = (b, i, n) => String.fromCharCode(...b.subarray(i, i + n));

// Reads the type and pixel size from the file itself; the declared Content-Type is not trusted.
export function imageInfo(b) {
  if (b.length >= 24 && u32be(b, 0) === 0x89504e47 && u32be(b, 4) === 0x0d0a1a0a && ascii(b, 12, 4) === 'IHDR')
    return { type: 'image/png', width: u32be(b, 16), height: u32be(b, 20) };
  if (b.length >= 10 && (ascii(b, 0, 6) === 'GIF87a' || ascii(b, 0, 6) === 'GIF89a'))
    return { type: 'image/gif', width: u16le(b, 6), height: u16le(b, 8) };
  if (b.length >= 30 && ascii(b, 0, 4) === 'RIFF' && ascii(b, 8, 4) === 'WEBP') {
    const chunk = ascii(b, 12, 4);
    if (chunk === 'VP8 ' && b[23] === 0x9d && b[24] === 0x01 && b[25] === 0x2a)
      return { type: 'image/webp', width: u16le(b, 26) & 0x3fff, height: u16le(b, 28) & 0x3fff };
    if (chunk === 'VP8L' && b[20] === 0x2f) {
      const bits = b[21] | (b[22] << 8) | (b[23] << 16) | (b[24] << 24);
      return { type: 'image/webp', width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 };
    }
    if (chunk === 'VP8X') return { type: 'image/webp', width: u24le(b, 24) + 1, height: u24le(b, 27) + 1 };
    return null;
  }
  if (b.length >= 4 && b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) return null;
      const marker = b[i + 1];
      if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) { i += 2; continue; }
      const length = u16be(b, i + 2);
      if (length < 2) return null;
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker))
        return { type: 'image/jpeg', width: u16be(b, i + 7), height: u16be(b, i + 5) };
      i += 2 + length;
    }
  }
  return null;
}

async function readBody(request, limit) {
  if (Number(request.headers.get('Content-Length')) > limit) throw new ApiError(413, 'image_too_large');
  const reader = request.body?.getReader();
  if (!reader) throw new ApiError(400, 'empty_body');
  const chunks = [];
  let length = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > limit) {
      await reader.cancel().catch(() => {});
      throw new ApiError(413, 'image_too_large');
    }
    chunks.push(value);
  }
  const body = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) { body.set(chunk, offset); offset += chunk.byteLength; }
  return body;
}

function randomKey(type) {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return `chat/${[...bytes].map(b => b.toString(16).padStart(2, '0')).join('')}.${EXT[type]}`;
}

export async function uploadImage(ctx) {
  const user = requirePosting(ctx);
  if (!ctx.env.CHAT_MEDIA) throw new ApiError(404, 'images_disabled');
  const declared = ctx.request.headers.get('Content-Type')?.split(';')[0].trim();
  if (!EXT[declared]) throw new ApiError(415, 'image_type');
  const recent = await ctx.db.prepare('SELECT COUNT(*) AS n FROM web_chat_media WHERE user_id=? AND created_at>?')
    .bind(user.id, ctx.now - UPLOAD_WINDOW_MS).first();
  if (recent.n >= UPLOADS_PER_WINDOW) throw new ApiError(429, 'too_many_images');
  const body = await readBody(ctx.request, MAX_IMAGE_BYTES);
  const info = imageInfo(body);
  if (!info || info.type !== declared) throw new ApiError(415, 'image_type');
  if (!(info.width > 0 && info.height > 0 && info.width <= MAX_SIDE && info.height <= MAX_SIDE))
    throw new ApiError(400, 'image_size');
  const key = randomKey(info.type);
  await ctx.env.CHAT_MEDIA.put(key, body, { httpMetadata: { contentType: info.type } });
  await ctx.db.batch([ctx.db.prepare(`INSERT INTO web_chat_media(key,user_id,game_id,type,size,width,height,created_at)
    VALUES(?,?,?,?,?,?,?,?)`).bind(key, user.id, ctx.game, info.type, body.length, info.width, info.height, ctx.now)]);
  return json({ key, width: info.width, height: info.height });
}

async function giphy(env, path, params) {
  const url = new URL('https://api.giphy.com/v1/gifs/' + path);
  url.searchParams.set('api_key', env.GIPHY_API_KEY);
  url.searchParams.set('rating', 'pg-13');
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  const response = await fetch(url, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(6000) });
  if ([400, 404].includes(response.status) && path !== 'search' && path !== 'trending') return { data: null };
  if (!response.ok) throw new ApiError(502, 'gifs_unavailable');
  return response.json();
}

function gifView(item) {
  const still = item?.images?.fixed_width;
  if (!item || !GIF_ID.test(item.id || '') || !still) return null;
  const width = Number(still.width), height = Number(still.height);
  return width > 0 && height > 0 ? { id: item.id, width, height } : null;
}

export async function searchGifs(ctx) {
  if (!ctx.env.GIPHY_API_KEY) throw new ApiError(404, 'gifs_disabled');
  const q = (ctx.url.searchParams.get('q') || '').trim().slice(0, 50);
  const lang = ctx.url.searchParams.get('lang') === 'ru' ? 'ru' : 'en';
  const cache = globalThis.caches?.default;
  const cacheKey = new Request(`https://gif-cache.invalid/${lang}/${encodeURIComponent(q.toLowerCase())}`);
  const hit = cache && await cache.match(cacheKey);
  if (hit) return json(await hit.json());
  const data = await giphy(ctx.env, q ? 'search' : 'trending', { limit: '24', ...(q ? { q, lang } : {}) });
  const body = { gifs: (Array.isArray(data.data) ? data.data : []).map(gifView).filter(Boolean) };
  if (cache) await cache.put(cacheKey, new Response(JSON.stringify(body), { headers: { 'Cache-Control': 'max-age=600' } })).catch(() => {});
  return json(body);
}

// Resolves the attachment a message carries; the client only names it.
export async function attachment(ctx, media, user) {
  if (media === undefined || media === null) return null;
  if (typeof media !== 'object' || Array.isArray(media)) throw new ApiError(400, 'invalid_media');
  if (typeof media.image === 'string' && media.gif === undefined) {
    if (!ctx.env.CHAT_MEDIA) throw new ApiError(404, 'images_disabled');
    if (!KEY.test(media.image)) throw new ApiError(400, 'invalid_media');
    const row = await ctx.db.prepare(`SELECT width,height FROM web_chat_media
      WHERE key=? AND user_id=? AND game_id=? AND message_id IS NULL`).bind(media.image, user.id, ctx.game).first();
    if (!row) throw new ApiError(400, 'invalid_media');
    return { t: 'img', k: media.image, w: row.width, h: row.height };
  }
  if (typeof media.gif === 'string' && media.image === undefined) {
    if (!ctx.env.GIPHY_API_KEY) throw new ApiError(404, 'gifs_disabled');
    if (!GIF_ID.test(media.gif)) throw new ApiError(400, 'invalid_media');
    const gif = gifView((await giphy(ctx.env, encodeURIComponent(media.gif), {})).data);
    if (!gif || gif.id !== media.gif) throw new ApiError(400, 'invalid_media');
    return { t: 'gif', id: gif.id, w: gif.width, h: gif.height };
  }
  throw new ApiError(400, 'invalid_media');
}

export async function serveImage(ctx, key) {
  if (!ctx.env.CHAT_MEDIA || !KEY.test(key)) throw new ApiError(404, 'not_found');
  const row = await ctx.db.prepare(`SELECT m.type FROM web_chat_media m JOIN web_chat c ON c.id=m.message_id
    WHERE m.key=? AND c.deleted_at IS NULL`).bind(key).first();
  if (!row) throw new ApiError(404, 'not_found');
  const object = await ctx.env.CHAT_MEDIA.get(key);
  if (!object) throw new ApiError(404, 'not_found');
  return new Response(ctx.request.method === 'HEAD' ? null : object.body, { headers: {
    ...security, 'Content-Type': row.type, 'Cache-Control': 'public, max-age=3600',
    'Content-Disposition': 'inline', 'Content-Security-Policy': "default-src 'none'; sandbox",
    'Cross-Origin-Resource-Policy': 'same-origin',
  } });
}

export async function forgetMedia(ctx, media) {
  if (!media || !ctx.env.CHAT_MEDIA) return;
  try {
    const parsed = typeof media === 'string' ? JSON.parse(media) : media;
    if (parsed?.t === 'img' && KEY.test(parsed.k)) await ctx.env.CHAT_MEDIA.delete(parsed.k);
  } catch {}
}
