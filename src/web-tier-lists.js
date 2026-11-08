import { ApiError, gameFrom, integer, json, rateLimit, readJson, requirePosting, requireStaff, requireUser,
  textField } from './web-common.js';
import { authority, moderatedWrite } from './web-admin-mutations.js';
import { refreshIdentity } from './web-auth-identity.js';

// Players' tier lists for a map version: the races, or bonuses, tower upgrades or
// pairs of bonuses ("doubles") of one race or several. Those items name their race:
// "race:code" and "race:code+code" (lists saved before races could mix omit it).
// Everyone reads them; the author edits and deletes, staff may delete any.
// A player keeps one races list per version, and of the other kinds one list per race
// and one of several races (older duplicates stay), and
// the site shows each player's lists together, one card per author, named by the author
// (staff may take a name away).
// Rows are the author's own: a name, a color and the items in order, top row best.
// Admins pin the best lists; the averages blend every author's lists of a kind and
// version, optionally only players of one platform (Battle.net or W3Champions)
// whose rating there is in a range.
const KINDS = ['race', 'bonus', 'tower', 'combo'], COLOR = /^#[0-9a-f]{6}$/;
// A rawcode is four printable characters ("RM1}" exists); "+" joins a double, ":" follows the race.
const CODE = /^[!-*,-9;-~]{4}$/, VERSION = /^[0-9A-Za-z. _-]{0,24}$/;
const PAGE = 24, MAX_ITEMS = 300, MAX_ROWS = 10, MAX_LISTS = 50;
const isStaff = user => ['moderator', 'admin', 'owner'].includes(user?.role);
const isAdmin = user => ['admin', 'owner'].includes(user?.role);
const PLATFORMS = ['', 'bnet', 'w3c'], MAX_PINNED = 24, MAX_AVERAGED = 5000;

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
  if (!seen.size) throw new ApiError(400, 'bad_tiers');
  if (seen.size > MAX_ITEMS) throw new ApiError(400, 'too_many_items');
  return rows;
}

