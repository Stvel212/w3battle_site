import { ApiError, digest, json, security } from './http.js';
import { assertMutation } from './web-common.js';
import { balanceAccess, verifiedProfile, webIdentity } from './web-auth-identity.js';
import { mirrorHosts } from './mirror.js';

const SESSION_COOKIE = '__Host-w3l_session';
const STATE_COOKIE = '__Host-w3l_oauth';
const STATE_SECONDS = 600;
const SESSION_SECONDS = 30 * 86400;
const OAUTH = 'https://oauth.battle.net';
const opaque = value => typeof value === 'string' && /^[A-Za-z0-9_-]{43}$/.test(value);
const b64url = bytes => btoa(String.fromCharCode(...bytes))
  .replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
export const randomToken = () => b64url(crypto.getRandomValues(new Uint8Array(32)));
export const cookie = (name, value, seconds) =>
  `${name}=${value}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=${seconds}`;

export function readCookie(request, name) {
  const values = (request.headers.get('Cookie') || '').split(';').map(part => part.trim())
    .filter(part => part.startsWith(`${name}=`)).map(part => part.slice(name.length + 1));
  return values.length === 1 && opaque(values[0]) ? values[0] : null;
}

export function safeReturnPath(value) {
  if (typeof value !== 'string' || value.length > 2048 || !value.startsWith('/')) return '/me';
  let decoded = value;
  for (let i = 0; i < 5; i++) {
    if (/^\/\//.test(decoded) || /[\\\x00-\x20\x7f]/.test(decoded)) return '/me';
    let next;
    try { next = decodeURIComponent(decoded); } catch { return '/me'; }
    if (next === decoded) return value;
    decoded = next;
  }
  return '/me';
}

function config(env, url) {
  const missing = ['BNET_CLIENT_ID', 'BNET_CLIENT_SECRET', 'BNET_REDIRECT_URI']
    .filter(key => typeof env[key] !== 'string' || !env[key].trim());
  if (missing.length) return { error: json({ error: 'oauth_not_configured',
    message: 'Configure Battle.net client credentials and register BNET_REDIRECT_URI as the exact HTTPS callback.',
    required: missing }, 503) };
  let redirect;
  try { redirect = new URL(env.BNET_REDIRECT_URI); } catch { /* Invalid configuration. */ }
  if (!redirect || redirect.protocol !== 'https:' || redirect.username || redirect.password ||
      redirect.pathname !== '/auth/callback' || redirect.search || redirect.hash ||
      redirect.href !== env.BNET_REDIRECT_URI)
    return { error: json({ error: 'invalid_oauth_callback',
      message: 'Set BNET_REDIRECT_URI to the exact registered https://your-host/auth/callback URL.' }, 503) };
  // A mirror signs in through its own callback, registered beside the main one.
  if (mirrorHosts(env).includes(url.hostname)) redirect = new URL("/auth/callback", url.origin);
  return { redirect, id: env.BNET_CLIENT_ID, secret: env.BNET_CLIENT_SECRET };
}

export function redirectResponse(location, cookies) {
  const headers = new Headers({ ...security, 'Cache-Control': 'no-store', Location: location });
  for (const value of cookies) headers.append('Set-Cookie', value);
  return new Response(null, { status: 302, headers });
}

async function login(request, db, url, cfg) {
  if (url.origin !== cfg.redirect.origin) throw new ApiError(400, 'invalid_oauth_origin');
  if ((request.headers.has('Origin') && request.headers.get('Origin') !== url.origin) ||
      request.headers.get('Sec-Fetch-Site') === 'cross-site') throw new ApiError(403, 'bad_origin');
  const state = randomToken(), browser = randomToken(), verifier = randomToken(), now = Date.now();
  const challenge = b64url(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier))));
  const oldBrowser = readCookie(request, STATE_COOKIE);
  await db.batch([
    db.prepare('DELETE FROM web_oauth_states WHERE expires_at<=? OR browser_hash=?')
      .bind(now, oldBrowser ? await digest(oldBrowser) : ''),
    db.prepare('DELETE FROM web_sessions WHERE expires_at<=?').bind(now),
    db.prepare(`INSERT INTO web_oauth_states(state_hash,browser_hash,code_verifier,redirect_uri,return_path,expires_at)
      VALUES(?,?,?,?,?,?)`).bind(await digest(state), await digest(browser), verifier, cfg.redirect.href,
      safeReturnPath(url.searchParams.get('return')), now + STATE_SECONDS * 1000),
  ]);
  const auth = new URL(`${OAUTH}/authorize`);
  auth.search = new URLSearchParams({ response_type: 'code', client_id: cfg.id,
    redirect_uri: cfg.redirect.href, scope: 'openid', state,
    code_challenge: challenge, code_challenge_method: 'S256' }).toString();
  return redirectResponse(auth.href, [cookie(STATE_COOKIE, browser, STATE_SECONDS)]);
}

