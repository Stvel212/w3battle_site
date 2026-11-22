import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiError, json } from '../src/http.js';
import { webRoute } from '../src/web-router.js';
import { isPageRequest } from '../src/worker.js';
import { accounts, fixture, webRequest } from './web-auth-helpers.js';

async function call(env, path, options = {}) {
  const request = webRequest(path, options);
  try {
    return await webRoute(request, env, env.DB, new URL(request.url));
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return json({ error: error.message }, error.status);
  }
}
const post = (env, user, name, body) => call(env, '/moderation/' + name, { method: 'POST', user, body });
const get = async (env, user, name) => (await call(env, '/moderation/' + name, { user })).json();
const report = { battletag: 'bob#1234', reason: 'insult', text: 'Insulted everyone in the lobby chat.' };
const bell = async (env, user) => (await (await call(env, '/notify/list', { user })).json()).items.filter(i => i.kind.startsWith('report_'));

test('everyone reads the rules, admins write them, an edit applies to the text opened', async t => {
  const env = await fixture(t);
  assert.deepEqual(await get(env, undefined, 'rules'), { rules: { ru: '', en: '' }, updated: 0, canEdit: false });
  const text = { ru: '## Правила\n* Без оскорблений', en: '## Rules\n* No insults' };
  assert.equal((await post(env, undefined, 'rules', text)).status, 401);
  assert.equal((await post(env, 'alice', 'rules', text)).status, 403);
  assert.equal((await post(env, 'moderator', 'rules', text)).status, 403);
  const saved = await (await post(env, 'admin', 'rules', text)).json();
  assert.deepEqual([saved.rules, saved.canEdit, saved.by], [text, true, 'admin#1234']);
  assert.equal((await post(env, 'owner', 'rules', { ...text, ru: 'Other' })).status, 409, 'written without the text there');
  assert.equal((await post(env, 'owner', 'rules', { ...text, ru: 'Other', updated: saved.updated - 1 })).status, 409, 'a stale edit');
  const again = await (await post(env, 'owner', 'rules', { ru: 'Other', en: '', updated: saved.updated })).json();
  assert.ok(again.updated > saved.updated);
  const visitor = await get(env, undefined, 'rules');
  assert.deepEqual(visitor, { rules: { ru: 'Other', en: '' }, updated: again.updated, canEdit: false }, 'no author for visitors');
  assert.equal((await get(env, 'moderator', 'rules')).canEdit, false);
  for (const body of [{ ru: 'x'.repeat(20001), en: '' }, { ru: 5, en: '' }, { ru: 'a\x00b', en: '' }, { ru: 'Only one' }, {}])
    assert.equal((await post(env, 'admin', 'rules', { updated: again.updated, ...body })).status, 400);
  const audit = env.db.prepare("SELECT action,target FROM web_audit WHERE action LIKE 'rules.%' ORDER BY id").all();
  assert.deepEqual(audit.map(a => [a.action, a.target]), [['rules.save', 'rules'], ['rules.save', 'rules']]);
});

