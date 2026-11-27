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
const card = { kind: 'race', race: 'A196', perks: [{ t: 'dmg', v: 5, r: 'A19G' }, { t: 'cold', v: -5 }] };

test('a perk card is written from its perks, voted on without a time limit and kept apart from the other proposals', async t => {
  const env = await fixture(t);
  await grant(env, 'owner', 'alice#1234', 'helper');
  await grant(env, 'owner', 'bob#1234', 'helper');
  assert.equal((await post(env, 'moderator', 'propose', card)).status, 403, 'helpers and developers only');
  const made = await (await post(env, 'alice', 'propose', { ...card, text: 'ignored', mode: 'concept', group: 'x' })).json();
  const p = made.proposal;
  assert.equal(p.text, '+5% damage to Undead\n-5% to Cold Resistance');
  assert.deepEqual(p.perks, card.perks);
  assert.equal(p.closes, UNLIMITED);
  assert.equal(p.mode, 'rebalance');
  assert.equal(p.group, '');
  await post(env, 'alice', 'propose', { kind: 'race', race: 'A196', text: 'Footmen cost 5 gold less.' });
  const perks = (await read(env, 'bob', '?perks=1')).proposals, others = (await read(env, 'bob')).proposals;
  assert.deepEqual(perks.map(x => x.id), [p.id]);
  assert.equal(others.length, 1);
  assert.equal(others[0].perks, null);
  // A bonus gets one too; a hero does not.
  const bonus = await (await post(env, 'bob', 'propose', { kind: 'bonus', race: 'A196', code: 'hwtw', perks: [{ t: 'fire', v: 10 }] })).json();
  assert.equal(bonus.proposal.text, '+10% to Fire Resistance');
  assert.equal((await post(env, 'bob', 'propose', { kind: 'hero', race: 'A196', code: 'Hpal', perks: [{ t: 'fire', v: 10 }] })).status, 400);
  // Votes: against still needs a reason; the voting never closes.
  assert.equal((await post(env, 'bob', 'vote', { id: p.id, vote: 'against' })).status, 400);
  const voted = await (await post(env, 'bob', 'vote', { id: p.id, vote: 'against', comment: 'too strong' })).json();
  assert.deepEqual(voted.proposal.votes, { for: 0, against: 1 });
  assert.equal(voted.proposal.open, true);
  // It is on the developers' board as any open proposal.
  const board = await (await call(env, '/devboard/list', { user: 'owner' })).json();
  assert.ok(board.proposals.some(x => x.id === p.id && x.text === p.text));
  // The board, the comments page and the bell mark it, so their links open the perks tab.
  assert.equal(board.proposals.find(x => x.id === p.id).perks, true);
  const comments = await (await call(env, '/balancevotes/comments', { user: 'alice' })).json();
  assert.equal(comments.comments.find(c => c.proposal.id === p.id).proposal.perks, true);
  const bell = await (await call(env, '/notify/list', { user: 'alice' })).json();
  assert.equal(bell.items.find(x => x.kind === 'vote' && x.proposal.id === p.id).proposal.perks, true);
});

test('perks are checked, and only the author or a developer changes them', async t => {
  const env = await fixture(t);
  await grant(env, 'owner', 'alice#1234', 'helper');
  await grant(env, 'owner', 'bob#1234', 'helper');
  const bad = [[], [{ t: 'cold', v: 0 }], [{ t: 'cold', v: 2.5 }], [{ t: 'cold', v: 1001 }], [{ t: 'ice', v: 5 }], [{ t: 'dmg', v: 5 }],
    [{ t: 'dmg', v: 5, r: 'XXXX' }], [{ t: 'cold', v: 5, r: 'A196' }], Array.from({ length: 13 }, () => ({ t: 'fire', v: 1 })), 'cold'];
  for (const perks of bad) assert.equal((await post(env, 'alice', 'propose', { ...card, perks })).status, 400, JSON.stringify(perks));
  assert.equal((await post(env, 'alice', 'propose', { ...card, perks: [{ t: 'cold', v: -1000 }, { t: 'dmg', v: 250, r: 'A19J' }] })).status, 200, 'any range up to the cap');
  const p = (await (await post(env, 'alice', 'propose', card)).json()).proposal;
  const next = [{ t: 'cold', v: -5 }, { t: 'fire', v: 15 }];
  assert.equal((await post(env, 'bob', 'edit', { id: p.id, perks: next })).status, 403, 'another helper');
  assert.equal((await post(env, 'alice', 'edit', { id: p.id, perks: [] })).status, 400, 'a card keeps one perk at least');
  const edited = await (await post(env, 'alice', 'edit', { id: p.id, perks: next, text: 'ignored' })).json();
  assert.equal(edited.proposal.text, '-5% to Cold Resistance\n+15% to Fire Resistance');
  assert.deepEqual(edited.proposal.perks, next);
  const dev = await (await post(env, 'owner', 'edit', { id: p.id, perks: [{ t: 'dmg', v: -3, r: 'A19J' }] })).json();
  assert.equal(dev.proposal.text, "-3% damage to Kul'Tiras");
  // Several clicks in a row are not stopped by the proposals' own rate.
  for (let i = 1; i <= 12; i++) assert.equal((await post(env, 'alice', 'edit', { id: p.id, perks: [{ t: 'fire', v: i }] })).status, 200, 'edit ' + i);
});
