import { settleMmr } from './mmr.js';
import { sqlMoment } from './seasons.js';

// The season a moment falls in, by mmr_seasons.
const seasonSql = "(SELECT COUNT(*) FROM mmr_seasons WHERE starts_at<=?)";

// The resets of those whose rating still stands in an older season than the one
// started at `moment`: their game in the new season would reset them in the
// settlement trigger anyway, but the ladder shows everyone reset from the start.
export function seasonResets(db, moment) {
  return [
    db.prepare(`UPDATE players SET mmr=(SELECT initial FROM mmr_policy WHERE id=1),mmr_sigma=80,mmr_games=0,
      mmr_season_wins=0,mmr_season_losses=0,
      mmr_season=${seasonSql} WHERE mmr_season<${seasonSql}`).bind(moment, moment),
    db.prepare(`UPDATE players SET w3c_mmr=(SELECT initial FROM mmr_policy WHERE id=1),w3c_mmr_sigma=80,w3c_mmr_games=0,
      w3c_season_wins=0,w3c_season_losses=0,
      w3c_mmr_season=${seasonSql} WHERE w3c_mmr_season<${seasonSql}`).bind(moment, moment),
  ];
}

// Each minute (the worker's scheduled run): once a new season has started, the
// games validated before it are settled first, in the old season, and then every
// rating still in the old season is reset, in one batch. A single row is read on
// every other minute. A game validated after the start belongs to the new season
// and resets its players itself, whichever comes first.
export async function advanceSeason(db, now) {
  const moment = sqlMoment(now);
  const row = await db.prepare(`SELECT season,${seasonSql} AS due FROM mmr_season_state WHERE id=1`).bind(moment).first();
  if (!row || row.season >= row.due) return false;
  await settleMmr(db);
  await db.batch([...seasonResets(db, moment),
    db.prepare(`UPDATE mmr_season_state SET season=${seasonSql} WHERE id=1 AND season<${seasonSql}`).bind(moment, moment),
    db.prepare(`INSERT INTO web_audit(game_id,action,target,details,created_at)
      SELECT 'survival-chaos','season.started',CAST(season AS TEXT),
        'Both pools reset to 1500 MMR with three placement games and new season records.',?
      FROM mmr_season_state WHERE id=1 AND changes()>0`).bind(now),
    db.prepare("UPDATE export_revision SET revision=revision+1 WHERE id=1")]);
  return true;
}
