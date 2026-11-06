// Players whose network slows Cloudflare down (Russia) reach the site through a
// mirror: a plain proxy on a server of our own (deploy/mirror/nginx.conf) that
// forwards to w3battle.net and names its own host in X-Forwarded-Host. A host
// listed in MIRROR_HOSTS is answered as itself, so the same-origin checks, the
// cookies and the Battle.net callback follow the address in the player's
// browser. Links for the browser are therefore never built on w3battle.net.
export const mirrorHosts = (env) =>
  String(env.MIRROR_HOSTS ?? "").split(",").map((h) => h.trim().toLowerCase()).filter(Boolean);

export function mirrorRequest(request, env) {
  const host = request.headers.get("X-Forwarded-Host")?.trim().toLowerCase();
  if (!host || !mirrorHosts(env).includes(host)) return request;
  const url = new URL(request.url);
  url.hostname = host, url.port = "";
  return new Request(url, request);
}
