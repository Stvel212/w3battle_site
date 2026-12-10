import { ApiError, gameFrom, integer, json, rateLimit, readJson, requirePosting, requireUser, textField } from './web-common.js';
import { balanceAccess, ownerIds, refreshIdentity, webIdentity } from './web-auth-identity.js';
import { moderatedWrite } from './web-admin-mutations.js';
import { syncProposal, trelloConnect, trelloStatus, trelloSyncAll } from './web-trello.js';
import { balanceVersion, setBalanceVersion } from './web-balance-version.js';
import { cleanPerkSet, perksText, perksView } from './web-balance-perks.js';
import { cleanShrineCard, proposedShrine, shrineText, shrineView } from './web-balance-shrines.js';

// Balance proposals, for helpers only: a helper proposes a change to a race, one of
// its bonuses, tower upgrades, heroes or fortress skills, or a shrine or ultimate, as
// how it is now against how it should be, and why; the other helpers vote for it, or
// against it with a reason, for a week.
// Then the votes close it: more for is accepted, otherwise rejected. The developer
// (ANIMON, admins, the owner) marks what becomes of it and grants helper access.
export const VOTING_MS = 7 * 86400000;
// A proposal without a time limit is open for ever: it closes at the last moment a date can hold.
export const UNLIMITED = 8640000000000000;
export const EXT_VERDICTS = Object.freeze(['cancel_other', 'cancel_expired']);
export const VERDICTS = Object.freeze(['wontfix', 'next', 'backlog', ...EXT_VERDICTS]);
// A proposal is about a race or one of its items, or about an item all races share.
const RACE_KINDS = ['race', 'bonus', 'upgrade', 'hero', 'skill'], SHARED_KINDS = ['shrine', 'ultimate'];
// Rebalance changes what is there, rework builds it anew, concept is something new.
export const MODES = Object.freeze(['rebalance', 'rework', 'concept']);
const CODE = /^[!-*,-9;-~]{4}$/, LIMIT = 200, COMMENTS_PAGE = 100;

export function requireAccess(ctx, level = 'helper') {
  const access = balanceAccess(requireUser(ctx));
  if (!access || (level === 'developer' && access !== 'developer')) throw new ApiError(403, 'forbidden');
  return access;
}

// Re-checked inside each write, after any concurrent revocation or mute.
export function guard(ctx, level = 'helper') {
  return { sql: `EXISTS(SELECT 1 FROM web_users actor WHERE actor.id=? AND actor.mute_until<=? AND
    (?=1 OR actor.role='admin' OR actor.balance_role='developer'${level === 'developer' ? '' : " OR actor.balance_role='helper'"}))`,
  values: [ctx.user.id, ctx.now, ownerIds(ctx.env).includes(ctx.user.id) ? 1 : 0] };
}

function cleanText(value, max, code, min) {
  if (!min && (value == null || value === '')) return '';
  const text = textField(value, max, code, min);
  if (/[\x00-\x09\x0b-\x1f\x7f]/.test(text)) throw new ApiError(400, code);
  return text;
}

// The author's group of proposals: a short name, spaces collapsed; empty for none.
function cleanGroup(value) {
  if (value == null || value === '') return '';
  const text = textField(value, 60, 'bad_group', 0).replace(/\s+/g, ' ');
  if (/[\x00-\x1f\x7f]/.test(text)) throw new ApiError(400, 'bad_group');
  return text;
}

function cleanCode(value) {
  if (typeof value !== 'string' || !CODE.test(value)) throw new ApiError(400, 'bad_subject');
  return value;
}

const SELECT = `SELECT p.*,u.battletag,u.role AS urole,u.balance_role AS brole,v.battletag AS verdict_tag,d.battletag AS done_tag FROM web_balance_proposals p
  JOIN web_users u ON u.id=p.user_id LEFT JOIN web_users v ON v.id=p.verdict_by LEFT JOIN web_users d ON d.id=p.done_by`;

function view(ctx, row, ballots, notes = []) {
  const open = ctx.now < row.closes_at, mine = row.user_id === ctx.user.id, access = balanceAccess(ctx.user);
  const votes = { for: ballots.filter(b => b.vote === 1).length, against: ballots.filter(b => b.vote === -1).length };
  const own = ballots.find(b => b.user_id === ctx.user.id);
  return { id: row.id, kind: row.kind, mode: row.mode, race: row.race, code: row.code, group: row.grp || '', before: row.before, text: row.text, reason: row.reason, by: row.battletag, byAccess: balanceAccess({ role: row.urole, balance_role: row.brole }),
    at: row.created_at, closes: row.closes_at, open, votes,
    result: open ? null : votes.for > votes.against ? 'accepted' : 'rejected',
    verdict: row.verdict ? { mark: row.verdict_ext || row.verdict, note: row.verdict_note, by: row.verdict_tag ?? null, at: row.verdict_at } : null,
    status: row.card_status || null, patch: row.done_patch || '',
    done: row.done_at ? { by: row.done_tag ?? null, at: row.done_at, patch: row.done_patch || '' } : null,
    trello: row.trello_card ? 'https://trello.com/c/' + row.trello_card : null, perks: perksView(row.perks, row.code), shrine: shrineView(row.shrine),
    ballots: ballots.map(b => ({ by: b.battletag, access: balanceAccess({ role: b.urole, balance_role: b.brole }), vote: b.vote === 1 ? 'for' : 'against', comment: b.comment, at: b.updated_at })),
    myVote: own ? (own.vote === 1 ? 'for' : 'against') : null, mine, canVote: open && !mine && !row.card_status,
    canDelete: access === 'developer' || (mine && open), canEdit: access === 'developer' || (mine && open), edited: row.edited_at ?? null,
    notes: notes.map(n => ({ id: n.id, by: n.battletag, access: balanceAccess({ role: n.urole, balance_role: n.brole }), text: n.text, at: n.created_at, replyTo: n.reply_to ?? null,
      canDelete: n.user_id === ctx.user.id || access === 'developer' })) };
}

