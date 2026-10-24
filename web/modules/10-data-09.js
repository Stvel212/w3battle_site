const RC = new Map(), rcQueue = [];
const RATING_TTL = 60000;
let rcActive = 0;
function rcPump() {
  for (; rcActive < 4 && rcQueue.length; ) {
    const job = rcQueue.shift();
    rcActive++, job().finally(() => {
      rcActive--, rcPump();
    });
  }
}
function loadRating(id) {
  const revision = MS.revision ?? null, previous = RC.get(id);
  if (previous && previous.revision === revision && Date.now() - previous.at < RATING_TTL) return previous.promise;
  const entry = { at: Date.now(), revision, promise: null };
  entry.promise = new Promise((resolve) => {
    rcQueue.push(async () => {
      try {
        const key = 'rc-v2:' + id, cached = await idb.get(key);
        if (cached && cached.revision === revision && Date.now() - cached.at < RATING_TTL) {
          entry.at = cached.at;
          resolve(cached.value);
          return;
        }
        const r = await fetch("/v1/matches/" + encodeURIComponent(id), { headers: { Accept: "application/json" }, cache: 'no-cache' });
        if (!r.ok) { RC.delete(id); resolve(null); return; }
        const m = await r.json(), v = {};
        if (m.status === 'validated') for (const x of m.players || []) {
          if (Number.isFinite(x.mmr_before) && Number.isFinite(x.mmr_change)) v[x.slot] = [x.mmr_before, x.mmr_change];
        }
        const out = Object.keys(v).length ? v : null;
        entry.at = Date.now();
        await idb.set(key, { value: out, revision, at: entry.at });
        resolve(out);
      } catch {
        RC.delete(id), resolve(null);
      }
    }), rcPump();
  });
  RC.set(id, entry);
  return entry.promise;
}
