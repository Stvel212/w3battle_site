import { execute, DEFAULT_GAME } from './web-common.js';
import { forget, shared } from './edge-cache.js';

const CACHE_MS = 90000;
// The last answer stays in use this long while a newer one is being asked for or cannot be had. Streams last for hours,
// so what was true some minutes ago is nearly always true still; when it is older, the site says that it does not know.
const KEEP_MS = 600000;
const channelName = value => typeof value === 'string' && /^[a-z0-9_]{1,60}$/i.test(value) ? value.toLowerCase() : null;
const label = (value, max) => typeof value === 'string' ? value.replace(/[\x00-\x1f\x7f]/g, ' ').slice(0, max) : '';
const titleMatches = title => /surv(?:ival)?[\s_-]*chaos|сурв|сурвайвал|\bscr\b|survchaos/i.test(title);

function avatarURL(value) {
  if (typeof value !== 'string' || value.length > 1000 || /[\s'"<>\\]/.test(value)) return '';
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname === 'static-cdn.jtvnw.net' &&
      !url.username && !url.password && !url.port && !url.hash ? url.href : '';
  } catch { return ''; }
}

async function providerJSON(url, options) {
  const response = await fetch(url, { ...options, redirect: 'manual' });
  if (!response.ok || Number(response.headers.get('Content-Length')) > 524288) throw new Error('provider_unavailable');
  const reader = response.body.getReader(), chunks = [];
  let length = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > 524288) { await reader.cancel(); throw new Error('provider_response_too_large'); }
    chunks.push(value);
  }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  return JSON.parse(new TextDecoder().decode(bytes));
}

async function twitchStatus(ctx, base) {
  const signal = AbortSignal.timeout(8000);
  const token = await providerJSON('https://id.twitch.tv/oauth2/token', {
    method: 'POST', signal, headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: ctx.env.TWITCH_CLIENT_ID,
      client_secret: ctx.env.TWITCH_CLIENT_SECRET, grant_type: 'client_credentials' }),
  });
  if (typeof token.access_token !== 'string' || !/^[A-Za-z0-9_-]{1,2048}$/.test(token.access_token))
    throw new Error('provider_unavailable');
  const helix = async (path, parameters) => {
    const data = await providerJSON(`https://api.twitch.tv/helix/${path}?${parameters}`, {
      signal, headers: { 'Client-Id': ctx.env.TWITCH_CLIENT_ID, Authorization: `Bearer ${token.access_token}` },
    });
    if (!Array.isArray(data.data) || data.data.length > 100) throw new Error('provider_unavailable');
    return data.data;
  };
  const logins = base.filter(s => s.platform === 'twitch').map(s => s.channel);
  const queries = new URLSearchParams({ first: '100' });
  logins.forEach(login => queries.append('user_login', login));
  const [configured, discovered] = await Promise.all([
    logins.length ? helix('streams', queries) : [],
    ctx.game === DEFAULT_GAME ? helix('streams', new URLSearchParams({ first: '100', game_id: '12924' })) : [],
  ]);
  const live = new Map(), all = base.map(s => ({ ...s, live: false, unknown: s.platform !== 'twitch' }));
  for (const stream of configured) {
    const channel = channelName(stream.user_login);
    if (channel && logins.includes(channel) && stream.type === 'live') live.set(channel, stream);
  }
  for (const stream of discovered) {
    const channel = channelName(stream.user_login);
    if (!channel || stream.type !== 'live' || stream.game_id !== '12924' || !titleMatches(label(stream.title, 1024))) continue;
    live.set(channel, stream);
    if (logins.includes(channel) || all.some(s => s.platform === 'twitch' && s.channel === channel) || all.length >= 100) continue;
    all.push({ name: label(stream.user_name, 40) || channel, platform: 'twitch', channel,
      url: `https://www.twitch.tv/${channel}`, note: '', live: false, unknown: false, auto: true });
  }
  const usersQuery = new URLSearchParams();
  all.filter(s => s.platform === 'twitch').forEach(s => usersQuery.append('login', s.channel));
  // Avatars are optional; an image lookup failure must not discard live results.
  const profiles = usersQuery.size ? await helix('users', usersQuery).catch(() => []) : [];
  const avatars = new Map(profiles.map(p => [channelName(p.login), avatarURL(p.profile_image_url)]));
  for (const stream of all) {
    if (stream.platform !== 'twitch') continue;
    if (avatars.get(stream.channel)) stream.avatar = avatars.get(stream.channel);
    const current = live.get(stream.channel);
    if (!current) continue;
    const started = Date.parse(current.started_at);
    Object.assign(stream, { live: true, title: label(current.title, 140),
      viewers: Number.isSafeInteger(current.viewer_count) && current.viewer_count >= 0 ? current.viewer_count : null,
      started: Number.isFinite(started) && started <= ctx.now ? started : null,
      lang: typeof current.language === 'string' && /^[a-z]{2,3}$/.test(current.language) ? current.language : '',
      thumb: `https://static-cdn.jtvnw.net/previews-ttv/live_user_${stream.channel}-440x248.jpg` });
  }
  all.sort((a, b) => Number(b.live) - Number(a.live) || (b.viewers || 0) - (a.viewers || 0));
  return { streams: all, twitch: true, source: 'twitch', unknown: false, checkedAt: ctx.now };
}

