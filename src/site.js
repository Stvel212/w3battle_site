import { VERSION } from "./http.js";

const chevron = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 7 6 6 6-6"/></svg>';
const searchIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 5 5"/></svg>';

const pooledRules = `<p>Players start at 1,500 MMR. Three validated games establish a rank. All three losing players lose the same number of points, regardless of finishing order. The winner receives their combined loss. Equal exact MMR shares the same rank.</p>
  <p>The stake compares the winner’s MMR with the four-player lobby average, frozen before the game. At equal MMR: +24 for the winner, −8 for each other player. An underdog win transfers more points; a favourite win transfers fewer. Transfers are rounded once to 0.001 MMR before being shared.</p>`;
const pairRules = `<p>Players start at 1,500 MMR. Three validated games establish a rank. Only the winner gains points; each of the three other players pays the winner a stake of their own, regardless of finishing order. Equal exact MMR shares the same rank.</p>
  <p>A stake compares that player’s MMR with the winner’s, frozen before the game: 8 points at equal MMR, more for losing to a lower-rated winner, less for losing to a higher-rated one. A win over three equal players is +24; a favourite’s win over weaker players gives fewer points. From season 1, the first 3 rated games of a season count three times for the player's own change; the ordinary factor applies from game 4. Historical test-season games keep their original placement rules.</p>`;
const legacyRules = `<p>Players start at 1,000 MMR. Three validated games establish a rank. Only the winner gains points; the three other players lose points regardless of finishing order. Equal exact MMR shares the same rank.</p>`;

export const page = modelId => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="Warcraft III community rankings, verified results and player records. Survival Chaos on W3 Ladder.">
<meta name="theme-color" content="#e5eef6">
<title>W3 Ladder — Survival Chaos</title>
<link rel="icon" href="/assets/crest-v1.svg" type="image/svg+xml">
<link rel="preload" as="image" href="/assets/citadel-v1.webp" fetchpriority="high">
<link rel="stylesheet" href="/assets/site-v1.css?v=${VERSION}-2">
<script src="/app.js?v=${VERSION}" defer></script>
</head>
<body>
<a class="skip-link" href="#content">Skip to results</a>
<div class="site-shell">
<header class="hero">
  <div class="snow" aria-hidden="true"></div>
  <a class="brand" href="/" aria-label="W3 Ladder home"><span class="sr-only">W3 Ladder</span></a>
  <details class="map-selector" id="map-selector">
    <summary aria-label="Select map: Survival Chaos">
      <span class="minimap-frame"><img src="/assets/survival-chaos-v1.png" width="256" height="256" alt="Survival Chaos terrain minimap"></span>
      <span class="map-name">Survival Chaos</span>${chevron}
    </summary>
    <div class="map-menu"><button id="select-map" type="button" aria-current="true">Survival Chaos<span aria-hidden="true">✓</span></button></div>
  </details>
  <nav class="tabs" aria-label="Main navigation">
    <a href="#ladder" id="ladder-tab" aria-current="page">Ladder</a>
    <a href="#matches" id="matches-tab">Matches</a>
  </nav>
  <div class="toolbar">
    <form id="search" role="search">
      <button type="submit" aria-label="Find player">${searchIcon}</button>
      <input id="tag" type="search" aria-label="Full BattleTag" placeholder="Search BattleTag" maxlength="64" autocomplete="off" spellcheck="false" required>
    </form>
    <label class="region-control"><span class="sr-only">Battle.net region</span>
      <select id="region"><option value="">All regions</option><option value="eu">Europe</option><option value="americas">Americas</option><option value="asia">Asia</option><option value="cn">China</option><option value="unknown">Unknown</option></select>${chevron}
    </label>
  </div>
</header>
<main id="content">
  <p id="search-status" role="status" class="search-status"></p>
  <div class="ice-panel">
    <section id="ladder" aria-labelledby="ladder-heading">
      <div class="section-heading"><h1 id="ladder-heading">Leaderboard</h1><span class="heading-rule" aria-hidden="true"></span></div>
      <div class="tablewrap" tabindex="0" role="region" aria-label="Player standings">
        <table><colgroup><col class="rank-column"><col class="player-column"><col class="region-column"><col class="score-column"><col class="score-column"><col class="rate-column"></colgroup>
          <thead><tr><th scope="col"><span aria-hidden="true">#</span><span class="sr-only">Rank</span></th><th scope="col">Player</th><th scope="col">Region</th><th scope="col"><abbr title="Wins">W</abbr></th><th scope="col"><abbr title="Losses">L</abbr></th><th scope="col">MMR</th></tr></thead>
          <tbody id="players"><tr><td class="empty" colspan="6">Loading leaderboard…</td></tr></tbody>
        </table>
      </div>
      <div id="ladder-pagination"></div>
    </section>
    <section id="matches" aria-labelledby="matches-heading" hidden>
      <div class="section-heading"><h1 id="matches-heading">Matches</h1><span class="heading-rule" aria-hidden="true"></span></div>
      <div id="match-list"><p class="empty">Loading matches…</p></div>
      <div id="matches-pagination"></div>
      <p id="matches-status" class="statusline error" role="status"></p>
    </section>
    <p id="refresh-status" class="statusline" role="status"></p>
  </div>
</main>
<footer><a class="footer-domain" href="/">w3battle.net</a>
  <div class="footer-links"><button id="open-rules" class="text-button" type="button">Rules</button><a href="/health">Service status</a><a href="https://db-ip.com">IP Geolocation by DB-IP</a><span>v${VERSION}</span></div>
</footer>
</div>
<dialog id="profile" class="ice-dialog" aria-labelledby="profile-title"></dialog>
<dialog id="rules" class="ice-dialog" aria-labelledby="rules-title">
  <div class="dialog-heading"><h2 id="rules-title">Ladder rules</h2><button class="close-dialog" type="button" aria-label="Close rules">×</button></div>
  ${modelId === "winner-pool-v2" ? pooledRules : modelId === "winner-pair-v3" ? pairRules : legacyRules}
  <p>A ranked match needs four player reports that agree on one winner. Audited historical recoveries from three confirmed losses are marked in match history. Remakes, draws and unverified results do not change MMR. Departure losses remain in the Win/Loss record.</p>
  <p>Region is the player’s last known Battle.net region, as reported by the bot. It is not their geographical location. Regional filters keep the global rank.</p>
  <p>Flags show an estimated connection country when DNS provides enough information, or else the country W3Champions shows for the player. Either may be inaccurate or unavailable. Only the country, source and observation time are retained; player IP addresses and DNS client subnets are not stored.</p>
  <small>Community project. Not affiliated with Blizzard Entertainment.</small>
</dialog>
<noscript><p class="noscript">Enable JavaScript to load current rankings and match results.</p></noscript>
</body></html>`;
