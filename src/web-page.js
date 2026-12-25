import { security, digest } from './http.js';
import { accountOf } from './web-auth.js';

// Besides the site's own scripts, one more is let through: Cloudflare Web Analytics' (beacon.min.js), which
// Cloudflare puts into every page it serves for this zone. Refused, it was an error in every visitor's console
// and measured nothing; let through, it reports how pages load and shift in visitors' own browsers (Core Web
// Vitals in the Cloudflare dashboard). It sends them to /cdn-cgi/rum of the site itself or to
// cloudflareinsights.com.
const csp = [
  "default-src 'none'", "script-src 'self' https://static.cloudflareinsights.com", "style-src 'self' 'unsafe-inline'",
  "font-src 'self'", "img-src 'self' https://static-cdn.jtvnw.net https://i.giphy.com https://cdn.discordapp.com data: blob:",
  "connect-src 'self' https://cloudflareinsights.com", "frame-src https://player.twitch.tv", "base-uri 'none'",
  "frame-ancestors 'none'", "form-action 'self'", "object-src 'none'",
].join('; ');

// The design is chosen in the visitor's browser, and the server cannot see it. The page tells by this cookie for whom
// the new one is chosen there, in the word of data-design-scope (web/new-design/bootstrap.js). Anything else in it -
// another account's word, two of them - is no answer, and the page is then made for the old design, as for everybody.
const drawsNewDesign = (request, scope) => {
  const said = (request.headers.get('Cookie') || '').split(';').map(part => part.trim())
    .filter(part => part.startsWith('w3battle_design='));
  return said.length === 1 && said[0] === 'w3battle_design=' + scope;
};

const attribute = value => value.replace(/[&"<>]/g, c => ({ '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;' })[c]);

export async function webPage(request, env) {
  if (!env.ASSETS) return new Response('Website unavailable', { status: 503, headers: security });
  const url = new URL(request.url), home = url.pathname === '/';
  url.pathname = '/index.html'; url.search = '';
  const asset = await env.ASSETS.fetch(new Request(url, { method: 'GET' }));
  let account = null, signedOut = false;
  if (env.DB) {
    try {
      const db = env.DB.withSession ? env.DB.withSession('first-primary') : env.DB;
      account = await accountOf(request, env, db);
      signedOut = !account;
    } catch { /* The public page must remain available during an authentication outage. */ }
  }
  const design = 'classic';
  const { id, ...shown } = account || {}, scope = account ? (await digest(String(id))).slice(0, 24) : 'guest';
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
    // What the home page's top is drawn with is asked for with the page; other pages do not show it. The new design
    // does not show the old one's background either: it was 148 KB of a computer's page and 77 of a phone's. In its
    // place the new design's own sheet and code are asked for with the page, on every page.
    .replace(home ? '' : /<link\b[^>]*\bdata-home-only\b[^>]*>\n?/g, '')
    .replace(drawsNewDesign(request, scope) ? /<link\b[^>]*\bdata-old-top\b[^>]*>\n?/g : /<link\b[^>]*\bdata-new-design\b[^>]*>\n?/g, '')
    // The home page's data and code are asked for with the page and started by the script of its head, after
    // the first frame when the page shows the top it carries (web/new-design/bootstrap.js): for that they are
    // two lines to start from, at the priority of the deferred scripts they stand for. Other pages keep theirs.
    .replace(home ? /<script src="(\/assets\/site-v1\/(?:data|app)-[a-f0-9]{16}\.js)" defer><\/script>/g : '', home ? '<link rel="preload" as="script" href="$1" fetchpriority="low" data-start>' : '')
    // So is the top of the home page that the page carries to be shown before the code runs (web/index.html).
    .replace(home ? /<!--\/?home-->/g : /<!--home-->[\s\S]*?<!--\/home-->/g, '')
    // The page says who has opened it, and its code does not ask /auth/me (checkAuth() in web/modules/20-ui-05.js).
    // To a visitor who is not signed in the answer was a 401: a request and an error in the console on every load.
    // An account's answer came after the header and the menu were drawn without it, and its button and its items of
    // the menu then pushed the rest down. When the lookup failed the page is told nothing and asks. A name may hold
    // any sign, so the text is escaped, and put in by a function: in a string `$&` would be a command to replace().
    .replace(/<html\b/i, () => `<html data-design-default="${design}" data-design-scope="${scope}"${signedOut ? ' data-signed-out'
      : account ? ` data-account="${attribute(JSON.stringify(shown))}"` : ''}`);
  return new Response(html, { status: asset.status, headers });
}
