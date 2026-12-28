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
const post = (env, user, name, body) => call(env, '/moderation/' + name, { method: 'POST', user, body });
const get = async (env, user, name) => (await call(env, '/moderation/' + name, { user })).json();
const source = 'discord-w3c-reports', message = { date: '2026-02-01', by: 'Reporter', text: 'Player: Leaver\nleft at the start', files: ['game.w3g'] };
const players = [
  { battletag: 'Leaver#1234', punishments: [{ date: '2026-02-03', text: '1 month ban', by: 'Stvel', said: null, report: message }], reports: 4, reporters: 3, passedOn: 5,
    first: '2025-12-04', last: '2026-02-02', reasons: ['leave at game start', 'refuse rmk'], messages: [message] },
  { battletag: 'bob#1234', punishments: [{ date: '2026-03-01', text: '1 day mute', by: 'Stvel', said: null, report: null }], reports: 9, reporters: 7, passedOn: 2, first: '2026-01-01', last: '2026-06-01', reasons: ['toxic'], messages: [] },
  { battletag: 'Quiet#5555', punishments: [], reports: 1, reporters: 1, passedOn: 0, first: '2026-03-03', last: '2026-03-03', reasons: [], messages: [] },
];
const bring = (env, user, body = {}) => post(env, user, 'history/import', { source, reset: true, total: players.length, players, ...body });

test('an admin brings the players\' earlier history in from a file; the staff read it', async t => {
  const env = await fixture(t);
  assert.equal((await bring(env, undefined)).status, 401);
  assert.equal((await bring(env, 'alice')).status, 403);
  assert.equal((await bring(env, 'moderator')).status, 403, 'read by the staff, brought in by the admins');
  assert.deepEqual(await (await bring(env, 'admin')).json(), { ok: true, saved: 3 });
  assert.equal((await call(env, '/moderation/history')).status, 401);
  assert.equal((await call(env, '/moderation/history', { user: 'alice' })).status, 403);
  const all = await get(env, 'moderator', 'history');
  assert.deepEqual([all.players.map(p => p.battletag), all.total, all.canImport], [['bob#1234', 'Leaver#1234'], 2, false], 'only the banned or muted, by the reports on them');
  assert.deepEqual(all.players[1], { battletag: 'Leaver#1234', source, punishments: players[0].punishments, reports: 4, reporters: 3, passedOn: 5,
    first: '2025-12-04', last: '2026-02-02', reasons: ['leave at game start', 'refuse rmk'], messages: [message] });
  assert.deepEqual(all.imports.map(i => [i.source, i.players, i.punished, i.by]), [[source, 2, 2, 'admin#1234']]);
  assert.deepEqual((await get(env, 'admin', 'history?q=LEAV')).players.map(p => p.battletag), ['Leaver#1234']);
  assert.equal((await get(env, 'admin', 'history')).canImport, true);
  assert.equal((await call(env, '/moderation/history?page=0', { user: 'admin' })).status, 400);
  // A file read again replaces what its source held; a later part adds to it.
  await bring(env, 'owner', { players: [{ ...players[2], punishments: players[0].punishments, reports: 2 }], total: 2 });
  await bring(env, 'owner', { reset: false, players: [players[1]] });
  assert.deepEqual((await get(env, 'moderator', 'history')).players.map(p => [p.battletag, p.reports]), [['bob#1234', 9], ['Quiet#5555', 2]]);
  const audit = env.db.prepare("SELECT action,target,details FROM web_audit WHERE action LIKE 'history.%' ORDER BY id").all();
  assert.deepEqual(audit.map(a => [a.action, a.target, a.details]), [['history.import', source, '3 players'], ['history.import', source, '2 players']]);
  assert.equal((await (await call(env, '/admin/log?kind=moderation', { user: 'admin' })).json()).log[0].action, 'history.import');
});

