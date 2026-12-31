// The rating's change in each game, asked for by the game's id. The games asked for together (those that come into view, or
// the last of a player's) go in one request.
const RC = new Map(), RATING_TTL = 60000, RATINGS_AT_ONCE = 60;
let rcWaiting = null;
async function rcAsk(jobs) {
  const missing = [];
  await Promise.all(jobs.map(async (job) => {
    const cached = await idb.get('rc-v2:' + job.id);
    if (cached && cached.revision === job.entry.revision && Date.now() - cached.at < RATING_TTL) job.entry.at = cached.at, job.resolve(cached.value);
    else missing.push(job);
  }));
  if (!missing.length) return;
  try {
    const { ratings } = await (await getJSON("/v1/ratings?matches=" + missing.map((job) => encodeURIComponent(job.id)).join(","), { cache: 'no-cache' })).json();
    for (const { id, entry, resolve } of missing) {
      const value = ratings[id] || null;
      entry.at = Date.now();
      idb.set('rc-v2:' + id, { value, revision: entry.revision, at: entry.at });
      resolve(value);
    }
  } catch {
    // The next to ask tries again.
    for (const { id, entry, resolve } of missing) RC.get(id) === entry && RC.delete(id), resolve(null);
  }
}
function loadRating(id) {
  const revision = MS.revision ?? null, previous = RC.get(id);
  if (previous && previous.revision === revision && Date.now() - previous.at < RATING_TTL) return previous.promise;
  const entry = { at: Date.now(), revision, promise: null };
  entry.promise = new Promise((resolve) => {
    if (!rcWaiting) {
      const jobs = rcWaiting = [];
      Promise.resolve().then(() => {
        rcWaiting = null;
        for (let i = 0; i < jobs.length; i += RATINGS_AT_ONCE) rcAsk(jobs.slice(i, i + RATINGS_AT_ONCE));
      });
    }
    rcWaiting.push({ id, entry, resolve });
  });
  RC.set(id, entry);
  return entry.promise;
}
