import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiError, json } from '../src/http.js';
import { webRoute } from '../src/web-router.js';
import { fixture, webRequest } from './web-auth-helpers.js';

async function call(env, path, options = {}) {
  const request = webRequest(path, options);
  try {
    return await webRoute(request, env, env.DB, new URL(request.url));
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return json({ error: error.message }, error.status);
  }
}
const post = (env, user, name, body) => call(env, '/balancevotes/' + name, { method: 'POST', user, body });
const BOARD = 'a'.repeat(24), NEXT = 'b'.repeat(24), TODO = 'c'.repeat(24), DONE = 'd'.repeat(24);

// A board with the lists To do, Next patch and Done; Backlog is made on connecting.
function fakeTrello(t) {
  const real = globalThis.fetch, trello = { cards: new Map(), lists: [], hooks: [], asked: [], n: 0 };
  t.after(() => { globalThis.fetch = real; });
  const id = () => (++trello.n).toString(16).padStart(24, 'e');
  globalThis.fetch = async (url, init = {}) => {
    const u = new URL(url), method = init.method || 'GET', body = init.body ? JSON.parse(init.body) : null;
    trello.asked.push([method, u.pathname, init.headers?.Authorization, init.headers?.['User-Agent']]);
    if (u.pathname === '/1/boards/AbCd1234') return Response.json({ id: BOARD, name: 'Balance', url: 'https://trello.com/b/AbCd1234/balance',
      lists: [{ id: TODO, name: 'To do' }, { id: NEXT, name: 'Next patch' }, { id: DONE, name: 'Done ✓' }] });
    if (u.pathname === '/1/lists' && method === 'POST') { const l = { id: id(), ...body }; trello.lists.push(l); return Response.json(l); }
    if (u.pathname === '/1/webhooks' && method === 'POST') { trello.hooks.push(body); return Response.json({ id: id() }); }
    if (u.pathname === '/1/cards' && method === 'POST') { const c = { id: id(), ...body }; trello.cards.set(c.id, c); return Response.json(c); }
    const card = /^\/1\/cards\/(\w+)$/.exec(u.pathname)?.[1];
    if (card && method === 'PUT') {
      if (!trello.cards.has(card)) return new Response('', { status: 404 });
      Object.assign(trello.cards.get(card), body);
      return Response.json(trello.cards.get(card));
    }
    return new Response('', { status: 500 });
  };
  return trello;
}

async function hook(env, payload, { secret = env.TRELLO_SECRET, game = 'survival-chaos' } = {}) {
  const body = JSON.stringify(payload), callback = `https://w3battle.net/trello/hook?game=${game}`;
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']);
  const mac = new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(body + callback)));
  const request = new Request(callback, { method: 'POST', body, headers: { 'Content-Type': 'application/json', 'X-Trello-Webhook': btoa(String.fromCharCode(...mac)) } });
  return webRoute(request, env, env.DB, new URL(request.url));
}
const moved = (card, from, to) => ({ action: { type: 'updateCard', memberCreator: { username: 'animon' },
  data: { card: { id: card }, listBefore: { id: from }, listAfter: { id: to } } } });

