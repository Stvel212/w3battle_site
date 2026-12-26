// The numbers of a race's build (/builds): in how many of the recorded games a player of its race took its bonuses, and how
// those games ended for them, beside the same of all the games of that race. The rule is written here once, for both who
// count: the server over the whole match history (src/build-numbers.js), and the page over the W3Champions archive, for a
// map version of which the site has no games of its own (web/modules/42-builds-02.js).

// The bonuses that make a game one of the build's. Without them a build has no numbers, on its page or on its card.
export const buildBonuses = (build) => build.bonuses.slice(0, 2).filter(Boolean);

// The games are of the build's version. took: those with its bonuses, race: all of the race's, each as [games, wins, sum of
// the places]. rows: the players of the first, { m, p }, in the order of the games.
export function countBuild(games, build) {
  const want = buildBonuses(build), took = [0, 0, 0], race = [0, 0, 0], rows = [];
  const add = (to, place) => { to[0]++; if (place === 1) to[1]++; to[2] += place; };
  for (const m of games) for (const p of m.players) {
    // A player whose bonuses the game did not record counts on neither side.
    if (p.race !== build.race || !p.place || !p.bonus?.some(Boolean)) continue;
    add(race, p.place);
    if (want.every((code) => p.bonus.includes(code))) add(took, p.place), rows.push({ m, p });
  }
  return { took, race, rows };
}