async function ballotsFor(ctx, ids) {
  const { results } = await ctx.db.prepare(`SELECT b.proposal_id,b.user_id,b.vote,b.comment,b.updated_at,u.battletag,u.role AS urole,u.balance_role AS brole
    FROM web_balance_votes b JOIN web_users u ON u.id=b.user_id
    WHERE b.proposal_id IN (SELECT value FROM json_each(?)) ORDER BY b.vote DESC, b.updated_at`).bind(JSON.stringify(ids)).all();
  const by = new Map(ids.map(id => [id, []]));
  for (const row of results) by.get(row.proposal_id)?.push(row);
  return by;
}

// The discussion under each proposal, oldest first.
async function notesFor(ctx, ids) {
  const { results } = await ctx.db.prepare(`SELECT c.id,c.proposal_id,c.user_id,c.text,c.created_at,c.reply_to,u.battletag,u.role AS urole,u.balance_role AS brole
    FROM web_balance_comments c JOIN web_users u ON u.id=c.user_id
    WHERE c.proposal_id IN (SELECT value FROM json_each(?)) AND c.deleted_at IS NULL ORDER BY c.created_at, c.id`).bind(JSON.stringify(ids)).all();
  const by = new Map(ids.map(id => [id, []]));
  for (const row of results) by.get(row.proposal_id)?.push(row);
  return by;
}

async function record(ctx, id) {
  const row = await ctx.db.prepare(`${SELECT} WHERE p.id=? AND p.game_id=? AND p.deleted_at IS NULL`).bind(id, ctx.game).first();
  if (!row) throw new ApiError(404, 'proposal_not_found');
  return row;
}

async function one(ctx, id) {
  const row = await record(ctx, id);
  const [ballots, notes] = await Promise.all([ballotsFor(ctx, [row.id]), notesFor(ctx, [row.id])]);
  return view(ctx, row, ballots.get(row.id), notes.get(row.id));
}

async function list(ctx) {
  const q = ctx.url.searchParams, where = ['p.game_id=?', 'p.deleted_at IS NULL'], values = [ctx.game];
  const race = q.get('race'), code = q.get('code'), state = q.get('state') || 'all';
  if (race) { where.push('p.race=?'); values.push(cleanCode(race)); }
  if (code) { where.push('p.code=?'); values.push(cleanCode(code)); }
  // The patch 1.6 perk cards (perks=1) and the shrine ability cards (shrines=1) have tabs of their own; the other pages leave them out.
  where.push(q.get('perks') === '1' ? 'p.perks IS NOT NULL' : q.get('shrines') === '1' ? 'p.shrine IS NOT NULL' : 'p.perks IS NULL AND p.shrine IS NULL');
  if (state === 'open') { where.push('p.closes_at>?'); values.push(ctx.now); }
  else if (state === 'closed') { where.push('p.closes_at<=?'); values.push(ctx.now); }
  else if (state !== 'all') throw new ApiError(400, 'bad_state');
  const { results } = await ctx.db.prepare(`${SELECT} WHERE ${where.join(' AND ')}
    ORDER BY p.created_at DESC, p.id DESC LIMIT ?`).bind(...values, LIMIT).all();
  const ids = results.map(r => r.id), [ballots, notes] = await Promise.all([ballotsFor(ctx, ids), notesFor(ctx, ids)]);
  return { proposals: results.map(row => view(ctx, row, ballots.get(row.id), notes.get(row.id))), now: ctx.now };
}

async function propose(ctx, body) {
  requirePosting(ctx);
  // Shrines and ultimates are shared by every race, so they have none.
  const kind = body.kind, shared = SHARED_KINDS.includes(kind);
  if (!RACE_KINDS.includes(kind) && !shared) throw new ApiError(400, 'bad_subject');
  if (shared && body.race != null && body.race !== '') throw new ApiError(400, 'bad_subject');
  const race = shared ? '' : cleanCode(body.race), code = kind === 'race' ? race : cleanCode(body.code);
  if (kind === 'race' && body.code != null && body.code !== race) throw new ApiError(400, 'bad_subject');
  // A helper's patch 1.6 set of perks for a race (its card and its bonuses), one a race: its text is written
  // from the perks, and it is voted on as a whole without a time limit.
  const perks = body.perks == null ? null : cleanPerkSet(body.perks, race), shrine = proposedShrine(body, kind, perks);
  if (perks && kind !== 'race') throw new ApiError(400, 'bad_subject');
  if (perks && await ctx.db.prepare(`SELECT 1 FROM web_balance_proposals WHERE game_id=? AND user_id=? AND race=? AND perks IS NOT NULL AND deleted_at IS NULL`)
    .bind(ctx.game, ctx.user.id, race).first()) throw new ApiError(409, 'perk_set_exists');
  const card = perks || shrine, text = perks ? perksText(perks) : shrine ? shrineText(shrine) : cleanText(body.text, 50000, 'bad_text', 1), before = perks ? '' : cleanText(body.before, 50000, 'bad_text', 0);
  const reason = cleanText(body.reason, 50000, 'bad_text', 0), mode = card ? 'rebalance' : body.mode ?? 'rebalance', group = card ? '' : cleanGroup(body.group);
  if (!MODES.includes(mode)) throw new ApiError(400, 'bad_mode');
  await rateLimit(ctx, 'balance', 10);
  const g = guard(ctx);
  const [result] = await ctx.db.batch([ctx.db.prepare(`INSERT INTO web_balance_proposals(game_id,user_id,kind,race,code,before,text,reason,mode,grp,created_at,closes_at,perks,shrine)
    SELECT ?,?,?,?,?,?,?,?,?,?,?,?,?,? WHERE ${g.sql} RETURNING id`)
    .bind(ctx.game, ctx.user.id, kind, race, code, before, text, reason, mode, group, ctx.now, card ? UNLIMITED : ctx.now + VOTING_MS, perks && JSON.stringify(perks), shrine && JSON.stringify(shrine), ...g.values)]);
  if (!result.results.length) throw new ApiError(403, 'forbidden');
  return { ok: true, proposal: await one(ctx, result.results[0].id) };
}

