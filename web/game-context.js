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
  if (['w3battle.net', 'www.w3battle.net', 'api.w3battle.net'].includes(url.hostname) && url.pathname.startsWith('/exports/daily/')) {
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

// A page opened directly is drawn twice (web/modules/99-boot-00.js): at once, and again when the list of players and the
// rest of the start's answers have come. The second drawing asked for the page's data anew, 0-400 ms after the first.
// What is asked from keep() on is kept as it was answered, and for GIVING ms after give() it is handed over, once, instead
// of a second request - on its way still, too. Outside that time every request goes out: a page's polls bring what is new.
const GIVING = 3000;
// An answer older than this is asked for again. A tab put to sleep between the two drawings would show old data, and
// the 15 seconds a request has (createGameFetch) end for its kept answer as well.
const KEPT = 10000;
// Sent by a page as it is drawn, not by the visitor: that somebody is in the chat, and a visit to a profile. They change
// nothing that a page shows, and one is enough for both drawings.
const BY_ITSELF = /^\/(?:chat\/presence|profile-social\/visit)$/;
export function createStartAnswers(request, origin, now = Date.now) {
  const kept = new Map();
  let until = 0, giving = false;
  // One asker's reading uses an answer up, so each is given a copy.
  const copy = (answer) => answer.clone ? answer.clone() : answer;
  // What may be better a moment later is not handed over. "Not found" or "sign in first" is an answer like any other.
  const failed = (answer) => answer.status >= 500 || answer.status === 429;
  const end = () => { until = 0; kept.clear(); };
  return {
    keep() { until = Infinity; giving = false; },
    give() { if (until) until = now() + GIVING, giving = true; },
    end,
    fetch(input, options = {}) {
      const url = new URL(input, origin), address = url.pathname + url.search, sends = !!options.method && options.method !== 'GET' && !BY_ITSELF.test(url.pathname);
      // Something is changed on the server: what was answered before may not be true any more.
      if (until && (now() > until || sends)) end();
      if (!until || sends || url.origin !== origin || /^\/(?:assets|exports)\//.test(address)) return request(input, options);
      const had = giving && kept.get(address);
      if (had) {
        kept.delete(address);
        if (now() - had.asked < KEPT) return had.answer.then((answer) => failed(answer) ? request(input, options) : copy(answer), () => request(input, options));
      }
      const answer = request(input, options);
      kept.set(address, { answer, asked: now() });
      // What the second drawing asks for first is shared only while it is on its way, or a poll would get it later.
      if (giving) { const drop = () => kept.delete(address); answer.then(drop, drop); }
      return answer.then(copy);
    }
  };
}
