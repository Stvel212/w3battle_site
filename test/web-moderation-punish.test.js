import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiError, json } from '../src/http.js';
import { webRoute } from '../src/web-router.js';
import { PERMANENT_MUTE } from '../src/web-admin-mutations.js';
import { autoModerate } from '../src/web-moderation-punish.js';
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
const DAY = 86400000;
function game(env, id, tags) {
  env.db.prepare("INSERT INTO matches(id,map_version) VALUES(?,'1.59b')").run(id);
  tags.forEach((tag, slot) => {
    env.db.prepare('INSERT OR IGNORE INTO players(id,battletag) VALUES(?,?)').run('pl-' + tag.toLowerCase(), tag);
    env.db.prepare('INSERT INTO match_players(match_id,player_id,slot) VALUES(?,?,?)').run(id, 'pl-' + tag.toLowerCase(), slot);
  });
}
const file = async (env, user, battletag, match, platform = 'bnet', reason = 'leave') =>
  (await (await post(env, user, 'report', { battletag, platform, reason, match, text: 'Left the game in minute five.' })).json()).report;
const card = async (env, user, id) => (await get(env, user, 'queue')).reports.find(r => r.id === id);
const muteOf = (env, tag) => env.db.prepare('SELECT mute_until FROM web_users WHERE battletag=?').get(tag).mute_until;
const past = (env, tag, platform, days) => days.forEach((d, i) => env.db.prepare(`INSERT INTO web_mod_punishments(key,game_id,platform,target,step,days,by_id,until,created_at)
  VALUES(?,'survival-chaos',?,?,0,0,'102',0,?)`).run(`k-${tag}-${platform}-${i}`, platform, tag, Date.parse(d + 'T12:00:00Z')));

