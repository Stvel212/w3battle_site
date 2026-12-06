import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiError, json } from '../src/http.js';
import { webRoute } from '../src/web-router.js';
import { fixture, webRequest } from './web-auth-helpers.js';
import { REPLAY_KEEP, sweepReportReplays } from '../src/web-moderation-replay.js';
import { chatReplay } from './w3g-fixture.js';

async function send(env, request) {
  try {
    return await webRoute(request, env, env.DB, new URL(request.url));
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return json({ error: error.message }, error.status);
  }
}
const call = (env, path, options = {}) => send(env, webRequest(path, options));
const post = (env, user, name, body) => call(env, '/moderation/' + name, { method: 'POST', user, body });
const sendBytes = (env, user, path, bytes) => send(env, new Request(webRequest(path,
  { method: 'POST', user, headers: { 'Content-Type': 'application/octet-stream' } }), { body: bytes }));
const upload = (env, user, query, bytes) => sendBytes(env, user, '/moderation/report/replay?' + query, bytes);
const stage = (env, user, bytes, name = 'game.w3g') => sendBytes(env, user, '/moderation/replay/stage?name=' + encodeURIComponent(name), bytes);
// A Battle.net report as the form files it: its replay up first, then the report naming it.
async function fileWith(env, user, body = report, bytes = chatReplay()) {
  const up = await (await stage(env, user, bytes)).json();
  return (await (await post(env, user, 'report', { ...body, stage: up.stage })).json()).report;
}
// The replays' bucket as the runtime gives it, as far as the reports use it.
function bucket() {
  const objects = new Map();
  return { objects, put: async (key, body) => { objects.set(key, new Uint8Array(body)); },
    get: async (key) => objects.has(key) ? { body: objects.get(key) } : null, delete: async (key) => { objects.delete(key); } };
}
const w3g = () => chatReplay();
const SIZE = w3g().length;
const report = { battletag: 'bob#1234', platform: 'bnet', reason: 'leave', text: 'Left the game in minute five.' };

test('a W3Champions report brings a link to the game on w3champions.com, and no other', async t => {
  const env = await fixture(t);
  for (const replay of ['http://w3champions.com/match/1', 'https://evil.example/w3champions.com', 'https://w3champions.com.evil.example/x', 'not a link'])
    assert.equal((await post(env, 'alice', 'report', { ...report, platform: 'w3c', replay })).status, 400, replay);
  const link = 'https://w3champions.com/match/6745a1b2c3d4e5f6a7b8c9d0';
  const r = (await (await post(env, 'alice', 'report', { ...report, platform: 'w3c', replay: link })).json()).report;
  assert.deepEqual(r.replay, { link, file: null, chat: null });
  const queued = (await (await call(env, '/moderation/queue', { user: 'moderator' })).json()).reports.find(x => x.id === r.id);
  assert.deepEqual(queued.replay, { link, file: null, chat: null });
  assert.equal((await (await post(env, 'admin', 'report', { ...report, platform: 'w3c' })).json()).report.replay, null, 'a link is not required');
});

