import { assertMutation, json } from './web-common.js';
import { digest } from './http.js';

const COOKIE = '__Host-w3l_guest';
const PREFIX = 'chat-guest:';
const WINDOW_MS = 120000;

function guestToken(request) {
  const values = (request.headers.get('Cookie') || '').split(';').map(p => p.trim())
    .filter(p => p.startsWith(COOKIE + '=')).map(p => p.slice(COOKIE.length + 1));
  return values.length === 1 && /^[A-Za-z0-9_-]{43}$/.test(values[0]) ? values[0] : null;
}

const guestCookie = (token, maxAge = 86400) =>
  `${COOKIE}=${token}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=${maxAge}`;

export async function onlineUsers(ctx) {
  const { results } = await ctx.db.prepare(`SELECT battletag FROM web_users
    WHERE seen_at>? ORDER BY battletag LIMIT 200`).bind(ctx.now - WINDOW_MS).all();
  const { guests } = await ctx.db.prepare(`SELECT COUNT(*) AS guests FROM web_limits
    WHERE key LIKE 'chat-guest:%' AND bucket>?`).bind(ctx.now - WINDOW_MS).first();
  return { users: results.map(u => u.battletag), guests };
}

export async function presence(ctx) {
  assertMutation(ctx.request);
  let token = guestToken(ctx.request);
  if (ctx.user) {
    await ctx.db.batch([
      ctx.db.prepare('UPDATE web_users SET seen_at=MAX(seen_at,?) WHERE id=?').bind(ctx.now, ctx.user.id),
      ctx.db.prepare('DELETE FROM web_limits WHERE key=?').bind(token ? PREFIX + await digest(token) : ''),
    ]);
    return json({ ok: true }, 200, token ? { 'Set-Cookie': guestCookie('', 0) } : {});
  }
  if (!token) token = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(32))))
    .replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
  // Shared durable counters also hold presence buckets. Only hashed random IDs are stored; never addresses.
  await ctx.db.batch([
    ctx.db.prepare("DELETE FROM web_limits WHERE key LIKE 'chat-guest:%' AND bucket<=?").bind(ctx.now - WINDOW_MS),
    ctx.db.prepare(`INSERT INTO web_limits(key,bucket,count) VALUES(?,?,1)
      ON CONFLICT(key) DO UPDATE SET bucket=MAX(bucket,excluded.bucket),count=1`)
      .bind(PREFIX + await digest(token), ctx.now),
  ]);
  return json({ ok: true }, 200, { 'Set-Cookie': guestCookie(token) });
}
