import test from 'node:test';
import assert from 'node:assert/strict';
import { call, create, finishLobby, fixture, get, join, mutate, now, readBarrier } from './web-tournament-helpers.js';

test('public tournament contracts; stable membership, permissions, origin and game scope', async t => {
  const f = await fixture(t);
  assert.equal((await call(f.env, '/tournaments/list')).status, 200);
  for (const [user, status] of [[null, 401], [f.players[0], 403]]) {
    assert.equal((await call(f.env, '/tournaments/save', user, { fields: { title: 'Test' }, role: 'owner' })).status, status);
  }
  assert.equal((await call(f.env, '/tournaments/save', f.mod, {}, { headers: { Origin: 'https://evil.test' } })).status, 403);
  assert.equal((await call(f.env, '/tournaments/list?game=other')).status, 404);
  assert.equal((await call(f.env, '/tournaments/list?game=global')).status, 404);
  assert.equal((await call(f.env, '/tournaments/list', null, undefined, { method: 'DELETE' })).status, 405);
  const { id } = await create(f, { size: 2 });
  await join(f, id, 1);
  const renamed = { ...f.players[0], bt: 'Renamed#1234' };
  f.env.db.prepare('UPDATE web_users SET battletag=? WHERE id=?').run(renamed.bt, renamed.id);
  assert.equal((await call(f.env, '/tournaments/register', renamed, { id, battletag: f.players[1].bt })).body.count, 1);
  const view = await call(f.env, `/tournaments/get?id=${id}`, renamed);
  assert.equal(view.body.me.registered, true);
  assert.equal(view.body.me.canManage, false);
  assert.equal(view.headers.get('Cache-Control'), 'no-store');
  assert.equal(view.body.players[0].uid, undefined);
  for (const route of ['save', 'action', 'result']) {
    assert.equal((await call(f.env, `/tournaments/${route}`, f.players[0], { id, revision: view.body.revision })).status, 403);
  }
  f.env.db.prepare('UPDATE web_users SET mute_until=? WHERE id IN (?,?)').run(now + 1, f.players[1].id, renamed.id);
  assert.equal((await call(f.env, '/tournaments/register', f.players[1], { id })).body.error, 'muted');
  assert.equal((await call(f.env, '/tournaments/unregister', renamed, { id })).body.count, 0);
  assert.equal((await mutate(f, id, 'action', { action: 'delete' })).status, 403);
  assert.equal((await mutate(f, id, 'action', { action: 'delete' }, f.admin)).body.deleted, true);
  assert.equal((await call(f.env, `/tournaments/get?id=${id}`)).status, 404);
});

test('applications are not limited and duplicate signup survives concurrent stale reads', async t => {
  const f = await fixture(t), { id } = await create(f, { size: 2 });
  await join(f, id, 1);
  const db = readBarrier(f.env.DB, 'SELECT id,revision,data FROM web_tournaments');
  const results = await Promise.all(f.players.slice(1, 3).map(user => call(f.env, '/tournaments/register', user, { id }, { db })));
  assert.deepEqual(results.map(r => r.status).sort(), [200, 200]);
  const full = await get(f, id);
  assert.equal(full.count, 3); assert.equal(full.selected, 2, 'the places are filled first come first served');
  // The organizer picks the participants among the applicants, up to the size.
  const tags = full.players.map(p => p.bt);
  assert.equal((await mutate(f, id, 'action', { action: 'select', battletags: tags })).body.error, 'full');
  assert.equal((await mutate(f, id, 'action', { action: 'select', battletags: [tags[0], tags[2]] })).status, 200);
  assert.deepEqual((await get(f, id)).players.filter(p => p.sel).map(p => p.bt).sort(), [tags[0], tags[2]].sort());
  const next = await create(f);
  const duplicateDB = readBarrier(f.env.DB, 'SELECT id,revision,data FROM web_tournaments');
  const duplicates = await Promise.all([0, 1].map(() => call(f.env, '/tournaments/register', f.players[0], { id: next.id }, { db: duplicateDB })));
  assert.ok(duplicates.every(r => r.status === 200));
  assert.equal((await get(f, next.id)).count, 1);
  assert.equal(f.env.db.prepare("SELECT COUNT(*) AS n FROM web_audit WHERE action='tour.join' AND target=?").get(String(next.id)).n, 1);
});

test('staff revisions prevent concurrent edits, stale writes, and lost signup on start', async t => {
  const f = await fixture(t), { id } = await create(f);
  await join(f, id, 2);
  const current = await get(f, id);
  assert.equal((await call(f.env, '/tournaments/action', f.mod, { id, action: 'start' })).status, 428);
  const db = readBarrier(f.env.DB, 'SELECT id,revision,data FROM web_tournaments');
  const writes = await Promise.all(['First title', 'Second title'].map(title =>
    call(f.env, '/tournaments/save', f.mod, { id, revision: current.revision, fields: { title } }, { db })));
  assert.deepEqual(writes.map(r => r.status).sort(), [200, 409]);
  assert.equal((await call(f.env, '/tournaments/action', f.mod, { id, revision: current.revision, action: 'cancel' })).status, 409);
  const latest = await get(f, id);
  const raceDB = readBarrier(f.env.DB, 'SELECT id,revision,data FROM web_tournaments');
  const race = await Promise.all([
    call(f.env, '/tournaments/action', f.mod, { id, revision: latest.revision, action: 'start' }, { db: raceDB }),
    call(f.env, '/tournaments/register', f.players[2], { id }, { db: raceDB }),
  ]);
  const after = await get(f, id);
  if (after.status === 'running') assert.equal(after.count, after.rounds[0].lobbies.reduce((n, l) => n + l.players.length, 0));
  assert.ok(race.some(r => r.status === 200));
  assert.ok(race.some(r => [403, 409].includes(r.status)));
});

