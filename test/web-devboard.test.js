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
const post = (env, user, path, body) => call(env, path, { method: 'POST', user, body });
const board = async (env, user, q = '') => (await call(env, '/devboard/list' + q, { user })).json();
const save = async (env, user, body) => (await post(env, user, '/devboard/save', body)).json();
const grant = (env, user, battletag, role) => post(env, user, '/balancevotes/helper', { battletag, role });
const human = { kind: 'race', race: 'A196', text: 'Footmen cost 5 gold less.' };

test('only the balance developers, admins and the owner open the board', async t => {
  const env = await fixture(t);
  await grant(env, 'owner', 'alice#1234', 'helper');
  await grant(env, 'owner', 'bob#1234', 'developer');
  assert.equal((await call(env, '/devboard/list')).status, 401);
  for (const user of ['alice', 'moderator']) {
    assert.equal((await call(env, '/devboard/list', { user })).status, 403, user);
    assert.equal((await post(env, user, '/devboard/save', { title: 'x' })).status, 403, user);
  }
  for (const user of ['bob', 'admin', 'owner']) assert.equal((await call(env, '/devboard/list', { user })).status, 200, user);
  assert.equal((await board(env, 'bob')).canChangelog, false, 'a developer who is not an admin copies the notes');
  assert.equal((await board(env, 'admin')).canChangelog, true);
  // Access taken away is re-read on the next call.
  await grant(env, 'owner', 'bob#1234', null);
  assert.equal((await call(env, '/devboard/list', { user: 'bob' })).status, 403);
});

test('developers make, edit, finish and delete plans and notes', async t => {
  const env = await fixture(t);
  await grant(env, 'owner', 'bob#1234', 'developer');
  const plan = (await save(env, 'bob', { title: '  New  shrine ', text: 'Heals\r\nallies  ', patch: '1.60', section: 'races', race: 'A196', sub: 'Balance Changes', color: 'green' })).card;
  assert.deepEqual([plan.kind, plan.title, plan.text, plan.patch, plan.section, plan.race, plan.sub, plan.color, plan.by, plan.done],
    ['plan', 'New shrine', 'Heals\nallies', '1.60', 'races', 'A196', 'Balance Changes', 'green', 'bob#1234', null]);
  const note = (await save(env, 'admin', { kind: 'note', title: 'Ask about the map size', section: 'global', race: 'A196' })).card;
  assert.deepEqual([note.kind, note.race, note.patch], ['note', '', ''], 'a race only goes with the races section');
  for (const bad of [{}, { title: 'x', kind: 'idea' }, { title: 'x', section: 'buffs' }, { title: 'x', color: 'pink' },
    { title: 'x', patch: '1.60!' }, { title: 'x', section: 'races' }, { title: 'x'.repeat(201) }, { title: 'x', text: 'a\x01' }])
    assert.equal((await post(env, 'bob', '/devboard/save', bad)).status, 400, JSON.stringify(bad));

  // Any developer edits any card; an edit over a newer one is refused.
  const edited = (await save(env, 'admin', { ...plan, id: plan.id, title: 'Shrine of life', updated: plan.updated })).card;
  assert.deepEqual([edited.title, edited.editedBy, edited.by], ['Shrine of life', 'admin#1234', 'bob#1234']);
  assert.equal((await post(env, 'bob', '/devboard/save', { ...plan, id: plan.id, updated: plan.updated })).status, 409);

  const done = (await (await post(env, 'bob', '/devboard/done', { id: plan.id, done: true, patch: '1.61' })).json()).card;
  assert.deepEqual([typeof done.done, done.patch], ['number', '1.61']);
  assert.equal((await (await post(env, 'bob', '/devboard/done', { id: plan.id, done: false })).json()).card.done, null);
  assert.equal((await post(env, 'bob', '/devboard/done', { id: plan.id, done: 'yes' })).status, 400);

  assert.equal((await post(env, 'bob', '/devboard/delete', { id: note.id })).status, 200);
  assert.equal((await post(env, 'bob', '/devboard/delete', { id: note.id })).status, 404);
  const d = await board(env, 'bob');
  assert.deepEqual(d.cards.map(c => c.id), [plan.id]);
  assert.deepEqual(d.patches, ['1.61']);
  assert.deepEqual(env.db.prepare("SELECT action FROM web_audit WHERE action LIKE 'devboard.%'").all().map(r => r.action), ['devboard.delete']);
  // The cards belong to their game.
  assert.deepEqual((await board(env, 'bob', '?game=other')).cards ?? [], []);
});

