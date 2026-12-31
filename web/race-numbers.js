// The numbers of the races: how often each was taken in the recorded games, and how those games ended for it. The rule is
// written here once, for both who count: the server over the whole match history (src/race-numbers.js), for /races and the
// top of a race's page, and the pages over the games they show (raceStats() in web/modules/10-data-05.js).

// Beside that, for the statistics of a race's page: what its players took and whom they met. For each race the picks of every
// bonus, hero, aura and ultimate by its code, in the order they are met, and against each other race the games in which both
// are known to have ended somewhere, and how many of them this one ended higher.
export function countRacePages(games) {
  const races = {}, of = (race) => races[race] ||= { bonus: {}, hero: {}, aura: {}, ult: {}, vs: {} };
  const add = (kind, code) => { if (code) kind[code] = (kind[code] || 0) + 1; };
  for (const m of games) {
    for (const p of m.players) if (p.race) {
      const own = of(p.race);
      for (const code of p.bonus) add(own.bonus, code);
      add(own.aura, p.aura), add(own.ult, p.ult);
    }
    const ended = m.players.filter((p) => p.race && p.place);
    for (const a of ended) for (const b of ended) if (a.race !== b.race) {
      const n = of(a.race).vs[b.race] ||= [0, 0];
      n[0]++, a.place < b.place && n[1]++;
    }
    // One race taken twice in a game: the heroes of the first of the two.
    for (const p of m.players) if (p.race && m.players.find((x) => x.race === p.race) === p)
      for (const [slot, event, code] of m.tl ? m.tl.e : []) if (slot === p.slot && event === "HERO_BUY") add(of(p.race).hero, code);
  }
  return races;
}
export function addRacePages(parts) {
  const races = {};
  for (const part of parts) for (const [race, own] of Object.entries(part)) {
    const sum = races[race] ||= { bonus: {}, hero: {}, aura: {}, ult: {}, vs: {} };
    for (const kind of ["bonus", "hero", "aura", "ult"]) for (const [code, n] of Object.entries(own[kind])) sum[kind][code] = (sum[kind][code] || 0) + n;
    for (const [other, [n, won]] of Object.entries(own.vs)) { const s = sum.vs[other] ||= [0, 0]; s[0] += n, s[1] += won; }
  }
  return races;
}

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
