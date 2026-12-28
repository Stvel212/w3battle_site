import { ApiError, integer, requirePosting, requireStaff } from './web-common.js';
import { modPlatform, requirePlatform } from './web-auth-identity.js';
import { kindOf, reasonsFor, reasonsOf } from './web-moderation-punish.js';

// A player's history from before the site's Moderation section: the punishments announced and the
// reports filed in the Discord channel, as an admin brings them in from a file (the file is made on
// the owner's computer from the channel's history and never enters the repository). One row a
// player and source. Every member of the staff reads it, in its own list and beside a report on
// the player; "passed on" is the moderators' own lines there, which mostly repeat a player's
// report and are not added to the reports.
export const PAST_CHUNK = 50, PER_PAGE = 30;
const SOURCE = /^[a-z0-9][a-z0-9-]{0,39}$/, TAG = /^[^\s\x00-\x1f\x7f#]{1,32}#\d{3,12}$/u, DAY = /^\d{4}-\d{2}-\d{2}$/;
const isAdmin = user => ['admin', 'owner'].includes(user?.role);
const bad = () => { throw new ApiError(400, 'bad_history'); };

const text = (value, max) => typeof value === 'string' && value.length <= max && !/[\x00-\x08\x0b-\x1f\x7f]/.test(value) ? value.trim() : bad();
const count = value => Number.isSafeInteger(value) && value >= 0 && value <= 1000000 ? value : bad();
const day = value => value == null || value === '' ? null : typeof value === 'string' && DAY.test(value) ? value : bad();
const list = (value, max, each) => Array.isArray(value) && value.length <= max ? value.map(each) : bad();
// A message of the channel as the site shows it in place of a link to Discord: its day, its author,
// its text (line breaks kept) and the names of its files (Discord's links to them expire).
const lines = (value, max) => typeof value === 'string' && value.length <= max && !/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(value) ? value.trim() : bad();
const said = m => m && typeof m === 'object' && !Array.isArray(m)
  ? { date: day(m.date), by: text(m.by ?? '', 64), text: lines(m.text ?? '', 1200), files: list(m.files ?? [], 5, f => text(f, 100)).filter(Boolean) } : bad();

export function cleanPast(player) {
  if (!player || typeof player !== 'object' || Array.isArray(player)) bad();
  const battletag = text(player.battletag, 64);
  if (!TAG.test(battletag)) bad();
  const punishments = list(player.punishments ?? [], 20, p => p && typeof p === 'object'
    ? { date: day(p.date), text: text(p.text, 200) || bad(), by: text(p.by ?? '', 64), said: p.said ? said(p.said) : null, report: p.report ? said(p.report) : null } : bad());
  return { battletag, punishments, reports: count(player.reports ?? 0), reporters: count(player.reporters ?? 0),
    passedOn: count(player.passedOn ?? 0), first: day(player.first), last: day(player.last),
    details: { reasons: list(player.reasons ?? [], 6, r => text(r, 160)).filter(Boolean), messages: list(player.messages ?? [], 40, said) } };
}

// A file is sent in parts of up to fifty players, each part small enough for one request; the first part ("reset") takes out what that source
// held before, so that a file read again replaces the earlier one.
export async function pastImport(ctx, body) {
  requireStaff(ctx, 'admin');
  requirePosting(ctx);
  if (!body || typeof body !== 'object' || Array.isArray(body) || typeof body.source !== 'string' || !SOURCE.test(body.source)) bad();
  if (!Array.isArray(body.players) || !body.players.length || body.players.length > PAST_CHUNK) bad();
  const players = body.players.map(cleanPast), reset = body.reset === true, total = reset ? integer(body.total, 1, 1000000, 'bad_history') : 0;
  if (new Set(players.map(p => p.battletag.toLowerCase())).size !== players.length) bad();
  await ctx.db.batch([
    ...(reset ? [ctx.db.prepare('DELETE FROM web_mod_past WHERE game_id=? AND source=?').bind(ctx.game, body.source)] : []),
    ...players.map(p => ctx.db.prepare(`INSERT OR REPLACE INTO web_mod_past(game_id,source,battletag,punishments,punished,reports,reporters,
      passed_on,first_at,last_at,details,imported_by,imported_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)`)
      .bind(ctx.game, body.source, p.battletag, JSON.stringify(p.punishments), p.punishments.length, p.reports, p.reporters, p.passedOn,
        p.first, p.last, JSON.stringify(p.details), ctx.user.id, ctx.now)),
    ...(reset ? [ctx.db.prepare('INSERT INTO web_audit(actor_id,game_id,action,target,details,created_at) VALUES(?,?,?,?,?,?)')
      .bind(ctx.user.id, ctx.game, 'history.import', body.source, `${total} players`, ctx.now)] : []),
  ]);
  return { ok: true, saved: players.length };
}

// The punishments given on the site on a platform, not taken back, as the history writes them: the term,
// mute or ban by the offence (the rules' §1), the rule; the day, the moderator's name and the report.
const TERM_EN = { 0: 'Warning', 1: '1 day', 3: '3 days', 7: '7 days', 14: '14 days', 30: '1 month', 90: '3 months', 180: '6 months', 365: '1 year', '-1': 'Permanent' };
const RULE_EN = { manipulation: '§2 Manipulation', teaming: '§3 Preteaming and Sniping', remake: '§4 Remaking', leave: '§5 Leaving',
  insult: '§6 Toxicity', smurf: '§7 Smurfing', pause: '§8 Pausing', cheat: 'Cheats' };
// reasons: one offence or a report's several.
export const siteText = (days, reasons, kind) => {
  const list = [].concat(reasons), rules = list.map(x => RULE_EN[x]).filter(Boolean);
  return (TERM_EN[days] ?? `${days} days`) + (days === 0 ? '' : ' ' + kindOf(list[0], kind)) + (rules.length ? ' — ' + rules.join(', ') : '');
};
const isoDay = ms => new Date(ms).toISOString().slice(0, 10);
// By BattleTag in lower case, newest first; tags: those players alone, or null for every one.
async function sitePunishments(ctx, tags, platform = 'w3c') {
  const { results } = await ctx.db.prepare(`SELECT p.id,p.with_id,p.target,p.days,p.kind,p.created_at,u.battletag AS by_tag,r.reason,r.reasons,r.text,r.created_at AS reported,ru.battletag AS reporter
    FROM web_mod_punishments p LEFT JOIN web_users u ON u.id=p.by_id
    LEFT JOIN web_mod_reports r ON r.id=(SELECT MIN(id) FROM web_mod_reports WHERE punishment_id=COALESCE(p.with_id,p.id))
    LEFT JOIN web_users ru ON ru.id=r.reporter_id
    WHERE p.game_id=? AND p.platform=? AND p.cancelled_at IS NULL${tags ? ' AND p.target IN (SELECT value FROM json_each(?))' : ''}
    ORDER BY p.created_at DESC,p.id DESC`).bind(ctx.game, platform, ...(tags ? [JSON.stringify(tags)] : [])).all();
  // A decision's two punishments, each on its own scale. When both are a warning, the player was warned once: one line
  // names it, with the offences of both.
  const lead = new Map(results.map(p => [p.id, p])), beside = new Map(results.filter(p => p.with_id).map(p => [p.with_id, p]));
  const out = new Map();
  for (const p of results) {
    const pair = p.with_id ? lead.get(p.with_id) : beside.get(p.id), once = !!pair && !p.days && !pair.days;
    if (once && p.with_id) continue;
    const k = p.target.toLowerCase();
    out.has(k) || out.set(k, { battletag: p.target, punishments: [] });
    out.get(k).punishments.push({ date: isoDay(p.created_at), text: siteText(p.days, once ? reasonsOf(p) : reasonsFor(reasonsOf(p), p.kind, !!pair), p.kind), by: String(p.by_tag || '').split('#')[0], site: true,
      report: p.text == null ? null : { date: isoDay(p.reported), by: String(p.reporter || '').split('#')[0], text: String(p.text).slice(0, 1200), files: [] } });
  }
  return out;
}
// The punishments of both, newest first (a day the file does not know goes last).
const byDay = list => list.sort((a, b) => (b.date || '').localeCompare(a.date || ''));

const view = r => {
  const details = JSON.parse(r.details);
  return { battletag: r.battletag, source: r.source, punishments: JSON.parse(r.punishments), reports: r.reports, reporters: r.reporters,
    passedOn: r.passed_on, first: r.first_at, last: r.last_at, reasons: details.reasons || [], messages: details.messages || [] };
};

// The list: only the players banned or muted there (the owner, 2026-11-23), by the reports on them;
// a search by a part of the BattleTag. W3Champions' (the file's and the site's) or Battle.net's (the
// site's alone), as ?platform= asks; a moderator of one platform reads its own.
export async function pastList(ctx) {
  requireStaff(ctx);
  const q = ctx.url.searchParams, scope = modPlatform(ctx.user), platform = q.get('platform') || scope || 'w3c';
  if (!['w3c', 'bnet'].includes(platform)) throw new ApiError(400, 'invalid_filter');
  requirePlatform(ctx.user, platform);
  const query = (q.get('q') || '').trim(), raw = q.get('page') || '1', file = platform === 'w3c';
  if (query.length > 64) throw new ApiError(400, 'invalid_filter');
  if (!/^[1-9]\d{0,8}$/.test(raw)) throw new ApiError(400, 'invalid_page');
  // The players of the file and those punished on the site, one entry a player: ordered by their punishments,
  // then by the reports on them; the page's players read whole.
  const has = tag => tag.toLowerCase().includes(query.toLowerCase());
  const site = new Map([...(await sitePunishments(ctx, null, platform))].filter(([, s]) => has(s.battletag)));
  const rows = new Map();
  for (const r of !file ? [] : (await ctx.db.prepare(`SELECT battletag,punished,reports,passed_on FROM web_mod_past
    WHERE game_id=? AND punished>0 AND instr(lower(battletag),lower(?))>0`).bind(ctx.game, query).all()).results) {
    const e = rows.get(r.battletag.toLowerCase()) || { battletag: r.battletag, punished: 0, reports: 0, passedOn: 0 };
    rows.set(r.battletag.toLowerCase(), { ...e, punished: e.punished + r.punished, reports: e.reports + r.reports, passedOn: e.passedOn + r.passed_on });
  }
  for (const [k, s] of site) {
    const e = rows.get(k) || { battletag: s.battletag, punished: 0, reports: 0, passedOn: 0 };
    rows.set(k, { ...e, punished: e.punished + s.punishments.length });
  }
  const ordered = [...rows.values()].sort((a, b) => b.punished - a.punished || b.reports - a.reports || b.passedOn - a.passedOn
    || (a.battletag < b.battletag ? -1 : a.battletag > b.battletag ? 1 : 0));
  const total = ordered.length, pages = Math.max(1, Math.ceil(total / PER_PAGE)), page = Math.min(Number(raw), pages);
  const shown = ordered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const full = new Map();
  for (const r of !file ? [] : (await ctx.db.prepare(`SELECT * FROM web_mod_past WHERE game_id=? AND punished>0
    AND battletag IN (SELECT value FROM json_each(?))`).bind(ctx.game, JSON.stringify(shown.map(p => p.battletag))).all()).results) {
    const v = view(r), had = full.get(r.battletag.toLowerCase());
    full.set(r.battletag.toLowerCase(), had ? { ...had, punishments: [...had.punishments, ...v.punishments], reports: had.reports + v.reports,
      reporters: had.reporters + v.reporters, passedOn: had.passedOn + v.passedOn, messages: [...had.messages, ...v.messages] } : v);
  }
  const players = shown.map(p => {
    const k = p.battletag.toLowerCase(), v = full.get(k) || { battletag: p.battletag, source: 'site', punishments: [], reports: 0, reporters: 0,
      passedOn: 0, first: null, last: null, reasons: [], messages: [] };
    const own = site.get(k)?.punishments || [];
    if (!own.length) return v;
    const days = own.map(x => x.date);
    return { ...v, punishments: byDay([...own, ...v.punishments]), first: [v.first, ...days].filter(Boolean).sort()[0],
      last: [v.last, ...days].filter(Boolean).sort().at(-1) };
  });
  const imports = (await ctx.db.prepare(`SELECT g.source,g.players,g.punished,g.at,u.battletag AS by FROM
    (SELECT source,COALESCE(SUM(punished>0),0) AS players,COALESCE(SUM(punished>0),0) AS punished,MAX(imported_at) AS at,MAX(imported_by) AS by_id
      FROM web_mod_past WHERE game_id=? GROUP BY source) g LEFT JOIN web_users u ON u.id=g.by_id ORDER BY g.source`)
    .bind(ctx.game).all()).results;
  return { players, total, page, pages, platform, scope, imports, canImport: isAdmin(ctx.user) };
}

// Beside a report: what is known of each of these players, by BattleTag in lower case. With the
// file's history goes the site's own: the reports on the player here and how many were resolved,
// and the punishments given here; those on Battle.net apart (`bnet`), for a Battle.net report.
export async function pastFor(ctx, tags) {
  // The tags are compared as the columns compare them (without regard to the case of Latin letters).
  const out = new Map(), wanted = JSON.stringify([...new Set(tags)]);
  if (!tags.length) return out;
  const of = tag => out.get(tag.toLowerCase()) || out.set(tag.toLowerCase(), { punishments: [], bnet: [], reports: 0, reporters: 0, passedOn: 0, site: 0, siteResolved: 0 }).get(tag.toLowerCase());
  for (const r of (await ctx.db.prepare(`SELECT battletag,punishments,reports,reporters,passed_on FROM web_mod_past
    WHERE game_id=? AND punished>0 AND battletag IN (SELECT value FROM json_each(?))`).bind(ctx.game, wanted).all()).results) {
    const e = of(r.battletag);
    e.punishments.push(...JSON.parse(r.punishments)), e.reports += r.reports, e.reporters += r.reporters, e.passedOn += r.passed_on;
  }
  for (const r of (await ctx.db.prepare(`SELECT target AS tag,COUNT(*) AS n,COALESCE(SUM(status='resolved'),0) AS resolved FROM web_mod_reports
    WHERE game_id=? AND target IN (SELECT value FROM json_each(?)) GROUP BY target`).bind(ctx.game, wanted).all()).results)
    Object.assign(of(r.tag), { site: r.n, siteResolved: r.resolved });
  for (const [, s] of await sitePunishments(ctx, [...new Set(tags)])) {
    const e = of(s.battletag);
    e.punishments = byDay([...s.punishments, ...e.punishments]);
  }
  for (const [, s] of await sitePunishments(ctx, [...new Set(tags)], 'bnet')) of(s.battletag).bnet = s.punishments;
  return out;
}
