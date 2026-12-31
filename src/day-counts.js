import { ApiError, digest } from "./http.js";
import { shared } from "./edge-cache.js";
import { olderDay, keptDays, keptDay, keptSiteDay } from "./export-store.js";
import { siteView } from "./export-site-view.js";

// What the site shows of all the games ever played is counted here, so no page downloads every day of the match
// history for it (4.3 MB in 53 files on 22 December 2026, some 400 games more a day). A count is made from the days'
// export documents, which are what the pages read too: each day is reduced to a small summary, made again only when
// the day's document changed, and the summaries are put together.
//
// The minute's sweep does the counting, once in `every`: the older days come from the bucket (src/export-store.js), so
// the database is asked for the index and the two newest days only, once for all the counts. A visitor's request reads
// the finished answer from the bucket and never the database.
//
// A count is { path, answerKey, daysKey, day, answer }: the address of its answer, where that and the days' summaries
// are kept, a day's document to its summary, and the summaries, the newest day first, to the answer. When a summary
// takes another form its daysKey needs a new name, and all the days are read once more.
// `site`: the older days are read as the site's view of them, a third as long as the whole documents.
// `about`: what is counted is not the same for ever (src/build-numbers.js). It answers { of, day, answer }, and a day
// summed up for something else, by `of`, is read again.
// `month`: for a count whose days are long, some 80 KB each: a year of them would not fit the worker's memory. The days are
// kept month by month then, beside one summary for each month, and only a month in which a day changed is read. It makes the
// days of a month one summary of the same form, and `answer` is given the months.
const every = 10 * 60000;
// So many older days are read for a count in one pass, two or three requests to the bucket for each. The rest is left to the
// next minute's: a pass that had to read years of days would end at a limit of the worker with nothing kept, every minute.
const daysAPass = 100;

// Games without a winner (void) and those the map never reported on (untracked) are shown to moderators and admins
// only, and are counted for them only: every count is made twice over.
export const hidden = (m) => m.status === "void" || m.status === "untracked";

// The rest of how the page reads a game (web/modules/10-data-01.js): whether it has statistics, when it began, and whose
// it was, which is the place of the one the statistics give none.
export const reported = (m) => m.statistics && m.statistics.status !== "missing" && m.statistics.players;
export const startOf = (m) => Date.parse(m.started_at || m.created_at);
export function winnerOf(m) {
  const won = m.players.filter((p) => p.result === "WIN"), only = won.length === 1 ? won[0].slot : null;
  return m.status === "validated" ? only : m.status === "void" || m.status === "disputed" ? null : m.statistics.winner_slot ?? only;
}

// read: { revision, index, day } of the export (src/daily-exports.js). Answers whether every answer was written.
export async function refreshDayCounts(bucket, read, counts, now = Date.now()) {
  if (!bucket) return false;
  const readAt = await Promise.all(counts.map(async (count) => Number((await bucket.head(count.answerKey))?.customMetadata?.readAt)));
  if (readAt.every((last) => now - last < every)) return false;
  // The revision is read before the documents: a write between the two only makes the next pass read them again.
  const revision = await read.revision(), { days } = await read.index(), documents = await keptDays(bucket);
  const newest = new Map(), newestDay = async (date) => {
    if (!newest.has(date)) newest.set(date, await read.day(date));
    return newest.get(date);
  };
  const recount = async (count) => {
    const { answerKey, daysKey, site } = count, { of: what, day, month, answer } = count.about ? await count.about(read) : count;
    const about = what === undefined ? undefined : (await digest(what)).slice(0, 16);
    const stored = await bucket.get(daysKey), before = stored ? JSON.parse(await stored.text()) : {};
    const kept = async (date) => (site ? await keptSiteDay(bucket, date, siteView, now) : await keptDay(bucket, date, now))?.body;
    let complete = true, left = daysAPass;
    const nameOf = (date) => olderDay(date, now) ? documents.get(date)?.etag : "revision " + revision;
    const summed = async (days, before) => {
      const after = {};
      for (const { date } of days) {
        const older = olderDay(date, now), of = nameOf(date), counted = before[date]?.about === about ? before[date] : null;
        if (counted && (!of || counted.of === of)) after[date] = counted;
        else {
          const text = !older ? await newestDay(date) : left-- > 0 ? await kept(date) : null;
          // An older day whose document is not kept (or not refreshed) yet, a minute or so after midnight, or one too many
          // for this pass: what was counted of it stands, and with nothing counted the answer waits for it.
          if (text) after[date] = { of, about, ...day(JSON.parse(text)) };
          else if (counted) after[date] = counted;
          else complete = false;
        }
      }
      return after;
    };
    const json = { contentType: "application/json" }, put = (key, value) => bucket.put(key, JSON.stringify(value), { httpMetadata: json });
    let after = {};
    if (!month) after = await summed(days, before);
    else for (const name of new Set(days.map(({ date }) => date.slice(0, 7)))) {
      const own = days.filter(({ date }) => date.startsWith(name)), last = before[name], key = daysKey.replace(/\.json$/, "/" + name + ".json");
      const same = last?.about === about && Object.keys(last.days).length === own.length &&
        own.every(({ date }) => last.days[date] && last.days[date] === (nameOf(date) || last.days[date]));
      if (same) { after[name] = last; continue; }
      const object = await bucket.get(key), theirs = await summed(own, object ? JSON.parse(await object.text()) : {});
      await put(key, theirs);
      // A day that stands as it was counted for something else keeps its month due.
      const current = Object.values(theirs).every((one) => one.about === about);
      after[name] = { about: current ? about : null, days: Object.fromEntries(Object.entries(theirs).map(([date, { of }]) => [date, of])), ...month(Object.values(theirs), now) };
    }
    await put(daysKey, after);
    // Never a sum with days missing from it: the page keeps its dashes, or the last numbers. The next minute's pass goes on.
    if (!complete) return false;
    await bucket.put(answerKey, JSON.stringify({ ...answer(Object.values(after), now), updated_at: new Date(now).toISOString() }),
      { httpMetadata: json, customMetadata: { readAt: String(now) } });
    return true;
  };
  // One after another, and each for itself: where one fails, the answers of the others are written all the same.
  let written = true, failure;
  for (const count of counts) await recount(count).then((done) => { written &&= done; }, (error) => { failure ??= error; });
  if (failure) throw failure;
  return written;
}

// Has the next sweep count at once, however lately it did, when the answer lacks something. What a sweep may be writing at
// this moment is written over with the answer from before it, for a minute.
export async function countSoon({ answerKey }, bucket, lacks) {
  const object = await bucket?.get(answerKey), text = object && await object.text();
  if (text && lacks(JSON.parse(text))) await bucket.put(answerKey, text, { httpMetadata: { contentType: "application/json" }, customMetadata: { readAt: "0" } });
}

// The answer as the sweep left it, however long ago: numbers some minutes behind are right for their places.
export const countedAnswer = (count, bucket, ctx) => shared(count.path, 60, async () => {
  const object = await bucket?.get(count.answerKey);
  if (!object) throw new ApiError(503, "not_counted_yet");
  return object.text();
}, ctx);
