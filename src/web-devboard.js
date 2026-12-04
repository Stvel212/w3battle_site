import { ApiError, gameFrom, integer, json, rateLimit, readJson, requirePosting, textField } from './web-common.js';
import { ownerIds, refreshIdentity } from './web-auth-identity.js';
import { moderatedWrite } from './web-admin-mutations.js';
import { guard, requireAccess } from './web-balance.js';

// The developers' board (/balance/board), for the balance developers (admins, the owner):
// their plans and notes as cards, beside the balance proposals the board reads live, by
// where they are (being voted on, passed the voting, marked for a patch or the backlog,
// done in a patch). A card or a proposal given a patch goes into that patch's notes,
// which the page writes as the Markdown the Map page's changelogs take.
// Proposals are moved through /balancevotes (verdict, done), so Trello and the log follow.
export const KINDS = Object.freeze(['plan', 'note']);
export const SECTIONS = Object.freeze(['global', 'fixes', 'races', 'other', 'tech']);
export const COLORS = Object.freeze(['', 'red', 'orange', 'yellow', 'green', 'blue', 'purple']);
// A patch is a changelog's version, so it takes the Map page's rule for one.
const VERSION = /^[0-9A-Za-z][0-9A-Za-z. _()-]{0,39}$/, LIMIT = 1000;

function line(value, max, code, min = 0) {
  if (value == null || value === '') {
    if (min) throw new ApiError(400, code);
    return '';
  }
  const text = textField(value, max, code, min).replace(/\s+/g, ' ');
  if (/[\x00-\x1f\x7f]/.test(text)) throw new ApiError(400, code);
  return text;
}

export function cleanPatch(value) {
  const patch = line(value, 40, 'bad_patch');
  if (patch && !VERSION.test(patch)) throw new ApiError(400, 'bad_patch');
  return patch;
}

export function cleanCard(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new ApiError(400, 'bad_card');
  const kind = body.kind ?? 'plan', section = body.section || 'global', color = body.color ?? '';
  if (!KINDS.includes(kind)) throw new ApiError(400, 'bad_kind');
  if (!SECTIONS.includes(section)) throw new ApiError(400, 'bad_section');
  if (!COLORS.includes(color)) throw new ApiError(400, 'bad_color');
  let text = '';
  if (body.text != null && body.text !== '') {
    if (typeof body.text !== 'string' || body.text.length > 20000) throw new ApiError(400, 'bad_text');
    text = body.text.replace(/\r\n?/g, '\n').replace(/[ \t]+$/gm, '').replace(/^\n+|\s+$/g, '');
    if (/[\x00-\x08\x0b-\x1f\x7f]/.test(text)) throw new ApiError(400, 'bad_text');
  }
  // A card in the races section names its race: the notes put it under that race's heading.
  return { kind, title: line(body.title, 200, 'bad_title', 1), text, patch: cleanPatch(body.patch), section,
    race: section === 'races' ? line(body.race, 40, 'bad_race', 1) : '', sub: section === 'races' ? line(body.sub, 60, 'bad_sub') : '', color };
}

const CARD = `SELECT c.*,u.battletag,e.battletag AS editor,o.battletag AS owner FROM web_dev_cards c JOIN web_users u ON u.id=c.user_id
  LEFT JOIN web_users e ON e.id=c.updated_by LEFT JOIN web_users o ON o.id=c.owner_id`;

const cardView = row => ({ id: row.id, kind: row.kind, title: row.title, text: row.text, patch: row.patch, section: row.section,
  race: row.race, sub: row.sub, color: row.color, by: row.battletag, editedBy: row.editor ?? null, done: row.done_at ?? null, owner: row.owner ?? null,
  at: row.created_at, updated: row.updated_at });

async function cardRecord(ctx, id) {
  const row = await ctx.db.prepare(`${CARD} WHERE c.id=? AND c.game_id=? AND c.deleted_at IS NULL`).bind(id, ctx.game).first();
  if (!row) throw new ApiError(404, 'card_not_found');
  return row;
}

