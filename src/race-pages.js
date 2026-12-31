import { hidden, reported, startOf, countedAnswer } from "./day-counts.js";
import { gameOf, catalogBuilds } from "./site-game.js";
import { ApiError } from "./http.js";
import { addRacePages, countRacePages } from "../web/race-numbers.js";

// The statistics on a race's page: what its players took most and against whom they ended higher. The page counted them out of
// the whole match history, some 4 MB in December 2026. Counted day by day in the minute's sweep (src/day-counts.js) by the
// page's rule (web/race-numbers.js). The day's games are taken from the last to the first, as the page has them: of
// two bonuses taken as often, the one met first comes first.
export function racePagesDay(document) {
  const games = document.matches.filter(reported).sort((a, b) => startOf(b) - startOf(a));
  return { shown: countRacePages(games.filter((m) => !hidden(m)).map(gameOf)), hidden: countRacePages(games.filter(hidden).map(gameOf)) };
}
// As many of each as the page has room for.
const places = { bonus: 8, hero: 8, aura: 6, ult: 6 };
const first = (counts, n) => Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, n);
const answer = (parts) => Object.fromEntries(Object.entries(addRacePages(parts)).map(([race, own]) =>
  [race, { ...Object.fromEntries(Object.entries(places).map(([kind, n]) => [kind, first(own[kind], n)])), vs: own.vs }]));
export const racePages = (days) => ({ visitors: answer(days.map((day) => day.shown)), staff: answer(days.flatMap((day) => [day.shown, day.hidden])) });

export const racePagesCount = { path: "/v1/race-statistics", answerKey: "shared/race-statistics-v1.json", daysKey: "shared/race-statistics-days-v1.json", site: true,
  about: () => ({ of: JSON.stringify(catalogBuilds), day: racePagesDay, answer: racePages }) };

// One race's part: { visitors, staff }. A race that nobody took has empty lists.
const none = { bonus: [], hero: [], aura: [], ult: [], vs: {} };
export async function raceStatistics(url, bucket, ctx) {
  const race = url.searchParams.get("race") ?? "";
  if (!/^\w{4}$/.test(race)) throw new ApiError(400, "invalid_race");
  const { visitors, staff } = JSON.parse(await countedAnswer(racePagesCount, bucket, ctx)), of = (races) => Object.hasOwn(races, race) ? races[race] : none;
  return { visitors: of(visitors), staff: of(staff) };
}
