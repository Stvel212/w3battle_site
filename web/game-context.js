export const LIVE = true;
export const DEFAULT_GAME = 'survival-chaos';
export const GAMES = Object.freeze({
  'survival-chaos': Object.freeze({ id: 'survival-chaos', name: 'Survival Chaos', active: true })
});

export function gameFromSearch(search) {
  const id = new URLSearchParams(search).get('game');
  return GAMES[id]?.active ? id : DEFAULT_GAME;
}

export function scopedUrl(input, game, origin) {
  const url = new URL(input, origin);
  // Export indexes publish canonical URLs; use the same local/alias Worker for reads.
  if (['w3ladder.net', 'www.w3ladder.net', 'api.w3ladder.net'].includes(url.hostname) && url.pathname.startsWith('/exports/daily/')) {
    const local = new URL(origin);
    url.protocol = local.protocol;
    url.host = local.host;
  }
  if (url.origin === origin && /^\/(?:chat|forum|admin|season|streams|tournaments)(?:\/|$)/.test(url.pathname)) {
    url.searchParams.set('game', GAMES[game]?.active ? game : DEFAULT_GAME);
  }
  return url.href;
}

export function createGameFetch(nativeFetch, game, origin) {
  return (input, options = {}) => nativeFetch(scopedUrl(input, game, origin), {
    ...options,
    signal: options.signal || AbortSignal.timeout(15000)
  });
}
