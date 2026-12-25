import { hidden } from "./day-counts.js";

// The three races each player has picked most, with the games and the wins in them, for the ladder's tables. The page
// counted them itself: for this one column it read the whole match history, 3.7 of its 4.8 MB in December 2026. Counted
// day by day in the minute's sweep (src/day-counts.js), and as the page did it (favRaces of web/modules/20-ui-11.js,
// over the games as web/modules/10-data-01.js reads them; test/favourite-races.test.js holds them together): only games
// with statistics count, and of races with as many games and wins the one picked last comes first.
const places = 3;

const reported = (m) => m.statistics && m.statistics.status !== "missing" && m.statistics.players;
const startOf = (m) => Date.parse(m.started_at || m.created_at);
const keyOf = (tag) => String(tag || "").toLowerCase();

// Whose game it was (finish of web/modules/10-data-01.js): it counts as won where the statistics give no place.
function winnerOf(m) {
  const won = m.players.filter((p) => p.result === "WIN"), only = won.length === 1 ? won[0].slot : null;
  return m.status === "validated" ? only : m.status === "void" || m.status === "disputed" ? null : m.statistics.winner_slot ?? only;
}

// One more pick, or a day's picks, on a player's account. A race keeps the place it had when it was first met.
function add(accounts, tag, race, games, wins) {
  if (!accounts.has(tag)) accounts.set(tag, new Map());
  const races = accounts.get(tag), was = races.get(race);
  if (was) was.games += games, was.wins += wins;
  else races.set(race, { games, wins });
}

// The picks of these games, given from the last to the first, as text: a line for each player, the BattleTag, a tab, and
// each race with its games and wins. A day takes 20 KB so, and in this form the sweep can hold years of them.
function picks(games, whose = () => true) {
  const accounts = new Map();
  for (const m of games) {
    const slots = new Map(m.statistics.players.map((s) => [s.slot, s])), winner = winnerOf(m);
    for (const p of m.players) {
      const s = slots.get(p.slot), tag = keyOf(p.battletag);
      if (s?.race && tag && whose(tag)) add(accounts, tag, s.race, 1, (s.place ? s.place === 1 : p.slot === winner) ? 1 : 0);
    }
  }
  return [...accounts].map(([tag, races]) => tag + "\t" + [...races].map(([race, n]) => `${race} ${n.games} ${n.wins}`).join(" ")).join("\n");
}
function* picksOf(text) {
  for (const line of text ? text.split("\n") : []) {
    const [tag, list] = line.split("\t"), words = list.split(" ");
    for (let i = 0; i < words.length; i += 3) yield [tag, words[i], Number(words[i + 1]), Number(words[i + 2])];
  }
}

// shown: the picks in the games everybody sees. all: for those who have a game this day that is shown to moderators and
// admins only, their picks in all their games: the two cannot be added up from parts, for the order in which the races
// were picked decides between equal ones.
export function raceDay(document) {
  const games = document.matches.filter(reported).sort((a, b) => startOf(b) - startOf(a));
  const apart = new Set(games.filter(hidden).flatMap((m) => m.players.map((p) => keyOf(p.battletag))));
  return { shown: picks(games.filter((m) => !hidden(m))), all: picks(games, (tag) => apart.has(tag)) };
}

// The days from the newest to the oldest. { visitors: { battletag: [[race, games, wins], …] }, staff }, and in staff only
// those players for whom moderators and admins see something else.
export function favouriteRaces(days) {
  const visitors = new Map(), staff = new Map();
  const apart = new Set(days.flatMap((day) => [...picksOf(day.all)].map(([tag]) => tag)));
  for (const day of days) {
    const today = new Set();
    for (const [tag, ...pick] of picksOf(day.all)) today.add(tag), add(staff, tag, ...pick);
    for (const [tag, ...pick] of picksOf(day.shown)) {
      add(visitors, tag, ...pick);
      if (apart.has(tag) && !today.has(tag)) add(staff, tag, ...pick);
    }
  }
  const first = (races) => [...races].map(([race, n]) => [race, n.games, n.wins]).sort((a, b) => b[1] - a[1] || b[2] - a[2]).slice(0, places);
  const answer = (accounts) => Object.fromEntries([...accounts].map(([tag, races]) => [tag, first(races)]));
  const everybody = answer(visitors), theirs = Object.entries(answer(staff));
  return { visitors: everybody, staff: Object.fromEntries(theirs.filter(([tag, races]) => JSON.stringify(races) !== JSON.stringify(everybody[tag]))) };
}

export const favouriteRacesCount = { path: "/v1/favourite-races", answerKey: "shared/favourite-races-v1.json", daysKey: "shared/favourite-races-days-v1.json",
  day: raceDay, answer: favouriteRaces };