// The proposals the board shows: being voted on, passed the voting and not marked yet,
// marked for the next patch or the backlog, and those done in the patch the page shows.
// Rejected, won't-fix and other patches' done proposals stay on the Balance page.
async function proposals(ctx, patch) {
  const { results } = await ctx.db.prepare(`SELECT * FROM (SELECT p.id,p.kind,p.mode,p.race,p.code,p.before,p.text,p.reason,p.grp,
      p.created_at,p.closes_at,p.verdict,p.verdict_note,p.done_at,p.done_patch,p.trello_card,p.perks,p.shrine,u.battletag,o.battletag AS owner,
      (SELECT COUNT(*) FROM web_balance_votes x WHERE x.proposal_id=p.id AND x.vote=1) AS yes,
      (SELECT COUNT(*) FROM web_balance_votes x WHERE x.proposal_id=p.id AND x.vote=-1) AS no
    FROM web_balance_proposals p JOIN web_users u ON u.id=p.user_id LEFT JOIN web_users o ON o.id=p.owner_id WHERE p.game_id=? AND p.deleted_at IS NULL) p
    WHERE (p.done_at IS NULL AND (p.closes_at>? OR p.verdict IN ('next','backlog') OR (p.verdict IS NULL AND p.yes>p.no)))
      OR (p.done_at IS NOT NULL AND ?<>'' AND p.done_patch=?)
    ORDER BY p.created_at, p.id`).bind(ctx.game, ctx.now, patch, patch).all();
  return results.map(r => {
    const open = ctx.now < r.closes_at;
    return { id: r.id, kind: r.kind, mode: r.mode, race: r.race, code: r.code, before: r.before, text: r.text, reason: r.reason,
      group: r.grp || '', by: r.battletag, at: r.created_at, closes: r.closes_at, open, votes: { for: r.yes, against: r.no },
      result: open ? null : r.yes > r.no ? 'accepted' : 'rejected', verdict: r.verdict || null, note: r.verdict_note || '',
      patch: r.done_patch || '', done: r.done_at ?? null, owner: r.owner ?? null, trello: r.trello_card ? 'https://trello.com/c/' + r.trello_card : null, perks: r.perks != null, shrine: r.shrine != null };
  });
}

// Every patch named on the board or the proposals, newest first by when it was last used.
async function patches(ctx) {
  const { results } = await ctx.db.prepare(`SELECT patch, MAX(at) AS at FROM (
      SELECT patch, updated_at AS at FROM web_dev_cards WHERE game_id=? AND deleted_at IS NULL AND patch<>''
      UNION ALL SELECT done_patch, COALESCE(done_at, verdict_at, created_at) FROM web_balance_proposals
        WHERE game_id=? AND deleted_at IS NULL AND done_patch<>''
      UNION ALL SELECT version, released_at FROM web_map_changelogs WHERE game_id=? AND deleted_at IS NULL)
    GROUP BY patch ORDER BY at DESC LIMIT 60`).bind(ctx.game, ctx.game, ctx.game).all();
  return results.map(r => r.patch);
}

// The balance developers (admins, the owner, those granted it), to put on a card: by name.
async function developers(ctx) {
  const owners = ownerIds(ctx.env);
  const { results } = await ctx.db.prepare(`SELECT id,battletag FROM web_users WHERE role='admin' OR balance_role='developer'${owners.length ? ` OR id IN (${owners.map(() => '?').join(',')})` : ''}
    ORDER BY battletag COLLATE NOCASE LIMIT 50`).bind(...owners).all();
  return results;
}

async function list(ctx) {
  // Only looked up: a proposal's patch was written by the Balance page's own looser rule.
  const patch = String(ctx.url.searchParams.get('patch') || '').trim().slice(0, 40);
  const [{ results }, props, names] = await Promise.all([
    ctx.db.prepare(`${CARD} WHERE c.game_id=? AND c.deleted_at IS NULL ORDER BY c.created_at, c.id LIMIT ?`).bind(ctx.game, LIMIT).all(),
    proposals(ctx, patch), patches(ctx)]);
  const devs = await developers(ctx);
  const changelogs = (await ctx.db.prepare(`SELECT version,published FROM web_map_changelogs WHERE game_id=? AND deleted_at IS NULL`).bind(ctx.game).all()).results;
  const archived = (await ctx.db.prepare(`SELECT patch FROM web_dev_archived_patches WHERE game_id=?`).bind(ctx.game).all()).results.map(r => r.patch);
  return { cards: results.map(cardView), proposals: props, patches: names, patch, now: ctx.now, archived,
    changelogs: Object.fromEntries(changelogs.map(c => [c.version, c.published ? 'published' : 'draft'])),
    canChangelog: ['admin', 'owner'].includes(ctx.user.role), developers: devs.map(d => d.battletag) };
}

