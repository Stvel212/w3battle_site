import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiError, json } from '../src/http.js';
import { webRoute } from '../src/web-router.js';
import { UNLIMITED } from '../src/web-balance.js';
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
const read = async (env, user, q = '') => (await call(env, '/balancevotes/list' + q, { user })).json();
const grant = (env, user, battletag, role) => post(env, user, 'helper', { battletag, role });
const card = { kind: 'shrine', code: 'A37V', before: '+20 Cold armor to all friendly heroes in map for 30s', shrine: { n: 'Ice Armor [Q]', l: ['+15 Cold armor', '+20 Cold armor', '+25  Cold armor\nfor 40s'] } };

test('a shrine ability card: its levels written as the text, no time limit, on a tab of its own', async t => {
  const env = await fixture(t);
  await grant(env, 'owner', 'alice#1234', 'helper');
  await grant(env, 'owner', 'bob#1234', 'helper');
  assert.equal((await post(env, 'moderator', 'propose', card)).status, 403, 'helpers and developers only');
  const p = (await (await post(env, 'alice', 'propose', { ...card, text: 'ignored', mode: 'concept', group: 'x' })).json()).proposal;
  assert.equal(p.text, 'Ice Armor [Q]\nLevel 1: +15 Cold armor\nLevel 2: +20 Cold armor\nLevel 3: +25 Cold armor / for 40s');
  assert.deepEqual(p.shrine, { n: 'Ice Armor [Q]', l: ['+15 Cold armor', '+20 Cold armor', '+25 Cold armor\nfor 40s'] });
  assert.equal(p.before, card.before, 'the effect now');
  assert.equal(p.kind, 'shrine');
  assert.equal(p.code, 'A37V');
  assert.equal(p.closes, UNLIMITED);
  assert.equal(p.mode, 'rebalance');
  assert.equal(p.group, '');
  assert.equal(p.perks, null);
  // Another helper may make a card for the same ability.
  assert.equal((await post(env, 'bob', 'propose', { ...card, shrine: { n: 'Ice Armor [Q]', l: ['+30 Cold armor'] } })).status, 200);
  await post(env, 'alice', 'propose', { kind: 'shrine', code: 'A37V', text: 'Ice Armor lasts 40s.' });
  const shrines = (await read(env, 'bob', '?shrines=1')).proposals, others = (await read(env, 'bob')).proposals, perks = (await read(env, 'bob', '?perks=1')).proposals;
  assert.equal(shrines.length, 2);
  assert.equal(others.length, 1, 'the Balance lists leave the cards out');
  assert.equal(others[0].shrine, null);
  assert.equal(perks.length, 0);
  // Likes, dislikes with a reason and comments, as any proposal.
  assert.equal((await post(env, 'alice', 'vote', { id: p.id, vote: 'for' })).status, 403, 'not on one\'s own');
  assert.equal((await post(env, 'bob', 'vote', { id: p.id, vote: 'against' })).status, 400, 'against needs a reason');
  const voted = await (await post(env, 'bob', 'vote', { id: p.id, vote: 'against', comment: 'too strong' })).json();
  assert.deepEqual(voted.proposal.votes, { for: 0, against: 1 });
  assert.equal((await post(env, 'admin', 'vote', { id: p.id, vote: 'for' })).status, 200);
  const noted = await (await post(env, 'bob', 'comment', { id: p.id, text: 'level 3 is a lot' })).json();
  assert.equal(noted.proposal.notes.length, 1);
  // The board, the comments and the bell mark it, so their links lead to this tab.
  const board = await (await call(env, '/devboard/list', { user: 'owner' })).json();
  assert.equal(board.proposals.find(x => x.id === p.id).shrine, true);
  const comments = await (await call(env, '/balancevotes/comments', { user: 'alice' })).json();
  assert.equal(comments.comments.find(c => c.proposal.id === p.id).proposal.shrine, true);
  const bell = await (await call(env, '/notify/list', { user: 'alice' })).json();
  assert.equal(bell.items.find(x => x.kind === 'vote' && x.proposal.id === p.id).proposal.shrine, true);
});

test('a shrine card\'s levels are checked', async t => {
  const env = await fixture(t);
  await grant(env, 'owner', 'alice#1234', 'helper');
  const bad = [{ n: 'Ice Armor', l: [] }, { n: 'Ice Armor', l: Array(10).fill('x') }, { n: 'Ice Armor', l: ['', ' '] }, { n: 'Ice Armor', l: ['x'.repeat(1001)] },
    { n: 'Ice Armor', l: [5] }, { n: 'Ice Armor', l: 'x' }, { n: '', l: ['x'] }, { l: ['x'] }, ['x'], 'x'];
  for (const shrine of bad) assert.equal((await post(env, 'alice', 'propose', { ...card, shrine })).status, 400, JSON.stringify(shrine));
  assert.equal((await post(env, 'alice', 'propose', { ...card, kind: 'ultimate' })).status, 400, 'shrine abilities only');
  assert.equal((await post(env, 'alice', 'propose', { ...card, kind: 'race', race: 'A196', code: 'A196' })).status, 400, 'not a race');
  assert.equal((await post(env, 'alice', 'propose', { ...card, kind: 'race', race: 'A196', code: 'A196', perks: { s: { A196: [{ t: 'cold', v: 5 }] } } })).status, 400, 'not with perks');
  const nine = await (await post(env, 'alice', 'propose', { ...card, shrine: { n: 'Ice Armor', l: Array.from({ length: 9 }, (_, i) => i === 4 ? '' : 'L' + i) } })).json();
  assert.equal(nine.proposal.shrine.l.length, 9, 'nine levels, an empty one kept');
  assert.equal(nine.proposal.text.split('\n')[5], 'Level 5: ');
});

