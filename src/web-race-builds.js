import { ApiError, gameFrom, integer, json, rateLimit, readJson, requirePosting, requireStaff, requireUser,
  textField } from './web-common.js';
import { authority, moderatedWrite } from './web-admin-mutations.js';
import { refreshIdentity } from './web-auth-identity.js';
import { countedBuilds, countSavedBuild, numbersOf } from './build-numbers.js';

// Players' builds for one race and map version: the bonuses they take, in order, and
// stages of the game ("by 20 minutes", "by 30", late game) each with the tower
// upgrades, auras and base upgrades to have by then, at a level, and a note.
// Everyone reads them; the author edits and deletes, staff may delete any.
const CODE = /^[!-*,-9;-~]{4}$/, VERSION = /^[0-9A-Za-z. _-]{0,24}$/;
const PAGE = 24, MAX_BONUSES = 4, MAX_STAGES = 8, MAX_ITEMS = 24, MAX_LEVEL = 20, MAX_MINUTE = 180, MAX_BUILDS = 30;
const MAX_VARIANTS = 30, MAX_VARIANT_BONUSES = 2, MAX_MATCHUPS = 40;
// The author's guide, notes on a stage or a variant, and notes against a race.
const GUIDE_LENGTH = 8000, NOTE_LENGTH = 1500, MATCHUP_LENGTH = 2000;
const isStaff = user => ['moderator', 'admin', 'owner'].includes(user?.role);

function cleanText(value, max, code, min = 0) {
  if (!min && (value == null || value === '')) return '';
  const text = textField(value, max, code, min);
  // A tab may indent a list in a note's markdown.
  if (/[\x00-\x08\x0b-\x1f\x7f]/.test(text)) throw new ApiError(400, code);
  return text;
}

function cleanCode(value) {
  if (typeof value !== 'string' || !CODE.test(value)) throw new ApiError(400, 'bad_build');
  return value;
}

// A stage's minute is the time it is reached by; 0 is the late game, after the others.
export function cleanBuild(body) {
  const race = cleanCode(body.race), version = body.version ?? '';
  if (typeof version !== 'string' || !VERSION.test(version)) throw new ApiError(400, 'bad_version');
  const title = cleanText(body.title, 80, 'bad_title', 1);
  if (title.includes('\n')) throw new ApiError(400, 'bad_title');
  const bonuses = cleanBonuses(body.bonuses, 0, MAX_BONUSES), stages = cleanStages(body.stages);
  // A variant is the build for when the player takes some bonus: its own stages, which
  // start as a copy of the base ones, and a note.
  const variants = body.variants ?? [];
  if (!Array.isArray(variants) || variants.length > MAX_VARIANTS) throw new ApiError(400, 'bad_build');
  const seen = new Set();
  const cleanVariants = variants.map(v => {
    if (!v || typeof v !== 'object' || Array.isArray(v)) throw new ApiError(400, 'bad_build');
    const when = cleanBonuses(v.bonuses, 1, MAX_VARIANT_BONUSES), key = [...when].sort().join('+');
    if (seen.has(key)) throw new ApiError(400, 'bad_build');
    seen.add(key);
    return { bonuses: when, note: cleanText(v.note, NOTE_LENGTH, 'bad_note'), stages: cleanStages(v.stages) };
  });
  // How to play the build against a race: one note a race.
  const matchups = body.matchups ?? [], against = new Set();
  if (!Array.isArray(matchups) || matchups.length > MAX_MATCHUPS) throw new ApiError(400, 'bad_build');
  const cleanMatchups = matchups.map(m => {
    if (!m || typeof m !== 'object' || Array.isArray(m)) throw new ApiError(400, 'bad_build');
    const race = cleanCode(m.race);
    if (against.has(race)) throw new ApiError(400, 'bad_build');
    against.add(race);
    return { race, note: cleanText(m.note, MATCHUP_LENGTH, 'bad_note', 1) };
  });
  const note = cleanText(body.note, GUIDE_LENGTH, 'bad_note'), content = s => s.some(x => x.items.length || x.note);
  if (!bonuses.length && !note && !content(stages) && !cleanVariants.length && !cleanMatchups.length) throw new ApiError(400, 'empty_build');
  const data = { note, stages };
  cleanVariants.length && (data.variants = cleanVariants);
  cleanMatchups.length && (data.matchups = cleanMatchups);
  return { race, version: version.trim(), title, bonuses, data };
}

function cleanBonuses(value, min, max) {
  const bonuses = Array.isArray(value) ? value.map(cleanCode) : null;
  if (!bonuses || bonuses.length < min || bonuses.length > max || new Set(bonuses).size !== bonuses.length) throw new ApiError(400, 'bad_build');
  return bonuses;
}

