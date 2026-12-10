import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ApiError, json } from '../src/http.js';
import { webRoute } from '../src/web-router.js';
import { VOTING_MS } from '../src/web-balance.js';
import { begin, call as authCall, finish, fixture, provider, webRequest } from './web-auth-helpers.js';
import { environment } from './helpers.js';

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
  assert.equal((await grant(env, 'alice', 'nobody', 'helper')).status, 400, 'not a BattleTag or account id');
  assert.equal((await grant(env, 'alice', 'nobody#1234', null)).status, 404);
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
  const upgrade = (await (await post(env, 'bob', 'propose', { kind: 'upgrade', race: 'A196', code: 'R000',
    before: '+2 armor per level', text: '+3 armor per level', reason: 'Towers fall too fast.' })).json()).proposal;
  assert.deepEqual([upgrade.kind, upgrade.code, upgrade.before, upgrade.text, upgrade.reason],
    ['upgrade', 'R000', '+2 armor per level', '+3 armor per level', 'Towers fall too fast.']);
  assert.deepEqual([proposal.before, proposal.reason], ['', '']);
  // The mode it was made in is kept; none given is a rebalance, an unknown one is refused.
  assert.equal(proposal.mode, 'rebalance');
  const concept = (await (await post(env, 'bob', 'propose', { ...human, mode: 'concept' })).json()).proposal;
  assert.equal(concept.mode, 'concept');
  assert.equal((await post(env, 'bob', 'propose', { ...human, mode: 'nope' })).status, 400);
  // Its author, and a developer, edit it; another helper cannot.
  assert.equal((await post(env, 'alice', 'edit', { id: concept.id, text: 'x' })).status, 403);
  const fixed = (await (await post(env, 'bob', 'edit', { id: concept.id, text: 'A better concept.', reason: 'Clearer.' })).json()).proposal;
  assert.deepEqual([fixed.text, fixed.reason, typeof fixed.edited, fixed.canEdit], ['A better concept.', 'Clearer.', 'number', true]);
  await post(env, 'bob', 'delete', { id: concept.id });
  await post(env, 'bob', 'delete', { id: upgrade.id });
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

test('an author groups proposals when making them and later, even after voting closed', async t => {
  const env = await fixture(t);
  await grant(env, 'owner', 'alice#1234', 'helper');
  await grant(env, 'owner', 'bob#1234', 'developer');
  const grouped = (await (await post(env, 'alice', 'propose', { ...human, group: '  New   Footman  ' })).json()).proposal;
  assert.equal(grouped.group, 'New Footman', 'spaces are collapsed');
  const plain = (await (await post(env, 'alice', 'propose', { ...human, mode: 'rework' })).json()).proposal;
  assert.equal(plain.group, '');
  assert.equal((await post(env, 'alice', 'propose', { ...human, group: 'x'.repeat(61) })).status, 400);
  assert.equal((await post(env, 'alice', 'propose', { ...human, group: 'bad\u0007' })).status, 400);
  // A proposal made before the groups: the author sets, changes and clears the group.
  assert.equal((await (await post(env, 'alice', 'group', { id: plain.id, group: 'New Footman' })).json()).proposal.group, 'New Footman');
  env.db.prepare('UPDATE web_balance_proposals SET closes_at=? WHERE id=?').run(1, plain.id);
  assert.equal((await post(env, 'alice', 'edit', { id: plain.id, text: 'Late.' })).status, 409, 'the text is locked after voting');
  assert.equal((await (await post(env, 'alice', 'group', { id: plain.id, group: '' })).json()).proposal.group, '');
  assert.equal((await (await post(env, 'bob', 'group', { id: plain.id, group: 'By developer' })).json()).proposal.group, 'By developer');
  assert.deepEqual((await read(env, 'alice')).proposals.map(p => p.group).sort(), ['By developer', 'New Footman']);
});

