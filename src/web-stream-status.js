import { execute, DEFAULT_GAME } from './web-common.js';

const CACHE_MS = 90000;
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

export async function streamStatus(ctx, row) {
  const fallback = { streams: row.data.map(s => ({ ...s, live: false, unknown: true })),
    twitch: false, source: 'directory', unknown: true };
  if (!ctx.env.TWITCH_CLIENT_ID || !ctx.env.TWITCH_CLIENT_SECRET) return fallback;
  const cached = await ctx.db.prepare('SELECT * FROM web_stream_status WHERE game_id=?').bind(ctx.game).first();
  if (cached?.list_revision === row.revision && cached.data && cached.checked_at > ctx.now - CACHE_MS)
    return JSON.parse(cached.data);
  const lease = crypto.randomUUID();
  const claim = await execute(ctx.db, `INSERT INTO web_stream_status(game_id,list_revision,lease_token,lease_until)
    VALUES(?,?,?,?) ON CONFLICT(game_id) DO UPDATE SET list_revision=excluded.list_revision,
      lease_token=excluded.lease_token,lease_until=excluded.lease_until,
      checked_at=CASE WHEN list_revision=excluded.list_revision THEN checked_at ELSE 0 END,
      data=CASE WHEN list_revision=excluded.list_revision THEN data ELSE NULL END
    WHERE list_revision<excluded.list_revision OR
      (list_revision=excluded.list_revision AND lease_until<=? AND checked_at<=?)`,
  ctx.game, row.revision, lease, ctx.now + 15000, ctx.now, ctx.now - CACHE_MS);
  if (claim.meta.changes !== 1) return fallback;
  let data;
  try { data = await twitchStatus(ctx, row.data); }
  catch { data = { ...fallback, error: 'twitch_unavailable', checkedAt: ctx.now }; }
  await execute(ctx.db, `UPDATE web_stream_status SET data=?,checked_at=?,lease_until=0
    WHERE game_id=? AND list_revision=? AND lease_token=?
      AND COALESCE((SELECT revision FROM web_stream_lists WHERE game_id=?),0)=?`,
  JSON.stringify(data), ctx.now, ctx.game, row.revision, lease, ctx.game, row.revision);
  return data;
}
