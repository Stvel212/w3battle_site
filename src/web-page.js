import { security } from './http.js';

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
  const headers = new Headers(asset.headers);
  for (const [name, value] of Object.entries(security)) headers.set(name, value);
  headers.set('Content-Type', 'text/html; charset=utf-8');
  headers.set('Cache-Control', 'no-cache');
  headers.set('Content-Security-Policy', csp);
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  return new Response(request.method === 'HEAD' ? null : asset.body, { status: asset.status, headers });
}
