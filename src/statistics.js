import { hidden, reported, startOf, countedAnswer } from "./day-counts.js";
import { gameOf, catalogBuilds } from "./site-game.js";
import { duration, newestPatch, patchOf } from "./home-facts.js";
import { ApiError } from "./http.js";
import { shared } from "./edge-cache.js";
import { countStats, mergeStats, sumActivity, sumStats } from "../web/stats-numbers.js";

// The page "Statistics" of all the games there have been: it read the whole match history for them, some 4 MB in December
// 2026. Counted day by day in the minute's sweep (src/day-counts.js) by the page's own rule (web/stats-numbers.js), apart for
// each rating and each patch. The day's games are taken from the last to the first, as the page has them.
const poolOf = (m) => m.source === "w3c" ? "w3c" : "ladder";
function read(m) {
  const about = { status: m.status, t: startOf(m), dur: duration(m) };
  return reported(m) ? { ...gameOf(m), ...about, hasStats: true } : { ...about, hasStats: false, players: m.players.map((p) => ({ tag: p.battletag })) };
}
function parts(matches) {
  const groups = new Map();
  for (const m of matches) {
    const key = poolOf(m) + "|" + patchOf(m.map_version);
    groups.has(key) ? groups.get(key).push(read(m)) : groups.set(key, [read(m)]);
  }
  return [...groups].map(([key, games]) => [key, countStats(games)]);
}
export function statisticsDay(document) {
  const games = [...document.matches].sort((a, b) => startOf(b) - startOf(a));
  return { shown: parts(games.filter((m) => !hidden(m))), hidden: parts(games.filter(hidden)) };
}

// The days of a month as one, in the form of a day. When exactly a game began is asked of the last thirty days only.
export function statisticsMonth(days, now = Date.now()) {
  const old = now / 1000 - 31 * 86400, merged = (lists) => {
    const groups = new Map();
    for (const [key, part] of lists.flat()) groups.has(key) ? groups.get(key).push(part) : groups.set(key, [part]);
    return [...groups].map(([key, own]) => { const sum = mergeStats(own); return [key, { ...sum, times: sum.times.filter((at) => at > old) }]; });
  };
  return { shown: merged(days.map((day) => day.shown)), hidden: merged(days.map((day) => day.hidden)) };
}

// { activity, pools: { ladder: { version, versions, of: [[patch, sums], …] }, w3c } }, the patch "" being all of them.
function answer(groups, now) {
  const all = { activity: {}, pools: {} };
  for (const pool of ["ladder", "w3c"]) {
    const own = groups.filter(([key]) => key.startsWith(pool + "|")).map(([key, part]) => [key.slice(pool.length + 1), part]);
    const versions = [...new Set(own.map(([patch]) => patch))].filter(Boolean), newest = newestPatch(versions);
    const activity = all.activity[pool] = sumActivity(own.map(([, part]) => part), now);
    all.pools[pool] = { version: versions.includes(newest) ? newest : "", versions,
      of: ["", ...versions].map((patch) => [patch, sumStats(own.filter(([key]) => !patch || key === patch).map(([, part]) => part))]) };
    // The chart has thirty days. When the first of all was is told apart: a younger site has a shorter chart.
    const days = Object.keys(activity.days).sort();
    activity.first = days[0] || null, activity.days = Object.fromEntries(days.slice(-31).map((day) => [day, activity.days[day]]));
  }
  return all;
}
export const statisticsAnswer = (days, now = Date.now()) => ({ visitors: answer(days.flatMap((day) => day.shown), now),
  staff: answer(days.flatMap((day) => [...day.shown, ...day.hidden]), now) });

export const statisticsCount = { path: "/v1/statistics", answerKey: "shared/statistics-v1.json", daysKey: "shared/statistics-days-v1.json", site: true,
  about: () => ({ of: JSON.stringify(catalogBuilds), day: statisticsDay, month: statisticsMonth, answer: statisticsAnswer }) };

// ?pool=ladder|w3c, &version= a patch, "all", or none for the newest one, &games=all with those that only staff are shown.
// The whole of the count is some megabytes, so what is asked for is cut out of it once a minute.
export async function statistics(url, bucket, ctx) {
  const pool = url.searchParams.get("pool") ?? "ladder", version = url.searchParams.get("version") ?? "", games = url.searchParams.get("games");
  if (!["ladder", "w3c"].includes(pool) || version.length > 64 || games !== null && games !== "all") throw new ApiError(400, "invalid_statistics_request");
  return shared(`/v1/statistics?pool=${pool}&version=${encodeURIComponent(version)}&games=${games ?? ""}`, 60, async () => {
    const all = JSON.parse(await countedAnswer(statisticsCount, bucket, ctx)), { activity, pools } = games ? all.staff : all.visitors;
    const { of, versions, version: newest } = pools[pool], asked = version === "all" ? "" : version || newest;
    const found = of.find(([patch]) => patch === asked);
    if (!found) throw new ApiError(404, "no_such_version");
    return JSON.stringify({ version: asked, versions, activity, stats: found[1], updated_at: all.updated_at });
  }, ctx);
}
