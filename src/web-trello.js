import { ApiError, json } from './web-common.js';
import { moderatedWrite } from './web-admin-mutations.js';

// The balance section on the developers' Trello board, both ways. The board keeps its
// own lists (by version); each proposal the developer marks for the next patch or the
// backlog, or marks done, has a card that starts in the board's Balance list and may be
// moved to any list. The developer's mark is the card's label (Next patch, Backlog),
// done is the card's check mark (Trello's "complete"):
//  - the site sets the label and the check mark; a card whose proposal is deleted,
//    marked won't fix or loses its mark is archived;
//  - on the board, checking a card marks its proposal done and unchecking takes it back;
//    adding the Next patch or Backlog label sets that mark. Moving a card between lists
//    changes nothing on the site.
//
// Secrets: TRELLO_KEY and TRELLO_TOKEN (the API key and a token of the board's member)
// for the API, TRELLO_SECRET (the key's secret) to check the board's webhook calls.
// Without them the balance section works as before and nothing reaches Trello.
const API = 'https://api.trello.com/1', HOOK = '/trello/hook';
const ID = /^[0-9a-f]{24}$/, SHORT = /^[A-Za-z0-9]{8}$/;
const INBOX = ['Balance', /^\s*(balance|баланс)\s*$/i];
const LABELS = [['next', 'Next patch', 'green', /^\s*next( patch)?\s*$/i], ['backlog', 'Backlog', 'yellow', /^\s*backlog\s*$/i]];

export const trelloReady = env => Boolean(env.TRELLO_KEY && env.TRELLO_TOKEN && env.TRELLO_SECRET);

async function api(env, method, path, body) {
  const response = await fetch(API + path, { method, headers: {
    Authorization: `OAuth oauth_consumer_key="${env.TRELLO_KEY}", oauth_token="${env.TRELLO_TOKEN}"`,
    'User-Agent': 'w3battle-site', Accept: 'application/json', ...(body ? { 'Content-Type': 'application/json' } : {}) },
  ...(body ? { body: JSON.stringify(body) } : {}) });
  if (!response.ok) {
    const error = new Error('trello_' + response.status);
    error.status = response.status;
    throw error;
  }
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

const config = (db, game) => db.prepare('SELECT * FROM web_balance_trello WHERE game_id=?').bind(game).first();

const cut = (text, max) => { const s = String(text || '').trim(); return s.length > max ? s.slice(0, max - 1) + '…' : s; };

// The races' names (map 1.59), for the cards; the site's pages take them from the game data.
const RACES = { A196: 'Human', A198: 'Dwarf', A193: 'Rogue', A19J: "Kul'Tiras", A197: 'Orc', A19A: 'Tauren', A194: 'Vulpera', A19C: 'Goblin',
  A19D: 'Troll', A195: 'Satyr', A19E: 'Demon', A19F: 'Fel Orc', A19G: 'Undead', A19L: 'Venthyr', A199: 'Night Elf', A19B: 'Blood Elf',
  A19H: 'Naga', A19K: 'Murloc', A190: 'Pandaren', A191: 'Arakkoa', A192: 'Draconid', A19I: 'Gnoll' };
const KINDS = { bonus: 'bonus', upgrade: 'tower upgrade', hero: 'hero', skill: 'fortress skill', shrine: 'shrine', ultimate: 'ultimate' };

// A proposal's text as plain text: the title its card has ({{{"n": …}}} on the first
// line, or "[T1] name" of a unit made anew) apart, the game's colours and the page's
// line breaks undone.
export function plainText(value) {
  let text = String(value || ''), title = '';
  const head = /^\{\{(\{.*\})\}\}\n?/.exec(text);
  if (head) {
    try { title = String(JSON.parse(head[1])?.n || ''); } catch { /* no title */ }
    text = text.slice(head[0].length);
  }
  text = text.replace(/<br\s*\/?>/gi, '\n').replace(/<hr[^>]*>/gi, '\n').replace(/<[^>]+>/g, '')
    .replace(/\|c[0-9a-f]{8}/gi, '').replace(/\|r/gi, '').replace(/\|n/gi, '\n')
    .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&')
    .replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  const unit = /^\[[A-Z0-9]+\]\s*(.+)$/.exec(text.split('\n')[0]);
  if (!title && unit) title = unit[1];
  return { title: title.replace(/\s+/g, ' ').trim(), text };
}

// The card: what is changed (race, subject, title) and the change itself, nothing more.
function card(cfg, p) {
  const after = plainText(p.text), before = plainText(p.before), race = RACES[p.race] || p.race || '';
  const title = after.title || before.title || (p.kind === 'race' ? cut(after.text.split('\n')[0], 120) : p.code);
  const subject = [race, p.kind === 'race' ? '' : KINDS[p.kind] || p.kind].filter(Boolean).join(' ');
  return { name: cut(`${subject}${title ? ': ' + title : ''}`, 160), desc: cut(changes(before, after), 15000) };
}

// Only what changes: each changed line, the old one struck through and the new one bold;
// a proposal without a "before" (a concept, a unit made anew) is all new.
export function changes(before, after) {
  const lines = s => s.split('\n').map(l => l.trim()).filter(Boolean);
  const a = lines(before.text), b = lines(after.text), out = [];
  if (before.title && after.title && before.title !== after.title) out.push(`~~${before.title}~~\n**${after.title}**`);
  if (!a.length || a.length * b.length > 4e6) return [...out, b.join('\n')].join('\n\n');
  // The longest common lines, then each run of lines between them.
  const n = a.length, m = b.length, L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  let i = 0, j = 0, del = [], add = [];
  const flush = () => {
    if (del.length || add.length) out.push([...del.map(l => `~~${l}~~`), ...add.map(l => `**${l}**`)].join('\n'));
    del = [], add = [];
  };
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) flush(), i++, j++;
    else if (j >= m || (i < n && L[i + 1][j] >= L[i][j + 1])) del.push(a[i++]);
    else add.push(b[j++]);
  }
  flush();
  return out.join('\n\n');
}