test('the board reads proposals by where they are, and a patch shows what is done in it', async t => {
  const env = await fixture(t);
  await grant(env, 'owner', 'alice#1234', 'helper');
  await grant(env, 'owner', 'moderator#1234', 'helper');
  await grant(env, 'owner', 'bob#1234', 'developer');
  const make = async text => (await (await post(env, 'alice', '/balancevotes/propose', { ...human, text })).json()).proposal;
  const voting = await make('Open'), passed = await make('Passed'), failed = await make('Failed'), next = await make('Next'), done = await make('Done'), wont = await make('Wontfix');
  await post(env, 'moderator', '/balancevotes/vote', { id: passed.id, vote: 'for' });
  await post(env, 'moderator', '/balancevotes/vote', { id: failed.id, vote: 'against', comment: 'No.' });
  for (const p of [passed, failed, next, done, wont]) await post(env, 'bob', '/balancevotes/days', { id: p.id, close: true });
  await post(env, 'bob', '/balancevotes/verdict', { id: next.id, verdict: 'next', patch: '1.60' });
  await post(env, 'bob', '/balancevotes/verdict', { id: wont.id, verdict: 'wontfix' });
  await post(env, 'bob', '/balancevotes/done', { id: done.id, done: true, patch: '1.59c' });
  const ids = d => d.proposals.map(p => p.text);
  let d = await board(env, 'bob');
  assert.deepEqual(ids(d), ['Open', 'Passed', 'Next']);
  const p = d.proposals.find(x => x.text === 'Next');
  assert.deepEqual([p.verdict, p.patch, p.done, p.open, p.by], ['next', '1.60', null, false, 'alice#1234']);
  assert.deepEqual(d.proposals.find(x => x.text === 'Passed').votes, { for: 1, against: 0 });
  d = await board(env, 'bob', '?patch=1.59c');
  assert.deepEqual(ids(d), ['Open', 'Passed', 'Next', 'Done']);
  assert.deepEqual(d.patches.sort(), ['1.59c', '1.60']);
  // The Balance page takes looser patch names than a card does; the board still finds them.
  await post(env, 'bob', '/balancevotes/done', { id: done.id, done: true, patch: 'Осень!' });
  assert.deepEqual(ids(await board(env, 'bob', '?patch=' + encodeURIComponent('Осень!'))), ['Open', 'Passed', 'Next', 'Done']);
});

test('a developer takes a card or a proposal, and anyone of them takes it off', async t => {
  const env = await fixture(t);
  await grant(env, 'owner', 'alice#1234', 'helper');
  await grant(env, 'owner', 'bob#1234', 'developer');
  const card = (await save(env, 'bob', { title: 'Rework the shrine' })).card;
  assert.equal(card.owner, null);
  const took = (await (await post(env, 'bob', '/devboard/take', { card: card.id, take: true })).json()).card;
  assert.deepEqual([took.owner, took.updated], ['bob#1234', card.updated], 'taking a card is not an edit of it');
  assert.equal((await post(env, 'alice', '/devboard/take', { card: card.id, take: true })).status, 403);
  assert.equal((await (await post(env, 'admin', '/devboard/take', { card: card.id, take: true })).json()).card.owner, 'admin#1234');
  assert.equal((await (await post(env, 'bob', '/devboard/take', { card: card.id, take: false })).json()).card.owner, null);
  // An edit of the card keeps who took it.
  await post(env, 'bob', '/devboard/take', { card: card.id, take: true });
  const cur = (await board(env, 'bob')).cards[0];
  assert.equal((await save(env, 'admin', { ...cur, id: cur.id, title: 'Shrine', updated: cur.updated })).card.owner, 'bob#1234');

  const p = (await (await post(env, 'alice', '/balancevotes/propose', { ...human, text: 'Cheaper' })).json()).proposal;
  assert.equal((await (await post(env, 'bob', '/devboard/take', { proposal: p.id, take: true })).json()).owner, 'bob#1234');
  assert.equal((await board(env, 'bob')).proposals[0].owner, 'bob#1234');
  await post(env, 'bob', '/devboard/take', { proposal: p.id, take: false });
  assert.equal((await board(env, 'bob')).proposals[0].owner, null);
  for (const bad of [{ card: card.id }, { take: true }, { card: card.id, proposal: p.id, take: true }])
    assert.equal((await post(env, 'bob', '/devboard/take', bad)).status, 400, JSON.stringify(bad));
  assert.equal((await post(env, 'bob', '/devboard/take', { proposal: 99999, take: true })).status, 404);

  // A developer puts another developer on it; a helper or a stranger is no one to put there.
  assert.ok((await board(env, 'bob')).developers.includes('admin#1234'));
  assert.ok(!(await board(env, 'bob')).developers.includes('alice#1234'));
  assert.equal((await (await post(env, 'bob', '/devboard/take', { card: card.id, take: true, to: 'ADMIN#1234' })).json()).card.owner, 'admin#1234');
  assert.equal((await (await post(env, 'bob', '/devboard/take', { proposal: p.id, take: true, to: 'admin#1234' })).json()).owner, 'admin#1234');
  assert.equal((await post(env, 'bob', '/devboard/take', { card: card.id, take: true, to: 'alice#1234' })).status, 400);
  assert.equal((await post(env, 'bob', '/devboard/take', { card: card.id, take: true, to: 'nobody#1' })).status, 400);
});

test('a released patch goes to the archive and comes back', async t => {
  const env = await fixture(t);
  await grant(env, 'owner', 'alice#1234', 'helper');
  await grant(env, 'owner', 'bob#1234', 'developer');
  assert.deepEqual((await board(env, 'bob')).archived, []);
  const arch = (user, body) => post(env, user, '/devboard/archive', body);
  assert.equal((await arch('alice', { patch: '1.59b', archive: true })).status, 403);
  for (const bad of [{ archive: true }, { patch: '', archive: true }, { patch: '1.59b', archive: 'yes' }])
    assert.equal((await arch('bob', bad)).status, 400, JSON.stringify(bad));
  assert.deepEqual(await (await arch('bob', { patch: '1.59b', archive: true })).json(), { ok: true, patch: '1.59b', archived: true });
  assert.equal((await arch('admin', { patch: '1.59b', archive: true })).status, 200, 'twice is fine');
  assert.deepEqual((await board(env, 'bob')).archived, ['1.59b']);
  assert.deepEqual((await board(env, 'bob', '?game=other')).archived ?? [], [], 'per game');
  assert.equal((await arch('bob', { patch: '1.59b', archive: false })).status, 200);
  assert.deepEqual((await board(env, 'bob')).archived, []);
});