const OAUTH_ERRORS = new Set(['invalid_request', 'invalid_client', 'invalid_grant', 'unauthorized_client',
  'unsupported_grant_type', 'invalid_scope', 'access_denied', 'server_error', 'temporarily_unavailable']);

class ProviderError extends ApiError {
  constructor(stage, reason, status, code = null) {
    super(502, 'bnet_unavailable');
    this.provider = { stage, reason, status };
    this.code = code;
    // Never log request data, response bodies, authorization codes or provider tokens.
    console.warn('bnet_oauth_failure', this.provider);
  }
}
async function providerJson(url, options, stage) {
  let response;
  // Workers supports manual redirects; every non-2xx response is rejected below.
  try { response = await fetch(url, { ...options, redirect: 'manual', signal: AbortSignal.timeout(10000) }); }
  catch (error) {
    throw new ProviderError(stage, 'network_error', null, error?.name === 'TimeoutError' ? 'timeout' : 'network');
  }
  if (!response.ok) {
    let code = null;
    // Only recognized OAuth codes may be exposed, never arbitrary upstream text.
    try { const body = await response.json(); if (OAUTH_ERRORS.has(body?.error)) code = body.error; }
    catch { /* not JSON */ }
    throw new ProviderError(stage, 'http_error', response.status, code);
  }
  try { return await response.json(); }
  catch { throw new ProviderError(stage, 'invalid_json', response.status, 'invalid_json'); }
}

async function exchange(code, verifier, cfg) {
  const auth = btoa(`${encodeURIComponent(cfg.id)}:${encodeURIComponent(cfg.secret)}`);
  const token = await providerJson(`${OAUTH}/token`, { method: 'POST',
    headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
    body: new URLSearchParams({ grant_type: 'authorization_code', code,
      redirect_uri: cfg.redirect.href, code_verifier: verifier }) }, 'token');
  if (typeof token?.access_token !== 'string' || token.access_token.length < 1 ||
      token.access_token.length > 8192 || /[\x00-\x20\x7f]/.test(token.access_token) ||
      String(token.token_type).toLowerCase() !== 'bearer') throw new ApiError(502, 'invalid_bnet_token');
  // Only the authenticated HTTPS userinfo response supplies identity; never query parameters or an unverified JWT.
  return verifiedProfile(await providerJson(`${OAUTH}/userinfo`, {
    headers: { Authorization: `Bearer ${token.access_token}`, Accept: 'application/json' } }, 'userinfo'));
}

async function callback(request, env, db, url, cfg) {
  const clear = cookie(STATE_COOKIE, '', 0);
  try {
    if (url.origin + url.pathname !== cfg.redirect.href) throw new ApiError(400, 'invalid_oauth_callback');
    const state = url.searchParams.get('state'), browser = readCookie(request, STATE_COOKIE);
    if (!opaque(state) || !browser || url.searchParams.getAll('state').length !== 1)
      throw new ApiError(400, 'invalid_oauth_state');
    // Atomic consumption precedes network I/O: concurrent callbacks cannot exchange the same state.
    const saved = await db.prepare(`DELETE FROM web_oauth_states
      WHERE state_hash=? AND browser_hash=? AND redirect_uri=? AND expires_at>? RETURNING *`)
      .bind(await digest(state), await digest(browser), cfg.redirect.href, Date.now()).first();
    if (!saved) throw new ApiError(400, 'invalid_oauth_state');
    if (url.searchParams.has('error')) throw new ApiError(400, 'oauth_denied');
    const code = url.searchParams.get('code');
    if (!code || code.length > 4096 || /[\x00-\x20\x7f]/.test(code) || url.searchParams.getAll('code').length !== 1)
      throw new ApiError(400, 'invalid_oauth_code');
    const user = await exchange(code, saved.code_verifier, cfg), now = Date.now();
    const token = randomToken(), tokenHash = await digest(token), previous = readCookie(request, SESSION_COOKIE);
    const results = await db.batch([
      db.prepare(`INSERT INTO web_users(id,battletag,created_at,seen_at)
        SELECT ?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM web_users WHERE battletag=? AND id<>?)
        ON CONFLICT(id) DO UPDATE SET battletag=excluded.battletag,seen_at=excluded.seen_at`)
        .bind(user.id, user.battletag, now, now, user.battletag, user.id),
      db.prepare(`INSERT INTO web_sessions(token_hash,user_id,expires_at)
        SELECT ?,id,? FROM web_users WHERE id=? AND battletag=?`)
        .bind(tokenHash, now + SESSION_SECONDS * 1000, user.id, user.battletag),
      db.prepare(`DELETE FROM web_sessions WHERE token_hash=?
        AND EXISTS(SELECT 1 FROM web_sessions WHERE token_hash=?)`)
        .bind(previous ? await digest(previous) : '', tokenHash),
      // Balance access granted before this first sign-in, by BattleTag or account id.
      db.prepare(`UPDATE web_users SET balance_role=(SELECT role FROM web_balance_invites WHERE who IN (?,?)
        ORDER BY role='developer' DESC LIMIT 1) WHERE id=? AND battletag=? AND balance_role IS NOT 'developer'
        AND EXISTS(SELECT 1 FROM web_balance_invites WHERE who IN (?,?))`)
        .bind(user.id, user.battletag, user.id, user.battletag, user.id, user.battletag),
      db.prepare(`DELETE FROM web_balance_invites WHERE who IN (?,?)
        AND EXISTS(SELECT 1 FROM web_users WHERE id=? AND battletag=?)`).bind(user.id, user.battletag, user.id, user.battletag),
    ]);
    if (!results[1].meta.changes) throw new ApiError(409, 'account_identity_conflict');
    return redirectResponse(safeReturnPath(saved.return_path), [clear, cookie(SESSION_COOKIE, token, SESSION_SECONDS)]);
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    const body = error instanceof ProviderError
      ? { error: error.message, provider: error.provider, stage: error.provider.stage,
        status: error.provider.status ?? 0, ...(error.code ? { code: error.code } : {}) }
      : { error: error.message };
    return json(body, error.status, { 'Set-Cookie': clear });
  }
}

