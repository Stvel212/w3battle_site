// A copy of the database a day, in the replay bucket under backups/d1/ (never
// served: replays are read by their keys in the database only). D1's own Time
// Travel restores the last 30 days (Workers Paid); these reach three months back.
// One gzip of JSON lines, {"table":…,"row":{…}} per row; sessions and sign-in
// states are left out.
const prefix = "backups/d1/";
const keepDays = 90;
const pageRows = 1000;
const skipped = new Set(["web_sessions", "web_oauth_states"]);

export async function backupDatabase(db, bucket, now = Date.now()) {
  if (!bucket) return;
  try {
    const day = new Date(now).toISOString().slice(0, 10), key = `${prefix}${day}.ndjson.gz`;
    if (await bucket.head(key)) return;
    const { results: tables } = await db.prepare(`SELECT name FROM sqlite_master WHERE type='table'
      AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf_%' ORDER BY name`).all();
    const lines = [];
    for (const { name } of tables) {
      if (skipped.has(name)) continue;
      for (let offset = 0; ; offset += pageRows) {
        const { results } = await db.prepare(`SELECT * FROM "${name.replace(/"/g, '""')}" LIMIT ? OFFSET ?`).bind(pageRows, offset).all();
        results.forEach((row) => lines.push(JSON.stringify({ table: name, row })));
        if (results.length < pageRows) break;
      }
    }
    const body = await new Response(new Blob([lines.join("\n") + "\n"]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer();
    await bucket.put(key, body, { httpMetadata: { contentType: "application/gzip" } });
    const cutoff = new Date(now - keepDays * 86400000).toISOString().slice(0, 10);
    const { objects } = await bucket.list({ prefix });
    const old = objects.map((o) => o.key).filter((k) => k.slice(prefix.length, prefix.length + 10) < cutoff);
    if (old.length) await bucket.delete(old);
  } catch {
    console.error("w3ladder_backup_failed");
  }
}