function cleanStages(value) {
  if (!Array.isArray(value) || !value.length || value.length > MAX_STAGES) throw new ApiError(400, 'bad_build');
  return value.map(stage => {
    if (!stage || typeof stage !== 'object' || Array.isArray(stage)) throw new ApiError(400, 'bad_build');
    const until = integer(stage.until, 0, MAX_MINUTE, 'bad_build'), items = stage.items ?? [];
    if (!Array.isArray(items) || items.length > MAX_ITEMS) throw new ApiError(400, 'bad_build');
    const seen = new Set();
    return { until, note: cleanText(stage.note, NOTE_LENGTH, 'bad_note'), items: items.map(item => {
      if (!item || typeof item !== 'object') throw new ApiError(400, 'bad_build');
      const c = cleanCode(item.c);
      if (seen.has(c)) throw new ApiError(400, 'bad_build');
      seen.add(c);
      return { c, lv: integer(item.lv ?? 1, 1, MAX_LEVEL, 'bad_build') };
    }) };
  });
}

const SELECT = `SELECT b.id,b.user_id,b.race,b.version,b.title,b.bonuses,b.data,b.created_at,b.updated_at,u.battletag,
  (SELECT COUNT(*) FROM web_race_build_votes v WHERE v.build_id=b.id) AS useful
  FROM web_race_builds b JOIN web_users u ON u.id=b.user_id`;

// liked: the ids of the builds the reader marked useful, among those shown.
function view(ctx, row, liked = new Set()) {
  const mine = row.user_id === ctx.user?.id, data = JSON.parse(row.data);
  return { id: row.id, race: row.race, version: row.version, title: row.title, bonuses: row.bonuses ? row.bonuses.split(',') : [],
    note: data.note, stages: data.stages, variants: data.variants || [], matchups: data.matchups || [], by: row.battletag, at: row.created_at, updated: row.updated_at, mine,
    canDelete: mine || isStaff(ctx.user), useful: row.useful ?? 0, liked: liked.has(row.id), canVote: !!ctx.user && !mine };
}

// What the recorded games say of the builds' bonuses (src/build-numbers.js) is asked for beside the builds themselves, and
// each is given its own numbers, for this reader. A card has no place for the latest games.
const numbersNow = ctx => countedBuilds(ctx.env.REPLAYS, ctx.execution);
function withNumbers(ctx, build, counted, card) {
  if (!build.bonuses.length) return build;
  const numbers = numbersOf(counted, build, isStaff(ctx.user));
  if (numbers && card) delete numbers.latest;
  return { ...build, numbers };
}

async function likedOf(ctx, ids) {
  if (!ctx.user || !ids.length) return new Set();
  const { results } = await ctx.db.prepare(`SELECT build_id FROM web_race_build_votes WHERE user_id=? AND build_id IN (SELECT value FROM json_each(?))`)
    .bind(ctx.user.id, JSON.stringify(ids)).all();
  return new Set(results.map(r => r.build_id));
}

// A signed-in player marks another's build useful, or takes the mark back: {id, useful}.
async function vote(ctx, body) {
  requirePosting(ctx);
  if (typeof body.useful !== 'boolean') throw new ApiError(400, 'bad_vote');
  const row = await record(ctx, integer(body.id, 1, Number.MAX_SAFE_INTEGER));
  if (row.user_id === ctx.user.id) throw new ApiError(403, 'own_build');
  await rateLimit(ctx, 'build-votes', 60);
  const guard = authority(ctx, 0);
  await ctx.db.batch([body.useful
    ? ctx.db.prepare(`INSERT OR IGNORE INTO web_race_build_votes(build_id,user_id,created_at) SELECT ?,?,? WHERE ${guard.sql}
        AND EXISTS(SELECT 1 FROM web_race_builds WHERE id=? AND deleted_at IS NULL)`).bind(row.id, ctx.user.id, ctx.now, ...guard.values, row.id)
    : ctx.db.prepare('DELETE FROM web_race_build_votes WHERE build_id=? AND user_id=?').bind(row.id, ctx.user.id)]);
  const r = await record(ctx, row.id);
  return { ok: true, build: view(ctx, r, await likedOf(ctx, [r.id])) };
}

async function record(ctx, id) {
  const row = await ctx.db.prepare(`${SELECT} WHERE b.id=? AND b.game_id=? AND b.deleted_at IS NULL`).bind(id, ctx.game).first();
  if (!row) throw new ApiError(404, 'build_not_found');
  return row;
}

async function list(ctx) {
  const q = ctx.url.searchParams, where = ['b.game_id=?', 'b.deleted_at IS NULL'], values = [ctx.game];
  const race = q.get('race'), version = q.get('version'), by = q.get('by'), bonus = q.get('bonus');
  if (race) { where.push('b.race=?'); values.push(cleanCode(race)); }
  if (version != null) {
    if (!VERSION.test(version)) throw new ApiError(400, 'bad_version');
    where.push('b.version=?'); values.push(version);
  }
  if (bonus) { where.push("(','||b.bonuses||',') LIKE ?"); values.push(`%,${cleanCode(bonus)},%`); }
  if (by) { where.push('u.battletag=?'); values.push(textField(by, 64, 'bad_battletag')); }
  const page = Math.max(1, Math.min(1000, Number.parseInt(q.get('page') || '1', 10) || 1));
  // sort=top: the most marked useful first; otherwise the latest edited.
  const order = q.get('sort') === 'top' ? 'useful DESC, b.updated_at DESC, b.id DESC' : 'b.updated_at DESC, b.id DESC';
  const counting = numbersNow(ctx);
  const { results } = await ctx.db.prepare(`${SELECT} WHERE ${where.join(' AND ')}
    ORDER BY ${order} LIMIT ? OFFSET ?`).bind(...values, PAGE + 1, (page - 1) * PAGE).all();
  const rows = results.slice(0, PAGE), liked = await likedOf(ctx, rows.map(r => r.id));
  const counted = await counting;
  return { builds: rows.map(row => withNumbers(ctx, view(ctx, row, liked), counted, true)), page, more: results.length > PAGE };
}

