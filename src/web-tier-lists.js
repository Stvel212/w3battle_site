import { ApiError, gameFrom, integer, json, rateLimit, readJson, requirePosting, requireStaff, requireUser,
  textField } from './web-common.js';
import { authority, moderatedWrite } from './web-admin-mutations.js';
import { refreshIdentity } from './web-auth-identity.js';

// Players' tier lists for a map version: the races, or bonuses, tower upgrades or
// pairs of bonuses ("doubles") of one race or several. Those items name their race:
// "race:code" and "race:code+code" (lists saved before races could mix omit it).
// Everyone reads them; the author edits and deletes, staff may delete any.
// A player keeps one list of each kind per version (older duplicates stay), and
// the site shows each player's lists together, one card per author.
// Rows are the author's own: a name, a color and the items in order, top row best.
const KINDS = ['race', 'bonus', 'tower', 'combo'], COLOR = /^#[0-9a-f]{6}$/;
// A rawcode is four printable characters ("RM1}" exists); "+" joins a double, ":" follows the race.
const CODE = /^[!-*,-9;-~]{4}$/, VERSION = /^[0-9A-Za-z. _-]{0,24}$/;
const PAGE = 24, MAX_ITEMS = 60, MAX_ROWS = 10, MAX_LISTS = 50;
const isStaff = user => ['moderator', 'admin', 'owner'].includes(user?.role);

function cleanTitle(value) {
  const title = textField(value, 80, 'bad_title');
  if (/[\x00-\x1f\x7f]/.test(title)) throw new ApiError(400, 'bad_title');
  return title;
}

// A double's two bonuses are stored in code order, so "a+b" and "b+a" are one item.
function cleanItem(item, kind) {
  if (typeof item !== 'string') throw new ApiError(400, 'bad_tiers');
  const at = item.indexOf(':'), race = at < 0 ? '' : item.slice(0, at), code = item.slice(at + 1);
  if (at >= 0 && (kind === 'race' || !CODE.test(race))) throw new ApiError(400, 'bad_tiers');
  if (kind !== 'combo') {
    if (!CODE.test(code)) throw new ApiError(400, 'bad_tiers');
    return item;
  }
  const pair = code.split('+');
  if (pair.length !== 2 || !pair.every(c => CODE.test(c)) || pair[0] === pair[1]) throw new ApiError(400, 'bad_tiers');
  return (race ? race + ':' : '') + pair.sort().join('+');
}

export function cleanTiers(value, kind = 'race') {
  if (!Array.isArray(value) || !value.length || value.length > MAX_ROWS) throw new ApiError(400, 'bad_tiers');
  const seen = new Set();
  const rows = value.map(row => {
    if (!row || typeof row !== 'object' || Array.isArray(row)) throw new ApiError(400, 'bad_tiers');
    const name = textField(row.name, 32, 'bad_tier_name');
    if (/[\x00-\x1f\x7f]/.test(name)) throw new ApiError(400, 'bad_tier_name');
    if (typeof row.color !== 'string' || !COLOR.test(row.color)) throw new ApiError(400, 'bad_tiers');
    if (!Array.isArray(row.items ?? [])) throw new ApiError(400, 'bad_tiers');
    const items = (row.items ?? []).map(c => cleanItem(c, kind));
    items.forEach(c => {
      if (seen.has(c)) throw new ApiError(400, 'bad_tiers');
      seen.add(c);
    });
    return { name, color: row.color, items };
  });
  if (!seen.size || seen.size > MAX_ITEMS) throw new ApiError(400, 'bad_tiers');
  return rows;
}

function cleanSubject(body) {
  if (!KINDS.includes(body.kind)) throw new ApiError(400, 'bad_kind');
  // A list of one race's items names it; '' is the races list or several races.
  const race = body.kind === 'race' ? '' : body.race ?? '';
  if (typeof race !== 'string' || (race && !CODE.test(race))) throw new ApiError(400, 'bad_race');
  const version = body.version ?? '';
  if (typeof version !== 'string' || !VERSION.test(version)) throw new ApiError(400, 'bad_version');
  return { kind: body.kind, race, version: version.trim() };
}

const SELECT = `SELECT l.id,l.user_id,l.kind,l.race,l.version,l.title,l.tiers,l.created_at,l.updated_at,u.battletag
  FROM web_tier_lists l JOIN web_users u ON u.id=l.user_id`;

