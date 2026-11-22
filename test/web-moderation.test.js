import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ApiError, json } from '../src/http.js';
import { webRoute } from '../src/web-router.js';
import { isPageRequest } from '../src/worker.js';
import { environment } from './helpers.js';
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
const report = { battletag: 'bob#1234', platform: 'bnet', reason: 'insult', text: 'Insulted everyone in the lobby chat.' };
// A rated game and those who played in it, by BattleTag.
function game(env, id, tags) {
  env.db.prepare("INSERT INTO matches(id,map_version) VALUES(?,'1.59b')").run(id);
  tags.forEach((tag, slot) => {
    env.db.prepare('INSERT OR IGNORE INTO players(id,battletag) VALUES(?,?)').run('pl-' + tag.toLowerCase(), tag);
    env.db.prepare('INSERT INTO match_players(match_id,player_id,slot) VALUES(?,?,?)').run(id, 'pl-' + tag.toLowerCase(), slot);
  });
}
const bell = async (env, user) => (await (await call(env, '/notify/list', { user })).json()).items.filter(i => i.kind.startsWith('report_'));

test('each platform has its rules: everyone reads them, admins write them, an edit applies to the text opened', async t => {
  const env = await fixture(t);
  const start = await get(env, undefined, 'rules');
  assert.deepEqual([Object.keys(start.platforms), start.canEdit, start.platforms.bnet], [['w3c', 'bnet'], false, { ru: '', en: '', updated: 0 }]);
  // The W3Champions rules come with the site, in English.
  assert.match(start.platforms.w3c.en, /^## In-game rules for Survival Chaos Reborn W3Champions\n\n### §1 Punishments\n/);
  assert.match(start.platforms.w3c.en, /### §9 Reports\n.*\[#w3c-reports\]\(https:\/\/discord\.com\/channels\/\d+\/\d+\)/);
  assert.ok(start.platforms.w3c.updated > 0 && start.platforms.w3c.ru === '');
  const text = { platform: 'bnet', ru: '## Правила\n* Без оскорблений', en: '## Rules\n* No insults' };
  assert.equal((await post(env, undefined, 'rules', text)).status, 401);
  assert.equal((await post(env, 'alice', 'rules', text)).status, 403);
  assert.equal((await post(env, 'moderator', 'rules', text)).status, 403);
  const saved = (await (await post(env, 'admin', 'rules', text)).json());
  assert.deepEqual([saved.platforms.bnet.ru, saved.platforms.bnet.en, saved.canEdit, saved.platforms.bnet.by], [text.ru, text.en, true, 'admin#1234']);
  assert.equal(saved.platforms.w3c.en, start.platforms.w3c.en, 'the other platform is left as it was');
  assert.equal((await post(env, 'owner', 'rules', { ...text, ru: 'Other' })).status, 409, 'written without the text there');
  assert.equal((await post(env, 'owner', 'rules', { ...text, ru: 'Other', updated: saved.platforms.bnet.updated - 1 })).status, 409, 'a stale edit');
  const again = (await (await post(env, 'owner', 'rules', { platform: 'bnet', ru: 'Other', en: '', updated: saved.platforms.bnet.updated })).json()).platforms.bnet;
  assert.ok(again.updated > saved.platforms.bnet.updated);
  // The rules that came with the site are edited like any other.
  assert.equal((await post(env, 'admin', 'rules', { platform: 'w3c', ru: 'Правила W3C', en: 'W3C rules' })).status, 409);
  const w3c = (await (await post(env, 'admin', 'rules', { platform: 'w3c', ru: 'Правила W3C', en: 'W3C rules', updated: start.platforms.w3c.updated })).json()).platforms.w3c;
  assert.deepEqual([w3c.ru, w3c.en, w3c.by], ['Правила W3C', 'W3C rules', 'admin#1234']);
  const visitor = await get(env, undefined, 'rules');
  assert.deepEqual(visitor, { platforms: { w3c: { ru: 'Правила W3C', en: 'W3C rules', updated: w3c.updated }, bnet: { ru: 'Other', en: '', updated: again.updated } },
    canEdit: false }, 'no author for visitors');
  assert.equal((await get(env, 'moderator', 'rules')).canEdit, false);
  for (const body of [{ ru: 'x'.repeat(20001), en: '' }, { ru: 5, en: '' }, { ru: 'a\x00b', en: '' }, { ru: 'Only one' }, {},
    { ru: '', en: '', platform: 'steam' }, { ru: '', en: '', platform: undefined }])
    assert.equal((await post(env, 'admin', 'rules', { platform: 'bnet', updated: again.updated, ...body })).status, 400);
  const audit = env.db.prepare("SELECT action,target,details FROM web_audit WHERE action LIKE 'rules.%' ORDER BY id").all();
  assert.deepEqual(audit.map(a => [a.action, a.target, a.details.split(':')[0]]),
    [['rules.save', 'rules', 'bnet'], ['rules.save', 'rules', 'bnet'], ['rules.save', 'rules', 'w3c']]);
});

test('the platform migration keeps the rules and reports written before it', async t => {
  const env = await environment(t, { through: '0091_moderation.sql' });
  env.db.prepare("INSERT INTO web_users(id,battletag,created_at,seen_at) VALUES('7','alice#1234',0,0)").run();
  env.db.prepare("INSERT INTO web_mod_rules(game_id,text_ru,text_en,user_id,updated_at) VALUES('survival-chaos','Старые','Old','7',50)").run();
  env.db.prepare("INSERT INTO matches(id,map_version) VALUES('w3c-game','1.59b'),('own-game','1.59b')").run();
  env.db.prepare("INSERT INTO w3c_imports(w3c_id,match_id,number,started_at,ended_at,imported_at) VALUES('63ee4ace0099e74f44d2b087','w3c-game',1,'2026-11-01','2026-11-01',0)").run();
  const file = env.db.prepare(`INSERT INTO web_mod_reports(game_id,reporter_id,target,reason,text,match_id,created_at,updated_at)
    VALUES('survival-chaos','7',?,'leave','Left in minute five.',?,1,1)`);
  file.run('bob#1234', 'w3c-game'), file.run('carl#1234', 'own-game'), file.run('dave#1234', null);
  env.db.exec(readFileSync(new URL('../migrations/0092_moderation_platforms.sql', import.meta.url), 'utf8'));
  const rules = env.db.prepare('SELECT platform,text_ru,text_en,user_id,updated_at FROM web_mod_rules ORDER BY platform').all();
  assert.deepEqual({ ...rules[0] }, { platform: 'bnet', text_ru: 'Старые', text_en: 'Old', user_id: '7', updated_at: 50 });
  assert.deepEqual([rules[1].platform, rules[1].text_ru, rules[1].user_id, rules[1].text_en.split('\n').filter(l => l.startsWith('### §')).length], ['w3c', '', null, 9]);
  assert.deepEqual(env.db.prepare('SELECT target,platform FROM web_mod_reports ORDER BY id').all().map(r => [r.target, r.platform]),
    [['bob#1234', 'w3c'], ['carl#1234', 'bnet'], ['dave#1234', 'bnet']]);
});

test('a signed-in player files a report; it is checked, limited and seen only by its author and the staff', async t => {
  const env = await fixture(t);
  env.db.prepare("INSERT INTO players(id,battletag) VALUES('p1','LadderOnly#777')").run();
  game(env, 'game-1', ['alice#1234', 'Bob#1234']);
  assert.equal((await post(env, undefined, 'report', report)).status, 401);
  assert.equal((await call(env, '/moderation/mine')).status, 401);
  for (const [body, status] of [[{ ...report, reason: 'boring' }, 400], [{ ...report, text: 'short' }, 400],
    [{ ...report, text: 'x'.repeat(2001) }, 400], [{ ...report, battletag: 'nobody#9999' }, 404],
    [{ ...report, battletag: 'no tag' }, 400], [{ ...report, battletag: 'ALICE#1234' }, 400],
    [{ ...report, match: 'no-such-game' }, 404], [{ ...report, platform: 'steam' }, 400], [{ ...report, platform: undefined }, 400], [[], 400]])
    assert.equal((await post(env, 'alice', 'report', body)).status, status, JSON.stringify(body).slice(0, 60));
  const filed = await (await post(env, 'alice', 'report', { ...report, battletag: 'BOB#1234',
    match: 'https://w3battle.net/match/game-1' })).json();
  assert.deepEqual([filed.report.target, filed.report.platform, filed.report.reason, filed.report.match, filed.report.status, filed.report.answer],
    ['bob#1234', 'bnet', 'insult', 'game-1', 'new', '']);
  assert.equal(filed.report.by, undefined);
  assert.equal((await post(env, 'alice', 'report', report)).status, 409, 'one open report on a player');
  // A ladder player who never signed in to the site can be reported.
  assert.equal((await post(env, 'alice', 'report', { ...report, battletag: 'ladderonly#777', platform: 'w3c', reason: 'leave' })).status, 200);
  // A muted player does not file reports.
  env.db.prepare('UPDATE web_users SET mute_until=? WHERE id=?').run(Date.now() + 60000, accounts.bob);
  assert.equal((await post(env, 'bob', 'report', { ...report, battletag: 'alice#1234' })).status, 403);

  assert.deepEqual((await get(env, 'alice', 'mine')).reports.map(r => [r.target, r.platform]), [['LadderOnly#777', 'w3c'], ['bob#1234', 'bnet']]);
  assert.deepEqual((await get(env, 'bob', 'mine')).reports, [], 'the reported player sees nothing');
  assert.equal((await call(env, '/moderation/queue')).status, 401);
  assert.equal((await call(env, '/moderation/queue', { user: 'alice' })).status, 403);
  assert.equal((await call(env, '/moderation/queue', { user: 'bob' })).status, 403);
  const queue = await get(env, 'moderator', 'queue');
  assert.deepEqual([queue.reports.map(r => [r.target, r.by, r.platform]), queue.counts, queue.canRules],
    [[['LadderOnly#777', 'alice#1234', 'w3c'], ['bob#1234', 'alice#1234', 'bnet']], { new: 2, work: 0, resolved: 0, rejected: 0 }, false]);
  assert.deepEqual((await get(env, 'admin', 'queue?q=ladder')).reports.map(r => r.target), ['LadderOnly#777']);
  // By platform: the list and its numbers by status.
  const w3c = await get(env, 'moderator', 'queue?platform=w3c'), bnet = await get(env, 'moderator', 'queue?platform=bnet&status=new');
  assert.deepEqual([w3c.reports.map(r => r.target), w3c.counts.new, w3c.total], [['LadderOnly#777'], 1, 1]);
  assert.deepEqual([bnet.reports.map(r => r.target), bnet.counts.new], [['bob#1234'], 1]);
  assert.equal((await call(env, '/moderation/queue?status=done', { user: 'admin' })).status, 400);
  assert.equal((await call(env, '/moderation/queue?platform=steam', { user: 'admin' })).status, 400);
});

test('the game named in a report decides its platform', async t => {
  const env = await fixture(t);
  game(env, 'w3c-game', ['alice#1234', 'bob#1234']), game(env, 'own-game', ['alice#1234', 'moderator#1234']);
  env.db.prepare("INSERT INTO w3c_imports(w3c_id,match_id,number,started_at,ended_at,imported_at) VALUES('63ee4ace0099e74f44d2b087','w3c-game',1,'2026-11-01','2026-11-01',0)").run();
  const filed = async body => (await (await post(env, 'alice', 'report', { ...report, ...body })).json()).report;
  assert.deepEqual(await filed({ platform: 'bnet', match: 'w3c-game' }).then(r => [r.platform, r.match]), ['w3c', 'w3c-game']);
  assert.deepEqual(await filed({ battletag: 'moderator#1234', platform: 'w3c', match: 'own-game' }).then(r => [r.platform, r.match]), ['bnet', 'own-game']);
  assert.deepEqual(await filed({ battletag: 'admin#1234', platform: 'w3c' }).then(r => [r.platform, r.match]), ['w3c', null]);
  assert.deepEqual((await bell(env, 'owner')).map(i => [i.report.target, i.report.platform]).sort(),
    [['admin#1234', 'w3c'], ['bob#1234', 'w3c'], ['moderator#1234', 'bnet']]);
});

test('a game is named in a report only by one who played in it, against another who played in it', async t => {
  const env = await fixture(t);
  game(env, 'game-1', ['Alice#1234', 'bob#1234', 'Carl#111', 'Dave#222']);
  const from = (user, body) => post(env, user, 'report', { ...report, match: 'game-1', ...body });
  assert.deepEqual([(await from('moderator')).status, await (await from('moderator')).json()], [403, { error: 'not_in_game' }]);
  assert.deepEqual([(await from('admin', { battletag: 'carl#111' })).status, (await from('owner')).status], [403, 403], 'the staff too');
  assert.deepEqual(await (await from('alice', { battletag: 'admin#1234' })).json(), { error: 'target_not_in_game' });
  assert.equal((await from('alice', { battletag: 'alice#1234' })).status, 400, 'not on oneself');
  assert.deepEqual((await (await from('alice')).json()).report.match, 'game-1');
  assert.equal((await from('bob', { battletag: 'ALICE#1234' })).status, 200, 'by any of its players, on any other');
  // Without a game a report needs none.
  assert.equal((await post(env, 'moderator', 'report', report)).status, 200);
  // A game the hosting bot recorded that has no rated match: its players count, its observers do not.
  env.db.prepare("INSERT INTO bots(id,name,collector_id) VALUES('bot1','Bot','test')").run();
  env.db.prepare("INSERT INTO bot_games(id,bot_id,game_name,map_name,started_at,payload_hash) VALUES('bot-game','bot1','SC #5','Survival Chaos','2026-11-01T10:00:00Z',?)").run('a'.repeat(64));
  env.db.prepare("INSERT INTO players(id,battletag) VALUES('pl-watcher','Watcher#999')").run();
  const seat = env.db.prepare('INSERT INTO bot_game_players(game_id,player_id,slot,display_name,role) VALUES(?,?,?,?,?)');
  seat.run('bot-game', 'pl-alice#1234', 0, 'Alice', 'player'), seat.run('bot-game', 'pl-carl#111', 1, 'Carl', 'player'), seat.run('bot-game', 'pl-watcher', 2, 'Watcher', 'observer');
  const botGame = body => post(env, 'alice', 'report', { ...report, match: 'https://w3battle.net/match/bot-game', ...body });
  assert.deepEqual(await (await botGame({ battletag: 'Watcher#999' })).json(), { error: 'target_not_in_game' });
  assert.deepEqual(await (await botGame({ battletag: 'carl#111', platform: 'w3c' })).json().then(r => [r.report.match, r.report.platform, r.report.target]), ['bot-game', 'bnet', 'Carl#111']);
  assert.equal((await post(env, 'bob', 'report', { ...report, battletag: 'carl#111', match: 'bot-game' })).status, 403);
  env.db.prepare("UPDATE bot_games SET is_test=1 WHERE id='bot-game'").run();
  assert.equal((await post(env, 'alice', 'report', { ...report, battletag: 'dave#222', match: 'bot-game' })).status, 404, 'a test game is no game');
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
  assert.deepEqual((await bell(env, 'moderator')).map(i => [i.kind, i.by, i.report.target, i.report.platform]), [['report_new', 'alice#1234', 'bob#1234', 'bnet']]);
  assert.deepEqual(await bell(env, 'bob'), [], 'nothing for the reported player');
  assert.deepEqual(await bell(env, 'alice'), []);

  const taken = await (await handle('moderator', { status: 'work' })).json();
  assert.deepEqual([taken.report.status, taken.report.handler, taken.report.by, taken.report.platform], ['work', 'moderator#1234', 'alice#1234', 'bnet']);
  assert.deepEqual(await bell(env, 'admin'), [], 'a report taken no longer waits');
  assert.equal((await handle('admin', { status: 'rejected', updated: taken.report.updated - 1 })).status, 409, 'a stale change');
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
  assert.equal(page('/moderation/w3c'), true);
  assert.equal(page('/moderation/report'), true);
  assert.equal(isPageRequest(new Request('https://w3battle.net/moderation/rules', { headers: { 'Sec-Fetch-Dest': 'empty', 'Sec-Fetch-Mode': 'cors' } }), new URL('https://w3battle.net/moderation/rules')), false);
});
