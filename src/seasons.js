// The seasons of the rating. Season 0, the test one, is all history before 1 December 2026;
// each later season starts at midnight Moscow (UTC+3). web/modules/34-seasons-00.js has the same list
// for the pages. At each later season's start only the host-bot ladder rating goes back to the
// initial one with placement games again. W3Champions retains its rating and record
// (migrations/0107_bot_only_season.sql excludes it from rating resets). The database
// holds the same starts in mmr_seasons. A season after the last one listed is not planned yet: the last season
// stays the current one until a new one is added here and there.
export const SEASONS = Object.freeze([
  Object.freeze({ no: 0, from: null, to: Date.UTC(2026, 10, 30, 21), name: 'test' }),
  Object.freeze({ no: 1, from: Date.UTC(2026, 10, 30, 21), to: Date.UTC(2027, 1, 28, 21), name: 'winter' }),
]);

// A moment as the database writes it ('YYYY-MM-DD HH:MM:SS', UTC).
export const sqlMoment = (ms) => new Date(ms).toISOString().slice(0, 19).replace('T', ' ');
// The season starts as mmr_seasons holds them.
export const seasonStarts = SEASONS.filter(s => s.from !== null).map(s => sqlMoment(s.from));

// The season a validation moment (matches.finalized_at) belongs to, by the rule of
// the season table: the number of season starts at or before it.
export function seasonOfMoment(moment, starts = seasonStarts) {
  const at = String(moment ?? '').slice(0, 19).replace('T', ' ');
  return starts.filter(s => s <= at).length;
}

export const seasonAt = (ms) => seasonOfMoment(sqlMoment(ms));
