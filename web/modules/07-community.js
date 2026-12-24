const activeGame = gameFromSearch(location.search);
const startAnswers = createStartAnswers(createGameFetch(window.fetch.bind(window), activeGame, location.origin), location.origin);
const fetch = startAnswers.fetch;
const countries = createCountryHydrator({ fetcher: fetch, language: () => lang });
function playerLabel(tag, cc) {
  const known = cc || (LB && LB.find(p => sameTag(p.tag, tag))?.cc) || REG.get(String(tag || '').toLowerCase())?.country_code;
  countries.remember(tag, known);
  return playerLabelHtml(tag, countries.lookup(tag)?.code, lang);
}
// Our own links (replays) open on the address in use, which may be a mirror.
function safeWebUrl(value) {
  try {
    const url = new URL(String(value).replace(/^https:\/\/w3battle\.net\//, "/"), location.origin);
    return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
  } catch { return ''; }
}

function gameSelector() {
  const select = $('#game-selector');
  if (!select) return;
  select.innerHTML = Object.values(GAMES).filter(game => game.active).map(game => '<option value="' + esc(game.id) + '">' + esc(game.name) + '</option>').join('');
  select.value = activeGame;
  select.onchange = () => {
    const url = new URL(location.href);
    url.searchParams.set('game', select.value);
    location.assign(cleanPageUrl(url).href);
  };
}
