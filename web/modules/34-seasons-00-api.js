async function seasonStandings(y, q) {
  const pool = POOL.cur, key = seasonKey(y, q) + "/" + pool, cached = SS.cache.get(key);
  if (cached && Date.now() - cached.fetchedAt < 60000) return cached;
  const response = await getJSON(`/season/standings?year=${y}&quarter=${q}&pool=${pool}`, { cache: 'no-store' });
  const data = await response.json();
  if (!Array.isArray(data.players)) throw new Error('invalid_season_response');
  if (data.policy && (data.policy.minGames !== 3 || data.policy.tzOffsetHours !== 0)) throw new Error('unsupported_season_policy');
  if (!Number.isFinite(data.policy?.start)) throw new Error('invalid_season_policy');
  const result = { players: data.players, matches: data.matches, at: data.computedAt, start: data.policy.start, server: true, fetchedAt: Date.now() };
  SS.cache.set(key, result);
  return result;
}