test('a history file with anything out of shape is refused whole', async t => {
  const env = await fixture(t);
  const one = (change) => bring(env, 'admin', { players: [{ ...players[0], ...change }], total: 1 });
  for (const change of [{ battletag: 'no tag' }, { battletag: '<b>#1234' + 'x' }, { reports: -1 }, { reports: '4' }, { reporters: 1.5 }, { first: '03.02.2026' },
    { punishments: [{ date: '2026-02-03', text: '' }] }, { punishments: [{ date: '2026-02-03', text: 'ban', report: 'a message' }] },
    { punishments: [{ date: 'soon', text: 'ban' }] }, { punishments: 'ban' }, { punishments: Array(21).fill({ date: '2026-02-03', text: 'ban' }) },
    { reasons: ['x'.repeat(161)] }, { reasons: Array(7).fill('toxic') }, { messages: ['https://discord.com/x'] }, { messages: [{ ...message, text: 'x'.repeat(1201) }] }, { messages: [{ ...message, text: 'a\u0000b' }] },
    { messages: [{ ...message, files: Array(6).fill('a.png') }] }, { messages: [{ ...message, date: 'today' }] }, { messages: Array(41).fill(message) }])
    assert.equal((await one(change)).status, 400, JSON.stringify(change).slice(0, 70));
  for (const body of [{ source: 'Discord Reports' }, { source: '' }, { players: [] }, { players: Array(51).fill(players[0]) }, { players: [players[0], { ...players[0], battletag: 'LEAVER#1234' }] },
    { total: 0 }, { players: 'all' }])
    assert.equal((await bring(env, 'admin', body)).status, 400, JSON.stringify(body).slice(0, 60));
  assert.deepEqual((await get(env, 'admin', 'history')).players, [], 'nothing of a refused file is kept');
  assert.equal((await one({ punishments: [{ date: null, text: 'warned' }], first: null, last: '', reasons: undefined, messages: [{ text: 'only text' }] })).status, 200, 'what is not known may be left out');
});

test('a report in the queue shows what is known of the player: from the file and from the site', async t => {
  const env = await fixture(t);
  await bring(env, 'admin');
  const file = (user, battletag, platform = 'w3c') => post(env, user, 'report', { battletag, platform, reason: 'leave', text: 'Left the game in minute five.' });
  const first = (await (await file('alice', 'BOB#1234')).json()).report;
  await post(env, 'moderator', 'handle', { id: first.id, status: 'resolved' });
  await file('alice', 'bob#1234'), await file('moderator', 'admin#1234'), await file('owner', 'bob#1234', 'bnet');
  const queue = await get(env, 'owner', 'queue');
  const history = Object.fromEntries(queue.reports.map(r => [r.target + ' ' + r.status + (r.platform === 'bnet' ? ' bnet' : ''), r.history]));
  assert.deepEqual(history['bob#1234 new'], { punishments: players[1].punishments, reports: 9, reporters: 7, passedOn: 2, site: 3, siteResolved: 1 });
  assert.deepEqual(history['bob#1234 resolved'], history['bob#1234 new']);
  assert.deepEqual(history['bob#1234 new bnet'], { punishments: [], reports: 0, reporters: 0, passedOn: 0, site: 3, siteResolved: 1 }, 'the history is of W3Champions alone');
  assert.deepEqual(history['admin#1234 new'], { punishments: [], reports: 0, reporters: 0, passedOn: 0, site: 1, siteResolved: 0 }, 'the site\'s own count without a file');
});

test('the W3Champions punishments given on the site join the history, those taken back do not', async t => {
  const env = await fixture(t);
  await bring(env, 'admin');
  const report = (await (await post(env, 'alice', 'report', { battletag: 'BOB#1234', platform: 'w3c', reason: 'insult', text: 'Insulted the team.' })).json()).report;
  const give = (key, target, days, at, cancelled = null, platform = 'w3c') => env.db.prepare(`INSERT INTO web_mod_punishments(key,game_id,platform,target,step,days,by_id,until,created_at,cancelled_at)
    VALUES(?,'survival-chaos',?,?,1,?,(SELECT id FROM web_users WHERE battletag='moderator#1234'),?,?,?)`).run(key, platform, target, days, at + 1, at, cancelled);
  const at = Date.parse('2026-08-04T10:00:00Z');
  give('a', 'BOB#1234', 90, at);
  env.db.prepare('UPDATE web_mod_reports SET punishment_id=(SELECT id FROM web_mod_punishments WHERE key=\'a\') WHERE id=?').run(report.id);
  give('b', 'bob#1234', 7, at + 1000, at + 2000), give('c', 'bob#1234', 30, at + 3000, null, 'bnet'), give('d', 'Newbie#4321', 0, at);
  const mute = { date: '2026-08-04', text: '3 months mute — §6 Toxicity', by: 'moderator', site: true,
    report: { date: new Date(env.db.prepare('SELECT created_at FROM web_mod_reports WHERE id=?').get(report.id).created_at).toISOString().slice(0, 10), by: 'alice', text: 'Insulted the team.', files: [] } };
  const history = (await get(env, 'owner', 'queue')).reports.find(r => r.target.toLowerCase() === 'bob#1234').history;
  assert.deepEqual(history.punishments, [mute, ...players[1].punishments], 'newest first, beside the file\'s');
  const all = await get(env, 'moderator', 'history');
  assert.deepEqual(all.players.map(p => [p.battletag, p.punishments.length]), [['bob#1234', 2], ['Leaver#1234', 1], ['Newbie#4321', 1]]);
  assert.deepEqual(all.players[2].punishments.map(p => p.text), ['Warning'], 'a player punished on the site alone is listed');
  assert.equal(all.players[0].last, '2026-08-04');
});

