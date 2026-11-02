import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiError, json } from '../src/http.js';
import { webRoute } from '../src/web-router.js';
import { VOTING_MS } from '../src/web-balance.js';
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
const human = { kind: 'race', race: 'A196', text: 'Footmen cost 5 gold less.' };

test('only helpers and the developer see balance proposals', async t => {
  const env = await fixture(t);
  assert.equal((await call(env, '/balancevotes/list')).status, 401);
  for (const user of ['alice', 'moderator']) assert.equal((await call(env, '/balancevotes/list', { user })).status, 403, user);
  assert.equal((await post(env, 'alice', 'propose', human)).status, 403);
  assert.equal((await grant(env, 'alice', 'bob#1234', 'helper')).status, 403);
  const me = async user => (await (await call(env, '/auth/me', { user })).json()).balance;
  assert.deepEqual([await me('alice'), await me('moderator'), await me('admin'), await me('owner')], [null, null, 'developer', 'developer']);

  assert.equal((await grant(env, 'admin', 'alice#1234', 'developer')).status, 200);
  assert.equal((await read(env, 'alice')).access, 'developer');
  assert.equal(await me('alice'), 'developer');
  assert.equal((await grant(env, 'alice', '105', 'helper')).status, 200, 'a developer grants by account id');
  assert.equal((await read(env, 'bob')).access, 'helper');
  assert.equal((await grant(env, 'alice', 'moderator#1234', 'developer')).status, 403, 'only staff make developers');
  assert.equal((await grant(env, 'alice', 'nobody#1234', 'helper')).status, 404);
  assert.equal((await grant(env, 'alice', 'alice#1234', null)).status, 403);
  const { helpers } = await (await call(env, '/balancevotes/helpers', { user: 'bob' })).json();
  assert.deepEqual(helpers.map(h => [h.bt, h.role]), [['alice#1234', 'developer'], ['bob#1234', 'helper']]);
  const actions = env.db.prepare("SELECT action FROM web_audit WHERE action LIKE 'balance_role.%' ORDER BY rowid").all().map(r => r.action);
  assert.deepEqual(actions, ['balance_role.developer', 'balance_role.helper']);

  assert.equal((await grant(env, 'alice', 'bob#1234', null)).status, 200);
  assert.equal((await call(env, '/balancevotes/list', { user: 'bob' })).status, 403, 'revoked access is re-read');
});