// The board's label named as the patch ("1.60"), made (sky blue) when it has none.
async function patchLabelOf(env, cfg, patch) {
  const labels = await api(env, 'GET', `/boards/${cfg.board_id}/labels?fields=name,color&limit=1000`);
  const found = (labels || []).find(l => String(l.name || '').trim().toLowerCase() === patch.toLowerCase());
  return found ? found.id : (await api(env, 'POST', '/labels', { name: patch, color: 'sky', idBoard: cfg.board_id })).id;
}

const wanted = p => !p.deleted_at && (!!p.done_at || p.verdict === 'next' || p.verdict === 'backlog');
const labelOf = (cfg, verdict) => verdict === 'next' ? cfg.label_next : verdict === 'backlog' ? cfg.label_backlog : null;

// Brings one proposal's card in line with it: made, marked (mark: its label and check
// mark too), renamed, or archived. The card's other labels and its list stay as they are.
// Trello failing never fails the site's own write; the next sync of the proposal retries.
export async function syncProposal(ctx, id, { mark = true, cfg } = {}) {
  if (!trelloReady(ctx.env)) return false;
  cfg ??= await config(ctx.db, ctx.game);
  if (!cfg) return false;
  const p = await ctx.db.prepare(`SELECT p.*,u.battletag FROM web_balance_proposals p JOIN web_users u ON u.id=p.user_id
    WHERE p.id=? AND p.game_id=?`).bind(id, ctx.game).first();
  if (!p) return false;
  const label = labelOf(cfg, p.verdict), ours = [cfg.label_next, cfg.label_backlog, p.trello_patch_label].filter(Boolean);
  // The patch label: the label the board has by that name, or one made for it.
  const keepPatch = async (patchLabel) => (p.trello_patch_label || null) !== patchLabel
    && ctx.db.batch([ctx.db.prepare('UPDATE web_balance_proposals SET trello_patch_label=? WHERE id=?').bind(patchLabel, p.id)]);
  try {
    if (!wanted(p)) {
      if (p.trello_card) await api(ctx.env, 'PUT', `/cards/${p.trello_card}`, { closed: true });
      return true;
    }
    const patchLabel = mark && p.done_at && p.done_patch ? await patchLabelOf(ctx.env, cfg, p.done_patch) : null;
    const add = [label, patchLabel].filter(Boolean);
    if (p.trello_card) {
      try {
        let labels = {};
        if (mark) {
          const now = await api(ctx.env, 'GET', `/cards/${p.trello_card}?fields=idLabels`);
          labels = { idLabels: [...new Set([...(now?.idLabels || []).filter(l => !ours.includes(l)), ...add])].join(',') };
        }
        await api(ctx.env, 'PUT', `/cards/${p.trello_card}`, { ...card(cfg, p), closed: false, ...(mark ? { ...labels, dueComplete: !!p.done_at } : {}) });
        if (mark) await keepPatch(patchLabel);
        return true;
      } catch (error) {
        if (error.status !== 404) throw error;
      }
    }
    const made = await api(ctx.env, 'POST', '/cards', { ...card(cfg, p), idList: cfg.list_inbox, pos: 'top',
      ...(add.length ? { idLabels: add.join(',') } : {}), dueComplete: !!p.done_at });
    if (made?.id && ID.test(made.id))
      await ctx.db.batch([ctx.db.prepare('UPDATE web_balance_proposals SET trello_card=? WHERE id=?').bind(made.id, p.id)]);
    await keepPatch(patchLabel);
    return true;
  } catch {
    console.error('trello_sync_failed');
    return false;
  }
}