test('a Battle.net report cannot go without its .w3g: put up first, taken by the report, downloaded by the staff and the author', async t => {
  const env = await fixture(t);
  env.REPLAYS = bucket();
  const without = await post(env, 'alice', 'report', report);
  assert.equal(without.status, 400);
  assert.equal((await without.json()).error, 'replay_required');
  assert.equal((await stage(env, 'alice', new TextEncoder().encode('just some text, not a replay at all, long enough to pass the size check'))).status, 415);
  assert.equal((await stage(env, 'alice', w3g().slice(0, 120))).status, 415, 'a file that is not a replay past its first bytes');
  const big = new Uint8Array(16 * 1024 * 1024 + 1);
  big.set(w3g());
  assert.equal((await stage(env, 'alice', big)).status, 413);
  assert.equal((await stage(env, null, w3g())).status, 401);
  // Another's replay is not taken.
  const bobs = await (await stage(env, 'bob', w3g())).json();
  assert.equal((await post(env, 'alice', 'report', { ...report, stage: bobs.stage })).status, 400);
  const up = await (await stage(env, 'alice', w3g(), 'игра с бобом.w3g')).json();
  assert.deepEqual(up.replay, { name: 'игра с бобом.w3g', size: SIZE, chat: 0 });
  const r = (await (await post(env, 'alice', 'report', { ...report, stage: up.stage })).json()).report;
  assert.deepEqual(r.replay, { link: null, file: { name: 'игра с бобом.w3g', size: SIZE }, chat: 0 });
  assert.equal(env.db.prepare('SELECT COUNT(*) AS n FROM web_mod_replay_stage WHERE id=?').get(up.stage).n, 0, 'taken once');
  // The moderator downloads it; the reported player and others do not.
  const file = await call(env, `/moderation/replay/${r.id}`, { user: 'moderator' });
  assert.equal(file.status, 200);
  assert.match(file.headers.get('Content-Disposition'), /^attachment; filename="_+ _ _+\.w3g"; filename\*=UTF-8''%D0%B8/);
  assert.equal((await file.arrayBuffer()).byteLength, SIZE);
  assert.equal((await call(env, `/moderation/replay/${r.id}`, { user: 'alice' })).status, 200);
  assert.equal((await call(env, `/moderation/replay/${r.id}`, { user: 'bob' })).status, 404);
  assert.equal((await call(env, `/moderation/replay/${r.id}`)).status, 401);
  const queued = (await (await call(env, '/moderation/queue', { user: 'admin' })).json()).reports.find(x => x.id === r.id);
  assert.deepEqual(queued.replay, { link: null, file: { name: 'игра с бобом.w3g', size: SIZE }, chat: 0 });
  // A report filed without a file (a W3Champions one) takes one once, while it waits; a decided one does not.
  const w = (await (await post(env, 'admin', 'report', { ...report, platform: 'w3c' })).json()).report;
  assert.equal((await upload(env, 'bob', `id=${w.id}`, w3g())).status, 404);
  assert.equal((await upload(env, 'admin', `id=${w.id}`, w3g())).status, 200);
  assert.equal((await upload(env, 'admin', `id=${w.id}`, w3g())).status, 409, 'once');
  const o = (await (await post(env, 'owner', 'report', { ...report, platform: 'w3c' })).json()).report;
  await post(env, 'moderator', 'handle', { id: o.id, status: 'rejected' });
  assert.equal((await upload(env, 'owner', `id=${o.id}`, w3g())).status, 409);
});

test('the replay\'s chat: each message with its time, its author and to whom, to those who may see the report', async t => {
  const env = await fixture(t);
  env.REPLAYS = bucket();
  const said = [[0, 2, 0, 'gl hf'], [65000, 3, 1, 'я ливаю, вы сами'], [125500, 3, 3, 'only to alice'], [130000, 2, 0, 'bad\u0007bell']];
  const r = await fileWith(env, 'alice', report, chatReplay(said));
  assert.equal(r.replay.chat, 4);
  const chat = await (await call(env, `/moderation/replay/${r.id}/chat`, { user: 'moderator' })).json();
  assert.equal(chat.target, 'bob#1234');
  assert.deepEqual(chat.players, [{ id: 2, name: 'alice#1234', slot: 0, team: 0, color: 0 }, { id: 3, name: 'bob#1234', slot: 1, team: 1, color: 1 }]);
  assert.deepEqual(chat.chat, [[0, 2, 0, 'gl hf'], [65000, 3, 1, 'я ливаю, вы сами'], [125500, 3, 3, 'only to alice'], [130000, 2, 0, 'bad bell']]);
  assert.equal(chat.duration, 600000);
  assert.equal((await call(env, `/moderation/replay/${r.id}/chat`, { user: 'alice' })).status, 200);
  assert.equal((await call(env, `/moderation/replay/${r.id}/chat`, { user: 'bob' })).status, 404);
  // A report without a file has none.
  const w = (await (await post(env, 'admin', 'report', { ...report, platform: 'w3c' })).json()).report;
  assert.equal((await call(env, `/moderation/replay/${w.id}/chat`, { user: 'moderator' })).status, 404);
});

