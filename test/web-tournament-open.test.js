import test from 'node:test';
import assert from 'node:assert/strict';
import { routed, settle } from './web-client-helpers.js';
import { call, create, fixture, get, now } from './web-tournament-helpers.js';

// The registration of a tournament may have an end date. Opened again after that date it said that it was open, in the state
// and in the log, and refused every player: the date that had passed was still there. And a registration that had ended by
// its date alone could not be opened at all, only closed first.

const hour = 3600e3, bt = user => user.bt;
const at = (f, time) => ({
  apply: (i, id) => call(f.env, '/tournaments/register', f.players[i], { id }, { now: time }),
  act: async (id, action, more = {}, by = f.mod) => call(f.env, '/tournaments/action', by, { id, revision: (await get(f, id)).revision, action, ...more }, { now: time }),
});
const teams = f => ({ teams: [0, 1].map(i => ({ captain: bt(f.players[i]), members: [bt(f.players[i])] })) });
const made = ({ team }) => team && { teams: team.teams, draft: team.draft };

test('a registration that is opened takes players: an end date that has passed is gone, one still to come is kept', async t => {
  const f = await fixture(t), today = at(f, now);
  for (const mode of ['standard', 'team']) for (const [regEnd, kept] of [[now - hour, null], [now, null], [now + hour, now + hour], [null, null]]) {
    const { id } = await create(f, { mode, teamCount: 2, regEnd }), said = `${mode}, ${regEnd && (regEnd - now) / hour}`;
    assert.equal((await today.act(id, 'close')).body.status, 'upcoming', said);
    assert.equal((await today.apply(0, id)).body.error, 'closed', said);
    assert.equal((await today.act(id, 'open')).body.status, 'registration', said);
    assert.equal((await get(f, id)).regEnd, kept, said);
    assert.deepEqual([(await today.apply(0, id)).status, (await get(f, id)).players.map(bt)], [200, ['Player0#1234']], said);
    // The date still to come ends the registration as before.
    const late = await at(f, now + hour).apply(1, id);
    assert.equal(late.body.error, kept ? 'closed' : undefined, said);
  }
});

test('a registration that has ended by its date is opened at once, and the teams named in it stay as they are', async t => {
  const f = await fixture(t), today = at(f, now), later = at(f, now + 2 * hour);
  for (const mode of ['standard', 'team']) {
    const { id } = await create(f, { mode, teamCount: 2, regEnd: now + hour });
    for (const i of [0, 1, 2]) assert.equal((await today.apply(i, id)).status, 200);
    assert.equal((await today.act(id, 'open')).body.error, 'bad_state', 'it is open');
    if (mode === 'team') {
      assert.equal((await today.act(id, 'teams', teams(f))).status, 200);
      for (const i of [0, 1]) assert.equal((await call(f.env, '/tournaments/team', f.players[i], { id, op: 'ready' })).status, 200);
    }
    const before = await get(f, id);
    assert.equal((await later.apply(3, id)).body.error, 'closed');
    assert.equal((await later.act(id, 'open')).body.status, 'registration');
    const after = await get(f, id);
    assert.equal(after.regEnd, null);
    assert.equal(after.log[0].type, 'open');
    assert.deepEqual([made(after), after.players], [made(before), before.players]);
    assert.equal(after.team?.draft.phase, mode === 'team' ? 'roll' : undefined, 'the captains are in the pick room');
    assert.equal((await later.apply(3, id)).status, 200);
    assert.equal((await later.act(id, 'open')).body.error, 'bad_state', 'it is open now');
  }
});

test('a registration closed by hand and opened again begins without the captains\' teams, the admin\'s own stay', async t => {
  const f = await fixture(t), today = at(f, now);
  for (const own of [false, true]) {
    const { id } = await create(f, { mode: 'team', teamCount: 2, regEnd: now - hour });
    for (const user of f.players.slice(0, 2)) assert.equal((await today.act(id, 'add', { battletag: bt(user) })).status, 200);
    assert.equal((await today.act(id, 'teams', teams(f))).status, 200);
    if (own) assert.equal((await today.act(id, 'adminteams', { on: true }, f.admin)).status, 200);
    const before = await get(f, id);
    assert.equal((await today.act(id, 'close')).status, 200);
    assert.equal((await today.act(id, 'open')).body.status, 'registration');
    assert.deepEqual((await get(f, id)).team.teams, own ? before.team.teams : []);
  }
});

test('a cancelled tournament: the registration opens without the date that has passed, a running one goes on and keeps it', async t => {
  const f = await fixture(t), today = at(f, now), later = at(f, now + 2 * hour);
  for (const started of [false, true]) {
    const { id } = await create(f, { regEnd: now + hour });
    for (const i of [0, 1]) assert.equal((await today.apply(i, id)).status, 200);
    if (started) assert.equal((await today.act(id, 'start')).body.status, 'running');
    assert.equal((await later.act(id, 'cancel')).body.status, 'cancelled');
    assert.equal((await later.act(id, 'open')).body.status, started ? 'running' : 'registration');
    assert.equal((await get(f, id)).regEnd, started ? now + hour : null);
    assert.equal((await later.apply(2, id)).body.error, started ? 'closed' : undefined);
    assert.equal((await later.act(id, 'open')).body.error, 'bad_state', 'it runs, or it is open');
    assert.equal((await get(f, id)).status, started ? 'running' : 'registration');
  }
});