export async function trelloStatus(ctx) {
  const cfg = await config(ctx.db, ctx.game);
  return { ready: trelloReady(ctx.env), board: cfg ? { name: cfg.board_name, url: cfg.board_url, hooked: !!cfg.webhook_id } : null };
}

// Every proposal that has, or should have, a card: missing cards are made, the rest renamed.
export async function trelloSyncAll(ctx, cfg) {
  cfg ??= await config(ctx.db, ctx.game);
  if (!trelloReady(ctx.env) || !cfg) throw new ApiError(409, 'trello_off');
  const { results } = await ctx.db.prepare(`SELECT id,trello_card FROM web_balance_proposals WHERE game_id=? AND
    (trello_card IS NOT NULL OR (deleted_at IS NULL AND (done_at IS NOT NULL OR verdict IN ('next','backlog'))))
    ORDER BY id LIMIT 400`).bind(ctx.game).all();
  let synced = 0;
  for (let i = 0; i < results.length; i += 6)
    synced += (await Promise.all(results.slice(i, i + 6).map(r => syncProposal(ctx, r.id, { mark: !r.trello_card, cfg })))).filter(Boolean).length;
  // Cards of the first version ("#12 [A196] …") that no proposal links to any more (made
  // twice by a double click on Connect) are archived.
  let archived = 0;
  try {
    const linked = new Set((await ctx.db.prepare('SELECT trello_card FROM web_balance_proposals WHERE game_id=? AND trello_card IS NOT NULL')
      .bind(ctx.game).all()).results.map(r => r.trello_card));
    const cards = await api(ctx.env, 'GET', `/boards/${cfg.board_id}/cards?filter=open&fields=name`);
    for (const c of (cards || []).filter(c => /^#\d+ \[[^\]]*\] /.test(c.name || '') && !linked.has(c.id))) {
      await api(ctx.env, 'PUT', `/cards/${c.id}`, { closed: true });
      archived++;
    }
  } catch {
    console.error('trello_cleanup_failed');
  }
  return { ok: true, synced, total: results.length, archived };
}

function boardRef(value) {
  const s = String(value ?? '').trim(), m = /^https:\/\/trello\.com\/b\/([A-Za-z0-9]{8})(?:\/|$)/.exec(s);
  const ref = m ? m[1] : s;
  if (!SHORT.test(ref) && !ID.test(ref)) throw new ApiError(400, 'bad_board');
  return ref;
}

// The developer connects the board ({board: its link}) or disconnects it ({board: null}).
// The Balance list and the labels Next patch and Backlog are found by name or made; the
// webhook is (re)made.
export async function trelloConnect(ctx, body) {
  if (!trelloReady(ctx.env)) throw new ApiError(503, 'trello_not_configured');
  const old = await config(ctx.db, ctx.game), unhook = () => old?.webhook_id && api(ctx.env, 'DELETE', `/webhooks/${old.webhook_id}`).catch(() => {});
  if (body.board == null || body.board === '') {
    if (!old) return { ok: true, board: null };
    await unhook();
    await moderatedWrite(ctx, ctx.db.prepare('DELETE FROM web_balance_trello WHERE game_id=?').bind(ctx.game), 'balance.trello_off', old.board_name);
    return { ok: true, board: null };
  }
  let board;
  try {
    board = await api(ctx.env, 'GET', `/boards/${boardRef(body.board)}?fields=name,url&lists=open&list_fields=name&labels=all&label_fields=name,color`);
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(error.status === 404 || error.status === 400 ? 404 : error.status === 401 ? 403 : 502, 'trello_board');
  }
  await unhook();
  const inbox = (board.lists || []).find(l => INBOX[1].test(l.name))?.id
    ?? (await api(ctx.env, 'POST', '/lists', { name: INBOX[0], idBoard: board.id, pos: 'bottom' })).id;
  const labels = {};
  for (const [key, name, color, match] of LABELS)
    labels[key] = (board.labels || []).find(l => match.test(l.name || ''))?.id
      ?? (await api(ctx.env, 'POST', '/labels', { name, color, idBoard: board.id })).id;
  const callback = `${ctx.url.origin}${HOOK}?game=${encodeURIComponent(ctx.game)}`;
  // Trello calls the address (HEAD) before it makes the webhook.
  let hook = null;
  try {
    hook = (await api(ctx.env, 'POST', '/webhooks', { callbackURL: callback, idModel: board.id, description: 'w3battle balance' })).id;
  } catch {
    console.error('trello_webhook_failed');
  }
  await moderatedWrite(ctx, ctx.db.prepare(`INSERT INTO web_balance_trello(game_id,board_id,board_name,board_url,list_inbox,label_next,label_backlog,webhook_id,callback,set_by,updated_at)
    VALUES(?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(game_id) DO UPDATE SET board_id=excluded.board_id,board_name=excluded.board_name,board_url=excluded.board_url,
    list_inbox=excluded.list_inbox,label_next=excluded.label_next,label_backlog=excluded.label_backlog,webhook_id=excluded.webhook_id,callback=excluded.callback,
    set_by=excluded.set_by,updated_at=excluded.updated_at`).bind(ctx.game, board.id, cut(board.name, 200), String(board.url || ''), inbox, labels.next, labels.backlog,
    hook, callback, ctx.user.id, ctx.now), 'balance.trello', board.name);
  // A board connected anew starts without the old board's cards.
  if (old && old.board_id !== board.id)
    await ctx.db.batch([ctx.db.prepare('UPDATE web_balance_proposals SET trello_card=NULL WHERE game_id=? AND trello_card IS NOT NULL').bind(ctx.game)]);
  const synced = await trelloSyncAll(ctx);
  if (!hook) throw new ApiError(502, 'trello_webhook');
  return { ...(await trelloStatus(ctx)), ok: true, synced: synced.synced };
}

const bytes = s => new TextEncoder().encode(s);

// Trello signs each call: base64(HMAC-SHA1(secret, body + callback URL)).
async function signed(secret, text, callback, given) {
  const key = await crypto.subtle.importKey('raw', bytes(secret), { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']);
  const mac = new Uint8Array(await crypto.subtle.sign('HMAC', key, bytes(text + callback)));
  const want = btoa(String.fromCharCode(...mac)), got = String(given || '');
  let diff = want.length ^ got.length;
  for (let i = 0; i < want.length; i++) diff |= want.charCodeAt(i) ^ (got.charCodeAt(i) || 0);
  return diff === 0;
}

// What an action on the board does to the card's proposal; null for nothing. The site's
// own changes come back the same way and find the proposal already so.
function changeOf(cfg, row, action) {
  const data = action.data || {}, now = Date.now();
  if (action.type === 'updateCard' && data.old && 'dueComplete' in data.old) {
    const done = !!data.card?.dueComplete;
    if (done === !!row.done_at) return null;
    return done ? { sql: 'done_at=?,done_by=NULL', values: [now], action: 'balance.done' } : { sql: "done_at=NULL,done_by=NULL,done_patch=''", values: [], action: 'balance.undone' };
  }
  if (action.type === 'addLabelToCard') {
    const mark = data.label?.id === cfg.label_next ? 'next' : data.label?.id === cfg.label_backlog ? 'backlog' : null;
    if (!mark || row.verdict === mark) return null;
    return { sql: 'verdict=?,verdict_by=NULL,verdict_at=?', values: [mark, now], action: 'balance.' + mark };
  }
  return null;
}

// The board's webhook: HEAD when Trello makes it, POST for each action on the board.
export async function trelloHook(request, env, db, url) {
  if (request.method === 'HEAD' || request.method === 'GET') return new Response(null, { status: 200 });
  if (request.method !== 'POST') throw new ApiError(405, 'method_not_allowed');
  const game = url.searchParams.get('game') || '';
  const cfg = await config(db, game);
  // Gone (410) makes Trello drop a webhook nothing on the site listens to any more.
  if (!cfg || !trelloReady(env)) return new Response(null, { status: 410 });
  if (Number(request.headers.get('Content-Length') || 0) > 1000000) throw new ApiError(413, 'too_large');
  const text = await request.text();
  if (text.length > 1000000 || !(await signed(env.TRELLO_SECRET, text, cfg.callback, request.headers.get('X-Trello-Webhook'))))
    return json({ error: 'bad_signature' }, 401);
  let action;
  try {
    action = JSON.parse(text).action;
  } catch {
    return json({ ok: true });
  }
  const cardId = action?.data?.card?.id, who = String(action?.memberCreator?.username || action?.memberCreator?.fullName || 'trello').slice(0, 60);
  if (!cardId || !ID.test(cardId)) return json({ ok: true });
  const row = await db.prepare(`SELECT p.*,u.battletag FROM web_balance_proposals p JOIN web_users u ON u.id=p.user_id
    WHERE p.trello_card=? AND p.game_id=? AND p.deleted_at IS NULL`).bind(cardId, game).first();
  if (!row) return json({ ok: true });
  // A card deleted on the board: the next sync makes a new one.
  if (action.type === 'deleteCard') {
    await db.batch([db.prepare('UPDATE web_balance_proposals SET trello_card=NULL WHERE id=? AND trello_card=?').bind(row.id, cardId)]);
    return json({ ok: true });
  }
  const change = changeOf(cfg, row, action);
  if (!change) return json({ ok: true });
  await db.batch([
    db.prepare(`UPDATE web_balance_proposals SET ${change.sql} WHERE id=? AND deleted_at IS NULL AND trello_card=?`).bind(...change.values, row.id, cardId),
    db.prepare(`INSERT INTO web_audit(actor_id,game_id,action,target,details,created_at) SELECT NULL,?,?,?,?,? WHERE changes()>0`)
      .bind(game, change.action, String(row.battletag).slice(0, 160), `${row.id}: trello ${who}`, Date.now()),
  ]);
  return json({ ok: true });
}
