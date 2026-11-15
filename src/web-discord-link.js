import { ApiError, digest, json } from './http.js';
import { assertMutation } from './web-common.js';
import { cookie, getWebUser, randomToken, readCookie, redirectResponse, safeReturnPath } from './web-auth.js';
import { myAlerts } from './data-health.js';
import { discordNotifySetting } from './discord-notify.js';

// A Discord account linked to a site account: not a way to sign in. A user signed in with
// Battle.net opens /auth/discord/link, Discord asks them (scope identify: the id and the
// name, nothing else), and its callback stores the Discord id and name on that same user.
// The state is bound to the browser (its own cookie, apart from the Battle.net one), to
// this callback's address and to the user who started it; it is used up before any call
// to Discord. Discord's access token is used once to read who it is and never kept.
// Every outcome goes back to the page the link began on with ?discord=linked|taken|
// cancelled|failed. The application is DISCORD_CLIENT_ID / DISCORD_CLIENT_SECRET, with
// https://<the site>/auth/discord/callback registered as its redirect; it works on the
// main host only (a mirror's session is its own).
const LINK_COOKIE = '__Host-w3l_dlink', STATE_SECONDS = 600, DISCORD = 'https://discord.com';

export function discordConfig(env) {
  if (![env.DISCORD_CLIENT_ID, env.DISCORD_CLIENT_SECRET].every(v => typeof v === 'string' && v.trim())) return null;
  let base;
  try { base = new URL(env.BNET_REDIRECT_URI).origin; } catch { return null; }
  return { id: env.DISCORD_CLIENT_ID.trim(), secret: env.DISCORD_CLIENT_SECRET.trim(), redirect: new URL('/auth/discord/callback', base) };
}

// The page the link began on, told how it went.
const back = (path, status) => safeReturnPath(path) + (safeReturnPath(path).includes('?') ? '&' : '?') + 'discord=' + status;

async function link(request, env, db, url, cfg) {
  if (url.origin !== cfg.redirect.origin) throw new ApiError(400, 'discord_main_host_only');
  if ((request.headers.has('Origin') && request.headers.get('Origin') !== url.origin) ||
      request.headers.get('Sec-Fetch-Site') === 'cross-site') throw new ApiError(403, 'bad_origin');
  const user = await getWebUser(request, env, db);
  if (!user) throw new ApiError(401, 'not_signed_in');
  const state = randomToken(), browser = randomToken(), now = Date.now(), old = readCookie(request, LINK_COOKIE);
  await db.batch([
    db.prepare('DELETE FROM web_oauth_states WHERE expires_at<=? OR browser_hash=?').bind(now, old ? await digest(old) : ''),
    db.prepare(`INSERT INTO web_oauth_states(state_hash,browser_hash,code_verifier,redirect_uri,return_path,expires_at,user_id)
      VALUES(?,?,'',?,?,?,?)`).bind(await digest(state), await digest(browser), cfg.redirect.href,
      safeReturnPath(url.searchParams.get('return')), now + STATE_SECONDS * 1000, user.id),
  ]);
  const auth = new URL(`${DISCORD}/oauth2/authorize`);
  auth.search = new URLSearchParams({ response_type: 'code', client_id: cfg.id, scope: 'identify', state, redirect_uri: cfg.redirect.href }).toString();
  return redirectResponse(auth.href, [cookie(LINK_COOKIE, browser, STATE_SECONDS)]);
}

async function discordJson(url, options, stage) {
  let response;
  try { response = await fetch(url, { ...options, redirect: 'manual', signal: AbortSignal.timeout(10000) }); }
  catch { console.warn('discord_link_failure', { stage, reason: 'network' }); return null; }
  // Never log what Discord sent: codes, tokens and profiles stay out of the logs.
  if (!response.ok) { console.warn('discord_link_failure', { stage, status: response.status }); return null; }
  try { return await response.json(); } catch { console.warn('discord_link_failure', { stage, reason: 'json' }); return null; }
}