// The author corrects a proposal while it is being voted on; a developer (admins and the owner too) any time.
async function edit(ctx, body) {
  requirePosting(ctx);
  const row = await record(ctx, integer(body.id, 1, Number.MAX_SAFE_INTEGER)), own = row.user_id === ctx.user.id, dev = balanceAccess(ctx.user) === 'developer';
  if (!own && !dev) throw new ApiError(403, 'forbidden');
  if (!dev && ctx.now >= row.closes_at) throw new ApiError(409, 'voting_closed');
  if (row.perks != null || row.shrine != null) return editPerks(ctx, body, row, own);
  const text = cleanText(body.text, 50000, 'bad_text', 1), before = cleanText(body.before, 50000, 'bad_text', 0), reason = cleanText(body.reason, 50000, 'bad_text', 0);
  const mode = body.mode == null ? row.mode : body.mode;
  if (!MODES.includes(mode)) throw new ApiError(400, 'bad_mode');
  // The days of voting, counted from the day it was made: a number, or none at all (no time limit).
  let closes = row.closes_at;
  if (body.unlimited === true) closes = UNLIMITED;
  else if (body.days !== undefined && body.days !== null) closes = row.created_at + integer(body.days, 1, 365, 'bad_days') * 86400000;
  // The group goes with the text when the page sends it; without it the group stays.
  const group = body.group === undefined ? row.grp : cleanGroup(body.group);
  await rateLimit(ctx, 'balance', 10);
  const g = guard(ctx, own ? 'helper' : 'developer');
  const statement = ctx.db.prepare(`UPDATE web_balance_proposals SET before=?,text=?,reason=?,mode=?,grp=?,closes_at=?,edited_at=? WHERE id=? AND deleted_at IS NULL AND ${g.sql}`)
    .bind(before, text, reason, mode, group, closes, ctx.now, row.id, ...g.values);
  if (own) {
    const [result] = await ctx.db.batch([statement]);
    if (!result.meta.changes) throw new ApiError(409, 'conflict');
  } else await moderatedWrite(ctx, statement, 'balance.edit', row.battletag, `${row.id}: ${text.slice(0, 120)}`);
  if (row.trello_card) await syncProposal(ctx, row.id, { mark: false });
  return { ok: true, proposal: await one(ctx, row.id) };
}

// A perk set's perks, added or taken away one at a time ({id, perks: {s, n}}): the text is written again from them.
// Each click on the page is a call, so these have a rate of their own. A shrine card's levels ({id, shrine}) the same way.
async function editPerks(ctx, body, row, own) {
  const col = row.shrine != null ? 'shrine' : 'perks', value = row.shrine != null ? cleanShrineCard(body.shrine, row.code) : cleanPerkSet(body.perks, row.race), text = row.shrine != null ? shrineText(value) : perksText(value);
  await rateLimit(ctx, 'balance-perks', 60);
  const g = guard(ctx, own ? 'helper' : 'developer');
  const statement = ctx.db.prepare(`UPDATE web_balance_proposals SET text=?,${col}=?,edited_at=? WHERE id=? AND deleted_at IS NULL AND ${col} IS NOT NULL AND ${g.sql}`)
    .bind(text, JSON.stringify(value), ctx.now, row.id, ...g.values);
  if (own) {
    const [result] = await ctx.db.batch([statement]);
    if (!result.meta.changes) throw new ApiError(409, 'conflict');
  } else await moderatedWrite(ctx, statement, 'balance.edit', row.battletag, `${row.id}: ${text.slice(0, 120)}`);
  if (row.trello_card) await syncProposal(ctx, row.id, { mark: false });
  return { ok: true, proposal: await one(ctx, row.id) };
}

// The author puts a proposal into a group of their own (or takes it out) at any time, voting closed or not;
// a developer too. The group is only a way to show proposals together: the text and the votes stay.
async function regroup(ctx, body) {
  requirePosting(ctx);
  const row = await record(ctx, integer(body.id, 1, Number.MAX_SAFE_INTEGER)), own = row.user_id === ctx.user.id, dev = balanceAccess(ctx.user) === 'developer';
  if (!own && !dev) throw new ApiError(403, 'forbidden');
  const group = cleanGroup(body.group);
  await rateLimit(ctx, 'balance', 30);
  const g = guard(ctx, own ? 'helper' : 'developer');
  const statement = ctx.db.prepare(`UPDATE web_balance_proposals SET grp=? WHERE id=? AND deleted_at IS NULL AND ${g.sql}`).bind(group, row.id, ...g.values);
  if (own) {
    const [result] = await ctx.db.batch([statement]);
    if (!result.meta.changes) throw new ApiError(409, 'conflict');
  } else await moderatedWrite(ctx, statement, 'balance.group', row.battletag, `${row.id}: ${group}`);
  return { ok: true, proposal: await one(ctx, row.id) };
}

