// The table held is given at once and a newer one read behind it (heldCopy, web/modules/10-data-04.js);
// callers asking for one table at once share its reading.
function seasonStandings(y, q, pool = POOL.cur, newer) {
  const key = seasonKey(y, q) + "/" + pool, cached = SS.cache.get(key);
  return heldCopy(cached, cached ? cached.fetchedAt : 0, () => {
    let reading = SS.reading.get(key);
    reading || SS.reading.set(key, reading = readStandings(y, q, pool, key).finally(() => SS.reading.delete(key)));
    return reading;
  }, newer, (a, b) => a.matches !== b.matches || a.start !== b.start || heldDiffers(a.players, b.players));
}
async function readStandings(y, q, pool, key) {
  const response = await getJSON(`/season/standings?year=${y}&quarter=${q}&pool=${pool}`, { cache: 'no-store' });
  const data = await response.json();
  if (!Array.isArray(data.players)) throw new Error('invalid_season_response');
  if (data.policy && (data.policy.minGames !== 3 || data.policy.tzOffsetHours !== 0)) throw new Error('unsupported_season_policy');
  if (!Number.isFinite(data.policy?.start)) throw new Error('invalid_season_policy');
  const result = { players: data.players, matches: data.matches, at: data.computedAt, start: data.policy.start, server: true, fetchedAt: Date.now() };
  SS.cache.set(key, result);
  return result;
}