// A developer makes a card or changes any developer's; `updated` (the stamp the page
// read) refuses an edit over someone else's newer one.
async function save(ctx, body) {
  requirePosting(ctx);
  const c = cleanCard(body), g = guard(ctx, 'developer');
  await rateLimit(ctx, 'devboard', 60);
  if (body.id == null) {
    const [result] = await ctx.db.batch([ctx.db.prepare(`INSERT INTO web_dev_cards(game_id,kind,title,text,patch,section,race,sub,color,user_id,created_at,updated_at)
      SELECT ?,?,?,?,?,?,?,?,?,?,?,? WHERE ${g.sql} RETURNING id`)
      .bind(ctx.game, c.kind, c.title, c.text, c.patch, c.section, c.race, c.sub, c.color, ctx.user.id, ctx.now, ctx.now, ...g.values)]);
    if (!result.results.length) throw new ApiError(403, 'forbidden');
    return { ok: true, card: cardView(await cardRecord(ctx, result.results[0].id)) };
  }
  const row = await cardRecord(ctx, integer(body.id, 1, Number.MAX_SAFE_INTEGER));
  const opened = body.updated == null ? row.updated_at : integer(body.updated, 0, Number.MAX_SAFE_INTEGER, 'bad_card');
  if (opened !== row.updated_at) throw new ApiError(409, 'card_changed');
  const [result] = await ctx.db.batch([ctx.db.prepare(`UPDATE web_dev_cards SET kind=?,title=?,text=?,patch=?,section=?,race=?,sub=?,color=?,
      updated_by=?,updated_at=MAX(?,updated_at+1) WHERE id=? AND updated_at=? AND deleted_at IS NULL AND ${g.sql}`)
    .bind(c.kind, c.title, c.text, c.patch, c.section, c.race, c.sub, c.color, ctx.user.id, ctx.now, row.id, opened, ...g.values)]);
  if (!result.meta.changes) throw new ApiError(409, 'card_changed');
  return { ok: true, card: cardView(await cardRecord(ctx, row.id)) };
}

// A card done (in the game, or the note dealt with), or taken back: {id, done}; a patch with it moves it there too.
async function markDone(ctx, body) {
  requirePosting(ctx);
  if (typeof body.done !== 'boolean') throw new ApiError(400, 'bad_done');
  const row = await cardRecord(ctx, integer(body.id, 1, Number.MAX_SAFE_INTEGER)), g = guard(ctx, 'developer');
  const patch = body.patch === undefined ? row.patch : cleanPatch(body.patch);
  await rateLimit(ctx, 'devboard', 60);
  const [result] = await ctx.db.batch([ctx.db.prepare(`UPDATE web_dev_cards SET done_at=?,patch=?,updated_by=?,updated_at=MAX(?,updated_at+1)
      WHERE id=? AND deleted_at IS NULL AND ${g.sql}`)
    .bind(body.done ? row.done_at ?? ctx.now : null, patch, ctx.user.id, ctx.now, row.id, ...g.values)]);
  if (!result.meta.changes) throw new ApiError(403, 'forbidden');
  return { ok: true, card: cardView(await cardRecord(ctx, row.id)) };
}