// A group is renamed for all its proposals at once ({ids, to}): by its author, or by a developer for anyone's.
async function renameGroup(ctx, body) {
  requirePosting(ctx);
  const ids = Array.isArray(body.ids) ? body.ids.map(id => integer(id, 1, Number.MAX_SAFE_INTEGER)) : [];
  if (!ids.length || ids.length > LIMIT) throw new ApiError(400, 'bad_group');
  const to = cleanGroup(body.to), dev = balanceAccess(ctx.user) === 'developer';
  if (!to) throw new ApiError(400, 'bad_group');
  const { results } = await ctx.db.prepare(`SELECT p.id,p.user_id,u.battletag FROM web_balance_proposals p JOIN web_users u ON u.id=p.user_id
    WHERE p.game_id=? AND p.deleted_at IS NULL AND p.id IN (SELECT value FROM json_each(?))`).bind(ctx.game, JSON.stringify(ids)).all();
  if (!results.length) throw new ApiError(404, 'proposal_not_found');
  const own = results.every(r => r.user_id === ctx.user.id);
  if (!own && !dev) throw new ApiError(403, 'forbidden');
  await rateLimit(ctx, 'balance', 30);
  const g = guard(ctx, own ? 'helper' : 'developer');
  const statement = ctx.db.prepare(`UPDATE web_balance_proposals SET grp=? WHERE deleted_at IS NULL AND id IN (SELECT value FROM json_each(?)) AND ${g.sql}`)
    .bind(to, JSON.stringify(results.map(r => r.id)), ...g.values);
  if (own) {
    const [result] = await ctx.db.batch([statement]);
    if (!result.meta.changes) throw new ApiError(409, 'conflict');
  } else await moderatedWrite(ctx, statement, 'balance.group_rename', results[0].battletag, `${results.length}: ${to}`);
  return { ok: true, renamed: results.length };
}

// The time of voting alone, without touching the text: {days} from the day it was made, {unlimited: true}, or
// {close: true} to end the voting now. The author while it is open; a developer any time (and may open it again).
async function setDays(ctx, body) {
  requirePosting(ctx);
  const row = await record(ctx, integer(body.id, 1, Number.MAX_SAFE_INTEGER)), own = row.user_id === ctx.user.id, dev = balanceAccess(ctx.user) === 'developer';
  if (!own && !dev) throw new ApiError(403, 'forbidden');
  if (!dev && ctx.now >= row.closes_at) throw new ApiError(409, 'voting_closed');
  let closes;
  if (body.unlimited === true) closes = UNLIMITED;
  else if (body.close === true) closes = ctx.now;
  else closes = row.created_at + integer(body.days, 1, 365, 'bad_days') * 86400000;
  await rateLimit(ctx, 'balance', 60);
  const g = guard(ctx, own ? 'helper' : 'developer');
  const statement = ctx.db.prepare(`UPDATE web_balance_proposals SET closes_at=? WHERE id=? AND deleted_at IS NULL AND ${g.sql}`).bind(closes, row.id, ...g.values);
  if (own) {
    const [result] = await ctx.db.batch([statement]);
    if (!result.meta.changes) throw new ApiError(409, 'conflict');
  } else await moderatedWrite(ctx, statement, 'balance.days', row.battletag, `${row.id}: ${body.unlimited ? 'no limit' : body.close ? 'closed' : body.days}`);
  return { ok: true, proposal: await one(ctx, row.id) };
}

// A vote stays changeable while voting is open; null takes it back.
async function vote(ctx, body) {
  requirePosting(ctx);
  const row = await record(ctx, integer(body.id, 1, Number.MAX_SAFE_INTEGER));
  if (row.user_id === ctx.user.id) throw new ApiError(403, 'own_proposal');
  if (ctx.now >= row.closes_at) throw new ApiError(409, 'voting_closed');
  if (![null, 'for', 'against'].includes(body.vote ?? null)) throw new ApiError(400, 'bad_vote');
  const comment = cleanText(body.comment, 1000, 'bad_comment', body.vote === 'against' ? 1 : 0);
  if (body.vote === 'against' && !comment) throw new ApiError(400, 'reason_required');
  await rateLimit(ctx, 'balance-vote', 30);
  const g = guard(ctx), open = `EXISTS(SELECT 1 FROM web_balance_proposals p WHERE p.id=? AND p.deleted_at IS NULL
    AND p.closes_at>? AND p.user_id<>?) AND ${g.sql}`, openValues = [row.id, ctx.now, ctx.user.id, ...g.values];
  const statement = body.vote == null
    ? ctx.db.prepare(`DELETE FROM web_balance_votes WHERE proposal_id=? AND user_id=? AND ${open}`)
      .bind(row.id, ctx.user.id, ...openValues)
    : ctx.db.prepare(`INSERT INTO web_balance_votes(proposal_id,user_id,vote,comment,created_at,updated_at)
      SELECT ?,?,?,?,?,? WHERE ${open}
      ON CONFLICT(proposal_id,user_id) DO UPDATE SET vote=excluded.vote,comment=excluded.comment,updated_at=excluded.updated_at`)
      .bind(row.id, ctx.user.id, body.vote === 'for' ? 1 : -1, comment, ctx.now, ctx.now, ...openValues);
  const [result] = await ctx.db.batch([statement]);
  if (!result.meta.changes && body.vote != null) throw new ApiError(409, 'conflict');
  return { ok: true, proposal: await one(ctx, row.id) };
}