test('a group is renamed for all its proposals, and the group goes with an edit', async t => {
  const env = await fixture(t);
  await grant(env, 'owner', 'alice#1234', 'helper');
  await grant(env, 'owner', 'bob#1234', 'developer');
  const one = (await (await post(env, 'alice', 'propose', { ...human, group: 'Old' })).json()).proposal;
  const two = (await (await post(env, 'alice', 'propose', { ...human, group: 'old' })).json()).proposal;
  const edited = (await (await post(env, 'alice', 'edit', { id: one.id, text: 'Cheaper.', group: 'Edited' })).json()).proposal;
  assert.equal(edited.group, 'Edited');
  assert.equal((await (await post(env, 'alice', 'edit', { id: one.id, text: 'Cheaper still.' })).json()).proposal.group, 'Edited', 'no group sent: it stays');
  assert.equal((await post(env, 'alice', 'rename', { ids: [one.id, two.id], to: '' })).status, 400);
  assert.equal((await post(env, 'alice', 'rename', { ids: [one.id, two.id], to: 'New name' })).status, 200);
  assert.deepEqual((await read(env, 'alice')).proposals.map(p => p.group), ['New name', 'New name']);
  const other = (await (await post(env, 'bob', 'propose', { ...human, group: 'Bob' })).json()).proposal;
  assert.equal((await post(env, 'alice', 'rename', { ids: [other.id], to: 'Mine now' })).status, 403, 'not another author\'s group');
  assert.equal((await post(env, 'bob', 'rename', { ids: [one.id], to: 'By developer' })).status, 200, 'a developer renames anyone\'s');
});

test('the days of voting are edited, or the time limit is switched off', async t => {
  const env = await fixture(t);
  await grant(env, 'owner', 'alice#1234', 'helper');
  await grant(env, 'owner', 'bob#1234', 'helper');
  const { proposal } = await (await post(env, 'alice', 'propose', human)).json();
  assert.equal(proposal.closes - proposal.at, VOTING_MS);
  const days = async body => (await post(env, 'alice', 'edit', { id: proposal.id, text: 'Cheaper.', ...body })).json();
  assert.equal((await days({ days: 3 })).proposal.closes - proposal.at, 3 * 86400000);
  assert.equal((await post(env, 'alice', 'edit', { id: proposal.id, text: 'Cheaper.', days: 0 })).status, 400);
  assert.equal((await post(env, 'alice', 'edit', { id: proposal.id, text: 'Cheaper.', days: 366 })).status, 400);
  const open = (await days({ unlimited: true })).proposal;
  assert.equal(open.open, true); assert.ok(open.closes > 8e15, 'no time limit');
  assert.equal((await days({})).proposal.closes, open.closes, 'no days sent: the time stays');
  assert.equal((await read(env, 'bob', '?state=open')).proposals.length, 1, 'still listed as open');
});

test('the time of voting is managed on its own: days, no limit, end now', async t => {
  const env = await fixture(t);
  await grant(env, 'owner', 'alice#1234', 'helper');
  await grant(env, 'owner', 'bob#1234', 'developer');
  const { proposal } = await (await post(env, 'alice', 'propose', human)).json();
  const set = (user, body) => post(env, user, 'days', { id: proposal.id, ...body });
  assert.equal((await (await set('alice', { days: 10 })).json()).proposal.closes - proposal.at, 10 * 86400000);
  assert.equal((await set('alice', { days: 0 })).status, 400);
  assert.equal((await (await set('bob', { unlimited: true })).json()).proposal.closes > 8e15, true);
  const ended = (await (await set('alice', { close: true })).json()).proposal;
  assert.equal(ended.open, false);
  assert.equal((await set('alice', { days: 5 })).status, 409, 'the author cannot reopen it');
  assert.equal((await (await set('bob', { days: 365 })).json()).proposal.open, true, 'a developer can');
  assert.equal((await post(env, 'owner', 'days', { id: proposal.id, days: 4 })).status, 200);
});