// "I'll take it": a developer puts themself on a card or a proposal, {card|proposal: id, take: true},
// or another developer, {…, take: true, to: battletag}, or takes anyone off it, {…, take: false}. Only the owner column changes; the card's edit stamp stays.
async function take(ctx, body) {
  requirePosting(ctx);
  if (typeof body.take !== 'boolean' || (body.card == null) === (body.proposal == null)) throw new ApiError(400, 'bad_take');
  const g = guard(ctx, 'developer');
  let owner = body.take ? ctx.user.id : null, ownerTag = ctx.user.battletag;
  if (body.take && body.to != null && body.to !== ctx.user.battletag) {
    const dev = typeof body.to === 'string' && (await developers(ctx)).find(d => d.battletag.toLowerCase() === body.to.trim().toLowerCase());
    if (!dev) throw new ApiError(400, 'not_developer');
    owner = dev.id, ownerTag = dev.battletag;
  }
  await rateLimit(ctx, 'devboard', 60);
  if (body.card != null) {
    const row = await cardRecord(ctx, integer(body.card, 1, Number.MAX_SAFE_INTEGER));
    const [result] = await ctx.db.batch([ctx.db.prepare(`UPDATE web_dev_cards SET owner_id=? WHERE id=? AND deleted_at IS NULL AND ${g.sql}`)
      .bind(owner, row.id, ...g.values)]);
    if (!result.meta.changes) throw new ApiError(403, 'forbidden');
    return { ok: true, card: cardView(await cardRecord(ctx, row.id)) };
  }
  const id = integer(body.proposal, 1, Number.MAX_SAFE_INTEGER);
  const found = await ctx.db.prepare(`SELECT id FROM web_balance_proposals WHERE id=? AND game_id=? AND deleted_at IS NULL`).bind(id, ctx.game).first();
  if (!found) throw new ApiError(404, 'proposal_not_found');
  const [result] = await ctx.db.batch([ctx.db.prepare(`UPDATE web_balance_proposals SET owner_id=? WHERE id=? AND deleted_at IS NULL AND ${g.sql}`)
    .bind(owner, id, ...g.values)]);
  if (!result.meta.changes) throw new ApiError(403, 'forbidden');
  return { ok: true, proposal: id, owner: body.take ? ownerTag : null };
}

async function remove(ctx, body) {
  requirePosting(ctx);
  const row = await cardRecord(ctx, integer(body.id, 1, Number.MAX_SAFE_INTEGER)), g = guard(ctx, 'developer');
  await moderatedWrite(ctx, ctx.db.prepare(`UPDATE web_dev_cards SET deleted_at=? WHERE id=? AND deleted_at IS NULL AND ${g.sql}`)
    .bind(ctx.now, row.id, ...g.values), 'devboard.delete', row.battletag, `${row.id}: ${row.title.slice(0, 120)}`);
  return { ok: true };
}

// A released patch to the archive, {patch, archive: true}, or back, {patch, archive: false}:
// what was done in it leaves the board (the page hides it); the cards and proposals stay.
async function archive(ctx, body) {
  requirePosting(ctx);
  const patch = String(body.patch ?? '').trim().slice(0, 40), g = guard(ctx, 'developer');
  if (!patch || typeof body.archive !== 'boolean') throw new ApiError(400, 'bad_patch');
  await rateLimit(ctx, 'devboard', 60);
  const [result] = await ctx.db.batch([body.archive
    ? ctx.db.prepare(`INSERT OR IGNORE INTO web_dev_archived_patches(game_id,patch,user_id,archived_at) SELECT ?,?,?,? WHERE ${g.sql}`)
      .bind(ctx.game, patch, ctx.user.id, ctx.now, ...g.values)
    : ctx.db.prepare(`DELETE FROM web_dev_archived_patches WHERE game_id=? AND patch=? AND ${g.sql}`).bind(ctx.game, patch, ...g.values)]);
  // Nothing changed: already so, or a muted developer (the guard), told apart by the row.
  if (!result.meta.changes) {
    const there = await ctx.db.prepare(`SELECT 1 FROM web_dev_archived_patches WHERE game_id=? AND patch=?`).bind(ctx.game, patch).first();
    if (!!there !== body.archive) throw new ApiError(403, 'forbidden');
  }
  return { ok: true, patch, archived: body.archive };
}

export async function devBoardRoute(context) {
  const path = context.url.pathname;
  if (!path.startsWith('/devboard/')) return null;
  const ctx = { ...context, game: gameFrom(context.url) };
  await refreshIdentity(ctx);
  requireAccess(ctx, 'developer');
  const name = path.slice('/devboard/'.length);
  if (ctx.request.method === 'GET' || ctx.request.method === 'HEAD') {
    if (name === 'list') return json(await list(ctx));
    throw new ApiError(404, 'not_found');
  }
  const body = await readJson(ctx.request, 65536);
  if (name === 'save') return json(await save(ctx, body));
  if (name === 'done') return json(await markDone(ctx, body));
  if (name === 'delete') return json(await remove(ctx, body));
  if (name === 'take') return json(await take(ctx, body));
  if (name === 'archive') return json(await archive(ctx, body));
  throw new ApiError(404, 'not_found');
}