// Any helper, the author included, comments on a proposal while it exists.
async function note(ctx, body) {
  requirePosting(ctx);
  const row = await record(ctx, integer(body.id, 1, Number.MAX_SAFE_INTEGER)), text = cleanText(body.text, 1000, 'bad_comment', 1);
  // An answer names what it answers in this proposal's discussion: a comment there, or a helper's vote with a reason.
  let replyTo = null;
  if (body.replyTo != null && body.replyTo !== '') {
    const m = /^(?:n:(\d{1,15})|v:(.{1,64}))$/s.exec(typeof body.replyTo === 'string' ? body.replyTo : '');
    if (!m) throw new ApiError(400, 'bad_reply');
    const found = m[1] ? await ctx.db.prepare(`SELECT 1 FROM web_balance_comments WHERE id=? AND proposal_id=? AND deleted_at IS NULL`).bind(+m[1], row.id).first()
      : await ctx.db.prepare(`SELECT 1 FROM web_balance_votes b JOIN web_users u ON u.id=b.user_id WHERE b.proposal_id=? AND u.battletag=? AND b.comment<>''`).bind(row.id, m[2]).first();
    if (!found) throw new ApiError(404, 'comment_not_found');
    replyTo = body.replyTo;
  }
  await rateLimit(ctx, 'balance-note', 20);
  const g = guard(ctx);
  const [result] = await ctx.db.batch([ctx.db.prepare(`INSERT INTO web_balance_comments(proposal_id,user_id,text,created_at,reply_to)
    SELECT ?,?,?,?,? WHERE EXISTS(SELECT 1 FROM web_balance_proposals WHERE id=? AND deleted_at IS NULL) AND ${g.sql}`)
    .bind(row.id, ctx.user.id, text, ctx.now, replyTo, row.id, ...g.values)]);
  if (!result.meta.changes) throw new ApiError(409, 'conflict');
  return { ok: true, proposal: await one(ctx, row.id) };
}

// Its author takes a comment back; the developer removes any.
async function unnote(ctx, body) {
  requirePosting(ctx);
  const id = integer(body.id, 1, Number.MAX_SAFE_INTEGER);
  const row = await ctx.db.prepare(`SELECT c.*,u.battletag FROM web_balance_comments c JOIN web_users u ON u.id=c.user_id
    JOIN web_balance_proposals p ON p.id=c.proposal_id WHERE c.id=? AND c.deleted_at IS NULL AND p.game_id=?`).bind(id, ctx.game).first();
  if (!row) throw new ApiError(404, 'comment_not_found');
  const own = row.user_id === ctx.user.id;
  if (!own && balanceAccess(ctx.user) !== 'developer') throw new ApiError(403, 'forbidden');
  const g = guard(ctx, own ? 'helper' : 'developer'), sql = `UPDATE web_balance_comments SET deleted_at=? WHERE id=? AND deleted_at IS NULL AND ${g.sql}`;
  if (own) {
    const [result] = await ctx.db.batch([ctx.db.prepare(sql).bind(ctx.now, id, ...g.values)]);
    if (!result.meta.changes) throw new ApiError(409, 'conflict');
  } else await moderatedWrite(ctx, ctx.db.prepare(sql).bind(ctx.now, id, ...g.values), 'balance.comment_delete', row.battletag, `${row.proposal_id}: ${row.text.slice(0, 120)}`);
  return { ok: true, proposal: await one(ctx, row.proposal_id) };
}

// The patch a proposal is for or went into ("1.59c", "1.6"); empty for none; undefined keeps the one it has.
function cleanPatch(value, now) {
  if (value === undefined || value === null) return now || '';
  const patch = String(value).trim().replace(/\s+/g, ' ');
  if (patch.length > 24 || /[\x00-\x1f\x7f]/.test(patch)) throw new ApiError(400, 'bad_patch');
  return patch;
}

async function verdict(ctx, body) {
  requireAccess(ctx, 'developer');
  requirePosting(ctx);
  const row = await record(ctx, integer(body.id, 1, Number.MAX_SAFE_INTEGER)), mark = body.verdict ?? null;
  if (mark !== null && !VERDICTS.includes(mark)) throw new ApiError(400, 'bad_verdict');
  const note = mark ? cleanText(body.note, 500, 'bad_note', 0) : '', patch = cleanPatch(body.patch, row.done_patch), g = guard(ctx, 'developer');
  await moderatedWrite(ctx, ctx.db.prepare(`UPDATE web_balance_proposals SET verdict=?,verdict_note=?,verdict_by=?,verdict_at=?,done_patch=?,verdict_ext=?
    WHERE id=? AND deleted_at IS NULL AND ${g.sql}`)
    .bind(EXT_VERDICTS.includes(mark) ? 'wontfix' : mark, note, mark ? ctx.user.id : null, mark ? ctx.now : null, patch, EXT_VERDICTS.includes(mark) ? mark : null, row.id, ...g.values),
  mark ? `balance.${mark}` : 'balance.verdict_clear', row.battletag, `${row.id}: ${patch ? patch + ' · ' : ''}${row.text.slice(0, 120)}`);
  await syncProposal(ctx, row.id);
  return { ok: true, proposal: await one(ctx, row.id) };
}

// The developer sets the card's status apart from the mark: {id, status: 'cancelled' | 'rejected' | null}.
async function cardStatus(ctx, body) {
  requireAccess(ctx, 'developer');
  requirePosting(ctx);
  const st = body.status ?? null;
  if (st !== null && !['cancelled', 'rejected'].includes(st)) throw new ApiError(400, 'bad_status');
  const row = await record(ctx, integer(body.id, 1, Number.MAX_SAFE_INTEGER)), g = guard(ctx, 'developer');
  await moderatedWrite(ctx, ctx.db.prepare(`UPDATE web_balance_proposals SET card_status=? WHERE id=? AND deleted_at IS NULL AND ${g.sql}`)
    .bind(st, row.id, ...g.values), st ? `balance.${st}` : 'balance.status_clear', row.battletag, `${row.id}: ${row.text.slice(0, 120)}`, { allowEmpty: true });
  return { ok: true, proposal: await one(ctx, row.id) };
}

