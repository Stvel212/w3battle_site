import { ApiError, assertMutation, gameFrom, json, rateLimit, readJson, requirePosting,
  requireStaff, textField } from './web-common.js';
import { expectedRevision, readEventSettings, saveEventSettings } from './web-tournament-store.js';
import { refreshIdentity } from './web-auth-identity.js';
import { forgetStreamsForPage, streamStatus } from './web-stream-status.js';

const platforms = Object.freeze({ twitch: ['twitch.tv', 'www.twitch.tv'],
  youtube: ['youtube.com', 'www.youtube.com'], kick: ['kick.com', 'www.kick.com'] });

function channelURL(platform, input) {
  const value = textField(input, 200, 'bad_stream_url');
  if (/[\s\\%\x00-\x1f\x7f]/.test(value)) throw new ApiError(400, 'bad_stream_url');
  let path = value;
  if (/^[a-z][a-z0-9+.-]*:/i.test(value) || value.startsWith('//')) {
    let url;
    try { url = new URL(value); } catch { throw new ApiError(400, 'bad_stream_url'); }
    if (url.protocol !== 'https:' || !platforms[platform].includes(url.hostname) ||
      url.port || url.username || url.password || url.search || url.hash)
      throw new ApiError(400, 'bad_stream_url');
    path = url.pathname.slice(1).replace(/\/$/, '');
    // Reject path normalization tricks rather than accepting URL's rewritten path.
    if (value.includes('/./') || value.includes('/../')) throw new ApiError(400, 'bad_stream_url');
  }
  if (platform === 'twitch' || platform === 'kick') {
    if (!/^[A-Za-z0-9_]{1,60}$/.test(path)) throw new ApiError(400, 'bad_stream_channel');
    const channel = path.toLowerCase();
    return { channel, url: `https://${platform === 'twitch' ? 'www.twitch.tv' : 'kick.com'}/${channel}` };
  }
  if (/^channel\/UC[A-Za-z0-9_-]{22}$/.test(path)) return { channel: path, url: `https://www.youtube.com/${path}` };
  if (!/^@?[A-Za-z0-9_.-]{3,30}$/.test(path) || path.includes('..')) throw new ApiError(400, 'bad_stream_channel');
  const channel = path.startsWith('@') ? path : `@${path}`;
  return { channel, url: `https://www.youtube.com/${channel}` };
}

export function cleanStreams(list) {
  if (!Array.isArray(list) || list.length > 60) throw new ApiError(400, 'bad_stream_list');
  const seen = new Set();
  return list.map(item => {
    if (!item || typeof item !== 'object' || Array.isArray(item) || !Object.hasOwn(platforms, item.platform))
      throw new ApiError(400, 'bad_stream_platform');
    const platform = item.platform;
    const source = item.channel || item.url;
    const link = channelURL(platform, source);
    if (item.url) {
      // An explicit URL must agree with the channel; it cannot override the allowlist.
      const explicit = channelURL(platform, item.url);
      if (explicit.url !== link.url) throw new ApiError(400, 'stream_channel_mismatch');
    }
    const key = `${platform}:${link.channel.toLowerCase()}`;
    if (seen.has(key)) throw new ApiError(400, 'duplicate_stream');
    seen.add(key);
    return { platform, ...link, name: textField(item.name || link.channel, 40, 'bad_stream_name'),
      note: textField(item.note ?? '', 120, 'bad_stream_note', 0) };
  });
}

// The contributor editor changes channel while retaining every other field.
// Generated links belong to the public view, not a stale editable URL override.
const editorList = list => list.map(s => ({ ...s, url: '' }));

export async function streamsRoute(context) {
  const { request, url } = context;
  if (!['/streams/list', '/admin/streamers'].includes(url.pathname)) return null;
  const ctx = { ...context, game: gameFrom(url) };
  await refreshIdentity(ctx);
  const admin = url.pathname === '/admin/streamers';
  if (admin) requireStaff(ctx);
  if (request.method === 'GET') {
    const row = await readEventSettings(ctx, 'web_stream_lists', []);
    if (admin) return json({ list: editorList(row.data), revision: row.revision });
    return json({ ...await streamStatus(ctx, row), revision: row.revision });
  }
  assertMutation(request);
  if (!admin) throw new ApiError(405, 'method_not_allowed');
  requirePosting(ctx);
  const body = await readJson(request), revision = expectedRevision(body);
  const list = cleanStreams(body.list);
  await rateLimit(ctx, 'streamers');
  const next = await saveEventSettings(ctx, 'web_stream_lists', list, revision, 'streamers');
  await forgetStreamsForPage(ctx.game);
  return json({ ok: true, list: editorList(list), revision: next });
}