test('helpers vote for a week; against needs a reason; the votes close it', async t => {
  const env = await fixture(t);
  for (const name of ['alice', 'bob', 'moderator']) await grant(env, 'admin', name + '#1234', 'helper');
  const { proposal } = await (await post(env, 'alice', 'propose', human)).json();
  assert.deepEqual([proposal.kind, proposal.code, proposal.open, proposal.mine, proposal.canVote], ['race', 'A196', true, true, false]);
  assert.ok(Math.abs(proposal.closes - proposal.at - VOTING_MS) < 1);
  const bonus = (await (await post(env, 'bob', 'propose', { kind: 'bonus', race: 'A196', code: 'hwtw', text: 'Too strong.' })).json()).proposal;
  for (const bad of [{ ...human, kind: 'hero' }, { ...human, race: 'x' }, { ...human, text: '' }, { kind: 'bonus', race: 'A196', text: 'x' }])
    assert.equal((await post(env, 'alice', 'propose', bad)).status, 400, JSON.stringify(bad));

  assert.equal((await post(env, 'alice', 'vote', { id: proposal.id, vote: 'for' })).status, 403, 'not on your own');
  assert.equal((await post(env, 'bob', 'vote', { id: proposal.id, vote: 'against' })).status, 400, 'against needs a reason');
  assert.equal((await post(env, 'bob', 'vote', { id: proposal.id, vote: 'against', comment: '  ' })).status, 400);
  assert.equal((await post(env, 'bob', 'vote', { id: proposal.id, vote: 'against', comment: 'Humans already win most.' })).status, 200);
  const voted = (await (await post(env, 'moderator', 'vote', { id: proposal.id, vote: 'for' })).json()).proposal;
  assert.deepEqual(voted.votes, { for: 1, against: 1 });
  assert.deepEqual(voted.ballots.map(b => [b.by, b.vote, b.comment]), [['moderator#1234', 'for', ''], ['bob#1234', 'against', 'Humans already win most.']]);
  assert.equal(voted.myVote, 'for');
  await post(env, 'bob', 'vote', { id: proposal.id, vote: 'for' });
  await post(env, 'alice', 'vote', { id: bonus.id, vote: 'for' });
  await post(env, 'moderator', 'vote', { id: bonus.id, vote: 'against', comment: 'No.' });
  await post(env, 'moderator', 'vote', { id: bonus.id, vote: null });
  assert.deepEqual((await read(env, 'bob', '?state=open')).proposals.map(p => [p.code, p.votes.for, p.votes.against, p.result]),
    [['hwtw', 1, 0, null], ['A196', 2, 0, null]]);

  env.db.prepare('UPDATE web_balance_proposals SET closes_at=? WHERE id=?').run(Date.now() - 1, proposal.id);
  assert.equal((await post(env, 'moderator', 'vote', { id: proposal.id, vote: 'against', comment: 'late' })).status, 409);
  assert.equal((await post(env, 'alice', 'delete', { id: proposal.id })).status, 409, 'closed proposals stay');
  const closed = (await read(env, 'bob', '?state=closed')).proposals;
  assert.deepEqual(closed.map(p => [p.id, p.open, p.result, p.canVote]), [[proposal.id, false, 'accepted', false]]);
  // A tie, or no votes at all, rejects.
  env.db.prepare('UPDATE web_balance_proposals SET closes_at=? WHERE id=?').run(Date.now() - 1, bonus.id);
  env.db.prepare("INSERT INTO web_balance_votes VALUES(?,?,-1,'meh',0,0)").run(bonus.id, '103');
  assert.equal((await (await call(env, `/balancevotes/get?id=${bonus.id}`, { user: 'bob' })).json()).proposal.result, 'rejected');
  assert.deepEqual((await read(env, 'bob', '?code=hwtw')).proposals.map(p => p.id), [bonus.id]);
});

test('the developer marks proposals and removes them', async t => {
  const env = await fixture(t);
  await grant(env, 'owner', 'alice#1234', 'helper');
  await grant(env, 'owner', 'bob#1234', 'developer');
  const { proposal } = await (await post(env, 'alice', 'propose', human)).json();
  assert.equal((await post(env, 'alice', 'verdict', { id: proposal.id, verdict: 'next' })).status, 403);
  assert.equal((await post(env, 'bob', 'verdict', { id: proposal.id, verdict: 'soon' })).status, 400);
  const marked = (await (await post(env, 'bob', 'verdict', { id: proposal.id, verdict: 'backlog', note: 'Needs new models.' })).json()).proposal;
  assert.deepEqual([marked.verdict.mark, marked.verdict.note, marked.verdict.by], ['backlog', 'Needs new models.', 'bob#1234']);
  assert.equal((await (await post(env, 'admin', 'verdict', { id: proposal.id, verdict: null })).json()).proposal.verdict, null);

  const other = (await (await post(env, 'bob', 'propose', human)).json()).proposal;
  assert.equal((await post(env, 'alice', 'delete', { id: other.id })).status, 403);
  assert.equal((await post(env, 'alice', 'delete', { id: proposal.id })).status, 200, 'the author takes it back while open');
  assert.equal((await post(env, 'admin', 'delete', { id: other.id })).status, 200);
  assert.deepEqual((await read(env, 'bob')).proposals, []);
  const actions = env.db.prepare("SELECT action FROM web_audit WHERE action LIKE 'balance.%' ORDER BY rowid").all().map(r => r.action);
  assert.deepEqual(actions, ['balance.backlog', 'balance.verdict_clear', 'balance.delete', 'balance.delete']);
});