// The developer (admins, the owner) marks a proposal done, in the game, or takes the mark back: {id, done}.
async function markDone(ctx, body) {
  requireAccess(ctx, 'developer');
  requirePosting(ctx);
  if (typeof body.done !== 'boolean') throw new ApiError(400, 'bad_done');
  // The patch it went into; without one it keeps the patch it has. Sent again for a done proposal, it changes the patch alone.
  const row = await record(ctx, integer(body.id, 1, Number.MAX_SAFE_INTEGER)), g = guard(ctx, 'developer');
  const patch = body.done ? cleanPatch(body.patch, row.done_patch) : row.done_patch || '';
  if (body.done && row.done_at) {
    await moderatedWrite(ctx, ctx.db.prepare(`UPDATE web_balance_proposals SET done_patch=? WHERE id=? AND deleted_at IS NULL AND done_at IS NOT NULL AND done_patch<>? AND ${g.sql}`)
      .bind(patch, row.id, patch, ...g.values), 'balance.done_patch', row.battletag, `${row.id}: ${patch}`, { allowEmpty: true });
  } else await moderatedWrite(ctx, ctx.db.prepare(`UPDATE web_balance_proposals SET done_at=?,done_by=?,done_patch=?
    WHERE id=? AND deleted_at IS NULL AND (done_at IS NULL)=? AND ${g.sql}`)
    .bind(body.done ? ctx.now : null, body.done ? ctx.user.id : null, patch, row.id, body.done ? 1 : 0, ...g.values),
  body.done ? 'balance.done' : 'balance.undone', row.battletag, `${row.id}: ${patch ? patch + ' · ' : ''}${row.text.slice(0, 120)}`, { allowEmpty: !!row.done_at === body.done });
  await syncProposal(ctx, row.id);
  return { ok: true, proposal: await one(ctx, row.id) };
}

// Work in progress: the developer takes a done or closed proposal back to the helpers. The Done mark goes and
// voting opens again for a week (or keeps a longer time it has); the mark, the patch, votes and discussion stay.
async function markWip(ctx, body) {
  requireAccess(ctx, 'developer');
  requirePosting(ctx);
  const row = await record(ctx, integer(body.id, 1, Number.MAX_SAFE_INTEGER)), g = guard(ctx, 'developer');
  const closes = Math.max(row.closes_at, ctx.now + VOTING_MS);
  await moderatedWrite(ctx, ctx.db.prepare(`UPDATE web_balance_proposals SET done_at=NULL,done_by=NULL,closes_at=? WHERE id=? AND deleted_at IS NULL AND ${g.sql}`)
    .bind(closes, row.id, ...g.values), 'balance.wip', row.battletag, `${row.id}: ${row.text.slice(0, 120)}`);
  await syncProposal(ctx, row.id);
  return { ok: true, proposal: await one(ctx, row.id) };
}

// The developer writes the patch a proposal is for or went into, alone: {id, patch}; empty clears it.
async function setPatch(ctx, body) {
  requireAccess(ctx, 'developer');
  requirePosting(ctx);
  const row = await record(ctx, integer(body.id, 1, Number.MAX_SAFE_INTEGER)), patch = cleanPatch(body.patch ?? ''), g = guard(ctx, 'developer');
  await moderatedWrite(ctx, ctx.db.prepare(`UPDATE web_balance_proposals SET done_patch=? WHERE id=? AND deleted_at IS NULL AND done_patch<>? AND ${g.sql}`)
    .bind(patch, row.id, patch, ...g.values), 'balance.patch', row.battletag, `${row.id}: ${patch}`, { allowEmpty: true });
  await syncProposal(ctx, row.id);
  return { ok: true, proposal: await one(ctx, row.id) };
}

// The author takes a proposal back while it is being voted on; the developer any time.
async function remove(ctx, body) {
  requirePosting(ctx);
  const row = await record(ctx, integer(body.id, 1, Number.MAX_SAFE_INTEGER));
  if (balanceAccess(ctx.user) !== 'developer') {
    if (row.user_id !== ctx.user.id) throw new ApiError(403, 'forbidden');
    if (ctx.now >= row.closes_at) throw new ApiError(409, 'voting_closed');
  }
  const g = guard(ctx, row.user_id === ctx.user.id ? 'helper' : 'developer');
  await moderatedWrite(ctx, ctx.db.prepare(`UPDATE web_balance_proposals SET deleted_at=? WHERE id=? AND deleted_at IS NULL AND ${g.sql}`)
    .bind(ctx.now, row.id, ...g.values), 'balance.delete', row.battletag, `${row.id}: ${row.text.slice(0, 120)}`);
  if (row.trello_card) await syncProposal(ctx, row.id);
  return { ok: true };
}

// Every vote with a comment and every discussion comment, newest first, with what it
// is about: all the helpers' arguments on one page, for every helper (the route
// already requires access). vote is 'for', 'against', or null for a discussion comment.
async function comments(ctx) {
  const page = Math.max(1, Math.min(1000, Number.parseInt(ctx.url.searchParams.get('page') || '1', 10) || 1));
  const { results } = await ctx.db.prepare(`SELECT c.*,u.battletag,
      p.kind,p.mode,p.race,p.code,p.text,p.perks,p.shrine,p.closes_at,p.verdict,a.battletag AS author,
      (SELECT COUNT(*) FROM web_balance_votes x WHERE x.proposal_id=p.id AND x.vote=1) AS yes,
      (SELECT COUNT(*) FROM web_balance_votes x WHERE x.proposal_id=p.id AND x.vote=-1) AS no
    FROM (SELECT proposal_id,user_id,vote,comment,updated_at FROM web_balance_votes WHERE comment<>''
      UNION ALL SELECT proposal_id,user_id,NULL,text,created_at FROM web_balance_comments WHERE deleted_at IS NULL) c
    JOIN web_balance_proposals p ON p.id=c.proposal_id
    JOIN web_users u ON u.id=c.user_id JOIN web_users a ON a.id=p.user_id
    WHERE p.game_id=? AND p.deleted_at IS NULL
    ORDER BY c.updated_at DESC, c.proposal_id DESC LIMIT ? OFFSET ?`).bind(ctx.game, COMMENTS_PAGE + 1, (page - 1) * COMMENTS_PAGE).all();
  return { comments: results.slice(0, COMMENTS_PAGE).map(r => {
    const open = ctx.now < r.closes_at;
    return { by: r.battletag, vote: r.vote == null ? null : r.vote === 1 ? 'for' : 'against', comment: r.comment, at: r.updated_at,
      proposal: { id: r.proposal_id, kind: r.kind, mode: r.mode, race: r.race, code: r.code, text: r.text, by: r.author, open,
        result: open ? null : r.yes > r.no ? 'accepted' : 'rejected', verdict: r.verdict, perks: r.perks != null, shrine: r.shrine != null } };
  }), page, more: results.length > COMMENTS_PAGE };
}