test('for manipulation on W3Champions the moderator gives a mute or a ban, and the history says which', async t => {
  const env = await fixture(t);
  const file = async (battletag, reason) => (await (await post(env, 'alice', 'report', { battletag, platform: 'w3c', reason, text: 'Pushed the team to give up.' })).json()).report;
  const a = await file('bob#1234', 'manipulation'), b = await file('admin#1234', 'manipulation'), c = await file('moderator#1234', 'insult');
  assert.equal((await post(env, 'owner', 'punish', { id: a.id, days: 1, kind: 'ban' })).status, 200);
  assert.equal((await post(env, 'owner', 'punish', { id: b.id, days: 1 })).status, 200);
  assert.equal((await post(env, 'owner', 'punish', { id: c.id, days: 1, kind: 'ban' })).status, 200);
  assert.equal((await post(env, 'owner', 'punish', { id: a.id, days: 1, kind: 'jail' })).status, 400);
  const all = Object.fromEntries((await get(env, 'moderator', 'history')).players.map(p => [p.battletag, p.punishments[0].text]));
  assert.deepEqual(all, { 'bob#1234': '1 day ban — §2 Manipulation', 'admin#1234': '1 day mute — §2 Manipulation', 'moderator#1234': '1 day mute — §6 Toxicity' },
    'a toxicity punishment stays a mute whatever is sent');
  const queue = (await get(env, 'owner', 'queue')).reports;
  assert.equal(queue.find(r => r.id === a.id).punishment.kind, 'ban');
});

test('Battle.net has its own history: the punishments given on the site, beside a report and in the list', async t => {
  const env = await fixture(t);
  await bring(env, 'admin');
  const bnet = (await (await post(env, 'alice', 'report', { battletag: 'bob#1234', platform: 'bnet', reason: 'leave', text: 'Left the game in minute five.' })).json()).report;
  assert.equal((await post(env, 'owner', 'punish', { id: bnet.id, days: 3 })).status, 200);
  const list = await get(env, 'moderator', 'history?platform=bnet');
  assert.deepEqual([list.platform, list.players.map(p => [p.battletag, p.punishments.map(x => x.text)])], ['bnet', [['bob#1234', ['3 days ban — §5 Leaving']]]], 'the site\'s alone, not the file\'s');
  assert.deepEqual((await get(env, 'moderator', 'history')).players.find(p => p.battletag === 'bob#1234').punishments, players[1].punishments, 'W3Champions\' history keeps its own');
  const again = (await (await post(env, 'alice', 'report', { battletag: 'bob#1234', platform: 'bnet', reason: 'insult', text: 'Insulted the whole team.' })).json()).report;
  const card = (await get(env, 'owner', 'queue')).reports.find(r => r.id === again.id);
  assert.deepEqual(card.history.punishments.map(x => x.text), ['3 days ban — §5 Leaving']);
  assert.equal(card.history.bnet, undefined);
  assert.equal((await get(env, 'owner', 'history?platform=xbox')).error, 'invalid_filter');
});

test('for manipulation with toxicity, a ban for the manipulation brings a mute for the toxicity beside it', async t => {
  const env = await fixture(t);
  const file = async (battletag) => (await (await post(env, 'alice', 'report', { battletag, platform: 'w3c', reasons: ['manipulation', 'insult'], text: 'Pushed the team to give up, insulting them.' })).json()).report;
  const a = await file('bob#1234'), b = await file('admin#1234'), c = await file('moderator#1234');
  assert.equal((await post(env, 'owner', 'punish', { id: a.id, days: 3, days2: 7, kind: 'ban' })).status, 200);
  assert.equal((await post(env, 'owner', 'punish', { id: b.id, days: 7, kind: 'ban' })).status, 200, 'a ban alone, as before');
  assert.equal((await post(env, 'owner', 'punish', { id: c.id, days: 1, days2: 7, kind: 'mute' })).status, 200, 'a mute: one punishment');
  const queue = (await get(env, 'owner', 'queue')).reports, p = (r) => queue.find(x => x.id === r.id).punishment;
  assert.deepEqual([p(a).kind, p(a).days, p(a).second], ['mute', 3, { id: p(a).second.id, days: 7, kind: 'ban', step: p(a).second.step }]);
  assert.deepEqual([p(b).kind, p(b).days, p(b).second], ['ban', 7, undefined]);
  assert.deepEqual([p(c).kind, p(c).days, p(c).second], ['mute', 1, undefined]);
  const all = Object.fromEntries((await get(env, 'moderator', 'history')).players.map(x => [x.battletag, x.punishments.map(y => y.text).sort()]));
  assert.deepEqual(all['bob#1234'], ['3 days mute — §6 Toxicity', '7 days ban — §2 Manipulation']);
});