function view(ctx, row) {
  const mine = row.user_id === ctx.user?.id;
  return { id: row.id, kind: row.kind, race: row.race, version: row.version, title: row.title, tiers: JSON.parse(row.tiers),
    by: row.battletag, at: row.created_at, updated: row.updated_at, mine, canDelete: mine || isStaff(ctx.user) };
}

async function record(ctx, id) {
  const row = await ctx.db.prepare(`${SELECT} WHERE l.id=? AND l.game_id=? AND l.deleted_at IS NULL`)
    .bind(id, ctx.game).first();
  if (!row) throw new ApiError(404, 'tier_list_not_found');
  return row;
}

async function list(ctx) {
  const q = ctx.url.searchParams, where = ['l.game_id=?', 'l.deleted_at IS NULL'], values = [ctx.game];
  const kind = q.get('kind'), race = q.get('race'), by = q.get('by'), version = q.get('version');
  if (kind) {
    if (!KINDS.includes(kind)) throw new ApiError(400, 'bad_kind');
    where.push('l.kind=?'); values.push(kind);
  }
  if (race) {
    if (!CODE.test(race)) throw new ApiError(400, 'bad_race');
    where.push('l.race=?'); values.push(race);
  }
  if (version) {
    if (!VERSION.test(version)) throw new ApiError(400, 'bad_version');
    where.push('l.version=?'); values.push(version);
  }
  if (by) { where.push('u.battletag=?'); values.push(textField(by, 64, 'bad_battletag')); }
  const page = Math.max(1, Math.min(1000, Number.parseInt(q.get('page') || '1', 10) || 1));
  const { results } = await ctx.db.prepare(`${SELECT} WHERE ${where.join(' AND ')}
    ORDER BY l.updated_at DESC, l.id DESC LIMIT ? OFFSET ?`).bind(...values, PAGE + 1, (page - 1) * PAGE).all();
  return { lists: results.slice(0, PAGE).map(row => view(ctx, row)), page, more: results.length > PAGE };
}

// Players, newest activity first, with how many lists of each kind they have and one
// list to preview: of the kind asked for, else their races list, else the newest.
async function authors(ctx) {
  const q = ctx.url.searchParams, where = ['l.game_id=?', 'l.deleted_at IS NULL'], values = [ctx.game];
  const kind = q.get('kind') || '', version = q.get('version');
  if (kind && !KINDS.includes(kind)) throw new ApiError(400, 'bad_kind');
  if (version) {
    if (!VERSION.test(version)) throw new ApiError(400, 'bad_version');
    where.push('l.version=?'); values.push(version);
  }
  const page = Math.max(1, Math.min(1000, Number.parseInt(q.get('page') || '1', 10) || 1));
  const { results } = await ctx.db.prepare(`WITH f AS (SELECT l.* FROM web_tier_lists l WHERE ${where.join(' AND ')}),
    a AS (SELECT user_id, MAX(updated_at) AS last, SUM(kind='race') AS n_race, SUM(kind='bonus') AS n_bonus,
      SUM(kind='combo') AS n_combo, SUM(kind='tower') AS n_tower FROM f GROUP BY user_id
      ${kind ? 'HAVING SUM(kind=?)>0' : ''}),
    p AS (SELECT f.*, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY kind=? DESC, kind='race' DESC, updated_at DESC, id DESC) AS rn FROM f)
    SELECT a.*, p.id, p.kind, p.race, p.version, p.title, p.tiers, p.created_at, p.updated_at, u.battletag
    FROM a JOIN p ON p.user_id=a.user_id AND p.rn=1 JOIN web_users u ON u.id=a.user_id
    ORDER BY a.last DESC, a.user_id LIMIT ? OFFSET ?`)
    .bind(...values, ...(kind ? [kind] : []), kind, PAGE + 1, (page - 1) * PAGE).all();
  return { authors: results.slice(0, PAGE).map(row => ({ by: row.battletag, updated: row.last,
    counts: { race: row.n_race, bonus: row.n_bonus, combo: row.n_combo, tower: row.n_tower }, preview: view(ctx, row) })),
  page, more: results.length > PAGE };
}

// The author's other list of this kind and version, if any.
const duplicate = (ctx, kind, version, id = 0) => ctx.db.prepare(`SELECT id FROM web_tier_lists
  WHERE game_id=? AND user_id=? AND kind=? AND version=? AND deleted_at IS NULL AND id<>?`)
  .bind(ctx.game, ctx.user.id, kind, version, id).first();

