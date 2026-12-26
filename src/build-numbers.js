import { DEFAULT_GAME } from "./web-common.js";
import { hidden, reported, startOf, winnerOf, countSoon, countedAnswer } from "./day-counts.js";
import { patchOf } from "./home-facts.js";
import { applyCatalogBuild } from "../web/catalog-build.js";
import { buildBonuses, countBuild } from "../web/build-numbers.js";
import catalogBuilds from "../web/games/survival-chaos/catalog-builds.json" with { type: "json" };

// How the games with a build's bonuses ended (/builds), beside all the games of its race, and the latest of them. The page
// counted them itself: for four numbers it read the whole match history, 3.7 MB in December 2026, and they came 3-4 seconds
// after the build. Counted day by day in the minute's sweep (src/day-counts.js), by the page's own rule
// (web/build-numbers.js), over the games as web/modules/10-data-01.js reads them (test/build-numbers.test.js).
//
// Only the builds that are published are counted: every pair of bonuses anybody took would be 70 KB for each day of the
// history. So a new build has all the days read again, for the sums of the others know nothing of it.
//
// There is no address for the answer alone. It has a part for moderators and admins, with games that nobody else is shown,
// so each reader is given what is theirs with the build itself (src/web-race-builds.js).
const latest = 6;

// Builds of one race for one patch with the same bonuses have the same numbers.
const keyOf = (build) => [build.race, patchOf(build.version), ...buildBonuses(build).sort()].join(":");

export async function publishedBuilds(db) {
  const { results } = await db.prepare("SELECT race,version,bonuses FROM web_race_builds WHERE game_id=? AND deleted_at IS NULL AND bonuses<>''").bind(DEFAULT_GAME).all();
  return results.map((row) => ({ ...row, bonuses: row.bonuses.split(",") }));
}

// A game as the page reads it, as far as the numbers need it: the bonuses under the codes of the catalogue, whichever codes
// the game's own version of the map had for them, and the winner of whom the statistics give no place in the first.
function gameOf(m) {
  const slots = new Map(m.statistics.players.map((s) => [s.slot, s])), winner = winnerOf(m), events = m.timeline?.events;
  const players = m.players.map((p) => {
    const s = slots.get(p.slot) || {};
    return { slot: p.slot, tag: p.battletag, race: s.race || null, initRace: s.initial_race || null, bonus: s.bonus || [], aura: s.aura || null,
      ult: s.ultimate || null, place: s.place || (p.slot === winner ? 1 : null) };
  });
  const game = applyCatalogBuild({ id: m.id, ver: m.map_version, start: m.started_at || m.created_at, players,
    tl: events?.length ? { e: events.map((e) => [e.slot, e.type, e.id, e.time]) } : null }, catalogBuilds);
  game.players.sort((a, b) => (a.place || 9) - (b.place || 9) || a.slot - b.slot);
  return game;
}

// One day's games: own, the patches they were played on, and for each build that had any the three numbers of the games with
// its bonuses, the three of its race's, and the latest of the first as [game, start, patch, place, BattleTag].
function dayPart(matches, builds) {
  const patches = new Map([["", []]]), counts = {};
  for (const m of matches) {
    const patch = patchOf(m.map_version), game = gameOf(m);
    if (!patches.has(patch)) patches.set(patch, []);
    patches.get(patch).push(game);
    // A build that names no version has the games of all of them.
    if (patch) patches.get("").push(game);
  }
  for (const [key, build] of builds) {
    const { took, race, rows } = countBuild(patches.get(patchOf(build.version)) || [], build);
    if (race[0]) counts[key] = [...took, ...race, rows.slice(0, latest).map(({ m, p }) => [m.id, m.start, patchOf(m.ver), p.place, p.tag])];
  }
  return { own: [...patches.keys()].filter(Boolean), counts };
}
export function buildDay(document, builds) {
  const games = document.matches.filter(reported).sort((a, b) => startOf(b) - startOf(a));
  return { shown: dayPart(games.filter((m) => !hidden(m)), builds), hidden: dayPart(games.filter(hidden), builds) };
}

// { visitors, staff }, each { own, counts } as a day has them. A build without a game is there with its zeros: one that is
// not there has not been counted.
export function buildNumbers(days, builds) {
  const total = (...kinds) => {
    const parts = days.flatMap((day) => kinds.map((kind) => day[kind])), counts = {};
    for (const key of builds.keys()) {
      const sums = [0, 0, 0, 0, 0, 0], rows = [];
      for (const part of parts) if (part.counts[key]) {
        for (const i of sums.keys()) sums[i] += part.counts[key][i];
        rows.push(...part.counts[key][6]);
      }
      counts[key] = [...sums, rows.sort((a, b) => Date.parse(b[1]) - Date.parse(a[1])).slice(0, latest)];
    }
    return { own: [...new Set(parts.flatMap((part) => part.own))], counts };
  };
  return { visitors: total("shown"), staff: total("shown", "hidden") };
}

export const buildNumbersCount = { path: "/build-numbers", answerKey: "shared/build-numbers-v1.json", daysKey: "shared/build-numbers-days-v1.json", site: true,
  about: async (read) => {
    const builds = new Map((await read.builds()).map((build) => [keyOf(build), build]));
    // With the catalogue: another one may read the bonuses of an old game otherwise.
    return { of: JSON.stringify([[...builds.keys()].sort(), catalogBuilds]), day: (document) => buildDay(document, builds), answer: (days) => buildNumbers(days, builds) };
  } };

// What is counted by now, or null.
export const countedBuilds = (bucket, ctx) => countedAnswer(buildNumbersCount, bucket, ctx).then(JSON.parse).catch(() => null);

// One build's numbers for one reader: { took, race, latest }, or { archive: true } when the site has no games of its version,
// and null while it is not counted yet.
export function numbersOf(counted, build, staff) {
  const part = counted?.[staff ? "staff" : "visitors"], patch = patchOf(build.version), numbers = part?.counts[keyOf(build)];
  if (part && patch && !part.own.includes(patch)) return { archive: true };
  return numbers ? { took: numbers.slice(0, 3), race: numbers.slice(3, 6), latest: numbers[6] } : null;
}

// For a build just saved: when its numbers are not there, the next sweep counts them, and not one some ten minutes later.
export const countSavedBuild = async (bucket, build) => {
  if (buildBonuses(build).length) await countSoon(buildNumbersCount, bucket, (counted) => !counted.visitors.counts[keyOf(build)]);
};