test('a report carries the recommended term: a warning first, then longer with each earlier offence, at most 7 days on W3Battle', async t => {
  const env = await fixture(t);
  game(env, 'g1', ['alice#1234', 'bob#1234']), game(env, 'g2', ['admin#1234', 'bob#1234']);
  const first = await file(env, 'alice', 'bob#1234', 'g1');
  const { scales, both, ...rec } = (await card(env, 'moderator', first.id)).rec;
  assert.deepEqual(rec, { step: 0, days: 0, count: 0, before: [], terms: [0, 1, 3, 7], account: true, also: [] }, 'a warning first');
  assert.equal((await post(env, 'alice', 'punish', { id: first.id })).status, 403);
  assert.deepEqual(await (await post(env, 'moderator', 'punish', { id: first.id, answer: 'Warned.' })).json(), { ok: true });
  assert.deepEqual((await get(env, 'bob', 'mine')).against.map(r => [r.by, r.punishment]), [['alice', { days: 0, kind: 'ban', cancelled: false }]], 'the player sees the term and who filed it');
  const own = (await get(env, 'alice', 'mine')).reports.find(r => r.id === first.id);
  assert.deepEqual([own.punishment, own.by, own.handler], [{ days: 0, kind: 'ban', cancelled: false }, undefined, undefined], 'its author sees the term, never who gave it');
  const given = await card(env, 'admin', first.id);
  assert.deepEqual([given.status, given.answer, given.rec, given.punishment.days, given.punishment.by, given.punishment.auto, given.punishment.muted],
    ['resolved', 'Warned.', null, 0, 'moderator#1234', false, 0]);
  assert.equal(muteOf(env, 'bob#1234'), 0, 'a warning mutes nobody');
  assert.equal((await post(env, 'moderator', 'punish', { id: first.id })).status, 409, 'one punishment a report');
  assert.equal((await post(env, 'moderator', 'handle', { id: first.id, status: 'new' })).status, 409, 'stays resolved while it stands');
  // The second offence: a day; a term the platform does not have is refused; a chosen one is given.
  const second = await file(env, 'admin', 'bob#1234', 'g2');
  assert.deepEqual((({ step, days, count }) => [step, days, count])((await card(env, 'owner', second.id)).rec), [1, 1, 1]);
  assert.equal((await post(env, 'moderator', 'punish', { id: second.id, days: 14 })).status, 400, 'W3Battle: 7 days at most');
  assert.equal((await post(env, 'moderator', 'punish', { id: second.id, days: 3 })).status, 200);
  assert.ok(Math.abs(muteOf(env, 'bob#1234') - Date.now() - 3 * DAY) < 60000, 'a W3Battle punishment mutes on the site');
  // Many earlier offences: the term stops at 7 days on W3Battle; on W3Champions it goes on, the channel's history counted once a day.
  past(env, 'alice#1234', 'bnet', ['2026-01-01', '2026-01-02', '2026-01-03', '2026-01-04', '2026-01-05', '2026-01-06']);
  game(env, 'g3', ['owner#1234', 'alice#1234']);
  const third = await file(env, 'owner', 'alice#1234', 'g3');
  assert.deepEqual((({ step, days }) => [step, days])((await card(env, 'admin', third.id)).rec), [6, 7]);
  await post(env, 'admin', 'history/import', { source: 'discord-w3c-reports', reset: true, total: 1, players: [{ battletag: 'Carl#1111',
    punishments: [{ date: '2026-04-10', text: 'punished' }, { date: '2026-04-10', text: 'punished' }, { date: '2026-02-07', text: '1 day mute' }], reports: 3 }] });
  env.db.prepare("INSERT INTO players(id,battletag) VALUES('pl-carl','Carl#1111')").run();
  const w3c = await file(env, 'alice', 'Carl#1111', null, 'w3c', 'insult');
  const { scales: carlScales, both: carlBoth, ...carl } = (await card(env, 'moderator', w3c.id)).rec;
  assert.deepEqual(carl, { step: 2, days: 3, count: 2, before: ['2026-04-10', '2026-02-07'],
    terms: [0, 1, 3, 7, 14, 30, 90, 180, 365, -1], account: false, also: [] }, 'a history line not saying mute or ban counts on both scales');
  assert.deepEqual([carlScales.mute.count, carlScales.ban.count, carlBoth], [2, 1, false], 'a "1 day mute" counts on the mute scale alone');
  assert.equal((await post(env, 'moderator', 'punish', { id: w3c.id, days: -1 })).status, 403, 'a permanent ban is the admins\'');
  assert.equal((await post(env, 'admin', 'punish', { id: w3c.id, days: 30 })).status, 200, 'recorded: it is given on W3Champions');
  assert.equal(env.db.prepare("SELECT until FROM web_mod_punishments WHERE target='Carl#1111'").get().until, 0);
  const log = (await (await call(env, '/admin/log?kind=moderation', { user: 'admin' })).json()).log.map(e => e.action);
  assert.deepEqual(log.filter(a => a.startsWith('punish.')), ['punish.give', 'punish.give', 'punish.give']);
});

