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
const bv = async (env, user, name, body) => (await call(env, '/balancevotes/' + name, { method: 'POST', user, body })).json();
const bell = async (env, user) => (await call(env, '/notify/list', { user })).json();
const kinds = d => d.items.map(i => [i.kind, i.by]);

test('the bell shows what others did to my proposals and comments, and counts what is new', async t => {
  const env = await fixture(t);
  await bv(env, 'owner', 'helper', { battletag: 'alice#1234', role: 'helper' });
  await bv(env, 'owner', 'helper', { battletag: 'moderator#1234', role: 'helper' });
  await bv(env, 'owner', 'helper', { battletag: 'bob#1234', role: 'developer' });
  assert.equal((await call(env, '/notify/list')).status, 401);
  assert.deepEqual(await bell(env, 'alice'), { items: [], unseen: 0, seen: 0 });

  const p = (await bv(env, 'alice', 'propose', { kind: 'race', race: 'A196', text: 'Cheaper footmen' })).proposal;
  const theirs = (await bv(env, 'moderator', 'propose', { kind: 'race', race: 'A196', text: 'Faster footmen' })).proposal;
  await bv(env, 'alice', 'comment', { id: p.id, text: 'My own note.' });
  await bv(env, 'moderator', 'vote', { id: p.id, vote: 'against', comment: 'Too cheap.' });
  await bv(env, 'moderator', 'comment', { id: p.id, text: 'Also slow.' });
  // alice answers on another proposal; moderator answers her there.
  const mine = (await bv(env, 'alice', 'comment', { id: theirs.id, text: 'Agree.' })).proposal.notes[0];
  await bv(env, 'moderator', 'comment', { id: theirs.id, text: 'Thanks.', replyTo: 'n:' + mine.id });
  await bv(env, 'bob', 'verdict', { id: p.id, verdict: 'next', note: '' });

  let d = await bell(env, 'alice');
  assert.deepEqual(kinds(d).sort(), [['comment', 'moderator#1234'], ['reply', 'moderator#1234'], ['verdict', 'bob#1234'], ['vote', 'moderator#1234']].sort());
  assert.equal(d.items.find(i => i.kind === 'vote').vote, 'against');
  assert.equal(d.items.find(i => i.kind === 'reply').proposal.id, theirs.id);
  assert.equal(d.unseen, 4);
  // What I did myself never rings; the other helper sees only alice's comment on his proposal.
  assert.deepEqual(kinds(await bell(env, 'moderator')), [['comment', 'alice#1234']]);

  assert.equal((await call(env, '/notify/seen', { method: 'POST', user: 'alice', body: { at: Math.max(...d.items.map(i => i.at)) } })).status, 200);
  d = await bell(env, 'alice');
  assert.deepEqual([d.unseen, d.items.length], [0, 4]);
  await bv(env, 'bob', 'done', { id: p.id, done: true, patch: '1.60' });
  d = await bell(env, 'alice');
  assert.deepEqual([d.unseen, d.items[0].kind, d.items[0].text], [1, 'done', '1.60']);

  // Access taken away hides it all.
  await bv(env, 'owner', 'helper', { battletag: 'alice#1234', role: null });
  assert.deepEqual((await bell(env, 'alice')).items, []);
});

test('every player hears of their race builds marked useful', async t => {
  const env = await fixture(t);
  const build = { race: 'A196', version: '1.59a', title: 'Templar tower', bonuses: ['hwtw'], note: '', stages: [{ until: 0, note: 'Late', items: [] }] };
  const { build: b } = await (await call(env, '/racebuilds/save', { method: 'POST', user: 'alice', body: build })).json();
  await call(env, '/racebuilds/vote', { method: 'POST', user: 'bob', body: { id: b.id, useful: true } });
  const d = await bell(env, 'alice');
  assert.deepEqual(d.items.map(i => [i.kind, i.by, i.build.title]), [['useful', 'bob#1234', 'Templar tower']], 'no balance access needed');
  assert.equal(d.unseen, 1);
  assert.deepEqual((await bell(env, 'bob')).items, [], 'the one who marked hears nothing');
});