test('the balance section syncs with a Trello board both ways', async t => {
  const env = await fixture(t);
  const get = async id => (await (await call(env, '/balancevotes/get?id=' + id, { user: 'admin' })).json()).proposal;
  const { proposal } = await (await post(env, 'admin', 'propose', { kind: 'race', race: 'A196', text: 'Footmen cost 5 gold less.\nSecond line.' })).json();
  assert.equal((await post(env, 'admin', 'trello', { board: 'https://trello.com/b/AbCd1234/balance' })).status, 503, 'no secrets, no Trello');
  // Without a board nothing reaches Trello.
  assert.equal((await post(env, 'admin', 'verdict', { id: proposal.id, verdict: 'next' })).status, 200);
  Object.assign(env, { TRELLO_KEY: 'k', TRELLO_TOKEN: 'tok', TRELLO_SECRET: 'sec' });
  const trello = fakeTrello(t);
  assert.equal((await call(env, '/balancevotes/trello', { user: 'admin' })).status, 200);
  assert.equal((await post(env, 'alice', 'trello', { board: 'AbCd1234' })).status, 403);
  assert.equal((await post(env, 'admin', 'trello', { board: 'not a board' })).status, 400);
  const connected = await (await post(env, 'admin', 'trello', { board: 'https://trello.com/b/AbCd1234/balance' })).json();
  assert.deepEqual([connected.board.name, connected.board.hooked, connected.synced], ['Balance', true, 1]);
  assert.deepEqual(trello.lists.map(l => l.name), ['Backlog'], 'Next patch and Done are found by name');
  assert.equal(trello.hooks[0].callbackURL, 'https://w3battle.net/trello/hook?game=survival-chaos');
  assert.ok(trello.asked.every(([, , auth, agent]) => auth === 'OAuth oauth_consumer_key="k", oauth_token="tok"' && agent === 'w3battle-site'));
  // The proposal already marked for the next patch got its card.
  let p = await get(proposal.id);
  const cardId = p.trello.split('/').pop(), card = trello.cards.get(cardId);
  assert.deepEqual([card.idList, card.name], [NEXT, `#${proposal.id} [A196] Footmen cost 5 gold less.`]);
  assert.match(card.desc, new RegExp(`https://w3battle.net/balance#p${proposal.id}$`));

  // The site marks it done: the card moves to Done; Trello's echo of the move changes nothing.
  await post(env, 'admin', 'done', { id: proposal.id, done: true });
  assert.equal(card.idList, DONE);
  assert.equal((await hook(env, moved(cardId, NEXT, DONE))).status, 200);
  p = await get(proposal.id);
  assert.equal(p.done.by, 'admin#1234');

  // Moved back to Next patch on the board: done is taken back on the site.
  await hook(env, moved(cardId, DONE, NEXT));
  p = await get(proposal.id);
  assert.deepEqual([p.done, p.verdict.mark], [null, 'next']);
  // Moved to Backlog: the developer's mark follows, by Trello.
  const backlog = trello.lists[0].id;
  await hook(env, moved(cardId, NEXT, backlog));
  p = await get(proposal.id);
  assert.deepEqual([p.verdict.mark, p.verdict.by], ['backlog', null]);
  // Moved to Done on the board: done on the site, by Trello.
  await hook(env, moved(cardId, backlog, DONE));
  p = await get(proposal.id);
  assert.deepEqual([!!p.done, p.done.by], [true, null]);
  // Out of Done into another list: no longer done.
  await hook(env, moved(cardId, DONE, TODO));
  assert.equal((await get(proposal.id)).done, null);
  const audit = env.db.prepare("SELECT action,actor_id,details FROM web_audit WHERE details LIKE '%trello%' ORDER BY id").all();
  assert.deepEqual(audit.map(a => [a.action, a.actor_id]), [['balance.undone', null], ['balance.backlog', null], ['balance.done', null], ['balance.undone', null]]);
  assert.match(audit[0].details, /trello animon/);

  // A forged or foreign call changes nothing.
  assert.equal((await hook(env, moved(cardId, TODO, DONE), { secret: 'wrong' })).status, 401);
  assert.equal((await get(proposal.id)).done, null);
  assert.equal((await hook(env, moved(cardId, TODO, DONE), { game: 'nothing' })).status, 410);
  const head = new Request('https://w3battle.net/trello/hook?game=survival-chaos', { method: 'HEAD' });
  assert.equal((await webRoute(head, env, env.DB, new URL(head.url))).status, 200);

  // Won't fix archives the card; deleting the proposal too; editing renames it.
  const list = card.idList;
  await post(env, 'admin', 'edit', { id: proposal.id, text: 'Footmen cost 10 gold less.' });
  assert.equal(card.name, `#${proposal.id} [A196] Footmen cost 10 gold less.`);
  assert.equal(card.idList, list, 'the edit itself does not move it');
  await post(env, 'admin', 'verdict', { id: proposal.id, verdict: 'wontfix' });
  assert.equal(card.closed, true);
  await post(env, 'admin', 'verdict', { id: proposal.id, verdict: 'backlog' });
  assert.deepEqual([card.closed, card.idList], [false, backlog]);
  // A card deleted on the board is made anew by the next sync.
  await hook(env, { action: { type: 'deleteCard', data: { card: { id: cardId } } } });
  assert.equal((await get(proposal.id)).trello, null);
  trello.cards.delete(cardId);
  const sync = await (await post(env, 'admin', 'trello-sync', {})).json();
  assert.deepEqual([sync.synced, sync.total], [1, 1]);
  const again = (await get(proposal.id)).trello.split('/').pop();
  assert.notEqual(again, cardId);
  assert.equal(trello.cards.get(again).idList, backlog);
  await post(env, 'admin', 'delete', { id: proposal.id });
  assert.equal(trello.cards.get(again).closed, true);
});