test('only the card\'s author and the developers (admins and the owner too) edit or delete it', async t => {
  const env = await fixture(t);
  await grant(env, 'owner', 'alice#1234', 'helper');
  await grant(env, 'owner', 'bob#1234', 'helper');
  const make = async () => (await (await post(env, 'alice', 'propose', card)).json()).proposal;
  const p = await make(), next = { n: 'Ice Armor [Q]', l: ['+10 Cold armor', '+20 Cold armor'] };
  assert.equal(p.canEdit, true);
  const asBob = (await read(env, 'bob', '?shrines=1')).proposals[0], asAdmin = (await read(env, 'admin', '?shrines=1')).proposals[0];
  assert.equal(asBob.canEdit, false);
  assert.equal(asBob.canDelete, false);
  assert.equal(asAdmin.canEdit, true);
  assert.equal(asAdmin.canDelete, true);
  assert.equal((await post(env, 'bob', 'edit', { id: p.id, shrine: next })).status, 403, 'another helper');
  assert.equal((await post(env, 'moderator', 'edit', { id: p.id, shrine: next })).status, 403, 'a moderator without balance access');
  assert.equal((await post(env, 'alice', 'edit', { id: p.id, shrine: { n: 'Ice Armor', l: [] } })).status, 400);
  const edited = await (await post(env, 'alice', 'edit', { id: p.id, shrine: next, text: 'ignored' })).json();
  assert.equal(edited.proposal.text, 'Ice Armor [Q]\nLevel 1: +10 Cold armor\nLevel 2: +20 Cold armor');
  assert.equal(edited.proposal.before, card.before, 'the effect now stays');
  assert.ok(edited.proposal.edited);
  const byAdmin = await (await post(env, 'admin', 'edit', { id: p.id, shrine: { n: 'Ice Armor [Q]', l: ['+5 Cold armor'] } })).json();
  assert.equal(byAdmin.proposal.shrine.l.length, 1);
  assert.equal((await post(env, 'bob', 'delete', { id: p.id })).status, 403);
  assert.equal((await post(env, 'alice', 'delete', { id: p.id })).status, 200);
  const q = await make();
  assert.equal((await post(env, 'admin', 'delete', { id: q.id })).status, 200);
  assert.equal((await read(env, 'alice', '?shrines=1')).proposals.length, 0);
});

test('a new shrine ability: a name of the helper\'s own, an icon and a tier, its levels; edited and deleted as any card', async t => {
  const env = await fixture(t);
  await grant(env, 'owner', 'alice#1234', 'helper');
  await grant(env, 'owner', 'bob#1234', 'helper');
  const nova = { kind: 'shrine', code: 'NEW0', shrine: { n: 'Frost  Nova', i: 'A37V', t: 2, l: ['Deals 100 damage', 'Deals 200 damage'] } };
  for (const shrine of [{ ...nova.shrine, i: 'toolong' }, { ...nova.shrine, i: undefined }, { ...nova.shrine, t: 4 }, { ...nova.shrine, t: '2' }, { ...nova.shrine, n: ' ' }])
    assert.equal((await post(env, 'alice', 'propose', { ...nova, shrine })).status, 400, JSON.stringify(shrine));
  const p = (await (await post(env, 'alice', 'propose', nova)).json()).proposal;
  assert.deepEqual(p.shrine, { n: 'Frost Nova', i: 'A37V', t: 2, l: ['Deals 100 damage', 'Deals 200 damage'] });
  assert.equal(p.text, '{{{"n":"Frost Nova","i":"A37V"}}}\nNew E shrine ability: Frost Nova\nLevel 1: Deals 100 damage\nLevel 2: Deals 200 damage');
  assert.equal(p.closes, UNLIMITED);
  // An ability the map has keeps its own name and takes no icon or tier.
  const own = (await (await post(env, 'bob', 'propose', { ...card, shrine: { ...card.shrine, i: 'A37W', t: 3 } })).json()).proposal;
  assert.deepEqual(Object.keys(own.shrine), ['n', 'l']);
  assert.equal((await post(env, 'bob', 'edit', { id: p.id, shrine: { ...nova.shrine, n: 'Mine' } })).status, 403);
  const edited = (await (await post(env, 'alice', 'edit', { id: p.id, shrine: { ...nova.shrine, n: 'Ice Nova', i: 'A37W', t: 3 } })).json()).proposal;
  assert.deepEqual([edited.shrine.n, edited.shrine.i, edited.shrine.t], ['Ice Nova', 'A37W', 3]);
  assert.equal((await post(env, 'alice', 'edit', { id: p.id, shrine: { n: 'Ice Nova', l: ['x'] } })).status, 400, 'a new ability keeps its icon and tier');
  assert.equal((await read(env, 'bob', '?shrines=1')).proposals.filter(x => x.code === 'NEW0').length, 1);
  assert.equal((await post(env, 'admin', 'delete', { id: p.id })).status, 200);
});