test('a signed-in player files a report; it is checked, limited and seen only by its author and the staff', async t => {
  const env = await fixture(t);
  env.db.prepare("INSERT INTO players(id,battletag) VALUES('p1','LadderOnly#777')").run();
  env.db.prepare("INSERT INTO matches(id,map_version) VALUES('game-1','1.59b')").run();
  assert.equal((await post(env, undefined, 'report', report)).status, 401);
  assert.equal((await call(env, '/moderation/mine')).status, 401);
  for (const [body, status] of [[{ ...report, reason: 'boring' }, 400], [{ ...report, text: 'short' }, 400],
    [{ ...report, text: 'x'.repeat(2001) }, 400], [{ ...report, battletag: 'nobody#9999' }, 404],
    [{ ...report, battletag: 'no tag' }, 400], [{ ...report, battletag: 'ALICE#1234' }, 400],
    [{ ...report, match: 'no-such-game' }, 404], [[], 400]])
    assert.equal((await post(env, 'alice', 'report', body)).status, status, JSON.stringify(body).slice(0, 60));
  const filed = await (await post(env, 'alice', 'report', { ...report, battletag: 'BOB#1234',
    match: 'https://w3battle.net/match/game-1' })).json();
  assert.deepEqual([filed.report.target, filed.report.reason, filed.report.match, filed.report.status, filed.report.answer],
    ['bob#1234', 'insult', 'game-1', 'new', '']);
  assert.equal(filed.report.by, undefined);
  assert.equal((await post(env, 'alice', 'report', report)).status, 409, 'one open report on a player');
  // A ladder player who never signed in to the site can be reported.
  assert.equal((await post(env, 'alice', 'report', { ...report, battletag: 'ladderonly#777', reason: 'leave' })).status, 200);
  // A muted player does not file reports.
  env.db.prepare('UPDATE web_users SET mute_until=? WHERE id=?').run(Date.now() + 60000, accounts.bob);
  assert.equal((await post(env, 'bob', 'report', { ...report, battletag: 'alice#1234' })).status, 403);

  assert.deepEqual((await get(env, 'alice', 'mine')).reports.map(r => r.target), ['LadderOnly#777', 'bob#1234']);
  assert.deepEqual((await get(env, 'bob', 'mine')).reports, [], 'the reported player sees nothing');
  assert.equal((await call(env, '/moderation/queue')).status, 401);
  assert.equal((await call(env, '/moderation/queue', { user: 'alice' })).status, 403);
  assert.equal((await call(env, '/moderation/queue', { user: 'bob' })).status, 403);
  const queue = await get(env, 'moderator', 'queue');
  assert.deepEqual([queue.reports.map(r => [r.target, r.by]), queue.counts, queue.canRules],
    [[['LadderOnly#777', 'alice#1234'], ['bob#1234', 'alice#1234']], { new: 2, work: 0, resolved: 0, rejected: 0 }, false]);
  assert.deepEqual((await get(env, 'admin', 'queue?q=ladder')).reports.map(r => r.target), ['LadderOnly#777']);
  assert.equal((await call(env, '/moderation/queue?status=done', { user: 'admin' })).status, 400);
});

test('a player files five reports a day', async t => {
  const env = await fixture(t);
  for (let i = 0; i < 6; i++) env.db.prepare('INSERT INTO players(id,battletag) VALUES(?,?)').run('p' + i, `Player${i}#100${i}`);
  for (let i = 0; i < 5; i++) assert.equal((await post(env, 'alice', 'report', { ...report, battletag: `Player${i}#100${i}` })).status, 200);
  assert.equal((await post(env, 'alice', 'report', { ...report, battletag: 'Player5#1005' })).status, 429);
});

test('the staff take a report in work and decide it; each change is logged and the author is told', async t => {
  const env = await fixture(t);
  const { report: filed } = await (await post(env, 'alice', 'report', report)).json();
  const handle = (user, body) => post(env, user, 'handle', { id: filed.id, ...body });
  assert.equal((await handle(undefined, { status: 'work' })).status, 401);
  assert.equal((await handle('alice', { status: 'resolved' })).status, 403);
  assert.equal((await handle('bob', { status: 'rejected' })).status, 403);
  assert.equal((await handle('moderator', { status: 'closed' })).status, 400);
  assert.equal((await handle('moderator', { status: 'work', answer: 'x'.repeat(501) })).status, 400);
  assert.equal((await post(env, 'moderator', 'handle', { id: 999, status: 'work' })).status, 404);
  assert.deepEqual((await bell(env, 'moderator')).map(i => [i.kind, i.by, i.report.target]), [['report_new', 'alice#1234', 'bob#1234']]);
  assert.deepEqual(await bell(env, 'bob'), [], 'nothing for the reported player');
  assert.deepEqual(await bell(env, 'alice'), []);

  const taken = await (await handle('moderator', { status: 'work' })).json();
  assert.deepEqual([taken.report.status, taken.report.handler, taken.report.by], ['work', 'moderator#1234', 'alice#1234']);
  assert.deepEqual(await bell(env, 'admin'), [], 'a report taken no longer waits');
  assert.equal((await handle('admin', { status: 'rejected', updated: filed.updated ?? taken.report.updated - 1 })).status, 409, 'a stale change');
  const done = await (await handle('admin', { status: 'resolved', answer: 'Muted for three days.', updated: taken.report.updated })).json();
  assert.deepEqual([done.report.status, done.report.answer, done.report.handler], ['resolved', 'Muted for three days.', 'admin#1234']);
  const [own] = (await get(env, 'alice', 'mine')).reports;
  assert.deepEqual([own.status, own.answer, own.handler, own.by, typeof own.decided], ['resolved', 'Muted for three days.', undefined, undefined, 'number']);
  assert.deepEqual((await bell(env, 'alice')).map(i => [i.kind, i.report.status, i.text]), [['report_done', 'resolved', 'Muted for three days.']]);
  // Decided, the player can be reported again; a report can be opened again.
  assert.equal((await post(env, 'alice', 'report', report)).status, 200);
  assert.equal((await handle('moderator', { status: 'new' })).status, 200);
  const audit = env.db.prepare("SELECT action,target,details,actor_id FROM web_audit WHERE action LIKE 'report.%' ORDER BY id").all();
  assert.deepEqual(audit.map(a => [a.action, a.target, a.details, a.actor_id]), [
    ['report.work', 'bob#1234', '#' + filed.id, accounts.moderator],
    ['report.resolved', 'bob#1234', `#${filed.id} Muted for three days.`, accounts.admin],
    ['report.new', 'bob#1234', '#' + filed.id, accounts.moderator]]);
  const log = await (await call(env, '/admin/log?kind=moderation', { user: 'admin' })).json();
  assert.deepEqual(log.log.map(e => e.action), ['report.new', 'report.resolved', 'report.work']);
});