test('a punishment never shortens a longer mute; taking it back, or an appeal granted, lifts only the mute it set', async t => {
  const env = await fixture(t);
  game(env, 'g1', ['alice#1234', 'bob#1234']), game(env, 'g2', ['admin#1234', 'bob#1234']);
  env.db.prepare('UPDATE web_users SET mute_until=? WHERE battletag=?').run(PERMANENT_MUTE, 'bob#1234');
  past(env, 'bob#1234', 'bnet', ['2026-01-01']);
  const one = await file(env, 'alice', 'bob#1234', 'g1');
  await post(env, 'moderator', 'punish', { id: one.id });
  const kept = (await card(env, 'admin', one.id)).punishment;
  assert.deepEqual([kept.days, kept.muted, muteOf(env, 'bob#1234')], [1, 0, PERMANENT_MUTE], 'the permanent mute stays');
  assert.equal((await post(env, 'moderator', 'punish/cancel', { id: kept.id })).status, 200);
  assert.equal(muteOf(env, 'bob#1234'), PERMANENT_MUTE, 'not the mute this punishment did not set');
  assert.equal((await post(env, 'moderator', 'punish/cancel', { id: kept.id })).status, 409);
  const freed = await card(env, 'admin', one.id);
  assert.deepEqual([freed.status, freed.punishment, freed.rec.days], ['resolved', null, 1], 'taken back by the staff: free for another term');
  assert.equal((await post(env, 'moderator', 'handle', { id: one.id, status: 'new' })).status, 200, 'taken back, it may be reopened');
  // A mute it set: taken back with the punishment.
  env.db.prepare('UPDATE web_users SET mute_until=0 WHERE battletag=?').run('bob#1234');
  const two = await file(env, 'admin', 'bob#1234', 'g2');
  await post(env, 'moderator', 'punish', { id: two.id, days: 7 });
  const set = (await card(env, 'owner', two.id)).punishment;
  assert.ok(set.muted > Date.now() && muteOf(env, 'bob#1234') === set.muted);
  // The player appeals; another moderator grants it: the punishment and its mute are gone.
  assert.equal((await post(env, 'bob', 'appeal', { id: two.id, text: 'My game crashed, here is why.' })).status, 200);
  assert.equal((await post(env, 'owner', 'appeal/decide', { id: two.id, decision: 'granted', answer: 'Fair.' })).status, 200);
  assert.equal(muteOf(env, 'bob#1234'), 0);
  assert.ok((await card(env, 'owner', two.id)).punishment.cancelled, 'kept, marked as taken back');
  // The recommendation counts only what was not taken back.
  game(env, 'g3', ['owner#1234', 'bob#1234']);
  const three = await file(env, 'owner', 'bob#1234', 'g3');
  assert.equal((await card(env, 'admin', three.id)).rec.count, 1);
});