test('a reason is a section of the rules: each one is taken, and the old ones are as they were', async t => {
  const env = await fixture(t);
  const reasons = (await (await call(env, '/moderation/mine', { user: 'alice' })).json()).reasons;
  assert.deepEqual(reasons, ['manipulation', 'teaming', 'remake', 'leave', 'insult', 'smurf', 'pause', 'cheat', 'other']);
  for (const [user, reason] of [['alice', 'manipulation'], ['admin', 'smurf'], ['owner', 'pause'], ['moderator', 'remake']])
    assert.equal((await post(env, user, 'report', { ...report, reason })).status, 200, reason);
  assert.equal((await post(env, 'alice', 'report', { ...report, battletag: 'admin#1234', reason: 'afk' })).status, 400);
  assert.throws(() => env.db.prepare("UPDATE web_mod_reports SET reason='afk'").run(), /CHECK/);
});

test('a decided report\'s file is removed three months after the decision; its name stays, marked gone', async t => {
  const env = await fixture(t);
  env.REPLAYS = bucket();
  const [a, b] = [await fileWith(env, 'alice'), await fileWith(env, 'admin'), await fileWith(env, 'owner')];
  // One put up and never filed.
  await stage(env, 'moderator', w3g());
  await post(env, 'moderator', 'handle', { id: a.id, status: 'rejected' }), await post(env, 'moderator', 'handle', { id: b.id, status: 'resolved' });
  await post(env, 'bob', 'appeal', { id: b.id, text: 'It was not me, look again.' });
  const later = Date.now() + REPLAY_KEEP + 60000;
  assert.equal(await sweepReportReplays(env.DB, env.REPLAYS, Date.now()), 0, 'not before three months');
  assert.equal(await sweepReportReplays(env.DB, env.REPLAYS, later), 2, 'the rejected one and the one never filed; the appealed one waits, the open one too');
  assert.equal(env.REPLAYS.objects.size, 2);
  assert.equal(env.db.prepare('SELECT COUNT(*) AS n FROM web_mod_replay_stage').get().n, 0);
  const card = (await (await call(env, '/moderation/queue', { user: 'admin' })).json()).reports.find(x => x.id === a.id);
  assert.deepEqual(card.replay.file, { name: 'game.w3g', size: SIZE, gone: true });
  assert.equal((await call(env, `/moderation/replay/${a.id}/chat`, { user: 'moderator' })).status, 200, 'the chat stays');
  assert.equal((await call(env, `/moderation/replay/${a.id}`, { user: 'moderator' })).status, 404);
  assert.equal((await upload(env, 'alice', `id=${a.id}`, w3g())).status, 409);
});

test('the admin tab counts the reports waiting for the one asking: new ones and appeals, never their own', async t => {
  const env = await fixture(t);
  const count = async (user) => { const r = await call(env, '/moderation/count', { user }); return r.status === 200 ? r.json() : r.status; };
  assert.equal(await count('alice'), 403);
  const a = (await (await post(env, 'alice', 'report', report)).json()).report;
  await post(env, 'owner', 'report', { ...report, battletag: 'moderator#1234' });
  assert.deepEqual(await count('moderator'), { new: 1, appeal: 0 }, 'not the report on themselves');
  assert.deepEqual(await count('admin'), { new: 2, appeal: 0 });
  await post(env, 'moderator', 'handle', { id: a.id, status: 'resolved' });
  await post(env, 'bob', 'appeal', { id: a.id, text: 'It was not me, look again.' });
  assert.deepEqual(await count('admin'), { new: 1, appeal: 1 });
});

