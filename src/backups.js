import { deliver, fmt, readSetting, writeSetting } from "./data-health.js";

// A copy of the database a day, in the replay bucket under backups/d1/ (never
// served: replays are read by their keys in the database only). D1's own Time
// Travel restores the last 30 days (Workers Paid); these reach three months back.
// One gzip of JSON lines, {"table":…,"row":{…}} per row; sessions and sign-in
// states are left out. The site goes on writing while the copy is made: a row
// replaced in that minute may be there twice, and its later line is the newer one;
// a table emptied and filled anew in it (the ratings, by a recount) may come out mixed.
//
// The database is larger than the memory of a Worker (128 MB). So a page of rows is
// read, gzipped and let go, and the file is stored part by part as it comes out.
const prefix = "backups/d1/";
const keepDays = 90;
const skipped = new Set(["web_sessions", "web_oauth_states"]);
// A row has from a few bytes to two megabytes, so a page is measured by its text: it
// begins with a few rows and grows to about a megabyte.
const pageText = 1 << 20, firstRows = 4, mostRows = 5000;
// R2 wants the parts of an upload equal, all but the last, and none under five megabytes.
const partBytes = 5 * 1024 * 1024;

// The last run (web_settings 'backup_run'): the copy it made, or how many tries in a row
// have failed, since when and why. Written before the copy is begun too: a run cut off on
// the way (memory, time, a new version of the site) cannot say so itself, the next one finds its mark.
// The tries begin at midnight UTC, so the eighth to fail is known in the morning: nothing is lost
// meanwhile, and most of what breaks a try is over in an hour or two.
const runKey = "backup_run", retryAfter = 45 * 60000, warnAfter = 8;

// Run by the hourly cron: a day's copy is made by the first run that can, one try an hour.
export async function backupDatabase(db, env, now = Date.now(), deps = {}) {
  const bucket = env.REPLAYS, day = dayOf(now), key = `${prefix}${day}.ndjson.gz`;
  if (!bucket) return;
  let run, bytes;
  try {
    const last = await readSetting(db, runKey, {});
    if (last.day === day || now - last.at < retryAfter) return;
    run = { at: now, day: last.day, since: last.since, failures: last.failures };
    // A copy the record does not know: the run that stored it could not write it down any more.
    bytes = (await bucket.head(key))?.size;
    let copied;
    if (bytes === undefined) {
      if (last.running) run = { ...await failed(db, env, last, "the run was cut off before its end", deps), at: now };
      await writeSetting(db, runKey, { ...run, running: true });
      bytes = await store(bucket, key, pages(db, copied = { tables: 0, rows: 0 }));
    }
    await writeSetting(db, runKey, { at: now, day, ...copied, bytes });
    if (run.failures >= warnAfter) await tell(db, env, deps,
      `✅ The daily copy of the database is made again: ${day}, ${(bytes / 1e6).toFixed(1)} MB.`);
    await dropOld(bucket, now).catch((e) => console.error("w3ladder_backup_cleanup_failed", reason(e)));
  } catch (error) {
    // Only a try without a copy is counted, and only on top of a record that was read.
    if (run && bytes === undefined) await failed(db, env, run, reason(error), deps).catch(() => {});
    else console.error("w3ladder_backup_failed", reason(error));
  }
}

const dayOf = (ms) => new Date(ms).toISOString().slice(0, 10);
const reason = (error) => String(error?.message || error).slice(0, 300);
// A message that does not get through changes nothing for the copy.
const tell = (db, env, deps, text) => deliver(db, env, [text], deps).catch(() => console.error("w3ladder_alert_failed"));

// One more try without a copy. The log has every one; Discord hears after `warnAfter` in a row,
// then once a day for as long as it goes on.
async function failed(db, env, { at, day, since = at, failures = 0 }, why, deps) {
  console.error("w3ladder_backup_failed", why);
  const run = { at, day, since, failures: failures + 1, why };
  await writeSetting(db, runKey, run);
  if (run.failures % 24 === warnAfter) await tell(db, env, deps,
    `⚠️ The daily copy of the database is not being made: ${run.failures} tries in a row have failed since ${fmt(since)}, the last with "${why}". ` +
      `The newest copy: ${day || "none"}. It is tried again every hour; D1 Time Travel still reaches 30 days back.`);
  return run;
}

// The rows of every table as lines, a page at a time, counted into `copied`. A page goes on
// from the key of the row before it: OFFSET would walk over all the rows already read.
async function* pages(db, copied) {
  const { results: tables } = await db.prepare(`SELECT name FROM sqlite_master WHERE type='table'
    AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf_%' ORDER BY name`).all();
  for (const { name: table } of tables) {
    if (skipped.has(table)) continue;
    const page = db.prepare(`SELECT rowid AS "#",* FROM "${table.replace(/"/g, '""')}" WHERE rowid>? ORDER BY rowid LIMIT ?`);
    for (let after = Number.MIN_SAFE_INTEGER, limit = firstRows; ;) {
      const { results: rows } = await page.bind(after, limit).all();
      const text = rows.map(({ "#": _, ...row }) => JSON.stringify({ table, row }) + "\n").join("");
      if (text) yield text;
      copied.rows += rows.length;
      if (rows.length < limit) break;
      after = rows.at(-1)["#"];
      limit = Math.max(1, Math.min(mostRows, limit * 8, Math.floor(limit * pageText / text.length)));
    }
    copied.tables++;
  }
}

// Gzips the texts into an object of the bucket and answers with its size. The object appears
// when its last part is in, so a copy that broke on the way is never taken for one.
async function store(bucket, key, texts) {
  const upload = await bucket.createMultipartUpload(key, { httpMetadata: { contentType: "application/gzip" } });
  const gzip = new CompressionStream("gzip"), parts = [];
  // `broken`: the first error of the two loops, the reason of all that come after it.
  let bytes = 0, sending, broken;
  // Neither loop may run ahead of the other: the compressor takes all it is given and holds what
  // has not been taken out of it. So a page waits until the one before is in and no part is on its way.
  const squeeze = async () => {
    const writer = gzip.writable.getWriter(), encoder = new TextEncoder();
    try {
      for await (const text of texts) {
        await sending;
        await writer.write(encoder.encode(text));
      }
      await writer.close();
    } catch (error) {
      broken ||= error;
      writer.abort(error).catch(() => {});
      throw error;
    }
  };
  const send = async (part) => {
    sending = upload.uploadPart(parts.length + 1, part);
    try {
      parts.push(await sending);
    } catch (error) {
      broken ||= error;
      throw error;
    }
    bytes += part.length;
  };
  const collect = async () => {
    const part = new Uint8Array(partBytes);
    let filled = 0;
    for await (let chunk of gzip.readable)
      while (chunk.length) {
        const piece = chunk.subarray(0, partBytes - filled);
        part.set(piece, filled);
        filled += piece.length;
        chunk = chunk.subarray(piece.length);
        if (filled === partBytes) await send(part), filled = 0;
      }
    if (filled) await send(part.subarray(0, filled));
  };
  try {
    await Promise.all([squeeze(), collect()]);
    await upload.complete(parts);
    return bytes;
  } catch (error) {
    await upload.abort().catch(() => {});
    throw broken || error;
  }
}

async function dropOld(bucket, now) {
  const cutoff = dayOf(now - keepDays * 86400000), { objects } = await bucket.list({ prefix });
  const old = objects.map((o) => o.key).filter((k) => k.slice(prefix.length, prefix.length + 10) < cutoff);
  if (old.length) await bucket.delete(old);
}