// Without Twitch API keys: a channel's live preview image exists only while it
// broadcasts; an offline channel's preview URL redirects to Twitch's
// 404_preview placeholder. Enough for live/offline and a thumbnail, not for
// titles or viewer counts.
const previewURL = channel => `https://static-cdn.jtvnw.net/previews-ttv/live_user_${channel}-440x248.jpg`;
async function previewStatus(ctx, base) {
  const all = base.map(s => ({ ...s, live: false, unknown: s.platform !== 'twitch' }));
  await Promise.all(all.filter(s => s.platform === 'twitch').map(async stream => {
    const channel = channelName(stream.channel);
    if (!channel) { stream.unknown = true; return; }
    try {
      const response = await fetch(previewURL(channel), { redirect: 'manual', signal: AbortSignal.timeout(6000) });
      response.body?.cancel().catch(() => {});
      const location = response.headers.get('Location') || '';
      if (response.status >= 300 && response.status < 400 && /\/404_preview-/.test(location)) return;
      if (response.status === 200 && /^image\//.test(response.headers.get('Content-Type') || ''))
        Object.assign(stream, { live: true, thumb: previewURL(channel) + '?t=' + Math.floor(ctx.now / 60000) });
      else stream.unknown = true;
    } catch { stream.unknown = true; }
  }));
  if (all.length && all.every(s => s.unknown)) throw new Error('provider_unavailable');
  // Live channels first, the admin's order otherwise.
  all.sort((a, b) => Number(b.live) - Number(a.live));
  return { streams: all, twitch: false, source: 'preview', unknown: all.some(s => s.unknown), checkedAt: ctx.now };
}

// The channels alone, when nothing is known of their streams.
const directory = list => ({ streams: list.map(s => ({ ...s, live: false, unknown: true })),
  twitch: false, source: 'directory', unknown: true });

// What the home page is drawn with (src/web-page.js), as text: the streamers and what was last learned of them, however
// long ago, with the moment it was learned. Twitch is never asked for it and nothing is written, so a page never waits for
// either: two rows are read, once in half a minute for all the visitors of a data centre.
const pageKey = game => '/streams/known?game=' + game;
export const streamsForPage = (db, game, ctx) => shared(pageKey(game), 30, async () => {
  const row = await db.prepare(`SELECT l.data AS list,l.revision,s.data AS said,s.list_revision FROM web_stream_lists l
    LEFT JOIN web_stream_status s ON s.game_id=l.game_id WHERE l.game_id=?`).bind(game).first();
  // What was learned of an older list is not true of this one.
  return row?.said && row.list_revision === row.revision ? row.said : JSON.stringify(directory(row ? JSON.parse(row.list) : []));
}, ctx);
export const forgetStreamsForPage = game => forget(pageKey(game));

export async function streamStatus(ctx, row) {
  const fallback = directory(row.data);
  const keys = !!(ctx.env.TWITCH_CLIENT_ID && ctx.env.TWITCH_CLIENT_SECRET);
  if (!keys && !row.data.some(s => s.platform === 'twitch')) return fallback;
  const cached = await ctx.db.prepare('SELECT * FROM web_stream_status WHERE game_id=?').bind(ctx.game).first();
  const last = cached?.list_revision === row.revision && cached.data ? JSON.parse(cached.data) : null;
  if (last && cached.checked_at > ctx.now - CACHE_MS) return last;
  // Its age is that of what it says: after a failure the same answer is stored again with a new checked_at.
  const known = last && last.source !== fallback.source && last.checkedAt > ctx.now - KEEP_MS ? last : null;
  const lease = crypto.randomUUID();
  const claim = await execute(ctx.db, `INSERT INTO web_stream_status(game_id,list_revision,lease_token,lease_until)
    VALUES(?,?,?,?) ON CONFLICT(game_id) DO UPDATE SET list_revision=excluded.list_revision,
      lease_token=excluded.lease_token,lease_until=excluded.lease_until,
      checked_at=CASE WHEN list_revision=excluded.list_revision THEN checked_at ELSE 0 END,
      data=CASE WHEN list_revision=excluded.list_revision THEN data ELSE NULL END
    WHERE list_revision<excluded.list_revision OR
      (list_revision=excluded.list_revision AND lease_until<=? AND checked_at<=?)`,
  ctx.game, row.revision, lease, ctx.now + 15000, ctx.now, ctx.now - CACHE_MS);
  // Another request is asking Twitch at this moment.
  if (claim.meta.changes !== 1) return known || fallback;
  let data;
  try { data = await (keys ? twitchStatus : previewStatus)(ctx, row.data); }
  catch { data = { ...(known || { ...fallback, checkedAt: ctx.now }), error: 'twitch_unavailable' }; }
  await execute(ctx.db, `UPDATE web_stream_status SET data=?,checked_at=?,lease_until=0
    WHERE game_id=? AND list_revision=? AND lease_token=?
      AND COALESCE((SELECT revision FROM web_stream_lists WHERE game_id=?),0)=?`,
  JSON.stringify(data), ctx.now, ctx.game, row.revision, lease, ctx.game, row.revision);
  return data;
}