// The code for a token (the client's credentials as HTTP Basic, the form as Discord takes it), then who it is.
async function profile(code, cfg) {
  const token = await discordJson(`${DISCORD}/api/oauth2/token`, { method: 'POST',
    headers: { Authorization: 'Basic ' + btoa(`${encodeURIComponent(cfg.id)}:${encodeURIComponent(cfg.secret)}`),
      'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
    body: new URLSearchParams({ grant_type: 'authorization_code', code, redirect_uri: cfg.redirect.href }) }, 'token');
  if (typeof token?.access_token !== 'string' || !token.access_token || token.access_token.length > 8192 ||
      /[\x00-\x20\x7f]/.test(token.access_token) || String(token.token_type).toLowerCase() !== 'bearer') return null;
  const me = await discordJson(`${DISCORD}/api/v10/users/@me`, { headers: { Authorization: `Bearer ${token.access_token}`, Accept: 'application/json' } }, 'user');
  if (typeof me?.id !== 'string' || !/^\d{15,22}$/.test(me.id)) return null;
  const name = [me.global_name, me.username].find(v => typeof v === 'string' && v.trim() && v.length <= 64 && !/[\x00-\x1f\x7f]/.test(v));
  return name ? { id: me.id, name: name.trim() } : null;
}

async function callback(request, env, db, url, cfg) {
  const clear = cookie(LINK_COOKIE, '', 0), to = (path, status) => redirectResponse(back(path, status), [clear]);
  if (url.origin + url.pathname !== cfg.redirect.href) return to('/me', 'failed');
  const state = url.searchParams.get('state'), browser = readCookie(request, LINK_COOKIE);
  if (typeof state !== 'string' || !/^[A-Za-z0-9_-]{43}$/.test(state) || !browser || url.searchParams.getAll('state').length !== 1) return to('/me', 'failed');
  // Used up before anything else: a second callback with the same state finds nothing.
  const saved = await db.prepare(`DELETE FROM web_oauth_states WHERE state_hash=? AND browser_hash=? AND redirect_uri=? AND expires_at>? RETURNING *`)
    .bind(await digest(state), await digest(browser), cfg.redirect.href, Date.now()).first();
  if (!saved || !saved.user_id) return to('/me', 'failed');
  const user = await getWebUser(request, env, db);
  if (!user || user.id !== saved.user_id) return to(saved.return_path, 'failed');
  if (url.searchParams.has('error')) return to(saved.return_path, 'cancelled');
  const code = url.searchParams.get('code');
  if (!code || code.length > 4096 || /[\x00-\x20\x7f]/.test(code) || url.searchParams.getAll('code').length !== 1) return to(saved.return_path, 'failed');
  const found = await profile(code, cfg);
  if (!found) return to(saved.return_path, 'failed');
  // One Discord account to one site account: linked to someone else, it stays there.
  let changed = 0;
  try {
    const [result] = await db.batch([db.prepare(`UPDATE web_users SET discord_id=?,discord_name=?,discord_linked_at=?
      WHERE id=? AND NOT EXISTS(SELECT 1 FROM web_users WHERE discord_id=? AND id<>?)`)
      .bind(found.id, found.name, Date.now(), user.id, found.id, user.id)]);
    changed = result.meta.changes;
  } catch (error) {
    if (!/UNIQUE/i.test(String(error?.message))) throw error;
  }
  return to(saved.return_path, changed ? 'linked' : 'taken');
}

export async function discordRoute(request, env, db, url) {
  const path = url.pathname;
  if (!['/auth/discord/link', '/auth/discord/callback', '/auth/discord/unlink', '/auth/discord/alerts', '/auth/discord/notify'].includes(path)) return null;
  // The setting: the bell's notifications in Discord direct messages, { on, lang }.
  if (path === '/auth/discord/notify') {
    const user = await getWebUser(request, env, db);
    if (!user) throw new ApiError(401, 'not_signed_in');
    if (request.method === 'GET') return json(await discordNotifySetting(db, env, user, null, Date.now()));
    if (request.method !== 'POST') throw new ApiError(405, 'method_not_allowed');
    assertMutation(request);
    const body = await request.json().catch(() => ({}));
    if (typeof body.on !== 'boolean') throw new ApiError(400, 'bad_notify');
    return json(await discordNotifySetting(db, env, user, body, Date.now()));
  }
  // The data warnings in direct messages: whether the admins chose this user, and on or off for them.
  if (path === '/auth/discord/alerts') {
    const user = await getWebUser(request, env, db);
    if (!user) throw new ApiError(401, 'not_signed_in');
    if (request.method === 'GET') return json(await myAlerts(db, user.id));
    if (request.method !== 'POST') throw new ApiError(405, 'method_not_allowed');
    assertMutation(request);
    const body = await request.json().catch(() => ({}));
    if (typeof body.on !== 'boolean') throw new ApiError(400, 'bad_alerts');
    return json(await myAlerts(db, user.id, body.on));
  }
  if (path === '/auth/discord/unlink') {
    if (request.method !== 'POST') throw new ApiError(405, 'method_not_allowed');
    assertMutation(request);
    const user = await getWebUser(request, env, db);
    if (!user) throw new ApiError(401, 'not_signed_in');
    await db.batch([db.prepare('UPDATE web_users SET discord_id=NULL,discord_name=NULL,discord_linked_at=NULL,discord_notify=0 WHERE id=?').bind(user.id)]);
    return json({ ok: true });
  }
  if (request.method !== 'GET') throw new ApiError(405, 'method_not_allowed');
  const cfg = discordConfig(env);
  if (!cfg) return json({ error: 'discord_not_configured' }, 503);
  return path === '/auth/discord/link' ? link(request, env, db, url, cfg) : callback(request, env, db, url, cfg);
}