async function helpers(ctx) {
  const { results } = await ctx.db.prepare(`SELECT id,battletag,balance_role FROM web_users
    WHERE balance_role IS NOT NULL ORDER BY balance_role='developer' DESC, battletag`).all();
  const invites = (await ctx.db.prepare(`SELECT who,role FROM web_balance_invites
    ORDER BY role='developer' DESC, who`).all()).results;
  return { helpers: [...results.map(r => ({ bt: r.battletag, id: r.id, role: r.balance_role })),
    ...invites.map(r => ({ bt: r.who, id: null, role: r.role, pending: true }))] };
}

// Registered players whose BattleTag contains the query, or has its number after "#",
// or whose account id it is: SQLite's LIKE ignores case for Latin letters only, so a
// name in another alphabet is still found by its number.
async function similarUsers(ctx, query, limit = 10) {
  const q = String(query || '').trim(), number = /#(\d{3,12})$/.exec(q)?.[1] || '';
  if (!q || q.length > 64) return [];
  const like = s => '%' + s.replace(/[\\%_]/g, c => '\\' + c) + '%';
  const { results } = await ctx.db.prepare(`SELECT id,battletag,balance_role FROM web_users
    WHERE battletag LIKE ? ESCAPE '\\' OR id=? OR (?<>'' AND battletag LIKE ?)
    ORDER BY seen_at DESC LIMIT ?`).bind(like(q), q, number, '%#' + number, limit).all();
  return results.map(r => ({ bt: r.battletag, id: r.id, role: r.balance_role }));
}