test('the comparison migration keeps proposals and their votes', async t => {
  const env = await environment(t, { through: '0044_tier_likes.sql' });
  env.db.exec("INSERT INTO web_users(id,battletag,created_at,seen_at) VALUES('1','a#1',0,0),('2','b#1',0,0)");
  env.db.exec(`INSERT INTO web_balance_proposals(game_id,user_id,kind,race,code,text,created_at,closes_at,verdict,verdict_by,verdict_at)
    VALUES('survival-chaos','1','race','A196','A196','Cheaper footmen',1,2,'next','2',3)`);
  env.db.exec("INSERT INTO web_balance_votes VALUES(1,'2',-1,'No',1,1)");
  env.db.exec(readFileSync(new URL('../migrations/0045_balance_upgrades.sql', import.meta.url), 'utf8'));
  assert.deepEqual({ ...env.db.prepare('SELECT id,kind,before,text,reason,verdict FROM web_balance_proposals').get() },
    { id: 1, kind: 'race', before: '', text: 'Cheaper footmen', reason: '', verdict: 'next' });
  assert.deepEqual({ ...env.db.prepare('SELECT * FROM web_balance_votes').get() },
    { proposal_id: 1, user_id: '2', vote: -1, comment: 'No', created_at: 1, updated_at: 1 });
  assert.deepEqual(env.db.prepare('PRAGMA foreign_key_check').all(), []);
  env.db.exec(`INSERT INTO web_balance_proposals(game_id,user_id,kind,race,code,text,created_at,closes_at)
    VALUES('survival-chaos','1','upgrade','A196','R000','x',1,2)`);
  assert.equal(env.db.prepare('SELECT MAX(id) AS id FROM web_balance_proposals').get().id, 2);
});

test('access granted before the first sign-in applies at that sign-in', async t => {
  const env = await fixture(t);
  assert.equal((await grant(env, 'admin', 'Animon#2194', 'developer')).status, 200);
  assert.equal((await grant(env, 'admin', '777', 'helper')).status, 200);
  const { helpers } = await (await call(env, '/balancevotes/helpers', { user: 'admin' })).json();
  assert.deepEqual(helpers.map(h => [h.bt, h.role, !!h.pending]), [['Animon#2194', 'developer', true], ['777', 'helper', true]]);
  assert.equal((await grant(env, 'admin', 'animon#2194', 'helper')).status, 200, 'the BattleTag matches in any case');
  await grant(env, 'admin', 'Animon#2194', 'developer');
  const me = async profile => {
    provider(t, profile);
    const response = await finish(env, await begin(env));
    const cookie = response.headers.getSetCookie().find(c => c.startsWith('__Host-w3l_session=')).split(';')[0];
    return (await (await authCall(env, '/auth/me', { cookie })).json()).balance;
  };
  assert.equal(await me({ id: 555, battletag: 'ANIMON#2194' }), 'developer');
  t.mock.restoreAll();
  assert.equal(await me({ id: 777, battletag: 'Someone#1111' }), 'helper');
  t.mock.restoreAll();
  assert.equal(await me({ id: 888, battletag: 'Other#1111' }), null);
  assert.deepEqual(env.db.prepare('SELECT who FROM web_balance_invites').all(), []);
  const actions = env.db.prepare("SELECT action FROM web_audit WHERE action LIKE 'balance_role.%' ORDER BY rowid").all().map(r => r.action);
  assert.deepEqual(actions, ['balance_role.invite_developer', 'balance_role.invite_helper', 'balance_role.invite_helper', 'balance_role.invite_developer']);
});