test('full elimination lifecycle, protected downstream results, corrections and cancellation', async t => {
  const f = await fixture(t), { id } = await create(f, { size: 8, lobbySize: 2 });
  await join(f, id, 8);
  assert.equal((await mutate(f, id, 'action', { action: 'close' })).body.status, 'upcoming');
  assert.equal((await call(f.env, '/tournaments/unregister', f.players[0], { id })).body.error, 'closed');
  assert.equal((await mutate(f, id, 'action', { action: 'open' })).body.status, 'registration');
  assert.equal((await mutate(f, id, 'action', { action: 'start' })).body.status, 'running');
  const firstId = (await get(f, id)).rounds[0].lobbies[0].id;
  assert.equal((await mutate(f, id, 'action', { action: 'unstart' })).body.status, 'registration');
  await mutate(f, id, 'action', { action: 'start' });
  let view = await get(f, id);
  assert.ok(view.rounds[0].lobbies[0].id > firstId);
  const firstRound = view.rounds[0];
  for (const l of firstRound.lobbies) assert.equal((await finishLobby(f, id, l)).status, 200);
  view = await get(f, id);
  const invalidated = view.rounds[1].lobbies[0].id;
  assert.equal((await mutate(f, id, 'result', { lobby: firstRound.lobbies[0].id, clear: true })).status, 200);
  assert.equal((await get(f, id)).rounds.length, 1);
  assert.equal((await finishLobby(f, id, firstRound.lobbies[0])).status, 200);
  view = await get(f, id);
  assert.ok(view.rounds[1].lobbies[0].id > invalidated);
  assert.equal((await finishLobby(f, id, view.rounds[1].lobbies[0])).status, 200);
  assert.equal((await mutate(f, id, 'result', { lobby: firstRound.lobbies[0].id, clear: true })).body.error, 'next_has_results');
  assert.equal((await mutate(f, id, 'action', { action: 'unstart' })).body.error, 'has_results');
  assert.equal((await mutate(f, id, 'action', { action: 'cancel' })).body.status, 'cancelled');
  assert.equal((await mutate(f, id, 'action', { action: 'open' })).body.status, 'running');
  for (let step = 0; step < 10; step++) {
    view = await get(f, id);
    if (view.status === 'finished') break;
    const pending = view.rounds.at(-1).lobbies.find(l => !l.done);
    assert.equal((await finishLobby(f, id, pending)).status, 200);
  }
  view = await get(f, id);
  assert.equal(view.status, 'finished');
  assert.equal(view.standings.length, 8);
  assert.equal(view.championPath.length, 3);
  assert.equal(view.progress.done, view.progress.total);
  assert.equal((await mutate(f, id, 'action', { action: 'reopen' })).body.status, 'running');
  const final = view.rounds.at(-1).lobbies[0];
  assert.equal((await finishLobby(f, id, { ...final, players: [...final.players].reverse() })).body.status, 'finished');
  assert.notEqual((await get(f, id)).champion, view.champion);
});

test('result validation and concurrent result writes cannot advance twice', async t => {
  const f = await fixture(t), { id } = await create(f);
  await join(f, id, 4);
  await mutate(f, id, 'action', { action: 'start' });
  const view = await get(f, id), lobby = view.rounds[0].lobbies[0];
  const places = Object.fromEntries(lobby.players.map((p, i) => [p.bt, i + 1]));
  for (const invalid of [{}, { ...places, outsider: 1 }, { ...places, [lobby.players[1].bt]: 1 }]) {
    assert.equal((await mutate(f, id, 'result', { lobby: lobby.id, places: invalid })).body.error, 'bad_places');
  }
  const db = readBarrier(f.env.DB, 'SELECT id,revision,data FROM web_tournaments');
  const results = await Promise.all([0, 1].map(() => call(f.env, '/tournaments/result', f.mod,
    { id, revision: view.revision, lobby: lobby.id, places }, { db })));
  assert.deepEqual(results.map(r => r.status).sort(), [200, 409]);
  assert.equal((await get(f, id)).log.filter(l => l.type === 'finish').length, 1);
});

test('MMR seeding and country codes use existing tables; roster and settings edits validate', async t => {
  const f = await fixture(t), { id } = await create(f, { size: 4, seeding: 'mmr' });
  await join(f, id, 3);
  f.env.db.prepare('INSERT INTO players(id,battletag,mmr) VALUES(?,?,?)').run('ranked', f.players[2].bt, 1900);
  f.env.db.prepare("INSERT INTO player_countries VALUES(?,'PL','dns_ecs',?)").run('ranked', Math.floor(now / 1000));
  assert.equal((await mutate(f, id, 'save', { fields: { size: 2 } })).body.error, 'size_too_small');
  assert.equal((await mutate(f, id, 'action', { action: 'add', battletag: f.players[0].bt })).body.error, 'already');
  assert.equal((await mutate(f, id, 'action', { action: 'add', battletag: 'Additional#123' })).status, 200);
  assert.equal((await mutate(f, id, 'action', { action: 'remove', battletag: 'Additional#123' })).status, 200);
  await mutate(f, id, 'action', { action: 'start' });
  await mutate(f, id, 'save', { fields: { title: 'Updated title', size: 128, format: 'swiss' } });
  const view = await get(f, id);
  assert.equal(view.format, 'se'); assert.equal(view.size, 4);
  assert.equal(view.rounds[0].lobbies[0].players[0].bt, f.players[2].bt);
  assert.equal(view.players[2].country_code, 'PL');
  assert.equal(view.players[0].country_code, null);
  assert.equal(f.env.db.prepare('SELECT mmr FROM players WHERE id=?').get('ranked').mmr, 1900);
});
