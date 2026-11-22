import { security, digest } from './http.js';
import { getWebUser } from './web-auth.js';

// Besides the site's own scripts, one more is let through: Cloudflare Web Analytics' (beacon.min.js), which
// Cloudflare puts into every page it serves for this zone. Refused, it was an error in every visitor's console
// and measured nothing; let through, it reports how pages load and shift in visitors' own browsers (Core Web
// Vitals in the Cloudflare dashboard). It sends them to /cdn-cgi/rum of the site itself or to
// cloudflareinsights.com.
const csp = [
  "default-src 'none'", "script-src 'self' https://static.cloudflareinsights.com", "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com", "img-src 'self' https://static-cdn.jtvnw.net https://i.giphy.com https://cdn.discordapp.com data: blob:",
  "connect-src 'self' https://cloudflareinsights.com", "frame-src https://player.twitch.tv", "base-uri 'none'",
  "frame-ancestors 'none'", "form-action 'self'", "object-src 'none'",
].join('; ');

export async function webPage(request, env) {
  if (!env.ASSETS) return new Response('Website unavailable', { status: 503, headers: security });
  const url = new URL(request.url), home = url.pathname === '/';
  url.pathname = '/index.html'; url.search = '';
  const asset = await env.ASSETS.fetch(new Request(url, { method: 'GET' }));
  let user = null, signedOut = false;
  if (env.DB) {
    try {
      const db = env.DB.withSession ? env.DB.withSession('first-primary') : env.DB;
      user = await getWebUser(request, env, db);
      signedOut = !user;
    } catch { /* The public page must remain available during an authentication outage. */ }
  }
  const design = 'classic';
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
    // The home page's banner is asked for with the page; other pages do not show it.
    .replace(home ? '' : /<link\b[^>]*\bdata-home-only\b[^>]*>\n?/g, '')
    // The data and the code are asked for with the page and started by the script of its head, when the whole
    // style sheet is in and, where the page shows the top it carries, after the first frame
    // (web/new-design/bootstrap.js): for that they are two lines to start from. On the home page they are asked
    // for at the priority of the deferred scripts they stand for, behind its pictures.
    .replace(/<script src="(\/assets\/site-v1\/(?:data|app)-[a-f0-9]{16}\.js)" defer><\/script>/g, `<link rel="preload" as="script" href="$1"${home ? ' fetchpriority="low"' : ''} data-start>`)
    // So is the top of the home page that the page carries to be shown before the code runs (web/index.html).
    .replace(home ? /<!--\/?home-->/g : /<!--home-->[\s\S]*?<!--\/home-->/g, '')
    // A visitor found not signed in is told so here: the page then does not ask /auth/me, whose answer
    // to them is 401 (a request and an error in the console on every load). When the lookup failed the
    // page is told nothing and asks.
    .replace(/<html\b/i, `<html data-design-default="${design}" data-design-scope="${scope}"${signedOut ? ' data-signed-out' : ''}`);
  return new Response(html, { status: asset.status, headers });
}
