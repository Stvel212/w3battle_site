import { ApiError } from "./http.js";
import { shared } from "./edge-cache.js";
import { olderDay, keptDays, keptDay } from "./export-store.js";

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
const every = 10 * 60000;

// Games without a winner (void) and those the map never reported on (untracked) are shown to moderators and admins
// only, and are counted for them only: every count is made twice over.
export const hidden = (m) => m.status === "void" || m.status === "untracked";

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
  const recount = async ({ answerKey, daysKey, day, answer }) => {
    const stored = await bucket.get(daysKey), before = stored ? JSON.parse(await stored.text()) : {};
    const after = {};
    let complete = true;
    for (const { date } of days) {
      const older = olderDay(date, now), etag = older ? documents.get(date)?.etag : null;
      const of = older ? etag : "revision " + revision;
      if (before[date] && (!of || before[date].of === of)) after[date] = before[date];
      else {
        const text = older ? (await keptDay(bucket, date, now))?.body : await newestDay(date);
        // An older day whose document is not kept (or not refreshed) yet, a minute or so after midnight: what was
        // counted of it stands, and with nothing counted the answer waits for it.
        if (text) after[date] = { of, ...day(JSON.parse(text)) };
        else if (before[date]) after[date] = before[date];
        else complete = false;
      }
    }
    const json = { contentType: "application/json" };
    await bucket.put(daysKey, JSON.stringify(after), { httpMetadata: json });
    // Never a sum with days missing from it: the page keeps its dashes, or the last numbers.
    if (!complete) return false;
    await bucket.put(answerKey, JSON.stringify({ ...answer(Object.values(after)), updated_at: new Date(now).toISOString() }),
      { httpMetadata: json, customMetadata: { readAt: String(now) } });
    return true;
  };
  // One after another, and each for itself: where one fails, the answers of the others are written all the same.
  let written = true, failure;
  for (const count of counts) await recount(count).then((done) => { written &&= done; }, (error) => { failure ??= error; });
  if (failure) throw failure;
  return written;
}

// The answer as the sweep left it, however long ago: numbers some minutes behind are right for their places.
export const countedAnswer = (count, bucket, ctx) => shared(count.path, 60, async () => {
  const object = await bucket?.get(count.answerKey);
  if (!object) throw new ApiError(503, "not_counted_yet");
  return object.text();
}, ctx);