test('inviting a BattleTag offers registered accounts with the same number first', async t => {
  const env = await fixture(t);
  env.db.prepare('INSERT INTO web_users(id,battletag,created_at,seen_at) VALUES(?,?,?,?)').run('900', 'АНИМОН#2194', 0, 0);
  const offer = await (await grant(env, 'admin', 'ANIMON#2194', 'developer')).json();
  assert.deepEqual([offer.ok, offer.similar.map(u => u.bt)], [false, ['АНИМОН#2194']]);
  assert.deepEqual(env.db.prepare('SELECT who FROM web_balance_invites').all(), [], 'nothing is stored yet');
  const users = async q => (await (await call(env, '/balancevotes/users?q=' + encodeURIComponent(q), { user: 'admin' })).json()).users.map(u => u.bt);
  assert.deepEqual(await users('animon#2194'), ['АНИМОН#2194']);
  assert.deepEqual(await users('ALI'), ['alice#1234']);
  assert.deepEqual(await users('100%'), []);
  assert.equal((await call(env, '/balancevotes/users?q=ali', { user: 'bob' })).status, 403);
  await grant(env, 'admin', 'АНИМОН#2194', 'developer');
  assert.equal(env.db.prepare("SELECT balance_role FROM web_users WHERE id='900'").get().balance_role, 'developer');
  assert.equal((await (await post(env, 'admin', 'helper', { battletag: 'ANIMON#2194', role: 'helper', force: true })).json()).pending, true);
});

test('heroes, fortress skills, shrines and ultimates can be proposed on', async t => {
  const env = await fixture(t);
  await grant(env, 'admin', 'alice#1234', 'helper');
  const make = async body => post(env, 'alice', 'propose', { text: 'Change it.', ...body });
  for (const body of [{ kind: 'hero', race: 'A196', code: 'Hpal' }, { kind: 'skill', race: 'A196', code: 'A03S' },
    { kind: 'shrine', code: 'A37V' }, { kind: 'ultimate', race: '', code: 'A0VV' }])
    assert.equal((await make(body)).status, 200, JSON.stringify(body));
  for (const bad of [{ kind: 'shrine', race: 'A196', code: 'A37V' }, { kind: 'hero', code: 'Hpal' }, { kind: 'ultimate' }])
    assert.equal((await make(bad)).status, 400, JSON.stringify(bad));
  const { proposals } = await read(env, 'alice');
  assert.deepEqual(proposals.map(p => [p.kind, p.race, p.code]),
    [['ultimate', '', 'A0VV'], ['shrine', '', 'A37V'], ['skill', 'A196', 'A03S'], ['hero', 'A196', 'Hpal']]);
});

test('the shared-kinds migration keeps proposals and their votes', async t => {
  const env = await environment(t, { through: '0047_balance_invites.sql' });
  env.db.exec("INSERT INTO web_users(id,battletag,created_at,seen_at) VALUES('1','a#1',0,0),('2','b#1',0,0)");
  env.db.exec(`INSERT INTO web_balance_proposals(game_id,user_id,kind,race,code,before,text,reason,created_at,closes_at)
    VALUES('survival-chaos','1','upgrade','A196','R000','+2','+3','why',1,2)`);
  env.db.exec("INSERT INTO web_balance_votes VALUES(1,'2',1,'',1,1)");
  env.db.exec(readFileSync(new URL('../migrations/0048_balance_kinds.sql', import.meta.url), 'utf8'));
  assert.deepEqual({ ...env.db.prepare('SELECT kind,race,code,before,text,reason FROM web_balance_proposals').get() },
    { kind: 'upgrade', race: 'A196', code: 'R000', before: '+2', text: '+3', reason: 'why' });
  assert.equal(env.db.prepare('SELECT COUNT(*) AS n FROM web_balance_votes').get().n, 1);
  assert.deepEqual(env.db.prepare('PRAGMA foreign_key_check').all(), []);
});

test('helpers and the developer read every vote comment on one page', async t => {
  const env = await fixture(t);
  for (const name of ['alice', 'bob']) await grant(env, 'admin', name + '#1234', 'helper');
  const { proposal } = await (await post(env, 'alice', 'propose', human)).json();
  await post(env, 'bob', 'vote', { id: proposal.id, vote: 'against', comment: 'Too cheap.' });
  await post(env, 'admin', 'vote', { id: proposal.id, vote: 'for' });
  assert.equal((await call(env, '/balancevotes/comments', { user: 'moderator' })).status, 403, 'not without balance access');
  assert.equal((await (await call(env, '/balancevotes/comments', { user: 'bob' })).json()).comments.length, 1, 'helpers read them too');
  const d = await (await call(env, '/balancevotes/comments', { user: 'admin' })).json();
  assert.deepEqual(d.comments.map(c => [c.by, c.vote, c.comment, c.proposal.code, c.proposal.by, c.proposal.open]),
    [['bob#1234', 'against', 'Too cheap.', 'A196', 'alice#1234', true]], 'votes without a comment are left out');
  assert.equal(d.more, false);
  await post(env, 'alice', 'delete', { id: proposal.id });
  assert.deepEqual((await (await call(env, '/balancevotes/comments', { user: 'admin' })).json()).comments, []);
});