// Access for a player who has not signed in yet waits as an invite for that sign-in.
// A registered account with the same number after "#" is likely the same player under
// another spelling, so it is offered instead unless the invite is confirmed (force).
async function changeInvite(ctx, who, role, force) {
  if (!/^[1-9]\d{0,19}$/.test(who) && !/^[^\s\x00-\x1f\x7f#]{1,32}#\d{3,12}$/u.test(who)) throw new ApiError(400, 'bad_battletag');
  const row = await ctx.db.prepare('SELECT role FROM web_balance_invites WHERE who=?').bind(who).first();
  if (!role && !row) throw new ApiError(404, 'user_not_found');
  if ((role === 'developer' || row?.role === 'developer') && !['admin', 'owner'].includes(ctx.user.role)) throw new ApiError(403, 'forbidden');
  if (role && !force) {
    const similar = await similarUsers(ctx, who.includes('#') ? '#' + who.split('#').pop() : who, 5);
    if (similar.length) return { ok: false, error: 'similar_account', similar };
  }
  const g = guard(ctx, 'developer');
  await moderatedWrite(ctx, role
    ? ctx.db.prepare(`INSERT INTO web_balance_invites(who,role,granted_by,created_at) SELECT ?,?,?,? WHERE ${g.sql}
      ON CONFLICT(who) DO UPDATE SET role=excluded.role,granted_by=excluded.granted_by,created_at=excluded.created_at`)
      .bind(who, role, ctx.user.id, ctx.now, ...g.values)
    : ctx.db.prepare(`DELETE FROM web_balance_invites WHERE who=? AND ${g.sql}`).bind(who, ...g.values),
  role ? `balance_role.invite_${role}` : 'balance_role.invite_remove', who);
  return { ok: true, battletag: who, role, pending: true };
}

// A helper is granted by BattleTag or Battle.net account id; one who has not signed
// in yet gets it at the first sign-in. Only admins and the owner make or remove a developer.
async function changeHelper(ctx, body) {
  requireAccess(ctx, 'developer');
  requirePosting(ctx);
  const who = textField(body.battletag ?? (body.account == null ? undefined : String(body.account)), 64, 'bad_battletag');
  const target = webIdentity(await ctx.db.prepare(/^[1-9]\d{0,19}$/.test(who)
    ? 'SELECT * FROM web_users WHERE id=?' : 'SELECT * FROM web_users WHERE battletag=?').bind(who).first(), ctx.env);
  const role = body.role ?? null;
  if (![null, 'helper', 'developer'].includes(role)) throw new ApiError(400, 'bad_role');
  if (!target) return changeInvite(ctx, who, role, body.force === true);
  if (target.id === ctx.user.id) throw new ApiError(403, 'self');
  const staff = ['admin', 'owner'].includes(ctx.user.role);
  if ((role === 'developer' || target.balance_role === 'developer') && !staff) throw new ApiError(403, 'forbidden');
  const g = guard(ctx, 'developer');
  await moderatedWrite(ctx, ctx.db.prepare(`UPDATE web_users SET balance_role=? WHERE id=? AND balance_role IS ? AND ${g.sql}`)
    .bind(role, target.id, target.balance_role ?? null, ...g.values),
  role ? `balance_role.${role}` : 'balance_role.remove', target.bt, '', { allowEmpty: (target.balance_role ?? null) === role });
  return { ok: true, battletag: target.bt, role };
}

// Upgrade price proposals (/prices): every helper's, newest first, with the author.
async function priceDrafts(ctx) {
  const { results } = await ctx.db.prepare(`SELECT d.race,d.data,d.reason,d.updated_at,d.user_id,u.battletag FROM web_upgrade_price_drafts d
    JOIN web_users u ON u.id=d.user_id WHERE d.game_id=? ORDER BY d.updated_at DESC`).bind(ctx.game).all();
  return { drafts: results.map((r) => {
    let data = {};
    try { data = JSON.parse(r.data) || {}; } catch {}
    return { race: r.race, c: data, why: r.reason, at: r.updated_at, by: r.battletag, mine: r.user_id === ctx.user.id };
  }) };
}

// A price for one upgrade: whole numbers in a sane range.
function cleanPrice(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new ApiError(400, 'bad_text');
  const out = {}, num = (v, lo) => {
    if (!Number.isInteger(v) || v < lo || v > 1000000) throw new ApiError(400, 'bad_text');
    return v;
  };
  out.st = num(value.st, 0), out.sp = num(value.sp, -1000000);
  if (value.ts != null || value.tp != null) out.ts = num(value.ts, 0), out.tp = num(value.tp, -1000000);
  if (value.keep) out.keep = 1;
  // A tower upgrade's strength as the helper proposes it ("10/20/30/40% to do 2.5x damage").
  if (value.pw != null) {
    if (typeof value.pw !== 'string' || value.pw.length > 300 || /[\x00-\x1f\x7f]/.test(value.pw)) throw new ApiError(400, 'bad_text');
    const pw = value.pw.trim();
    if (pw) out.pw = pw;
  }
  return out;
}

// The author saves their proposal for a race (all its upgrades), or removes it with no prices.
async function savePriceDraft(ctx, body) {
  requirePosting(ctx);
  const race = cleanCode(body.race);
  await rateLimit(ctx, 'balance-prices', 30);
  const g = guard(ctx);
  if (body.c == null) {
    await ctx.db.batch([ctx.db.prepare(`DELETE FROM web_upgrade_price_drafts WHERE game_id=? AND race=? AND user_id=? AND ${g.sql}`)
      .bind(ctx.game, race, ctx.user.id, ...g.values)]);
    return { ok: true };
  }
  if (typeof body.c !== 'object' || Array.isArray(body.c)) throw new ApiError(400, 'bad_text');
  const entries = Object.entries(body.c);
  if (!entries.length || entries.length > 60) throw new ApiError(400, 'bad_text');
  const data = Object.fromEntries(entries.map(([code, v]) => [cleanCode(code), cleanPrice(v)]));
  const reason = cleanText(body.why, 5000, 'bad_text', 0);
  const [result] = await ctx.db.batch([ctx.db.prepare(`INSERT INTO web_upgrade_price_drafts(game_id,user_id,race,data,reason,updated_at)
    SELECT ?,?,?,?,?,? WHERE ${g.sql}
    ON CONFLICT(game_id,race,user_id) DO UPDATE SET data=excluded.data,reason=excluded.reason,updated_at=excluded.updated_at RETURNING race`)
    .bind(ctx.game, ctx.user.id, race, JSON.stringify(data), reason, ctx.now, ...g.values)]);
  if (!result.results.length) throw new ApiError(403, 'forbidden');
  return { ok: true };
}

export async function balanceRoute(context) {
  const path = context.url.pathname;
  if (!path.startsWith('/balancevotes/')) return null;
  const ctx = { ...context, game: gameFrom(context.url) };
  await refreshIdentity(ctx);
  const access = requireAccess(ctx), name = path.slice('/balancevotes/'.length);
  if (ctx.request.method === 'GET' || ctx.request.method === 'HEAD') {
    if (name === 'list') return json({ ...(await list(ctx)), access });
    if (name === 'get') return json({ proposal: await one(ctx, integer(Number(ctx.url.searchParams.get('id')), 1, Number.MAX_SAFE_INTEGER)), access });
    if (name === 'helpers') return json(await helpers(ctx));
    if (name === 'comments') return json(await comments(ctx));
    if (name === 'prices') return json(await priceDrafts(ctx));
    if (name === 'version') return json(await balanceVersion(ctx));
    if (name === 'trello') {
      requireAccess(ctx, 'developer');
      return json(await trelloStatus(ctx));
    }
    if (name === 'users') {
      requireAccess(ctx, 'developer');
      return json({ users: await similarUsers(ctx, ctx.url.searchParams.get('q')) });
    }
    throw new ApiError(404, 'not_found');
  }
  const body = await readJson(ctx.request, 600000);
  if (name === 'propose') return json(await propose(ctx, body));
  if (name === 'edit') return json(await edit(ctx, body));
  if (name === 'group') return json(await regroup(ctx, body));
  if (name === 'days') return json(await setDays(ctx, body));
  if (name === 'rename') return json(await renameGroup(ctx, body));
  if (name === 'vote') return json(await vote(ctx, body));
  if (name === 'comment') return json(await note(ctx, body));
  if (name === 'uncomment') return json(await unnote(ctx, body));
  if (name === 'verdict') return json(await verdict(ctx, body));
  if (name === 'status') return json(await cardStatus(ctx, body));
  if (name === 'done') return json(await markDone(ctx, body));
  if (name === 'patch') return json(await setPatch(ctx, body));
  if (name === 'wip') return json(await markWip(ctx, body));
  if (name === 'delete') return json(await remove(ctx, body));
  if (name === 'helper') return json(await changeHelper(ctx, body));
  if (name === 'price') return json(await savePriceDraft(ctx, body));
  if (name === 'version') return json(await setBalanceVersion(ctx, body));
  // The developer connects the balance section to a Trello board, or syncs its cards again.
  if (name === 'trello' || name === 'trello-sync') {
    requireAccess(ctx, 'developer');
    requirePosting(ctx);
    await rateLimit(ctx, 'balance-trello', 10);
    return json(await (name === 'trello' ? trelloConnect(ctx, body) : trelloSyncAll(ctx)));
  }
  throw new ApiError(404, 'not_found');
}