test('the staff\'s statistics: decisions, punishments, appeals answered and overturned, by member, over a period', async t => {
  const env = await fixture(t);
  const stats = async (user, q = '') => { const r = await call(env, '/moderation/stats' + q, { user }); return r.status === 200 ? r.json() : r.status; };
  assert.equal(await stats('alice'), 403);
  assert.equal(await stats('admin', '?days=5'), 400);
  const a = (await (await post(env, 'alice', 'report', report)).json()).report;
  const b = (await (await post(env, 'owner', 'report', report)).json()).report;
  (await (await post(env, 'admin', 'report', { ...report, battletag: 'alice#1234' })).json());
  await post(env, 'moderator', 'punish', { id: a.id, days: 1 });
  await post(env, 'moderator', 'handle', { id: b.id, status: 'rejected' });
  await post(env, 'bob', 'appeal', { id: a.id, text: 'It was not me, look again.' });
  await post(env, 'admin', 'appeal/decide', { id: a.id, decision: 'granted', answer: 'Fair.' });
  const d = await stats('moderator');
  assert.equal(d.days, 30);
  assert.deepEqual(d.staff.map(x => [x.who, x.resolved, x.rejected, x.given, x.cancelled, x.judged, x.overturned]),
    [['moderator#1234', 1, 1, 1, 1, 0, 1], ['admin#1234', 0, 0, 0, 0, 1, 0]]);
  assert.ok(d.staff[0].wait >= 0);
  assert.deepEqual([d.totals.filed, d.totals.waiting, d.totals.appeals], [3, 1, 0]);
  assert.deepEqual(d.auto, { given: 0, cancelled: 0 });
  assert.equal((await stats('admin', '?days=0')).days, 0);
});

test('a W3Champions report\'s chat comes from the game\'s replay on W3Champions, read once and kept', async t => {
  const env = await fixture(t);
  const id = '6745a1b2c3d4e5f6a7b8c9d0', said = [[1000, 3, 0, 'gg noobs']];
  const asked = [];
  let answer = () => new Response(chatReplay(said), { status: 200 });
  t.mock.method(globalThis, 'fetch', async (url, init) => (asked.push([String(url), init.headers['User-Agent']]), answer()));
  const r = (await (await post(env, 'alice', 'report', { ...report, platform: 'w3c', replay: `https://w3champions.com/match/${id}` })).json()).report;
  // W3Champions without the file yet: nothing kept, asked again later.
  answer = () => new Response('', { status: 404 });
  const missing = await call(env, `/moderation/replay/${r.id}/chat`, { user: 'moderator' });
  assert.equal(missing.status, 404);
  assert.equal((await missing.json()).error, 'replay_not_found');
  answer = () => new Response(chatReplay(said), { status: 200 });
  const chat = await (await call(env, `/moderation/replay/${r.id}/chat`, { user: 'moderator' })).json();
  assert.deepEqual(chat.chat, [[1000, 3, 0, 'gg noobs']]);
  assert.equal(chat.target, 'bob#1234');
  assert.deepEqual(asked, [[`https://website-backend.w3champions.com/api/replays/${id}`, 'w3battle-site'],
    [`https://website-backend.w3champions.com/api/replays/${id}`, 'w3battle-site']]);
  assert.equal((await call(env, `/moderation/replay/${r.id}/chat`, { user: 'alice' })).status, 200);
  assert.equal(asked.length, 2, 'kept with the report');
  assert.equal((await call(env, `/moderation/replay/${r.id}/chat`, { user: 'bob' })).status, 404);
  assert.equal(asked.length, 2, 'not fetched for one who may not see the report');
  // A report naming neither the game nor its link has no replay to ask for.
  const b = (await (await post(env, 'admin', 'report', { ...report, platform: 'w3c' })).json()).report;
  assert.equal((await call(env, `/moderation/replay/${b.id}/chat`, { user: 'moderator' })).status, 404);
  assert.equal(asked.length, 2);
});