test('helpers discuss a proposal in comments apart from their votes', async t => {
  const env = await fixture(t);
  for (const name of ['alice', 'bob', 'moderator']) await grant(env, 'admin', name + '#1234', 'helper');
  const { proposal } = await (await post(env, 'alice', 'propose', human)).json();
  const say = (user, text) => post(env, user, 'comment', { id: proposal.id, text });
  assert.equal((await say('bob', '  ')).status, 400);
  assert.equal((await say('carol', 'hi')).status, 401);
  await say('bob', 'What about late game?');
  const answered = (await (await say('alice', 'It only matters early.')).json()).proposal;
  assert.deepEqual(answered.notes.map(n => [n.by, n.text, n.canDelete]), [['bob#1234', 'What about late game?', false], ['alice#1234', 'It only matters early.', true]]);
  assert.deepEqual(answered.votes, { for: 0, against: 0 }, 'a comment is not a vote');
  const [bobs, alices] = answered.notes;
  assert.equal((await post(env, 'moderator', 'uncomment', { id: bobs.id })).status, 403, 'only its author or the developer');
  assert.equal((await post(env, 'alice', 'uncomment', { id: alices.id })).status, 200);
  await post(env, 'moderator', 'vote', { id: proposal.id, vote: 'against', comment: 'No.' });
  const all = (await (await call(env, '/balancevotes/comments', { user: 'moderator' })).json()).comments;
  assert.deepEqual(all.map(c => [c.by, c.vote, c.comment]), [['moderator#1234', 'against', 'No.'], ['bob#1234', null, 'What about late game?']]);
  assert.equal((await post(env, 'admin', 'uncomment', { id: bobs.id })).status, 200);
  assert.deepEqual((await (await call(env, `/balancevotes/get?id=${proposal.id}`, { user: 'bob' })).json()).proposal.notes, []);
  assert.deepEqual(env.db.prepare("SELECT action FROM web_audit WHERE action='balance.comment_delete'").all().length, 1);
});

