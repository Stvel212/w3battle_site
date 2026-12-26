// The numbers of the races: how often each was taken in the recorded games, and how those games ended for it. The rule is
// written here once, for both who count: the server over the whole match history (src/race-numbers.js), for /races and the
// top of a race's page, and the pages over the games they show (raceStats() in web/modules/10-data-05.js).

// Of each race that anybody took: the games, how many of them it ended first, second, third and fourth, the milliseconds it
// was alive and the games that know them. In a game without statistics nobody has a race.
export function countRaces(games) {
  const races = {};
  for (const m of games) for (const p of m.players) if (p.race) {
    const n = races[p.race] ||= [0, 0, 0, 0, 0, 0, 0];
    n[0]++;
    if (p.place) n[p.place]++;
    if (p.alive) n[5] += p.alive, n[6]++;
  }
  return races;
}
