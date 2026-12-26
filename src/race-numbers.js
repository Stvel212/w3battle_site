import { hidden, reported, winnerOf } from "./day-counts.js";
import { countRaces } from "../web/race-numbers.js";

// How often each race was taken and how its games ended, for the cards of /races and the top of a race's page. The pages
// counted it themselves: for two numbers on a card they read the whole match history, 3.7 MB in December 2026, and the
// numbers came three seconds after the cards, on a slow line some twenty. Counted day by day in the minute's sweep
// (src/day-counts.js), by the pages' own rule (web/race-numbers.js), over the games as web/modules/10-data-01.js reads them
// (test/race-numbers.test.js).
function gameOf(m) {
  const slots = new Map(m.statistics.players.map((s) => [s.slot, s])), winner = winnerOf(m);
  return { players: m.players.map(({ slot }) => {
    const s = slots.get(slot) || {};
    return { race: s.race, place: s.place || (slot === winner ? 1 : null), alive: s.time_alive_ms };
  }) };
}
export function raceDay(document) {
  const games = document.matches.filter(reported);
  return { shown: countRaces(games.filter((m) => !hidden(m)).map(gameOf)), hidden: countRaces(games.filter(hidden).map(gameOf)) };
}

// { visitors, staff }, each { race: its sums }. A race that is not there was not taken.
export function raceNumbers(days) {
  const total = (...kinds) => {
    const races = {};
    for (const day of days) for (const kind of kinds) for (const [race, sums] of Object.entries(day[kind]))
      races[race] = sums.map((n, i) => n + (races[race]?.[i] || 0));
    return races;
  };
  return { visitors: total("shown"), staff: total("shown", "hidden") };
}

export const raceNumbersCount = { path: "/v1/race-numbers", answerKey: "shared/race-numbers-v1.json", daysKey: "shared/race-numbers-days-v1.json", site: true,
  day: raceDay, answer: raceNumbers };