test('a registration that has ended by its date is still over when a start is taken back, until it is opened', async t => {
  const f = await fixture(t), today = at(f, now), later = at(f, now + 2 * hour), { id } = await create(f, { regEnd: now + hour });
  for (const i of [0, 1]) assert.equal((await today.apply(i, id)).status, 200);
  await later.act(id, 'start');
  assert.equal((await later.act(id, 'unstart')).body.status, 'registration');
  assert.equal((await get(f, id)).regEnd, now + hour);
  assert.equal((await later.apply(2, id)).body.error, 'closed');
  assert.equal((await later.act(id, 'open')).body.status, 'registration');
  assert.equal((await later.apply(2, id)).status, 200);
});

// The page of a tournament as one person sees it, with the site's real server behind it. The pages go by the real clock.
async function page(f, user, tab) {
  const sent = [], site = await routed(async (url, { body } = {}) => {
    const to = new URL(url, 'https://w3battle.net');
    if (!to.pathname.startsWith('/tournaments/')) return { ok: false, status: 503, json: async () => ({ error: 'unavailable' }) };
    const r = await call(f.env, to.pathname + to.search, user, body && JSON.parse(body), { now: Date.now() });
    if (body) sent.push([to.pathname.slice('/tournaments/'.length), JSON.parse(body).action, r.status]);
    return { ok: r.status === 200, status: r.status, json: async () => r.body };
  });
  const html = () => site.dom.one('#tbody').innerHTML;
  return { ...site, sent, html, async open(id) { site.open(`/tournament/${id}/${tab}`), await settle(); },
    // The card of the state: its heading, its buttons, the lines of text.
    card: () => html().split('tctl"')[1].split('</section>')[0], buttons: () => [...html().split('tctl"')[1].split('</section>')[0].matchAll(/data-ta="(\w+)"/g)].map(m => m[1]),
    async press(name) {
      const [selector, key, value] = name;
      assert.ok(html().includes(key ? `data-${key}="${value}"` : selector.slice(1, -1)), name + ' is not on the page');
      const button = site.dom.one(selector);
      if (key) button.dataset[key] = value;
      button.onclick(), await settle();
    } };
}
const words = html => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');

test('the organizer sees when the registration ends or that it has no end date, and opens the one that is over', async t => {
  const f = await fixture(t), gone = Date.now() - hour, ahead = Date.now() + 30 * hour;
  for (const mode of ['standard', 'team']) {
    const { id } = await create(f, { mode, teamCount: 2, regEnd: ahead, organizer: bt(f.players[5]) });
    const view = await page(f, f.players[5], 'manage'), date = ms => view.c.get('tdate')(ms);
    await view.open(id);
    assert.deepEqual(view.buttons().slice(0, 2), ['close', 'start']);
    assert.ok(words(view.card()).includes('Registration ends: ' + date(ahead)));
    const { revision } = await get(f, id);
    assert.equal((await call(f.env, '/tournaments/save', f.mod, { id, revision, fields: { regEnd: gone } })).status, 200);
    await view.open(id);
    assert.deepEqual(view.buttons().slice(0, 2), ['open', 'start'], 'a registration that is over is not offered to be closed');
    assert.ok(words(view.card()).includes('Registration ended ' + date(gone)));
    await view.press(['[data-ta]', 'ta', 'open']);
    assert.deepEqual(view.sent, [['action', 'open', 200]]);
    assert.deepEqual(view.buttons().slice(0, 2), ['close', 'start']);
    assert.match(words(view.card()), /Registration ends: —/);
    assert.match(view.html(), /name="regEnd" type="datetime-local" value=""/, 'the field for a new date is empty');
    assert.doesNotMatch(view.card(), /undefined|null|NaN/);
    // Closed by hand it has no line of its time, and may be opened again.
    await view.press(['[data-ta]', 'ta', 'close']);
    assert.deepEqual(view.buttons().slice(0, 2), ['open', 'start']);
    assert.doesNotMatch(words(view.card()), /Registration (?:ends|ended|closes)/);
  }
});

test('a player reads that the registration is open only while it is, and applies once it is opened again', async t => {
  const f = await fixture(t), gone = Date.now() - hour, ahead = Date.now() + 30 * hour, heading = v => /class="eyebrow">([^<]*)/.exec(v.html())[1];
  for (const mode of ['standard', 'team']) {
    const { id } = await create(f, { mode, teamCount: 2, regEnd: gone }), view = await page(f, f.players[0], 'info'), date = ms => view.c.get('tdate')(ms);
    const staff = at(f, Date.now()), edit = async fields => assert.equal((await call(f.env, '/tournaments/save', f.mod, { id, revision: (await get(f, id)).revision, fields })).status, 200);
    await view.open(id);
    assert.equal(heading(view), 'Registration');
    assert.ok(words(view.html()).includes('Registration ended ' + date(gone)));
    assert.doesNotMatch(view.html(), /data-join/);
    await edit({ startAt: ahead });
    await view.open(id);
    assert.equal(heading(view), 'Starting soon');
    assert.equal((await staff.act(id, 'open')).status, 200);
    await view.open(id);
    assert.equal(heading(view), 'Registration open');
    assert.doesNotMatch(words(view.html()), /Registration (?:ends|ended|closes)/);
    await view.press(['[data-join]']);
    assert.deepEqual(view.sent, [['register', undefined, 200]]);
    assert.match(view.html(), /data-leave/);
    await edit({ regEnd: ahead });
    await view.open(id);
    assert.equal(heading(view), 'Registration open');
    assert.match(words(view.html()), /Registration closes in: /);
    assert.ok(view.html().includes(`data-end="${ahead}"`));
    // Closed by hand before its date, it has not "ended" on a day still to come.
    assert.equal((await staff.act(id, 'close')).status, 200);
    await view.open(id);
    assert.doesNotMatch(words(view.html()), /Registration (?:ended|closes)/);
  }
});
