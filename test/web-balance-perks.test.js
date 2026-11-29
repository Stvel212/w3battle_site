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
const set = { s: { hwtw: [{ t: 'fire', v: 10 }], A196: [{ t: 'dmg', v: 5, r: 'A19G' }, { t: 'cold', v: -5 }] }, n: { hwtw: 'Templar Order' } };
const card = { kind: 'race', race: 'A196', perks: set };

test('a helper has one set of perks a race, written from its perks and voted on as a whole without a time limit', async t => {
  const env = await fixture(t);
  await grant(env, 'owner', 'alice#1234', 'helper');
  await grant(env, 'owner', 'bob#1234', 'helper');
  assert.equal((await post(env, 'moderator', 'propose', card)).status, 403, 'helpers and developers only');
  const made = await (await post(env, 'alice', 'propose', { ...card, text: 'ignored', mode: 'concept', group: 'x' })).json();
  const p = made.proposal;
  assert.equal(p.text, '+5% damage to Undead\n-5% to Cold Resistance\nTemplar Order: +10% to Fire Resistance', 'the race first');
  assert.deepEqual(Object.keys(p.perks.s), ['A196', 'hwtw']);
  assert.equal(p.closes, UNLIMITED);
  assert.equal(p.mode, 'rebalance');
  assert.equal(p.group, '');
  assert.equal((await post(env, 'alice', 'propose', card)).status, 409, 'one set a race');
  assert.equal((await post(env, 'alice', 'propose', { ...card, race: 'A197', perks: { s: { A197: [{ t: 'txt', s: 'Grunts  +2 armor' }] } } })).status, 200, 'another race');
  assert.equal((await post(env, 'bob', 'propose', { kind: 'bonus', race: 'A196', code: 'hwtw', perks: set })).status, 400, 'a set is for a race');
  await post(env, 'alice', 'propose', { kind: 'race', race: 'A196', text: 'Footmen cost 5 gold less.' });
  const sets = (await read(env, 'bob', '?perks=1')).proposals, others = (await read(env, 'bob')).proposals;
  assert.equal(sets.length, 2);
  assert.equal(sets.find(x => x.race === 'A197').text, 'Grunts +2 armor', 'own words, spaces collapsed');
  assert.equal(others.length, 1);
  assert.equal(others[0].perks, null);
  // Votes: against still needs a reason; the voting never closes.
  assert.equal((await post(env, 'bob', 'vote', { id: p.id, vote: 'against' })).status, 400);
  const voted = await (await post(env, 'bob', 'vote', { id: p.id, vote: 'against', comment: 'too strong' })).json();
  assert.deepEqual(voted.proposal.votes, { for: 0, against: 1 });
  assert.equal(voted.proposal.open, true);
  // It is on the developers' board as any open proposal, and the board, the comments and the bell mark it.
  const board = await (await call(env, '/devboard/list', { user: 'owner' })).json();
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
  const one = (perk) => ({ s: { A196: [perk] } });
  const bad = [{ s: {} }, { s: { A196: [] } }, one({ t: 'cold', v: 0 }), one({ t: 'cold', v: 2.5 }), one({ t: 'cold', v: 1001 }), one({ t: 'ice', v: 5 }),
    one({ t: 'dmg', v: 5 }), one({ t: 'dmg', v: 5, r: 'XXXX' }), one({ t: 'cold', v: 5, r: 'A196' }), one({ t: 'txt', s: '' }), one({ t: 'txt', s: 'x'.repeat(121) }),
    { s: { A196: Array.from({ length: 13 }, () => ({ t: 'fire', v: 1 })) } }, { s: { toolong: [{ t: 'fire', v: 1 }] } }, [{ t: 'cold', v: 5 }], 'cold'];
  for (const perks of bad) assert.equal((await post(env, 'bob', 'propose', { ...card, perks })).status, 400, JSON.stringify(perks));
  const p = (await (await post(env, 'alice', 'propose', { ...card, perks: { s: { A196: [{ t: 'cold', v: -1000 }, { t: 'dmg', v: 250, r: 'A19J' }] } } })).json()).proposal;
  assert.equal(p.text, "-1000% to Cold Resistance\n+250% damage to Kul'Tiras", 'any range up to the cap');
  const next = { s: { A196: [{ t: 'cold', v: -5 }], hwtw: [{ t: 'txt', s: 'Knights +1 armor' }] }, n: { hwtw: 'Templar Order' } };
  assert.equal((await post(env, 'bob', 'edit', { id: p.id, perks: next })).status, 403, 'another helper');
  assert.equal((await post(env, 'alice', 'edit', { id: p.id, perks: { s: { A196: [] } } })).status, 400, 'a set keeps one perk at least');
  const edited = await (await post(env, 'alice', 'edit', { id: p.id, perks: next, text: 'ignored' })).json();
  assert.equal(edited.proposal.text, '-5% to Cold Resistance\nTemplar Order: Knights +1 armor');
  const dev = await (await post(env, 'owner', 'edit', { id: p.id, perks: { s: { hwtw: [{ t: 'dmg', v: -3, r: 'A19J' }] } } })).json();
  assert.equal(dev.proposal.text, "hwtw: -3% damage to Kul'Tiras", 'a bonus without its name keeps its code');
  // Several clicks in a row are not stopped by the proposals' own rate.
  for (let i = 1; i <= 12; i++) assert.equal((await post(env, 'alice', 'edit', { id: p.id, perks: one({ t: 'fire', v: i }) })).status, 200, 'edit ' + i);
});

test('a card of the first version (one subject, a list) reads as a set of that subject', async t => {
  const env = await fixture(t);
  await grant(env, 'owner', 'alice#1234', 'helper');
  const p = (await (await post(env, 'alice', 'propose', card)).json()).proposal;
  env.db.prepare("UPDATE web_balance_proposals SET kind='bonus',code='hwtw',perks=? WHERE id=?").run(JSON.stringify([{ t: 'fire', v: 10 }]), p.id);
  const old = (await read(env, 'alice', '?perks=1')).proposals[0];
  assert.deepEqual(old.perks, { s: { hwtw: [{ t: 'fire', v: 10 }] }, n: {} });
  const edited = await (await post(env, 'alice', 'edit', { id: p.id, perks: { s: { hwtw: [{ t: 'fire', v: 15 }] }, n: { hwtw: 'Templar Order' } } })).json();
  assert.equal(edited.proposal.text, 'Templar Order: +15% to Fire Resistance');
});
