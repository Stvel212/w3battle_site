import { digest } from "./http.js";

// A day's export document is the heaviest read of the site: the whole day in one statement, more than
// a megabyte of it for a busy day, about a second of the database's time. Games change while their day
// is today or yesterday (UTC); an older day changes only by a correction or a late import. So the
// documents of older days are kept whole in the bucket (beside the replays and backups, under their own
// prefix) and served from there with no database read: a client without a copy asks for every day at
// once, and one such client every few minutes kept the database busy. The copies are brought up to date
// in the background, at most one day a minute, never by the request of a visitor.
const prefix = "exports/daily/";
// A copy the refresh has not reached for this long is read again by the request that asks for it.
const staleAfter = 6 * 3600000;
// A copy with the number of games the index counts is read again only after this long: what changes
// an old game without adding or removing one is a correction, and the page of the moderator who
// makes it stores the corrected document itself.
const sameCountEvery = 30 * 60000;
const utcDay = (ms) => new Date(ms).toISOString().slice(0, 10);

export const olderDay = (day, now = Date.now()) => day < utcDay(now - 86400000);

export async function keptDay(bucket, day, now = Date.now()) {
  if (!bucket) return null;
  const object = await bucket.get(prefix + day + ".json").catch(() => null), meta = object?.customMetadata;
  if (!object || !meta?.etag || !(now - Number(meta.readAt) < staleAfter)) return null;
  return { body: await object.text(), etag: meta.etag };
}

// revision is the export revision read before the document was: a write between the two only
// makes the refresh look at the day once more. Answers with the stored document's ETag, or
// with nothing when the day was not stored.
export async function keepDay(bucket, day, body, revision, now = Date.now()) {
  const matches = Number(/"total_matches":(\d+)/.exec(body.slice(0, 300))?.[1]);
  // A day without games is never stored: any date can be asked for.
  if (!bucket || !matches) return;
  const etag = '"' + await digest(body) + '"';
  await bucket.put(prefix + day + ".json", body, { httpMetadata: { contentType: "application/json" },
    customMetadata: { readAt: String(now), revision: String(revision), matches: String(matches), etag } })
    .catch(() => console.error("w3ladder_export_keep_failed"));
  return etag;
}

// The site's view of a kept day (src/export-site-view.js) is stored beside the document under its
// own prefix, with the ETag of the document it was made from: when the refresh or a moderator's
// page replaces the document, the view no longer names it and is made again from the new one, by
// the first request that asks, still with no database read.
const sitePrefix = "exports/site/";
export async function keptSiteDay(bucket, day, make, now = Date.now()) {
  if (!bucket) return null;
  const [head, view] = await Promise.all([bucket.head(prefix + day + ".json").catch(() => null),
    bucket.get(sitePrefix + day + ".json").catch(() => null)]);
  const kept = head?.customMetadata;
  if (!kept?.etag || !(now - Number(kept.readAt) < staleAfter)) return null;
  if (view?.customMetadata?.of === kept.etag) return { body: await view.text(), etag: view.customMetadata.etag };
  const document = await bucket.get(prefix + day + ".json").catch(() => null);
  // The document may have been replaced between the two reads: the view is named after the one it is made from.
  return document?.customMetadata?.etag ? keepSiteDay(bucket, day, make(await document.text()), document.customMetadata.etag) : null;
}
export async function keepSiteDay(bucket, day, body, of) {
  const etag = '"' + await digest(body) + '"';
  await bucket.put(sitePrefix + day + ".json", body, { httpMetadata: { contentType: "application/json" }, customMetadata: { of, etag } })
    .catch(() => console.error("w3ladder_export_keep_failed"));
  return { body, etag };
}

// The records of the kept documents, by day. A listing that carries them may come in several pages.
export async function keptDays(bucket) {
  const kept = new Map();
  for (let cursor; ;) {
    const page = await bucket.list({ prefix, include: ["customMetadata"], cursor });
    for (const o of page.objects) kept.set(o.key.slice(prefix.length, -".json".length), o.customMetadata || {});
    if (!page.truncated) return kept;
    cursor = page.cursor;
  }
}

// What the last pass learnt, by bucket: the index of a revision and date (asked for once, not every
// minute), and whether every copy was at that revision, when the next pass asks for the revision alone.
const passes = new WeakMap();

// One step of the background refresh: at most one older day is read from the database. First a day
// with no copy, then one whose copy has another number of games than the index counts, then, of the
// copies read before the revision last moved and not in the last half hour, the one read longest ago.
export async function refreshKeptDay(db, bucket, read, now = Date.now()) {
  if (!bucket) return null;
  const { revision } = await db.prepare("SELECT revision FROM export_revision WHERE id=1").first();
  const state = revision + " " + utcDay(now);
  let pass = passes.get(bucket);
  if (pass?.state !== state) passes.set(bucket, pass = { state, days: (await read.index()).days.filter((d) => olderDay(d.date, now)), settled: false });
  if (pass.settled) return null;
  const days = pass.days;
  const kept = await keptDays(bucket);
  // A copy of a day that has no games any more would be served for hours.
  const gone = [...kept.keys()].find((day) => !days.some((d) => d.date === day));
  if (gone) {
    await bucket.delete([prefix + gone + ".json", sitePrefix + gone + ".json"]);
    return gone;
  }
  const behind = days.filter((d) => kept.has(d.date) && kept.get(d.date).revision !== String(revision))
    .sort((a, b) => Number(kept.get(a.date).readAt) - Number(kept.get(b.date).readAt));
  const next = days.find((d) => !kept.has(d.date))
    || behind.find((d) => kept.get(d.date).matches !== String(d.matches))
    || behind.find((d) => !(now - Number(kept.get(d.date).readAt) < sameCountEvery));
  if (!next) {
    pass.settled = !behind.length;
    return null;
  }
  await keepDay(bucket, next.date, await read.day(next.date), revision, now);
  return next.date;
}