async function save(ctx, body) {
  requirePosting(ctx);
  const { kind, race, version } = cleanSubject(body), title = cleanTitle(body.title);
  const tiers = JSON.stringify(cleanTiers(body.tiers, kind));
  await rateLimit(ctx, 'tierlists', 20);
  // The guard re-checks inside the write that the author still exists and is not muted.
  const guard = authority(ctx, 0);
  if (body.id != null) {
    const row = await record(ctx, integer(body.id, 1, Number.MAX_SAFE_INTEGER));
    if (row.user_id !== ctx.user.id) throw new ApiError(403, 'forbidden');
    const moved = (row.kind !== kind || row.version !== version) && await duplicate(ctx, kind, version, row.id);
    if (moved) return { exists: moved.id };
    const [result] = await ctx.db.batch([ctx.db.prepare(`UPDATE web_tier_lists SET kind=?,race=?,version=?,title=?,tiers=?,updated_at=?
      WHERE id=? AND user_id=? AND deleted_at IS NULL AND ${guard.sql}`)
      .bind(kind, race, version, title, tiers, ctx.now, row.id, ctx.user.id, ...guard.values)]);
    if (!result.meta.changes) throw new ApiError(409, 'conflict');
    return { ok: true, list: view(ctx, await record(ctx, row.id)) };
  }
  const other = await duplicate(ctx, kind, version);
  if (other) return { exists: other.id };
  const [result] = await ctx.db.batch([ctx.db.prepare(`INSERT INTO web_tier_lists(game_id,user_id,kind,race,version,title,tiers,created_at,updated_at)
    SELECT ?,?,?,?,?,?,?,?,? WHERE ${guard.sql} AND (SELECT COUNT(*) FROM web_tier_lists
      WHERE user_id=? AND deleted_at IS NULL) < ? RETURNING id`)
    .bind(ctx.game, ctx.user.id, kind, race, version, title, tiers, ctx.now, ctx.now, ...guard.values, ctx.user.id, MAX_LISTS)]);
  if (!result.results.length) throw new ApiError(403, 'too_many_lists');
  return { ok: true, list: view(ctx, await record(ctx, result.results[0].id)) };
}

async function remove(ctx, body) {
  requireUser(ctx);
  const row = await record(ctx, integer(body.id, 1, Number.MAX_SAFE_INTEGER));
  if (row.user_id === ctx.user.id) {
    const [result] = await ctx.db.batch([ctx.db.prepare(`UPDATE web_tier_lists SET deleted_at=?
      WHERE id=? AND user_id=? AND deleted_at IS NULL`).bind(ctx.now, row.id, ctx.user.id)]);
    if (!result.meta.changes) throw new ApiError(409, 'conflict');
    return { ok: true };
  }
  requireStaff(ctx);
  requirePosting(ctx);
  const guard = authority(ctx);
  await moderatedWrite(ctx, ctx.db.prepare(`UPDATE web_tier_lists SET deleted_at=?
    WHERE id=? AND deleted_at IS NULL AND ${guard.sql}`).bind(ctx.now, row.id, ...guard.values),
  'tierlist.delete', row.battletag, `${row.id}: ${row.title}`);
  return { ok: true };
}

export async function tierListRoute(context) {
  const path = context.url.pathname;
  if (!path.startsWith('/tierlists/')) return null;
  const ctx = { ...context, game: gameFrom(context.url) };
  await refreshIdentity(ctx);
  const name = path.slice('/tierlists/'.length);
  if (ctx.request.method === 'GET' || ctx.request.method === 'HEAD') {
    if (name === 'list') return json(await list(ctx));
    if (name === 'authors') return json(await authors(ctx));
    if (name === 'get') {
      const id = Number(ctx.url.searchParams.get('id'));
      return json({ list: view(ctx, await record(ctx, integer(id, 1, Number.MAX_SAFE_INTEGER))) });
    }
    throw new ApiError(404, 'not_found');
  }
  if (name === 'save') {
    const result = await save(ctx, await readJson(ctx.request));
    return result.exists ? json({ error: 'exists', id: result.exists }, 409) : json(result);
  }
  if (name === 'delete') return json(await remove(ctx, await readJson(ctx.request)));
  throw new ApiError(404, 'not_found');
}
