import { security, digest } from './http.js';
import { getWebUser } from './web-auth.js';

const classicAccounts = new Set(['balkron#21136', 'crow#2208']);

const csp = [
  "default-src 'none'", "script-src 'self'", "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com", "img-src 'self' https://static-cdn.jtvnw.net https://i.giphy.com https://cdn.discordapp.com data: blob:",
  "connect-src 'self'", "frame-src https://player.twitch.tv", "base-uri 'none'",
  "frame-ancestors 'none'", "form-action 'self'", "object-src 'none'",
].join('; ');

export async function webPage(request, env) {
  if (!env.ASSETS) return new Response('Website unavailable', { status: 503, headers: security });
  const url = new URL(request.url);
  url.pathname = '/index.html'; url.search = '';
  const asset = await env.ASSETS.fetch(new Request(url, { method: 'GET' }));
  let user = null;
  if (env.DB) {
    try {
      const db = env.DB.withSession ? env.DB.withSession('first-primary') : env.DB;
      user = await getWebUser(request, env, db);
    } catch { /* The public page must remain available during an authentication outage. */ }
  }
  const design = classicAccounts.has(String(user?.battletag || '').toLowerCase()) ? 'classic' : 'new';
  const scope = user ? (await digest(String(user.id))).slice(0, 24) : 'guest';
  const headers = new Headers(asset.headers);
  for (const [name, value] of Object.entries(security)) headers.set(name, value);
  headers.set('Content-Type', 'text/html; charset=utf-8');
  // The initial design is specific to the authenticated visitor, never a shared cached page.
  headers.set('Cache-Control', 'private, no-store');
  headers.set('Vary', 'Cookie');
  headers.delete('ETag');
  headers.delete('Content-Length');
  headers.set('Content-Security-Policy', csp);
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  const html = request.method === 'HEAD' ? null : (await asset.text())
    .replace(/<html\b/i, `<html data-design-default="${design}" data-design-scope="${scope}"`);
  return new Response(html, { status: asset.status, headers });
}
