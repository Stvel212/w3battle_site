import { ApiError } from "./http.js";
import { shared } from "./edge-cache.js";
import { olderDay, keptDays, keptDay } from "./export-store.js";

// The numbers at the top of the home page (the current patch, the players, the patch's games and their average
// length) are counted here, so the page does not download every day of the match history for them (4.3 MB in
// 53 files on 22 December 2026, some 400 games more a day). They are the numbers the page counted itself from the
// days' export documents, and are counted from the same documents: each day is reduced to a small summary, which
// is made again only when the day's document changed, and the summaries are added up.
//
// The minute's sweep does the counting, once in `every`: the older days come from the bucket
// (src/export-store.js), so the database is asked for the index and the two newest days only. A visitor's request
// reads the finished answer from the bucket and never the database.
const answerKey = "shared/home-facts-v1.json", daysKey = "shared/home-facts-days-v1.json";
const every = 10 * 60000;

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
function duration(m) {
  const s = m.statistics;
  if (s && s.status !== "missing" && s.players && s.duration_ms) return s.duration_ms;
  const passed = Date.parse(m.finalized_at) - Date.parse(m.started_at || m.created_at);
  return passed > 6e4 && passed < 4 * 36e5 ? passed : 0;
}

// Games without a winner (void) and those the map never reported on (untracked) are shown to moderators and admins
// only, and are counted for them only: each day has a count of either kind.
const hidden = (m) => m.status === "void" || m.status === "untracked";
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

// read: { revision, index, day } of the export (src/daily-exports.js). Answers whether the numbers were written.
export async function refreshHomeFacts(bucket, read, now = Date.now()) {
  if (!bucket) return false;
  const last = Number((await bucket.head(answerKey))?.customMetadata?.readAt);
  if (now - last < every) return false;
  // The revision is read before the documents: a write between the two only makes the next pass read them again.
  const revision = await read.revision(), { days } = await read.index(), documents = await keptDays(bucket);
  const stored = await bucket.get(daysKey), before = stored ? JSON.parse(await stored.text()) : {};
  const after = {};
  let complete = true;
  for (const { date } of days) {
    const older = olderDay(date, now), etag = older ? documents.get(date)?.etag : null;
    const of = older ? etag : "revision " + revision;
    if (before[date] && (!of || before[date].of === of)) after[date] = before[date];
    else {
      const text = older ? (await keptDay(bucket, date, now))?.body : await read.day(date);
      // An older day whose document is not kept (or not refreshed) yet, a minute or so after midnight: what was
      // counted of it stands, and with nothing counted the numbers wait for it.
      if (text) after[date] = { of, ...daySummary(JSON.parse(text)) };
      else if (before[date]) after[date] = before[date];
      else complete = false;
    }
  }
  const json = { contentType: "application/json" };
  await bucket.put(daysKey, JSON.stringify(after), { httpMetadata: json });
  // Never a sum with days missing from it: the page keeps its dashes, or the last numbers.
  if (!complete) return false;
  await bucket.put(answerKey, JSON.stringify({ ...homeFacts(Object.values(after)), updated_at: new Date(now).toISOString() }),
    { httpMetadata: json, customMetadata: { readAt: String(now) } });
  return true;
}

// The answer as the sweep left it, however long ago: numbers some minutes behind are right for this place.
export const homeFactsAnswer = (bucket, ctx) => shared("/v1/home-facts", 60, async () => {
  const object = await bucket?.get(answerKey);
  if (!object) throw new ApiError(503, "home_facts_not_ready");
  return object.text();
}, ctx);
