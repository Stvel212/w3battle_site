import { hidden } from "./day-counts.js";

// The numbers at the top of the home page (the current patch, the players, the patch's games and their average
// length), counted day by day in the minute's sweep (src/day-counts.js). They are the numbers the page counted itself
// from the days' export documents.

// A game's map version as its patch, "1.59a" for "3SurvivalChaosRebornv1_59afix7", and the newest of the patches:
// verKey, verNum and verLatest of web/modules/33-pages-stats-00.js (test/home-facts.test.js holds them together).
export function patchOf(version) {
  const s = String(version || "").trim();
  const x = /^v?(\d+)\.(\d+)([a-z]?)/i.exec(s) || /v(\d+)_(\d+)([a-z]?)(?![a-z\d])/i.exec(s) || /v(\d+)_(\d+)([a-z]?)fix/i.exec(s);
  return x ? x[1] + "." + x[2] + x[3].toLowerCase() : s;
}
const parts = (patch) => /^(\d+)\.(\d+)([a-z]?)$/.exec(patch);
export function newestPatch(patches) {
  return patches.filter(parts).sort((a, b) => {
    const [, a1, a2, a3] = parts(a), [, b1, b2, b3] = parts(b);
    return b1 - a1 || b2 - a2 || (a3 < b3 ? 1 : a3 > b3 ? -1 : 0);
  })[0] || "1.59a";
}

// A game's length as the site shows it (normFull and finish of web/modules/10-data-01.js): the one its statistics
// report, else the time between its start and its end when that is a likely one.
export function duration(m) {
  const s = m.statistics;
  if (s && s.status !== "missing" && s.players && s.duration_ms) return s.duration_ms;
  const passed = Date.parse(m.finalized_at) - Date.parse(m.started_at || m.created_at);
  return passed > 6e4 && passed < 4 * 36e5 ? passed : 0;
}

// Each day has a count of the games that everybody sees and one of those shown to moderators and admins only.
function count(matches) {
  const players = new Set(), patches = Object.create(null);
  for (const m of matches) {
    for (const p of m.players) p.battletag && players.add(p.battletag.toLowerCase());
    const n = patches[patchOf(m.map_version)] ||= { games: 0, timed: 0, sum: 0 }, length = duration(m);
    n.games++;
    if (length) n.timed++, n.sum += length;
  }
  return { players: [...players], patches };
}
export const daySummary = (document) => ({ shown: count(document.matches.filter((m) => !hidden(m))), hidden: count(document.matches.filter(hidden)) });

export function homeFacts(summaries) {
  const total = (...kinds) => {
    const players = new Set(), patches = new Map();
    for (const part of summaries.flatMap((day) => kinds.map((kind) => day[kind]))) {
      for (const tag of part.players) players.add(tag);
      for (const [patch, n] of Object.entries(part.patches)) {
        const t = patches.get(patch) || { games: 0, timed: 0, sum: 0 };
        patches.set(patch, { games: t.games + n.games, timed: t.timed + n.timed, sum: t.sum + n.sum });
      }
    }
    const patch = newestPatch([...patches.keys()]), n = patches.get(patch);
    return { patch, players: players.size, games: n ? n.games : 0, average_ms: n && n.timed ? n.sum / n.timed : null };
  };
  return { visitors: total("shown"), staff: total("shown", "hidden") };
}

export const homeFactsCount = { path: "/v1/home-facts", answerKey: "shared/home-facts-v1.json", daysKey: "shared/home-facts-days-v1.json",
  day: daySummary, answer: homeFacts };
