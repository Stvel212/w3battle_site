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
const BOARD = 'a'.repeat(24), BALANCE = 'b'.repeat(24), V160 = 'c'.repeat(24), NEXT = 'd'.repeat(24), RED = 'f'.repeat(24);

// The developers' board: lists by version and a Balance list; a Next patch label, no Backlog label yet.
function fakeTrello(t) {
  const real = globalThis.fetch, trello = { cards: new Map(), lists: [], labels: [], hooks: [], asked: [], n: 0 };
  t.after(() => { globalThis.fetch = real; });
  const id = () => (++trello.n).toString(16).padStart(24, 'e');
  globalThis.fetch = async (url, init = {}) => {
    const u = new URL(url), method = init.method || 'GET', body = init.body ? JSON.parse(init.body) : null;
    trello.asked.push([method, u.pathname, init.headers?.Authorization, init.headers?.['User-Agent']]);
    if (u.pathname === '/1/boards/AbCd1234') return Response.json({ id: BOARD, name: 'Survival Chaos Reborn', url: 'https://trello.com/b/AbCd1234/scr',
      lists: [{ id: V160, name: '1.6' }, { id: BALANCE, name: 'Balance' }], labels: [{ id: RED, name: '', color: 'red' }, { id: NEXT, name: 'Next patch', color: 'green' }] });
    if (u.pathname === `/1/boards/${BOARD}/labels`) return Response.json([{ id: RED, name: '' }, { id: NEXT, name: 'Next patch' }, ...trello.labels]);
    if (u.pathname === `/1/boards/${BOARD}/cards`) return Response.json([...trello.cards.values()].filter(c => !c.closed).map(c => ({ id: c.id, name: c.name })));
    if (u.pathname === '/1/lists' && method === 'POST') { const l = { id: id(), ...body }; trello.lists.push(l); return Response.json(l); }
    if (u.pathname === '/1/labels' && method === 'POST') { const l = { id: id(), ...body }; trello.labels.push(l); return Response.json(l); }
    if (u.pathname === '/1/webhooks' && method === 'POST') { trello.hooks.push(body); return Response.json({ id: id() }); }
    if (u.pathname === '/1/cards' && method === 'POST') {
      const c = { id: id(), ...body, idLabels: body.idLabels ? body.idLabels.split(',') : [] };
      trello.cards.set(c.id, c);
      return Response.json(c);
    }
    const card = trello.cards.get(/^\/1\/cards\/(\w+)$/.exec(u.pathname)?.[1]);
    if (!card) return new Response('', { status: u.pathname.startsWith('/1/cards/') ? 404 : 500 });
    if (method === 'GET') return Response.json({ id: card.id, idLabels: card.idLabels });
    if (method === 'PUT') {
      Object.assign(card, body, 'idLabels' in body ? { idLabels: body.idLabels ? body.idLabels.split(',') : [] } : {});
      return Response.json(card);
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
const member = { username: 'animon' };
const checked = (card, done) => ({ action: { type: 'updateCard', memberCreator: member, data: { card: { id: card, dueComplete: done }, old: { dueComplete: !done } } } });
const labelled = (card, label) => ({ action: { type: 'addLabelToCard', memberCreator: member, data: { card: { id: card }, label: { id: label } } } });
const moved = (card, from, to) => ({ action: { type: 'updateCard', memberCreator: member, data: { card: { id: card }, listBefore: { id: from }, listAfter: { id: to }, old: { idList: from } } } });

test('the balance section syncs with the Trello board both ways: the Balance list, labels and the check mark', async t => {
  const env = await fixture(t);
  const get = async id => (await (await call(env, '/balancevotes/get?id=' + id, { user: 'admin' })).json()).proposal;
  const { proposal } = await (await post(env, 'admin', 'propose', { kind: 'race', race: 'A196', text: 'Footmen cost 5 gold less.\nSecond line.' })).json();
  assert.equal((await post(env, 'admin', 'trello', { board: 'https://trello.com/b/AbCd1234/scr' })).status, 503, 'no secrets, no Trello');
  // Without a board nothing reaches Trello.
  assert.equal((await post(env, 'admin', 'verdict', { id: proposal.id, verdict: 'next' })).status, 200);
  Object.assign(env, { TRELLO_KEY: 'k', TRELLO_TOKEN: 'tok', TRELLO_SECRET: 'sec' });
  const trello = fakeTrello(t);
  assert.equal((await call(env, '/balancevotes/trello', { user: 'admin' })).status, 200);
  assert.equal((await post(env, 'alice', 'trello', { board: 'AbCd1234' })).status, 403);
  assert.equal((await post(env, 'admin', 'trello', { board: 'not a board' })).status, 400);
  const connected = await (await post(env, 'admin', 'trello', { board: 'https://trello.com/b/AbCd1234/scr' })).json();
  assert.deepEqual([connected.board.name, connected.board.hooked, connected.synced], ['Survival Chaos Reborn', true, 1]);
  assert.deepEqual([trello.lists, trello.labels.map(l => [l.name, l.color])], [[], [['Backlog', 'yellow']]], 'the Balance list and Next patch label are found');
  const BACKLOG = trello.labels[0].id;
  assert.equal(trello.hooks[0].callbackURL, 'https://w3battle.net/trello/hook?game=survival-chaos');
  assert.ok(trello.asked.every(([, , auth, agent]) => auth === 'OAuth oauth_consumer_key="k", oauth_token="tok"' && agent === 'w3battle-site'));
  // The proposal already marked for the next patch got its card in Balance, labelled.
  let p = await get(proposal.id);
  const cardId = p.trello.split('/').pop(), card = trello.cards.get(cardId);
  assert.deepEqual([card.idList, card.idLabels, card.dueComplete, card.name], [BALANCE, [NEXT], false, 'Human: Footmen cost 5 gold less.']);
  assert.equal(card.desc, 'Footmen cost 5 gold less.\nSecond line.', 'the change only');

  // The developer moves it to 1.6 and adds a red label of their own: both stay.
  card.idList = V160, card.idLabels.push(RED);
  assert.equal((await hook(env, moved(cardId, BALANCE, V160))).status, 200);
  // The site marks it done: the card is checked; Trello's echo changes nothing.
  await post(env, 'admin', 'done', { id: proposal.id, done: true, patch: '1.60' });
  const P160 = trello.labels.find(l => l.name === '1.60')?.id;
  assert.ok(P160, 'the patch label is made');
  assert.deepEqual([card.dueComplete, card.idList, card.idLabels], [true, V160, [RED, NEXT, P160]]);
  // Another patch: its label replaces the first; the same patch again reuses the board's label.
  await post(env, 'admin', 'done', { id: proposal.id, done: true, patch: '1.61' });
  const P161 = trello.labels.find(l => l.name === '1.61').id;
  assert.deepEqual(card.idLabels, [RED, NEXT, P161]);
  await post(env, 'admin', 'done', { id: proposal.id, done: true, patch: '1.60' });
  assert.deepEqual([card.idLabels, trello.labels.length], [[RED, NEXT, P160], 3]);
  await hook(env, checked(cardId, true));
  p = await get(proposal.id);
  assert.equal(p.done.by, 'admin#1234');

  // Unchecked on the board: done is taken back on the site.
  await hook(env, checked(cardId, false));
  assert.equal((await get(proposal.id)).done, null);
  // The Backlog label added: the developer's mark follows, by Trello.
  await hook(env, labelled(cardId, BACKLOG));
  p = await get(proposal.id);
  assert.deepEqual([p.verdict.mark, p.verdict.by], ['backlog', null]);
  // Another label means nothing to the site.
  await hook(env, labelled(cardId, RED));
  // Checked on the board: done on the site, by Trello.
  await hook(env, checked(cardId, true));
  p = await get(proposal.id);
  assert.deepEqual([!!p.done, p.done.by], [true, null]);
  const audit = env.db.prepare("SELECT action,actor_id,details FROM web_audit WHERE details LIKE '%trello%' ORDER BY id").all();
  assert.deepEqual(audit.map(a => [a.action, a.actor_id]), [['balance.undone', null], ['balance.backlog', null], ['balance.done', null]]);
  assert.match(audit[0].details, /trello animon/);

  // A forged or foreign call changes nothing.
  assert.equal((await hook(env, checked(cardId, false), { secret: 'wrong' })).status, 401);
  assert.ok((await get(proposal.id)).done);
  assert.equal((await hook(env, checked(cardId, false), { game: 'nothing' })).status, 410);
  const head = new Request('https://w3battle.net/trello/hook?game=survival-chaos', { method: 'HEAD' });
  assert.equal((await webRoute(head, env, env.DB, new URL(head.url))).status, 200);

  // Editing renames the card and leaves its mark alone; the site's mark swaps the label only.
  card.idLabels = [RED];
  await post(env, 'admin', 'edit', { id: proposal.id, text: 'Footmen cost 10 gold less.' });
  assert.deepEqual([card.name, card.idLabels], ['Human: Footmen cost 10 gold less.', [RED]]);
  await post(env, 'admin', 'done', { id: proposal.id, done: false });
  await post(env, 'admin', 'verdict', { id: proposal.id, verdict: 'next' });
  assert.deepEqual([card.dueComplete, card.idLabels, card.idList], [false, [RED, NEXT, P160], V160], 'the patch label stays with the patch');
  // Won't fix archives the card; a mark again brings it back.
  await post(env, 'admin', 'verdict', { id: proposal.id, verdict: 'wontfix' });
  assert.equal(card.closed, true);
  await post(env, 'admin', 'verdict', { id: proposal.id, verdict: 'backlog' });
  assert.deepEqual([card.closed, card.idLabels], [false, [RED, BACKLOG, P160]]);
  // A card deleted on the board is made anew in Balance by the next sync.
  await hook(env, { action: { type: 'deleteCard', data: { card: { id: cardId } } } });
  assert.equal((await get(proposal.id)).trello, null);
  trello.cards.delete(cardId);
  // A first-version card no proposal links to (a double Connect) is archived; the board's own cards stay.
  trello.cards.set('9'.repeat(24), { id: '9'.repeat(24), name: '#7 [A196] Old twin' });
  trello.cards.set('8'.repeat(24), { id: '8'.repeat(24), name: 'Fel Orc' });
  const sync = await (await post(env, 'admin', 'trello-sync', {})).json();
  assert.deepEqual([sync.synced, sync.total, sync.archived], [1, 1, 1]);
  assert.deepEqual([trello.cards.get('9'.repeat(24)).closed, trello.cards.get('8'.repeat(24)).closed], [true, undefined]);
  const again = trello.cards.get((await get(proposal.id)).trello.split('/').pop());
  assert.deepEqual([again.idList, again.idLabels], [BALANCE, [BACKLOG, P160]]);
  await post(env, 'admin', 'delete', { id: proposal.id });
  assert.equal(again.closed, true);
});

test('a card shows the change only: the title from the card text, no markup', async () => {
  const { plainText } = await import('../src/web-trello.js');
  assert.deepEqual(plainText('{{{"n":"Ashmaw","i":"U00C"}}}\n|cffffcc00Damage:|r 40<br>Armor &amp; HP<span class="x">+5</span>'),
    { title: 'Ashmaw', text: 'Damage: 40\nArmor & HP+5' });
  assert.deepEqual(plainText('[T1] Murloc Alpha\nHP: 500'), { title: 'Murloc Alpha', text: '[T1] Murloc Alpha\nHP: 500' });
});

test('a card describes the changed lines only: the old struck through, the new bold', async () => {
  const { changes, plainText } = await import('../src/web-trello.js');
  const before = plainText('{{{"n":"High Population","i":"R00A"}}}\nGives: extra units<br>Lv3: Extra Scout gains Open Wounds<br>Lv4: Extra Stalker<br>Cost: 450');
  const after = plainText('{{{"n":"High Population","i":"R00A"}}}\nGives: extra units<br>Lv3: 2 Murloc Scout and 1 Murloc Stalker<br>Lv4: 2 Murloc Scout<br>Cost: 450<br>Research: 80');
  assert.equal(changes(before, after),
    '~~Lv3: Extra Scout gains Open Wounds~~\n~~Lv4: Extra Stalker~~\n**Lv3: 2 Murloc Scout and 1 Murloc Stalker**\n**Lv4: 2 Murloc Scout**\n\n**Research: 80**');
  assert.equal(changes(plainText('{{{"n":"Old"}}}\nA'), plainText('{{{"n":"New"}}}\nA')), '~~Old~~\n**New**', 'a new name');
  assert.equal(changes(plainText(''), plainText('All new\nunit')), 'All new\nunit', 'no before: all of it');
});