async function sessionUser(request, env, db, more = '') {
  if (new URL(request.url).protocol !== 'https:') return null;
  const token = readCookie(request, SESSION_COOKIE);
  if (!token) return null;
  return webIdentity(await db.prepare(`SELECT u.*${more} FROM web_sessions s JOIN web_users u ON u.id=s.user_id
    WHERE s.token_hash=? AND s.expires_at>?`).bind(await digest(token), Date.now()).first(), env);
}
export const getWebUser = (request, env, db) => sessionUser(request, env, db);

// The signed-in visitor as their own site shows them, or null. The page carries it from its start (src/web-page.js);
// /auth/me gives the same to a page that could not learn it. The country is read here and not in getWebUser, which
// every request calls: it is for the flag before the name in the header.
export async function accountOf(request, env, db) {
  const user = await sessionUser(request, env, db, `,(SELECT c.country_code FROM players p
    JOIN player_countries c ON c.player_id=p.id WHERE p.battletag=u.battletag) AS country`);
  if (!user) return null;
  // The linked Discord account is shown to its owner only; the link is offered where it can finish (the main host, once configured).
  let main = '';
  try { main = new URL(env.BNET_REDIRECT_URI).origin; } catch { /* not configured */ }
  const discordLink = [env.DISCORD_CLIENT_ID, env.DISCORD_CLIENT_SECRET].every(v => typeof v === 'string' && v.trim())
    && new URL(request.url).origin === main;
  return { battletag: user.bt, id: user.id, role: user.role, balance: balanceAccess(user), country: user.country,
    discord: user.discord_id ? { name: user.discord_name } : null, discordLink };
}

export async function authRoute(request, env, db, url) {
  const path = url.pathname;
  if (!['/auth/me', '/auth/login', '/auth/callback', '/auth/logout'].includes(path)) return null;
  if (path === '/auth/logout') {
    assertMutation(request);
    const token = readCookie(request, SESSION_COOKIE), browser = readCookie(request, STATE_COOKIE);
    await db.batch([
      db.prepare('DELETE FROM web_sessions WHERE token_hash=?').bind(token ? await digest(token) : ''),
      db.prepare('DELETE FROM web_oauth_states WHERE browser_hash=?').bind(browser ? await digest(browser) : ''),
    ]);
    const response = json({ ok: true });
    response.headers.append('Set-Cookie', cookie(SESSION_COOKIE, '', 0));
    response.headers.append('Set-Cookie', cookie(STATE_COOKIE, '', 0));
    return response;
  }
  if (request.method !== 'GET') throw new ApiError(405, 'method_not_allowed');
  if (path === '/auth/me') {
    const account = await accountOf(request, env, db);
    return account ? json(account) : json({ error: 'not_signed_in' }, 401);
  }
  const cfg = config(env, url);
  if (cfg.error) return cfg.error;
  return path === '/auth/login' ? login(request, db, url, cfg) : callback(request, env, db, url, cfg);
}