test('the W3Battle auto-moderation: off until an admin turns it on; then three players from two games settle it, never on the staff', async t => {
  const env = await fixture(t);
  game(env, 'g1', ['alice#1234', 'owner#1234', 'bob#1234']), game(env, 'g2', ['admin#1234', 'bob#1234', 'moderator#1234']);
  const reportsOn = async (tag) => [await file(env, 'alice', tag, tag === 'bob#1234' ? 'g1' : null), await file(env, 'owner', tag, tag === 'bob#1234' ? 'g1' : null),
    await file(env, 'admin', tag, tag === 'bob#1234' ? 'g2' : null)];
  assert.equal((await get(env, 'moderator', 'queue')).auto.bnet, false);
  const off = await reportsOn('bob#1234');
  assert.deepEqual(off.map(r => r.status), ['new', 'new', 'new'], 'off: nothing happens by itself');
  assert.equal((await post(env, 'moderator', 'auto', { bnet: true })).status, 403);
  assert.deepEqual(await (await post(env, 'admin', 'auto', { bnet: true })).json(), { ok: true, auto: { bnet: true } });
  // Turned on, the next report completes what it waits for.
  env.db.prepare("DELETE FROM web_mod_reports").run();
  const [a, b] = [await file(env, 'alice', 'bob#1234', 'g1'), await file(env, 'owner', 'bob#1234', 'g1')];
  assert.deepEqual([a.status, b.status], ['new', 'new'], 'one game is not enough');
  const c = await file(env, 'admin', 'bob#1234', 'g2');
  assert.equal(c.status, 'resolved');
  const q = await get(env, 'owner', 'queue');
  const cards = q.reports.filter(r => r.target === 'bob#1234');
  assert.deepEqual(cards.map(r => [r.status, r.handler, r.punishment.auto, r.punishment.days]), Array(3).fill(['resolved', null, true, 0]));
  assert.match(cards[0].answer, /^Автомодерация W3Battle: предупреждение\. \/ W3Battle auto-moderation: a warning\.$/);
  assert.equal(new Set(cards.map(r => r.punishment.id)).size, 1, 'one punishment for the three reports');
  const audit = env.db.prepare("SELECT actor_id,target,details FROM web_audit WHERE action='punish.auto'").all();
  assert.deepEqual(audit.map(x => [x.actor_id, x.target, x.details]), [[null, 'bob#1234', 'bnet: a warning']], 'no moderator is named for it');
  const shown = (await (await call(env, '/admin/log?kind=moderation', { user: 'admin' })).json()).log.find(e => e.action === 'punish.auto');
  assert.deepEqual([shown.by, shown.target], [null, 'bob#1234'], 'in the log, without a moderator');
  // The reporter is told, and the player may appeal.
  const bell = (await (await call(env, '/notify/list', { user: 'alice' })).json()).items.filter(i => i.kind === 'report_done');
  assert.equal(bell.length, 1);
  assert.equal((await post(env, 'bob', 'appeal', { id: c.id, text: 'I was not even there.' })).status, 200);
  // Run again, nothing more is given; a second round on the next offence: one day, a site mute.
  assert.equal(await autoModerate({ ...env.ctxFor, db: env.DB, env, game: 'survival-chaos', now: Date.now() }, 'bob#1234'), null);
  game(env, 'g3', ['alice#1234', 'bob#1234']), game(env, 'g4', ['owner#1234', 'bob#1234']), game(env, 'g5', ['admin#1234', 'bob#1234']);
  await file(env, 'alice', 'bob#1234', 'g3'), await file(env, 'owner', 'bob#1234', 'g4');
  const [x, y] = await Promise.all([file(env, 'admin', 'bob#1234', 'g5'),
    autoModerate({ db: env.DB, env, game: 'survival-chaos', now: Date.now() }, 'bob#1234')]);
  assert.equal(x.status, 'resolved');
  assert.equal(env.db.prepare("SELECT COUNT(*) AS n FROM web_mod_punishments WHERE target='bob#1234' AND days=1").get().n, 1, 'two runs at once give one');
  assert.ok(muteOf(env, 'bob#1234') > Date.now() + DAY - 60000 && muteOf(env, 'bob#1234') <= Date.now() + DAY);
  void y;
  // Never on a member of the staff: their reports wait for the admins.
  game(env, 'g6', ['alice#1234', 'moderator#1234']), game(env, 'g7', ['owner#1234', 'moderator#1234']);
  await file(env, 'alice', 'moderator#1234', 'g6'), await file(env, 'owner', 'moderator#1234', 'g7');
  assert.equal((await file(env, 'admin', 'moderator#1234', 'g2')).status, 'new');
  assert.equal(muteOf(env, 'moderator#1234'), 0);
  // Turned off again: nothing more.
  assert.deepEqual(await (await post(env, 'admin', 'auto', { bnet: false })).json(), { ok: true, auto: { bnet: false } });
  assert.deepEqual(env.db.prepare("SELECT action FROM web_audit WHERE action LIKE 'punish.auto_%' ORDER BY id").all().map(r => r.action), ['punish.auto_on', 'punish.auto_off']);
});

test('one punishment answers the reports on the same case: the game\'s, or those of the day; the player\'s mute shows on the card', async t => {
  const env = await fixture(t);
  game(env, 'g1', ['alice#1234', 'owner#1234', 'bob#1234']);
  const a = await file(env, 'alice', 'bob#1234', 'g1'), b = await file(env, 'owner', 'bob#1234', 'g1'), c = await file(env, 'admin', 'bob#1234', null);
  const other = await file(env, 'admin', 'alice#1234', null);
  const rec = (await card(env, 'moderator', a.id)).rec;
  assert.deepEqual(rec.also.map(o => [o.id, o.match, o.same]), [[b.id, 'g1', true], [c.id, null, true]]);
  assert.equal((await post(env, 'moderator', 'punish', { id: a.id, days: 3, also: [b.id, other.id] })).status, 409, 'another player\'s report is not this case');
  assert.equal((await post(env, 'moderator', 'punish', { id: a.id, days: 3, also: 'x' })).status, 400);
  assert.equal((await post(env, 'moderator', 'punish', { id: a.id, days: 3, also: [b.id, c.id], answer: 'Left at minute five.' })).status, 200);
  const cards = (await get(env, 'owner', 'queue')).reports.filter(r => r.target === 'bob#1234');
  assert.deepEqual(cards.map(r => [r.status, r.answer, r.handler]), Array(3).fill(['resolved', 'Left at minute five.', 'moderator#1234']));
  assert.equal(new Set(cards.map(r => r.punishment.id)).size, 1, 'one punishment, one offence');
  assert.ok(cards.every(r => r.muted > Date.now() + 3 * DAY - 60000), 'the mute it set shows');
  assert.equal(env.db.prepare("SELECT details FROM web_audit WHERE action='punish.give'").get().details, `#${a.id}, #${b.id}, #${c.id} bnet: a 3-day ban, muted`);
  // The next report on the player: the second offence, not the fourth.
  game(env, 'g2', ['alice#1234', 'bob#1234']);
  const next = await file(env, 'alice', 'bob#1234', 'g2');
  assert.deepEqual([(await card(env, 'moderator', next.id)).rec.count, (await card(env, 'moderator', next.id)).rec.also], [1, []]);
});