test('admins and the developer mark a proposal done, apart from its verdict, and take it back', async t => {
  const env = await fixture(t);
  await grant(env, 'owner', 'alice#1234', 'helper');
  await grant(env, 'owner', 'bob#1234', 'developer');
  const { proposal } = await (await post(env, 'alice', 'propose', human)).json();
  assert.equal(proposal.done, null);
  assert.equal((await post(env, 'alice', 'done', { id: proposal.id, done: true })).status, 403);
  assert.equal((await post(env, 'bob', 'done', { id: proposal.id, done: 'yes' })).status, 400);
  await post(env, 'bob', 'verdict', { id: proposal.id, verdict: 'next' });
  const done = (await (await post(env, 'bob', 'done', { id: proposal.id, done: true })).json()).proposal;
  assert.equal(done.done.by, 'bob#1234'); assert.equal(done.verdict.mark, 'next');
  // Marking it again changes nothing; an admin takes it back.
  assert.equal((await (await post(env, 'bob', 'done', { id: proposal.id, done: true })).json()).proposal.done.by, 'bob#1234');
  assert.equal((await (await post(env, 'admin', 'done', { id: proposal.id, done: false })).json()).proposal.done, null);
  assert.deepEqual(env.db.prepare("SELECT action FROM web_audit WHERE action LIKE 'balance.%done' ORDER BY rowid").all().map(r => r.action), ['balance.done', 'balance.undone']);
  // The patch it went into: given with done, changed alone while done, gone with the mark.
  assert.equal((await post(env, 'bob', 'done', { id: proposal.id, done: true, patch: 'x'.repeat(25) })).status, 400);
  assert.equal((await (await post(env, 'bob', 'done', { id: proposal.id, done: true, patch: ' 1.60 ' })).json()).proposal.done.patch, '1.60');
  const moved = (await (await post(env, 'admin', 'done', { id: proposal.id, done: true, patch: '1.61' })).json()).proposal.done;
  assert.deepEqual([moved.patch, moved.by], ['1.61', 'bob#1234']);
  await post(env, 'admin', 'done', { id: proposal.id, done: false });
  // The patch stays with the proposal: done again without one, it is still there.
  assert.equal((await (await post(env, 'bob', 'done', { id: proposal.id, done: true })).json()).proposal.done.patch, '1.61');
  // The developer's mark gives the patch it is for; a mark without a patch keeps it, an empty one clears it.
  await post(env, 'bob', 'done', { id: proposal.id, done: false });
  let marked = (await (await post(env, 'bob', 'verdict', { id: proposal.id, verdict: 'next', patch: '1.59c' })).json()).proposal;
  assert.deepEqual([marked.patch, marked.verdict.mark, marked.done], ['1.59c', 'next', null]);
  marked = (await (await post(env, 'bob', 'verdict', { id: proposal.id, verdict: 'backlog' })).json()).proposal;
  assert.equal(marked.patch, '1.59c');
  assert.equal((await (await post(env, 'bob', 'done', { id: proposal.id, done: true })).json()).proposal.done.patch, '1.59c');
  assert.equal((await (await post(env, 'bob', 'verdict', { id: proposal.id, verdict: 'next', patch: '' })).json()).proposal.patch, '');
  // WIP: a done, closed proposal goes back to voting for a week; the mark stays. Developers only.
  env.db.prepare('UPDATE web_balance_proposals SET closes_at=?,done_patch=? WHERE id=?').run(Date.now() - 1, '1.6', proposal.id);
  assert.equal((await post(env, 'alice', 'wip', { id: proposal.id })).status, 403);
  const wip = (await (await post(env, 'bob', 'wip', { id: proposal.id })).json()).proposal;
  assert.deepEqual([wip.done, wip.open, wip.canVote, wip.verdict.mark, wip.patch], [null, true, true, 'next', '1.6']);
  assert.ok(wip.closes - Date.now() > VOTING_MS - 60000);
  await post(env, 'bob', 'done', { id: proposal.id, done: true });
  // The patch field alone: developers only, written and cleared without touching the marks.
  assert.equal((await post(env, 'alice', 'patch', { id: proposal.id, patch: '1.6' })).status, 403);
  assert.equal((await post(env, 'bob', 'patch', { id: proposal.id, patch: 'x'.repeat(25) })).status, 400);
  const field = (await (await post(env, 'bob', 'patch', { id: proposal.id, patch: ' 1.6 ' })).json()).proposal;
  assert.deepEqual([field.patch, field.verdict.mark, !!field.done], ['1.6', 'next', true]);
  assert.equal((await (await post(env, 'bob', 'patch', { id: proposal.id, patch: '1.6' })).json()).proposal.patch, '1.6', 'the same patch again is fine');
  assert.equal((await (await post(env, 'bob', 'patch', { id: proposal.id, patch: '' })).json()).proposal.patch, '');
});

