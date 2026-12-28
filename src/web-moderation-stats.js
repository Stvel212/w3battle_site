import { ApiError, requireStaff } from './web-common.js';

// The staff's work on reports over a period (7, 30, 90 days, or all): for each member of the staff
// the reports they resolved and rejected, how long a report waited for their decision, the
// punishments they gave (and how many were taken back), the appeals they answered and how many of
// their own decisions an appeal overturned. The auto-moderation's punishments on a line of their own.
// Every member of the staff sees it: it is about the work, not about the players.
export const STAT_PERIODS = Object.freeze([7, 30, 90, 0]);
const DAY = 86400000;

export async function modStats(ctx) {
  requireStaff(ctx);
  const days = Number(ctx.url.searchParams.get('days') ?? 30);
  if (!STAT_PERIODS.includes(days)) throw new ApiError(400, 'bad_period');
  const since = days ? ctx.now - days * DAY : 0, game = ctx.game;
  // Two warnings of one decision are one (src/web-moderation-history.js).
  const [decided, given, judged, totals] = await Promise.all([
    ctx.db.prepare(`SELECT r.handled_by AS id,u.battletag AS who,SUM(r.status='resolved') AS resolved,SUM(r.status='rejected') AS rejected,
      CAST(AVG(r.handled_at-r.created_at) AS INTEGER) AS wait,SUM(r.appeal_status='granted') AS overturned
      FROM web_mod_reports r JOIN web_users u ON u.id=r.handled_by WHERE r.game_id=? AND r.status IN ('resolved','rejected') AND r.handled_at>=?
      GROUP BY r.handled_by`).bind(game, since).all(),
    ctx.db.prepare(`SELECT p.by_id AS id,u.battletag AS who,COUNT(*) AS given,SUM(p.cancelled_at IS NOT NULL) AS cancelled
      FROM web_mod_punishments p LEFT JOIN web_users u ON u.id=p.by_id WHERE p.game_id=? AND p.created_at>=?
      AND NOT (p.days=0 AND p.with_id IS NOT NULL AND EXISTS(SELECT 1 FROM web_mod_punishments l WHERE l.id=p.with_id AND l.days=0)) GROUP BY p.by_id`).bind(game, since).all(),
    ctx.db.prepare(`SELECT r.appeal_by AS id,u.battletag AS who,COUNT(*) AS judged FROM web_mod_reports r JOIN web_users u ON u.id=r.appeal_by
      WHERE r.game_id=? AND r.appeal_decided_at>=? GROUP BY r.appeal_by`).bind(game, since).all(),
    ctx.db.prepare(`SELECT SUM(created_at>=?) AS filed,SUM(status IN ('new','work')) AS waiting,SUM(appeal_status='open') AS appeals,
      CAST(AVG(CASE WHEN status IN ('resolved','rejected') AND handled_at>=? AND handled_by IS NOT NULL THEN handled_at-created_at END) AS INTEGER) AS wait
      FROM web_mod_reports WHERE game_id=?`).bind(since, since, game).first(),
  ]);
  const rows = new Map(), row = (id, who) => rows.get(id) || rows.set(id, { who, resolved: 0, rejected: 0, wait: null, overturned: 0,
    given: 0, cancelled: 0, judged: 0 }).get(id);
  for (const r of decided.results) Object.assign(row(r.id, r.who), { resolved: r.resolved, rejected: r.rejected, wait: r.wait, overturned: r.overturned });
  let auto = { given: 0, cancelled: 0 };
  for (const r of given.results) r.id === null ? (auto = { given: r.given, cancelled: r.cancelled }) : Object.assign(row(r.id, r.who), { given: r.given, cancelled: r.cancelled });
  for (const r of judged.results) row(r.id, r.who).judged = r.judged;
  const staff = [...rows.values()].sort((a, b) => b.resolved + b.rejected - a.resolved - a.rejected || b.given - a.given || a.who.localeCompare(b.who));
  return { days, periods: STAT_PERIODS, staff, auto,
    totals: { filed: totals?.filed || 0, waiting: totals?.waiting || 0, appeals: totals?.appeals || 0, wait: totals?.wait ?? null } };
}