// The author's words on a list: a description in markdown, and a short note on any
// ranked item (shown on hover and under the board). Notes on items no longer ranked drop.
const NOTE_LENGTH = 4000, ITEM_NOTE_LENGTH = 300;
function cleanText(value, max) {
  if (value == null || value === '') return '';
  const text = textField(value, max, 'bad_note', 0);
  if (/[\x00-\x08\x0b-\x1f\x7f]/.test(text)) throw new ApiError(400, 'bad_note');
  return text;
}
export function cleanNotes(body, rows, kind) {
  const given = body.notes ?? {}, ranked = new Set(rows.flatMap(r => r.items)), items = {};
  if (!given || typeof given !== 'object' || Array.isArray(given)) throw new ApiError(400, 'bad_note');
  for (const [key, value] of Object.entries(given)) {
    const c = cleanItem(key, kind), text = cleanText(value, ITEM_NOTE_LENGTH);
    if (text && ranked.has(c)) items[c] = text;
  }
  return { note: cleanText(body.note, NOTE_LENGTH), items };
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

const likeFields = `(SELECT COUNT(*) FROM web_tier_likes v WHERE v.list_id=l.id) AS likes,
  EXISTS(SELECT 1 FROM web_tier_likes v WHERE v.list_id=l.id AND v.user_id=?) AS liked`;
const SELECT = `SELECT ${likeFields}, l.id,l.user_id,l.kind,l.race,l.version,l.title,l.tiers,l.notes,l.created_at,l.updated_at,l.pinned_at,u.battletag
  FROM web_tier_lists l JOIN web_users u ON u.id=l.user_id`;

const noteFields = (raw) => {
  const n = JSON.parse(raw || '{}');
  return { note: n.note || '', notes: n.items || {} };
};
function view(ctx, row) {
  const mine = row.user_id === ctx.user?.id;
  return { id: row.id, likes: row.likes, liked: Boolean(row.liked), kind: row.kind, race: row.race, version: row.version, title: row.title, tiers: JSON.parse(row.tiers),
    ...noteFields(row.notes),
    by: row.battletag, at: row.created_at, updated: row.updated_at, mine, canDelete: mine || isStaff(ctx.user),
    pinned: row.pinned_at != null, canPin: isAdmin(ctx.user) };
}

async function record(ctx, id) {
  const row = await ctx.db.prepare(`${SELECT} WHERE l.id=? AND l.game_id=? AND l.deleted_at IS NULL`)
    .bind(ctx.user?.id ?? null, id, ctx.game).first();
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
    ORDER BY likes DESC, l.updated_at DESC, l.id DESC LIMIT ? OFFSET ?`).bind(ctx.user?.id ?? null, ...values, PAGE + 1, (page - 1) * PAGE).all();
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
  const { results } = await ctx.db.prepare(`WITH f AS (SELECT l.*, ${likeFields} FROM web_tier_lists l WHERE ${where.join(' AND ')}),
    a AS (SELECT user_id, MAX(updated_at) AS last, SUM(kind='race') AS n_race, SUM(kind='bonus') AS n_bonus,
      SUM(kind='combo') AS n_combo, SUM(kind='tower') AS n_tower FROM f GROUP BY user_id
      ${kind ? 'HAVING SUM(kind=?)>0' : ''}),
    p AS (SELECT f.*, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY kind=? DESC, likes DESC, kind='race' DESC, updated_at DESC, id DESC) AS rn FROM f)
    SELECT a.*, p.likes,p.liked,p.id, p.kind, p.race, p.version, p.title, p.tiers, p.created_at, p.updated_at, p.pinned_at, u.battletag, c.title AS card
    FROM a JOIN p ON p.user_id=a.user_id AND p.rn=1 JOIN web_users u ON u.id=a.user_id
    LEFT JOIN web_tier_cards c ON c.game_id=? AND c.user_id=a.user_id
    ORDER BY p.likes DESC, a.last DESC, a.user_id LIMIT ? OFFSET ?`)
    .bind(ctx.user?.id ?? null, ...values, ...(kind ? [kind] : []), kind, ctx.game, PAGE + 1, (page - 1) * PAGE).all();
  return { authors: results.slice(0, PAGE).map(row => ({ by: row.battletag, name: row.card, updated: row.last,
    counts: { race: row.n_race, bonus: row.n_bonus, combo: row.n_combo, tower: row.n_tower }, preview: view(ctx, row) })),
  page, more: results.length > PAGE };
}

function filters(ctx) {
  const q = ctx.url.searchParams, where = ['l.game_id=?', 'l.deleted_at IS NULL'], values = [ctx.game];
  const kind = q.get('kind'), version = q.get('version');
  if (kind) {
    if (!KINDS.includes(kind)) throw new ApiError(400, 'bad_kind');
    where.push('l.kind=?'); values.push(kind);
  }
  if (version != null) {
    if (!VERSION.test(version)) throw new ApiError(400, 'bad_version');
    where.push('l.version=?'); values.push(version);
  }
  return { where: where.join(' AND '), values };
}

// The pinned lists, latest pin first.
async function pinned(ctx) {
  const { where, values } = filters(ctx);
  const { results } = await ctx.db.prepare(`${SELECT} WHERE ${where} AND l.pinned_at IS NOT NULL
    ORDER BY likes DESC, l.pinned_at DESC, l.id DESC LIMIT ?`).bind(ctx.user?.id ?? null, ...values, MAX_PINNED).all();
  return { lists: results.map(row => view(ctx, row)) };
}

async function pin(ctx, body) {
  requireStaff(ctx, 'admin');
  requirePosting(ctx);
  const row = await record(ctx, integer(body.id, 1, Number.MAX_SAFE_INTEGER)), on = body.pin !== false;
  const guard = authority(ctx, 2);
  await moderatedWrite(ctx, ctx.db.prepare(`UPDATE web_tier_lists SET pinned_at=?
    WHERE id=? AND deleted_at IS NULL AND (pinned_at IS NULL)=? AND ${guard.sql}`)
    .bind(on ? ctx.now : null, row.id, on ? 1 : 0, ...guard.values),
  on ? 'tierlist.pin' : 'tierlist.unpin', row.battletag, `${row.id}: ${row.title}`, { allowEmpty: true });
  return { ok: true, list: view(ctx, await record(ctx, row.id)) };
}

function rating(value) {
  if (value == null || value === '') return null;
  const n = Number(value);
  if (!Number.isInteger(n) || n < 0 || n > 10000) throw new ApiError(400, 'bad_rating');
  return n;
}

// Each list scores an item by its row, 1 for the top row down to 0 for the last.
// An author counts once per item (their duplicates average first), then the
// authors average. A player's rating is the site's MMR on the platform asked
// for; with no platform, the higher of the two. Without games there, none.
async function average(ctx) {
  const q = ctx.url.searchParams, { where, values } = filters(ctx), platform = q.get('platform') || '';
  if (!PLATFORMS.includes(platform)) throw new ApiError(400, 'bad_platform');
  const min = rating(q.get('min')), max = rating(q.get('max'));
  const { results } = await ctx.db.prepare(`SELECT l.user_id,l.kind,l.race,l.tiers,
      CASE WHEN p.mmr_games>0 THEN p.mmr END AS bnet, CASE WHEN p.w3c_mmr_games>0 THEN p.w3c_mmr END AS w3c
    FROM web_tier_lists l JOIN web_users u ON u.id=l.user_id LEFT JOIN players p ON p.battletag=u.battletag
    WHERE ${where} ORDER BY l.id LIMIT ?`).bind(...values, MAX_AVERAGED).all();
  const authors = new Map();
  let lists = 0;
  for (const row of results) {
    const known = [row.bnet, row.w3c].filter(r => r != null);
    const mmr = platform ? row[platform] : known.length ? Math.max(...known) : null;
    if ((platform || min != null || max != null) && mmr == null) continue;
    if ((min != null && mmr < min) || (max != null && mmr > max)) continue;
    const tiers = JSON.parse(row.tiers), own = authors.get(row.user_id) || new Map();
    tiers.forEach((tier, i) => tier.items.forEach(c => {
      const item = row.kind !== 'race' && row.race && !c.includes(':') ? row.race + ':' + c : c;
      const [sum, n] = own.get(item) || [0, 0];
      own.set(item, [sum + (tiers.length > 1 ? 1 - i / (tiers.length - 1) : 1), n + 1]);
    }));
    authors.set(row.user_id, own), lists++;
  }
  // n is the authors who rank the item, lists the lists that do (an author's duplicates apart).
  const items = new Map();
  for (const own of authors.values()) for (const [c, [sum, n]] of own) {
    const [total, votes, counted] = items.get(c) || [0, 0, 0];
    items.set(c, [total + sum / n, votes + 1, counted + n]);
  }
  return { lists, authors: authors.size, items: [...items].map(([c, [total, n, counted]]) => ({ c, score: Math.round(total / n * 1000) / 1000, n, lists: counted }))
    .sort((a, b) => b.score - a.score || b.n - a.n || (a.c < b.c ? -1 : 1)) };
}

// A player's card name, by BattleTag (null without one).
async function card(ctx) {
  const by = textField(ctx.url.searchParams.get('by'), 64, 'bad_battletag');
  const row = await ctx.db.prepare(`SELECT c.title FROM web_tier_cards c JOIN web_users u ON u.id=c.user_id
    WHERE c.game_id=? AND u.battletag=?`).bind(ctx.game, by).first();
  return { name: row?.title ?? null };
}

// The author names their card ('' takes the name away); staff only take another's away.
async function nameCard(ctx, body) {
  requirePosting(ctx);
  const title = body.title === '' ? '' : cleanTitle(body.title);
  if (body.by != null && String(body.by).toLowerCase() !== ctx.user.battletag.toLowerCase()) {
    requireStaff(ctx);
    if (title) throw new ApiError(403, 'forbidden');
    const user = await ctx.db.prepare(`SELECT u.id,u.battletag,c.title FROM web_users u
      LEFT JOIN web_tier_cards c ON c.game_id=? AND c.user_id=u.id WHERE u.battletag=?`).bind(ctx.game, textField(body.by, 64, 'bad_battletag')).first();
    if (!user) throw new ApiError(404, 'user_not_found');
    const guard = authority(ctx);
    await moderatedWrite(ctx, ctx.db.prepare(`DELETE FROM web_tier_cards WHERE game_id=? AND user_id=? AND ${guard.sql}`)
      .bind(ctx.game, user.id, ...guard.values), 'tiercard.clear', user.battletag, user.title ?? '', { allowEmpty: true });
    return { ok: true, name: null };
  }
  await rateLimit(ctx, 'tierlists', 20);
  const guard = authority(ctx, 0);
  const [written] = await ctx.db.batch([title
    ? ctx.db.prepare(`INSERT INTO web_tier_cards(game_id,user_id,title,updated_at) SELECT ?,?,?,? WHERE ${guard.sql}
      ON CONFLICT(game_id,user_id) DO UPDATE SET title=excluded.title, updated_at=excluded.updated_at`).bind(ctx.game, ctx.user.id, title, ctx.now, ...guard.values)
    : ctx.db.prepare('DELETE FROM web_tier_cards WHERE game_id=? AND user_id=?').bind(ctx.game, ctx.user.id)]);
  // A name the guard kept out (the author was muted meanwhile) is no success.
  if (title && !written.meta.changes) throw new ApiError(403, 'muted');
  const row = await ctx.db.prepare('SELECT title FROM web_tier_cards WHERE game_id=? AND user_id=?').bind(ctx.game, ctx.user.id).first();
  return { ok: true, name: row?.title ?? null };
}

// The author's other list of this kind, version and race ('' for races or several), if any.
const duplicate = (ctx, kind, version, race, id = 0) => ctx.db.prepare(`SELECT id FROM web_tier_lists
  WHERE game_id=? AND user_id=? AND kind=? AND version=? AND race=? AND deleted_at IS NULL AND id<>?`)
  .bind(ctx.game, ctx.user.id, kind, version, race, id).first();

async function save(ctx, body) {
  requirePosting(ctx);
  const { kind, race, version } = cleanSubject(body), title = cleanTitle(body.title);
  const rows = cleanTiers(body.tiers, kind), tiers = JSON.stringify(rows), notes = JSON.stringify(cleanNotes(body, rows, kind));
  await rateLimit(ctx, 'tierlists', 20);
  // The guard re-checks inside the write that the author still exists and is not muted.
  const guard = authority(ctx, 0);
  if (body.id != null) {
    const row = await record(ctx, integer(body.id, 1, Number.MAX_SAFE_INTEGER));
    if (row.user_id !== ctx.user.id) throw new ApiError(403, 'forbidden');
    const moved = (row.kind !== kind || row.version !== version || row.race !== race) && await duplicate(ctx, kind, version, race, row.id);
    if (moved) return { exists: moved.id };
    const [result] = await ctx.db.batch([ctx.db.prepare(`UPDATE web_tier_lists SET kind=?,race=?,version=?,title=?,tiers=?,notes=?,updated_at=?
      WHERE id=? AND user_id=? AND deleted_at IS NULL AND ${guard.sql}`)
      .bind(kind, race, version, title, tiers, notes, ctx.now, row.id, ctx.user.id, ...guard.values)]);
    if (!result.meta.changes) throw new ApiError(409, 'conflict');
    return { ok: true, list: view(ctx, await record(ctx, row.id)) };
  }
  const other = await duplicate(ctx, kind, version, race);
  if (other) return { exists: other.id };
  const [result] = await ctx.db.batch([ctx.db.prepare(`INSERT INTO web_tier_lists(game_id,user_id,kind,race,version,title,tiers,notes,created_at,updated_at)
    SELECT ?,?,?,?,?,?,?,?,?,? WHERE ${guard.sql} AND (SELECT COUNT(*) FROM web_tier_lists
      WHERE user_id=? AND deleted_at IS NULL) < ? RETURNING id`)
    .bind(ctx.game, ctx.user.id, kind, race, version, title, tiers, notes, ctx.now, ctx.now, ...guard.values, ctx.user.id, MAX_LISTS)]);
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
    if (name === 'pinned') return json(await pinned(ctx));
    if (name === 'card') return json(await card(ctx));
    if (name === 'average') return json(await average(ctx));
    if (name === 'likers') {
      const row = await record(ctx, integer(Number(ctx.url.searchParams.get('id')), 1, Number.MAX_SAFE_INTEGER));
      const { results } = await ctx.db.prepare(`SELECT u.battletag FROM web_tier_likes v
        JOIN web_users u ON u.id=v.user_id WHERE v.list_id=? ORDER BY u.battletag`).bind(row.id).all();
      return json({ players: results.map(user => user.battletag) });
    }
    if (name === 'get') {
      const id = Number(ctx.url.searchParams.get('id'));
      return json({ list: view(ctx, await record(ctx, integer(id, 1, Number.MAX_SAFE_INTEGER))) });
    }
    throw new ApiError(404, 'not_found');
  }
  if (name === 'like') {
    const user = requireUser(ctx);
    requirePosting(ctx);
    const body = await readJson(ctx.request);
    if (typeof body.on !== 'boolean') throw new ApiError(400,'bad_like');
    const id = integer(body.id,1,Number.MAX_SAFE_INTEGER);
    await record(ctx,id);
    await rateLimit(ctx,'tier-likes',60);
    const statement = body.on ? 'INSERT INTO web_tier_likes(list_id,user_id) VALUES(?,?) ON CONFLICT(user_id) DO UPDATE SET list_id=excluded.list_id'
    : 'DELETE FROM web_tier_likes WHERE list_id=? AND user_id=?';
    await ctx.db.batch([ctx.db.prepare(statement).bind(id,user.id)]);
    return json({list:view(ctx,await record(ctx,id))});
  }
  if (name === 'save') {
    const result = await save(ctx, await readJson(ctx.request));
    return result.exists ? json({ error: 'exists', id: result.exists }, 409) : json(result);
  }
  if (name === 'delete') return json(await remove(ctx, await readJson(ctx.request)));
  if (name === 'pin') return json(await pin(ctx, await readJson(ctx.request)));
  if (name === 'card') return json(await nameCard(ctx, await readJson(ctx.request)));
  throw new ApiError(404, 'not_found');
}