test('two warnings of one decision are one to the player, and each scale still counts its own', async t => {
  const env = await fixture(t);
  const file = async reasons => (await (await post(env, 'alice', 'report', { battletag: 'bob#1234', platform: 'w3c', reasons, text: 'Pushed the team to give up, insulting them.' })).json()).report;
  const texts = async () => (await get(env, 'moderator', 'history')).players.map(p => p.punishments.map(x => x.text));
  const a = await file(['manipulation', 'insult']);
  assert.equal((await post(env, 'owner', 'punish', { id: a.id, days: 0, days2: 0, kind: 'ban' })).status, 200);
  assert.deepEqual(await texts(), [['Warning — §2 Manipulation, §6 Toxicity']]);
  assert.match(env.db.prepare("SELECT details FROM web_audit WHERE action='punish.give'").get().details, /: a warning$/);
  const { punishment, history } = (await get(env, 'owner', 'queue')).reports.find(r => r.id === a.id);
  assert.deepEqual([punishment.days, punishment.second.days, history.punishments.length], [0, 0, 1]);
  assert.deepEqual((await get(env, 'owner', 'stats')).staff.map(s => s.given), [1]);
  const next = await file(['insult', 'leave']), { scales } = (await get(env, 'owner', 'queue')).reports.find(r => r.id === next.id).rec;
  assert.deepEqual([scales.mute.count, scales.ban.count], [1, 1]);
  // A warning beside a term is told: they are not the same.
  assert.equal((await post(env, 'owner', 'punish', { id: next.id, days: 1, days2: 0 })).status, 200);
  assert.deepEqual((await texts())[0].sort(), ['1 day mute — §6 Toxicity', 'Warning — §2 Manipulation, §6 Toxicity', 'Warning — §5 Leaving']);
});

test('a report names one offence or several; one naming a chat and a game offence is answered with a mute and a ban, each on its own scale', async t => {
  const env = await fixture(t);
  const filed = await post(env, 'alice', 'report', { battletag: 'bob#1234', platform: 'w3c', reasons: ['insult', 'leave'], text: 'Insulted us, then left the game.' });
  const { report } = await filed.json();
  assert.deepEqual([report.reason, report.reasons], ['insult', ['insult', 'leave']]);
  for (const reasons of [[], ['insult', 'insult'], ['insult', 'jail'], 'insult'])
    assert.equal((await post(env, 'alice', 'report', { battletag: 'admin#1234', platform: 'w3c', reasons, text: 'Something happened here.' })).status, 400, JSON.stringify(reasons));
  const one = (await (await post(env, 'alice', 'report', { battletag: 'moderator#1234', platform: 'w3c', reason: 'insult', text: 'Insulted the whole team.' })).json()).report;
  assert.deepEqual(one.reasons, ['insult'], 'one offence, as before');
  assert.equal((await post(env, 'owner', 'punish', { id: report.id, days: 7, days2: 3 })).status, 200);
  assert.deepEqual((await get(env, 'moderator', 'history')).players.map(p => p.punishments.map(x => x.text).sort()),
    [['3 days ban — §5 Leaving', '7 days mute — §6 Toxicity']], 'two entries');
  const mine = (await get(env, 'bob', 'mine')).against[0];
  assert.deepEqual([mine.reasons, mine.punishment.days, mine.punishment.kind, mine.punishment.second], [['insult', 'leave'], 7, 'mute', { days: 3, kind: 'ban' }]);
  // Each scale counts its own: the next toxicity is the mute scale's second step, the ban scale stays at its second.
  const next = (await (await post(env, 'alice', 'report', { battletag: 'bob#1234', platform: 'w3c', reason: 'insult', text: 'Insulted the whole team again.' })).json()).report;
  const card = (await get(env, 'moderator', 'queue')).reports.find(r => r.id === next.id);
  assert.deepEqual([card.rec.days, card.rec.scales.mute.count, card.rec.scales.ban.count, card.rec.both], [1, 1, 1, false]);
  // Taken back from either of its two, the decision is taken back whole, and the report is free again.
  const first = (await get(env, 'moderator', 'queue')).reports.find(r => r.id === report.id);
  assert.deepEqual([first.punishment.kind, first.punishment.second.kind, first.punishment.second.days], ['mute', 'ban', 3]);
  assert.equal((await post(env, 'owner', 'punish/cancel', { id: first.punishment.second.id })).status, 200);
  assert.deepEqual((await get(env, 'moderator', 'history')).players.length, 0, 'both taken back');
  const freed = (await get(env, 'moderator', 'queue')).reports.find(r => r.id === report.id);
  assert.deepEqual([freed.punishment, freed.rec.both, freed.rec.scales.mute.days, freed.rec.scales.ban.days], [null, true, 0, 0]);
});