test('a W3Champions game hosted by Flo has its chat only as the map\x27s chat events: read from them, once each, with no audience', async t => {
  const env = await fixture(t);
  const id = '6b11a9d329a47ff1bf5108ed';
  let said = [];
  t.mock.method(globalThis, 'fetch', async () => new Response(chatReplay(said), { status: 200 }));
  const r = (await (await post(env, 'alice', 'report', { ...report, platform: 'w3c', replay: `https://w3champions.com/match/${id}` })).json()).report;
  // Read before the Flo chat was understood: kept with no messages, so read again.
  const first = await (await call(env, `/moderation/replay/${r.id}/chat`, { user: 'moderator' })).json();
  assert.deepEqual(first.chat, []);
  said = [[2884000, 3, { flo: 3 }, ':O'], [2891000, 2, { flo: 3 }, '10 fps('], [3216000, 3, { flo: 3 }, 'free win be'], [3357000, 2, { flo: 1 }, '-end']];
  const chat = await (await call(env, `/moderation/replay/${r.id}/chat`, { user: 'moderator' })).json();
  assert.deepEqual(chat.chat, [[2884000, 3, -1, ':O'], [2891000, 2, -1, '10 fps('], [3216000, 3, -1, 'free win be'], [3357000, 2, -1, '-end']]);
  // A replay with chat blocks keeps them; the chat events add what its owner did not see (another team's
  // allies' chat, a whisper), once, marked as not to all; what the owner saw is not repeated.
  said = [[1000, 3, 0, 'gg'], [1500, 3, { flo: 2 }, 'gg'], [2000, 2, { flo: 2 }, 'they are bad, push mid']];
  const { parseReplay } = await import('../src/w3g.js');
  assert.deepEqual((await parseReplay(chatReplay(said), { chat: true })).chat, [[1000, 3, 0, 'gg'], [2000, 2, -2, 'they are bad, push mid']]);
});

test('the chat shows when and how each player left, and the real start of the game when the report names a known game', async t => {
  const env = await fixture(t);
  env.REPLAYS = bucket();
  const r = await fileWith(env, 'alice', report, chatReplay([[5000, 3, 0, 'bye'], [6000, 3, { leave: [1, 7] }], [9000, 2, { leave: [12, 8] }]]));
  const chat = await (await call(env, `/moderation/replay/${r.id}/chat`, { user: 'moderator' })).json();
  assert.deepEqual(chat.players.map(p => [p.name, p.left, p.leave]), [['alice#1234', 9000, 'lost'], ['bob#1234', 6000, 'disconnected']]);
  assert.equal(chat.start, undefined, 'no game named');
  // A W3Champions game known here: its start, and its replay downloaded from W3Champions.
  env.db.exec('PRAGMA foreign_keys=OFF'); // the import alone: the match itself is not read here
  env.db.prepare("INSERT INTO w3c_imports(w3c_id,match_id,number,started_at,ended_at,imported_at) VALUES('6745a1b2c3d4e5f6a7b8c9d1','w3c-chat-game',7,'2026-12-01T10:00:00.000Z','2026-12-01T11:00:00.000Z',0)").run();
  const w = (await (await post(env, 'admin', 'report', { ...report, platform: 'w3c' })).json()).report;
  env.db.prepare("UPDATE web_mod_reports SET match_id='w3c-chat-game' WHERE id=?").run(w.id);
  t.mock.method(globalThis, 'fetch', async () => new Response(chatReplay([[1000, 2, 0, 'hi']]), { status: 200 }));
  const wc = await (await call(env, `/moderation/replay/${w.id}/chat`, { user: 'moderator' })).json();
  assert.equal(wc.start, Date.parse('2026-12-01T10:00:00.000Z'));
  const file = await call(env, `/moderation/replay/${w.id}`, { user: 'moderator' });
  assert.equal(file.status, 302);
  assert.equal(file.headers.get('Location'), 'https://website-backend.w3champions.com/api/replays/6745a1b2c3d4e5f6a7b8c9d1');
  assert.equal((await call(env, `/moderation/replay/${w.id}`, { user: 'bob' })).status, 404);
});

