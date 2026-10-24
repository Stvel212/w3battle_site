import { environment } from './helpers.js';
import { digest, ApiError, json } from '../src/http.js';
import { authRoute, getWebUser } from '../src/web-auth.js';
import { chatRoute } from '../src/web-chat.js';
import { adminRoute } from '../src/web-admin.js';

export const origin = 'https://w3ladder.net';
export const accounts = Object.freeze({ owner: '101', admin: '102', moderator: '103', alice: '104', bob: '105' });

export async function fixture(t) {
  const env = await environment(t);
  Object.assign(env, { BNET_CLIENT_ID: 'test-client', BNET_CLIENT_SECRET: 'test-secret',
    BNET_REDIRECT_URI: `${origin}/auth/callback`, WEB_OWNER_BNET_IDS: accounts.owner });
  for (const [name, id] of Object.entries(accounts)) {
    env.db.prepare('INSERT INTO web_users(id,battletag,role,created_at,seen_at) VALUES(?,?,?,?,?)')
      .run(id, `${name}#1234`, ['admin', 'moderator'].includes(name) ? name : null, Date.now() - 10000, Date.now());
    env.db.prepare('INSERT INTO web_sessions VALUES(?,?,?)').run(await digest(sessionToken(name)), id, Date.now() + 86400000);
  }
  return env;
}

export const sessionToken = name => name.padEnd(43, '_');
export const sessionCookie = name => `__Host-w3l_session=${sessionToken(name)}`;

export function webRequest(path, { method = 'GET', body, user, cookie, headers = {}, originHeader = origin } = {}) {
  const h = new Headers(headers);
  if (method !== 'GET' && originHeader !== null) h.set('Origin', originHeader);
  if (body !== undefined) h.set('Content-Type', 'application/json');
  if (cookie !== undefined || user) h.set('Cookie', cookie ?? sessionCookie(user));
  return new Request(new URL(path, origin), { method, headers: h,
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}) });
}

export async function call(env, path, options = {}) {
  const request = webRequest(path, options), url = new URL(request.url);
  try {
    if (url.pathname.startsWith('/auth/')) return await authRoute(request, env, env.DB, url);
    const ctx = { request, env, db: env.DB, url, now: options.now ?? Date.now(),
      user: await getWebUser(request, env, env.DB) };
    return await (url.pathname.startsWith('/chat/') ? chatRoute(ctx) : adminRoute(ctx));
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return json({ error: error.message }, error.status);
  }
}

export async function begin(env, returnPath = '/#/me') {
  const response = await call(env, '/auth/login?return=' + encodeURIComponent(returnPath));
  const location = new URL(response.headers.get('Location'));
  return { response, location, state: location.searchParams.get('state'),
    cookie: response.headers.getSetCookie()[0].split(';')[0] };
}

export function provider(t, profile = { id: 999, sub: '999', battletag: 'Verified#1234' }, token = { access_token: 'provider-token', token_type: 'bearer' }) {
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    calls.push({ url, options });
    if (url === 'https://oauth.battle.net/token') return Response.json(token);
    if (url === 'https://oauth.battle.net/userinfo') return Response.json(profile);
    throw new Error('Unexpected network request');
  });
  return calls;
}

export const finish = (env, flow, extra = '') => call(env,
  '/auth/callback?state=' + flow.state + '&code=verified-code' + extra, { cookie: flow.cookie });
