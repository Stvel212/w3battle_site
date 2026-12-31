// The races each player picks, counted over all the games given, for what reads the match history anyway: the card over
// a player (hoverCard). Counted once for a list: every page asks again, for the list the history
// keeps until a game changes (web/modules/10-data-03.js makes a new list then).
let FAV = null, FAV_OF = null;
function favRaces(ms) {
  if (FAV && ms === FAV_OF) return;
  FAV_OF = ms, FAV = /* @__PURE__ */ new Map(), ms.forEach((m) => {
    m.hasStats && m.players.forEach((p) => {
      if (!p.race) return;
      const k = p.tag.toLowerCase(), r = FAV.get(k) || {}, x = r[p.race] || (r[p.race] = { n: 0, w: 0 });
      x.n++, p.place === 1 && x.w++, FAV.set(k, r);
    });
  });
}
// The ladder's column with the three races each player picks most. The server counts them over the whole history
// (src/favourite-races.js). The page did it itself until December 2026: it read every day of the history for this column
// alone, 3.7 of its 4.8 MB, and the season's table, which is shown first, had been drawn by then and kept its dots.
const RACES = { held: null, at: 0, loading: null, failed: false };
const readRaces = () => RACES.loading ||= getJSON("/v1/favourite-races").then((r) => r.json()).then((all) => {
  RACES.at = Date.now();
  return RACES.held = all;
}).finally(() => { RACES.loading = null; });
// Asked for once the table shown first has its rows (`drawn`): asked for beside them, these 52 KB took a slow line from
// the rows (docs/performance.md, 4). A table drawn after the answer has the races in it at once, and in one drawn before
// they are put where they belong. Where no answer comes, the cells say that there is nothing.
function ladderRaces(drawn) {
  const write = () => document.querySelectorAll(".fav[data-fav]").forEach((el) => { el.outerHTML = favCell(el.dataset.fav); });
  RACES.failed = false;
  return drawn.finally(() => route.current === "ladder" && heldCopy(RACES.held, RACES.at, readRaces, write).then(write, () => { RACES.failed = true, write(); }));
}
// The races of one player, the one picked most first: [[race, games, wins], …], and nothing while they are not here.
const racesOf = (tag) => {
  const all = RACES.held, key = String(tag).toLowerCase();
  return all && (isStaff() && all.staff[key] || all.visitors[key]) || [];
};
// Every cell has three places of one size, for whoever has fewer races and for the wait as well (.fav in
// web/styles/style-4.css), so nothing in the table moves when they come.
function favCell(tag, n = 3) {
  const wait = !RACES.held && !RACES.failed, races = racesOf(tag);
  return `<span class="fav" data-fav="${esc(tag)}">${wait ? "<i></i>".repeat(n) : races.slice(0, n).map(([race, games, wins]) => `<span class="fv" title="${esc(codeName(race))}: ${esc(t("ladder.favTip", { n: games, w: wins }))}">${raceIcon(race, 24)}<b class="num">${games}</b></span>`).join("") || "—"}</span>`;
}