test('a comment answers another comment or a vote with a reason in the same discussion', async t => {
  const env = await fixture(t);
  await grant(env, 'owner', 'alice#1234', 'helper');
  await grant(env, 'owner', 'moderator#1234', 'helper');
  const p = (await (await post(env, 'alice', 'propose', { kind: 'race', race: 'A196', text: 'Cheaper footmen' })).json()).proposal;
  const other = (await (await post(env, 'alice', 'propose', { kind: 'race', race: 'A196', text: 'Faster footmen' })).json()).proposal;
  await post(env, 'moderator', 'vote', { id: p.id, vote: 'against', comment: 'Too cheap.' });
  let r = await (await post(env, 'alice', 'comment', { id: p.id, text: 'They cost 135.', replyTo: 'v:moderator#1234' })).json();
  const first = r.proposal.notes[0];
  assert.equal(first.replyTo, 'v:moderator#1234');
  r = await (await post(env, 'moderator', 'comment', { id: p.id, text: 'Still.', replyTo: 'n:' + first.id })).json();
  assert.deepEqual(r.proposal.notes.map(n => n.replyTo), ['v:moderator#1234', 'n:' + first.id]);
  assert.equal((await (await post(env, 'alice', 'comment', { id: p.id, text: 'Plain.' })).json()).proposal.notes[2].replyTo, null);
  // Only what is in this proposal's discussion can be answered.
  assert.equal((await post(env, 'alice', 'comment', { id: other.id, text: 'x', replyTo: 'n:' + first.id })).status, 404);
  assert.equal((await post(env, 'alice', 'comment', { id: p.id, text: 'x', replyTo: 'v:alice#1234' })).status, 404);
  for (const bad of ['x:1', 'n:abc', 7]) assert.equal((await post(env, 'alice', 'comment', { id: p.id, text: 'x', replyTo: bad })).status, 400, String(bad));
});

test('upgrade price proposals: one per helper and race, seen by every helper', async t => {
  const env = await fixture(t);
  for (const name of ['alice', 'bob']) await grant(env, 'admin', name + '#1234', 'helper');
  const prices = async user => (await (await call(env, '/balancevotes/prices', { user })).json()).drafts;
  const c = { R000: { st: 100, sp: 50 }, R001: { st: 80, sp: 20, ts: 30, tp: 5, keep: 1 } };
  assert.equal((await post(env, 'moderator', 'price', { race: 'A196', c })).status, 403, 'not a helper');
  assert.equal((await post(env, 'alice', 'price', { race: 'A196', c, why: 'Cheaper start.' })).status, 200);
  assert.equal((await post(env, 'alice', 'price', { race: 'A196', c: { R000: { st: 120, sp: 50 } } })).status, 200, 'saved again: replaced');
  assert.equal((await post(env, 'bob', 'price', { race: 'A196', c })).status, 200);
  for (const bad of [{ race: 'x', c }, { race: 'A196', c: {} }, { race: 'A196', c: { R000: { st: -1, sp: 0 } } }, { race: 'A196', c: { R000: { st: 1.5, sp: 0 } } }])
    assert.equal((await post(env, 'bob', 'price', bad)).status, 400, JSON.stringify(bad));
  const seen = await prices('bob');
  assert.deepEqual(seen.map(d => [d.by, d.race, d.mine]).sort(), [['alice#1234', 'A196', false], ['bob#1234', 'A196', true]]);
  assert.deepEqual(seen.find(d => d.by === 'alice#1234').c, { R000: { st: 120, sp: 50 } });
  assert.deepEqual(seen.find(d => d.by === 'bob#1234').c.R001, { st: 80, sp: 20, ts: 30, tp: 5, keep: 1 });
  // A tower upgrade's strength, as text; too long or with control characters refused.
  assert.equal((await post(env, 'bob', 'price', { race: 'A196', c: { R000: { st: 100, sp: 50, pw: ' 15/30/45/60% to do 2.5x damage ' } } })).status, 200);
  assert.deepEqual((await prices('bob')).find(d => d.mine).c.R000, { st: 100, sp: 50, pw: '15/30/45/60% to do 2.5x damage' });
  for (const pw of ['x'.repeat(301), 'a\nb', 5])
    assert.equal((await post(env, 'bob', 'price', { race: 'A196', c: { R000: { st: 100, sp: 50, pw } } })).status, 400);
  assert.equal((await post(env, 'alice', 'price', { race: 'A196', c: null })).status, 200, 'the author removes their own');
  assert.deepEqual((await prices('alice')).map(d => d.by), ['bob#1234']);
});