test('a punishment is changed only by its giver\'s rank or higher: a moderator\'s by a moderator, an admin\'s by an admin, the owner\'s by the owner', async t => {
  const env = await fixture(t);
  const byAdmin = await file(env, 'alice', 'bob#1234', null, 'w3c');
  const byOwner = await file(env, 'moderator', 'bob#1234', null, 'w3c');
  const byModerator = await file(env, 'owner', 'alice#1234', null, 'w3c');
  assert.equal((await post(env, 'admin', 'punish', { id: byAdmin.id, days: 1 })).status, 200);
  assert.equal((await post(env, 'owner', 'punish', { id: byOwner.id, days: 1 })).status, 200);
  assert.equal((await post(env, 'moderator', 'punish', { id: byModerator.id, days: 1 })).status, 200);
  const pid = async (user, id) => (await card(env, user, id)).punishment;
  // The moderator sees the lock on the admin's; the admin on the owner's; the owner on none.
  assert.equal((await pid('moderator', byAdmin.id)).lock, 'admin');
  assert.equal((await pid('admin', byAdmin.id)).lock, null);
  assert.equal((await pid('admin', byOwner.id)).lock, 'owner');
  assert.equal((await pid('owner', byOwner.id)).lock, null);
  const cancel = async (user, id) => {
    const r = await post(env, user, 'punish/cancel', { id: (await pid('owner', id)).id });
    return r.status === 200 ? 200 : (await r.json()).error;
  };
  assert.equal(await cancel('moderator', byAdmin.id), 'higher_rank');
  assert.equal(await cancel('admin', byOwner.id), 'higher_rank');
  // An appeal granted would take it back: the same rule.
  assert.equal((await post(env, 'bob', 'appeal', { id: byAdmin.id, text: 'It was not me, look again.' })).status, 200);
  const grant = await post(env, 'moderator', 'appeal/decide', { id: byAdmin.id, decision: 'granted', answer: 'Fair.' });
  assert.equal((await grant.json()).error, 'higher_rank');
  assert.equal((await card(env, 'owner', byAdmin.id)).appeal.status, 'open', 'nothing was decided');
  assert.equal(await cancel('admin', byModerator.id), 200, 'the admin takes back the moderator\'s');
  assert.equal(await cancel('admin', byAdmin.id), 200);
  assert.equal(await cancel('owner', byOwner.id), 200);
  // A site mute: the moderator does not lift the admin's.
  const mute = (user, minutes) => call(env, '/admin/mute', { method: 'POST', user, body: { battletag: 'bob#1234', minutes, reason: 'flood' } });
  assert.equal((await mute('admin', 60)).status, 200);
  const lifted = await mute('moderator', 0);
  assert.equal((await lifted.json()).error, 'higher_rank');
  assert.equal((await mute('admin', 0)).status, 200);
  assert.equal((await mute('moderator', 60)).status, 200, 'a mute that does not run is the moderator\'s to give');
});