test('nobody handles a report on themselves, and a report on the staff goes to the admins', async t => {
  const env = await fixture(t);
  const onModerator = (await (await post(env, 'alice', 'report', { ...report, battletag: 'moderator#1234' })).json()).report;
  const onAdmin = (await (await post(env, 'alice', 'report', { ...report, battletag: 'admin#1234' })).json()).report;
  const onOwner = (await (await post(env, 'bob', 'report', { ...report, battletag: 'owner#1234' })).json()).report;
  const targets = async user => (await get(env, user, 'queue')).reports.map(r => r.target).sort();
  assert.deepEqual(await targets('moderator'), []);
  assert.deepEqual(await targets('admin'), ['moderator#1234', 'owner#1234']);
  assert.deepEqual(await targets('owner'), ['admin#1234', 'moderator#1234']);
  assert.deepEqual((await get(env, 'moderator', 'queue')).counts.new, 0);
  assert.deepEqual(await bell(env, 'moderator'), []);
  assert.deepEqual((await bell(env, 'admin')).map(i => i.report.target).sort(), ['moderator#1234', 'owner#1234']);
  assert.equal((await post(env, 'moderator', 'handle', { id: onModerator.id, status: 'rejected' })).status, 404);
  assert.equal((await post(env, 'moderator', 'handle', { id: onAdmin.id, status: 'rejected' })).status, 404);
  assert.equal((await post(env, 'admin', 'handle', { id: onAdmin.id, status: 'rejected' })).status, 404);
  assert.equal((await post(env, 'owner', 'handle', { id: onOwner.id, status: 'rejected' })).status, 404);
  assert.equal((await post(env, 'admin', 'handle', { id: onOwner.id, status: 'work' })).status, 200);
  assert.equal((await post(env, 'owner', 'handle', { id: onAdmin.id, status: 'resolved' })).status, 200);
  // A member of the staff who is muted does not handle reports.
  env.db.prepare('UPDATE web_users SET mute_until=? WHERE id=?').run(Date.now() + 60000, accounts.admin);
  assert.equal((await post(env, 'admin', 'handle', { id: onModerator.id, status: 'work' })).status, 403);
});

test('the Moderation page has an address of its own, apart from its API', () => {
  const page = path => isPageRequest(new Request('https://w3battle.net' + path, { headers: { 'Sec-Fetch-Dest': 'document', 'Sec-Fetch-Mode': 'navigate' } }), new URL('https://w3battle.net' + path));
  assert.equal(page('/moderation'), true);
  assert.equal(page('/moderation/report'), true);
  assert.equal(isPageRequest(new Request('https://w3battle.net/moderation/rules', { headers: { 'Sec-Fetch-Dest': 'empty', 'Sec-Fetch-Mode': 'cors' } }), new URL('https://w3battle.net/moderation/rules')), false);
});