test('one form reports several players of one game: a report each, the game and the replay shared, the file kept while one of them needs it', async t => {
  const env = await fixture(t);
  env.REPLAYS = bucket();
  const up = await (await stage(env, 'owner', w3g())).json();
  const two = [{ battletag: 'bob#1234', reason: 'leave', text: 'Left the game in minute five.' }, { battletag: 'alice#1234', reason: 'insult', text: 'Insulted everyone in the chat.' }];
  assert.equal((await post(env, 'owner', 'report', { platform: 'bnet', reports: [two[0], { ...two[0], reason: 'insult' }], stage: up.stage })).status, 400, 'one player twice');
  assert.equal((await post(env, 'owner', 'report', { platform: 'bnet', reports: [], stage: up.stage })).status, 400);
  assert.equal((await post(env, 'owner', 'report', { platform: 'bnet', reports: Array(5).fill(two[0]), stage: up.stage })).status, 400);
  const r = await (await post(env, 'owner', 'report', { platform: 'bnet', reports: two, stage: up.stage })).json();
  assert.deepEqual(r.reports.map(x => [x.target, x.reason, x.replay.file.name, x.replay.chat]), [['bob#1234', 'leave', 'game.w3g', 0], ['alice#1234', 'insult', 'game.w3g', 0]]);
  assert.equal(r.report.id, r.reports[0].id);
  const keys = env.db.prepare('SELECT replay_key FROM web_mod_reports WHERE id IN (?,?)').all(r.reports[0].id, r.reports[1].id).map(x => x.replay_key);
  assert.equal(new Set(keys).size, 1, 'one file');
  assert.equal(env.db.prepare('SELECT COUNT(*) AS n FROM web_mod_replay_chats WHERE report_id IN (?,?)').get(r.reports[0].id, r.reports[1].id).n, 2);
  for (const x of r.reports) assert.equal((await call(env, `/moderation/replay/${x.id}`, { user: 'moderator' })).status, 200);
  // The file stays while the second report waits, and goes after it.
  await post(env, 'moderator', 'handle', { id: r.reports[0].id, status: 'rejected' });
  const later = Date.now() + REPLAY_KEEP + 60000;
  assert.equal(await sweepReportReplays(env.DB, env.REPLAYS, later), 1);
  assert.equal(env.REPLAYS.objects.size, 1, 'kept for the other report');
  assert.equal((await call(env, `/moderation/replay/${r.reports[1].id}`, { user: 'moderator' })).status, 200);
  await post(env, 'moderator', 'handle', { id: r.reports[1].id, status: 'rejected' });
  assert.equal(await sweepReportReplays(env.DB, env.REPLAYS, later), 1);
  assert.equal(env.REPLAYS.objects.size, 0);
  // The day's limit counts every player of the form: all go, or none.
  const many = ['moderator#1234', 'admin#1234'].map(battletag => ({ battletag, reason: 'other', text: 'Something else happened here.' }));
  const w = (n) => post(env, 'owner', 'report', { platform: 'w3c', reports: many.slice(0, n) });
  assert.equal((await w(2)).status, 200, 'four of five');
  const over = await post(env, 'owner', 'report', { platform: 'w3c', reports: two });
  assert.equal(over.status, 429, 'two more would be six');
  assert.equal(env.db.prepare("SELECT COUNT(*) AS n FROM web_mod_reports WHERE platform='w3c'").get().n, 2, 'none of them');
  assert.equal((await post(env, 'owner', 'report', { platform: 'w3c', reports: [two[0]] })).status, 200, 'the fifth');
});

test('a chat kept before the map\x27s chat events were read is read again from the file', async t => {
  const env = await fixture(t);
  env.REPLAYS = bucket();
  const r = await fileWith(env, 'alice', report, chatReplay([[1000, 3, 0, 'gg'], [2000, 2, { flo: 1 }, 'to my allies']]));
  env.db.prepare('UPDATE web_mod_replay_chats SET chat=? WHERE report_id=?').run(JSON.stringify({ players: [], chat: [[1000, 3, 0, 'gg']], duration: 1 }), r.id);
  const chat = await (await call(env, `/moderation/replay/${r.id}/chat`, { user: 'moderator' })).json();
  assert.deepEqual(chat.chat, [[1000, 3, 0, 'gg'], [2000, 2, -2, 'to my allies']]);
  assert.equal(JSON.parse(env.db.prepare('SELECT chat FROM web_mod_replay_chats WHERE report_id=?').get(r.id).chat).v, 2, 'kept as read now');
});