// A build saved with bonuses that nobody's build had is counted by the next sweep. Its author does not wait for that to be
// arranged.
async function saved(ctx, build, id) {
  const soon = countSavedBuild(ctx.env.REPLAYS, build).catch(() => {});
  if (ctx.execution?.waitUntil) ctx.execution.waitUntil(soon); else await soon;
  return { ok: true, build: view(ctx, await record(ctx, id)) };
}

async function save(ctx, body) {
  requirePosting(ctx);
  const build = cleanBuild(body), bonuses = build.bonuses.join(','), data = JSON.stringify(build.data);
  await rateLimit(ctx, 'builds', 20);
  // The guard re-checks inside the write that the author still exists and is not muted.
  const guard = authority(ctx, 0);
  if (body.id != null) {
    const row = await record(ctx, integer(body.id, 1, Number.MAX_SAFE_INTEGER));
    if (row.user_id !== ctx.user.id) throw new ApiError(403, 'forbidden');
    const [result] = await ctx.db.batch([ctx.db.prepare(`UPDATE web_race_builds SET race=?,version=?,title=?,bonuses=?,data=?,updated_at=?
      WHERE id=? AND user_id=? AND deleted_at IS NULL AND ${guard.sql}`)
      .bind(build.race, build.version, build.title, bonuses, data, ctx.now, row.id, ctx.user.id, ...guard.values)]);
    if (!result.meta.changes) throw new ApiError(409, 'conflict');
    return saved(ctx, build, row.id);
  }
  const [result] = await ctx.db.batch([ctx.db.prepare(`INSERT INTO web_race_builds(game_id,user_id,race,version,title,bonuses,data,created_at,updated_at)
    SELECT ?,?,?,?,?,?,?,?,? WHERE ${guard.sql} AND (SELECT COUNT(*) FROM web_race_builds
      WHERE user_id=? AND deleted_at IS NULL) < ? RETURNING id`)
    .bind(ctx.game, ctx.user.id, build.race, build.version, build.title, bonuses, data, ctx.now, ctx.now, ...guard.values, ctx.user.id, MAX_BUILDS)]);
  if (!result.results.length) throw new ApiError(403, 'too_many_builds');
  return saved(ctx, build, result.results[0].id);
}

async function remove(ctx, body) {
  requireUser(ctx);
  const row = await record(ctx, integer(body.id, 1, Number.MAX_SAFE_INTEGER));
  if (row.user_id === ctx.user.id) {
    const [result] = await ctx.db.batch([ctx.db.prepare(`UPDATE web_race_builds SET deleted_at=?
      WHERE id=? AND user_id=? AND deleted_at IS NULL`).bind(ctx.now, row.id, ctx.user.id)]);
    if (!result.meta.changes) throw new ApiError(409, 'conflict');
    return { ok: true };
  }
  requireStaff(ctx);
  requirePosting(ctx);
  const guard = authority(ctx);
  await moderatedWrite(ctx, ctx.db.prepare(`UPDATE web_race_builds SET deleted_at=?
    WHERE id=? AND deleted_at IS NULL AND ${guard.sql}`).bind(ctx.now, row.id, ...guard.values),
  'build.delete', row.battletag, `${row.id}: ${row.title}`);
  return { ok: true };
}

export async function raceBuildRoute(context) {
  const path = context.url.pathname;
  if (!path.startsWith('/racebuilds/')) return null;
  const ctx = { ...context, game: gameFrom(context.url) };
  await refreshIdentity(ctx);
  const name = path.slice('/racebuilds/'.length);
  if (ctx.request.method === 'GET' || ctx.request.method === 'HEAD') {
    if (name === 'list') return json(await list(ctx));
    if (name === 'get') {
      const id = integer(Number(ctx.url.searchParams.get('id')), 1, Number.MAX_SAFE_INTEGER), counting = numbersNow(ctx);
      const row = await record(ctx, id), build = view(ctx, row, await likedOf(ctx, [row.id]));
      return json({ build: withNumbers(ctx, build, await counting) });
    }
    throw new ApiError(404, 'not_found');
  }
  // A build with its bonus variants runs larger than other posts.
  if (name === 'save') return json(await save(ctx, await readJson(ctx.request, 262144)));
  if (name === 'delete') return json(await remove(ctx, await readJson(ctx.request)));
  if (name === 'vote') return json(await vote(ctx, await readJson(ctx.request)));
  throw new ApiError(404, 'not_found');
}
