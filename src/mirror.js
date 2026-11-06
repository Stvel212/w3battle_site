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

// A visitor Cloudflare places in a mirrored country who opens a page on the main
// host is sent to the mirror, path and query kept. `?mirror=0` keeps them here
// and remembers it for a year.
const mirrorCountries = new Set(["RU"]);
const stayCookie = "__Host-w3l_main";

export function mirrorRedirect(request, env, url) {
  const target = mirrorHosts(env)[0];
  if (!target || mirrorHosts(env).includes(url.hostname)) return null;
  if (url.searchParams.get("mirror") === "0") {
    url.searchParams.delete("mirror");
    return new Response(null, { status: 302, headers: { Location: url.pathname + url.search, "Cache-Control": "no-store",
      "Set-Cookie": `${stayCookie}=1; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=31536000` } });
  }
  if (!mirrorCountries.has(request.cf?.country)) return null;
  if ((request.headers.get("Cookie") || "").split(/;\s*/).includes(stayCookie + "=1")) return null;
  return new Response(null, { status: 302, headers: { Location: `https://${target}${url.pathname}${url.search}`,
    "Cache-Control": "no-store", Vary: "Cookie" } });
}
