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
const save = (env, user, body) => call(env, '/racebuilds/save', { method: 'POST', user, body });
const human = { race: 'A196', version: '1.59a fix5', title: 'Templar tower', bonuses: ['hwtw', 'hgtw'], note: 'Hold the line.',
  stages: [{ until: 20, note: 'Crits first', items: [{ c: 'R000', lv: 2 }, { c: 'A0A9', lv: 1 }] },
    { until: 30, items: [{ c: 'R000', lv: 4 }, { c: 'Rhme', lv: 3 }] }, { until: 0, note: 'Max armor', items: [] }] };

test('players save race builds that everyone reads', async t => {
  const env = await fixture(t);
  assert.equal((await save(env, undefined, human)).status, 401);
  const { build } = await (await save(env, 'alice', human)).json();
  assert.deepEqual([build.race, build.version, build.bonuses, build.note, build.by, build.mine], ['A196', '1.59a fix5', ['hwtw', 'hgtw'], 'Hold the line.', 'alice#1234', true]);
  assert.deepEqual(build.stages, [{ until: 20, note: 'Crits first', items: [{ c: 'R000', lv: 2 }, { c: 'A0A9', lv: 1 }] },
    { until: 30, note: '', items: [{ c: 'R000', lv: 4 }, { c: 'Rhme', lv: 3 }] }, { until: 0, note: 'Max armor', items: [] }]);
  await save(env, 'bob', { ...human, race: 'A193', bonuses: ['obar'], title: 'Orc rush' });

  const list = async q => (await (await call(env, '/racebuilds/list' + q)).json()).builds.map(b => b.title);
  assert.deepEqual(await list(''), ['Orc rush', 'Templar tower']);
  assert.deepEqual(await list('?race=A196'), ['Templar tower']);
  assert.deepEqual(await list('?bonus=hgtw'), ['Templar tower']);
  assert.deepEqual(await list('?bonus=hwtx'), [], 'a bonus matches whole');
  assert.deepEqual(await list('?version=1.58'), []);
  assert.deepEqual(await list('?by=bob%231234'), ['Orc rush']);
  const one = await (await call(env, `/racebuilds/get?id=${build.id}`)).json();
  assert.deepEqual([one.build.title, one.build.mine, one.build.canDelete], ['Templar tower', false, false]);
  assert.equal((await call(env, '/racebuilds/get?id=999')).status, 404);
});

test('race builds reject malformed content', async t => {
  const env = await fixture(t);
  const stage = (s) => ({ ...human, stages: [s] });
  for (const body of [{ ...human, race: 'x' }, { ...human, title: '' }, { ...human, title: 'a\nb' }, { ...human, version: '<b>' },
    { ...human, bonuses: 'hwtw' }, { ...human, bonuses: ['hwtw', 'hwtw'] }, { ...human, bonuses: ['a', 'b'] },
    { ...human, bonuses: ['aaaa', 'bbbb', 'cccc', 'dddd', 'eeee'] }, { ...human, stages: [] },
    { ...human, stages: Array.from({ length: 9 }, () => ({ until: 10, items: [] })) }, stage({ until: -1, items: [] }),
    stage({ until: 181, items: [] }), stage({ until: 20, items: [{ c: 'R000', lv: 0 }] }), stage({ until: 20, items: [{ c: 'R000', lv: 21 }] }),
    stage({ until: 20, items: [{ c: 'R000' }, { c: 'R000' }] }), stage({ until: 20, items: [{ c: 'R0' }] }),
    stage({ until: 20, note: 'x'.repeat(1501), items: [] }), { ...human, note: 'x'.repeat(8001) },
    { ...human, bonuses: [], note: '', stages: [{ until: 20, items: [] }] }])
    assert.equal((await save(env, 'alice', body)).status, 400, JSON.stringify(body).slice(0, 120));
  assert.equal((await save(env, 'alice', { ...human, bonuses: [], stages: [{ until: 15, note: 'Just a note' }] })).status, 200);
});

test('only the author edits a build; the author and staff delete it', async t => {
  const env = await fixture(t);
  const { build } = await (await save(env, 'alice', human)).json();
  assert.equal((await save(env, 'bob', { ...human, id: build.id })).status, 403);
  const edited = await (await save(env, 'alice', { ...human, id: build.id, title: 'Renamed', bonuses: ['hwtw'] })).json();
  assert.deepEqual([edited.build.title, edited.build.bonuses], ['Renamed', ['hwtw']]);
  const del = (user, id) => call(env, '/racebuilds/delete', { method: 'POST', user, body: { id } });
  assert.equal((await del('bob', build.id)).status, 403);
  assert.equal((await del('moderator', build.id)).status, 200);
  assert.equal((await call(env, `/racebuilds/get?id=${build.id}`)).status, 404);
  const own = (await (await save(env, 'bob', human)).json()).build;
  assert.equal((await del('bob', own.id)).status, 200);
  const log = env.db.prepare("SELECT action FROM web_audit WHERE action LIKE 'build.%'").all().map(r => r.action);
  assert.deepEqual(log, ['build.delete']);
});

test('the build pages open at clean addresses', async () => {
  const { isPageRequest } = await import('../src/worker.js');
  const headers = { 'Sec-Fetch-Dest': 'document', 'Sec-Fetch-Mode': 'navigate' };
  for (const path of ['/builds', '/builds/new', '/builds/12', '/builds/12/edit'])
    assert.equal(isPageRequest(new Request('https://w3battle.net' + path, { headers }), new URL('https://w3battle.net' + path)), true, path);
});

test('a build keeps variants for the bonuses a player takes', async t => {
  const env = await fixture(t);
  const variant = { bonuses: ['hgtw'], note: 'Crits matter less', stages: [{ until: 20, items: [{ c: 'Rhme', lv: 2 }] }] };
  const { build } = await (await save(env, 'alice', { ...human, variants: [variant, { bonuses: ['hwtw', 'hgtw'], stages: [{ until: 0, items: [] }] }] })).json();
  assert.deepEqual(build.variants, [{ bonuses: ['hgtw'], note: 'Crits matter less', stages: [{ until: 20, note: '', items: [{ c: 'Rhme', lv: 2 }] }] },
    { bonuses: ['hwtw', 'hgtw'], note: '', stages: [{ until: 0, note: '', items: [] }] }]);
  assert.deepEqual((await (await save(env, 'alice', human)).json()).build.variants, [], 'a build without variants has none');
  const just = await save(env, 'alice', { ...human, bonuses: [], stages: [{ until: 20, items: [] }], variants: [variant] });
  assert.equal(just.status, 200, 'variants alone are content');
  for (const variants of [[{ ...variant, bonuses: [] }], [{ ...variant, bonuses: ['hgtw', 'hwtw', 'obar'] }], [variant, { ...variant, bonuses: ['hgtw'] }],
    [{ bonuses: ['hwtw', 'hgtw'], stages: [{ until: 0 }] }, { bonuses: ['hgtw', 'hwtw'], stages: [{ until: 0 }] }], [{ ...variant, stages: [] }],
    Array.from({ length: 31 }, (_, i) => ({ bonuses: ['b' + String(i).padStart(3, '0')], stages: [{ until: 0 }] })), 'x', [null]])
    assert.equal((await save(env, 'alice', { ...human, variants })).status, 400, JSON.stringify(variants).slice(0, 100));
});

test('a build carries a guide and notes against races', async t => {
  const env = await fixture(t);
  const guide = '# Opening\n- **Crits** first\n\t- then armor\n' + 'x'.repeat(7000);
  const body = { ...human, note: guide, matchups: [{ race: 'A193', note: 'Rush them.' }, { race: 'A196', note: 'Mirror: armor.' }] };
  const { build } = await (await save(env, 'alice', body)).json();
  assert.equal(build.note, guide.trim());
  assert.deepEqual(build.matchups, [{ race: 'A193', note: 'Rush them.' }, { race: 'A196', note: 'Mirror: armor.' }]);
  assert.deepEqual((await (await save(env, 'alice', human)).json()).build.matchups, []);
  const textOnly = { race: 'A196', title: 'Words', bonuses: [], stages: [{ until: 0, items: [] }] };
  assert.equal((await save(env, 'alice', { ...textOnly, note: 'Just a guide' })).status, 200, 'a guide alone is a build');
  assert.equal((await save(env, 'alice', { ...textOnly, matchups: [{ race: 'A193', note: 'Rush.' }] })).status, 200, 'so are notes against a race');
  assert.equal((await save(env, 'alice', { ...human, stages: [{ until: 20, note: 'n'.repeat(1500), items: [] }] })).status, 200);
  for (const extra of [{ note: 'x'.repeat(8001) }, { matchups: [{ race: 'A193', note: '' }] }, { matchups: [{ race: 'x', note: 'a' }] },
    { matchups: [{ race: 'A193', note: 'a' }, { race: 'A193', note: 'b' }] }, { matchups: [{ race: 'A193', note: 'x'.repeat(2001) }] }, { matchups: 'A193' },
    { stages: [{ until: 20, note: 'n'.repeat(1501), items: [] }] }])
    assert.equal((await save(env, 'alice', { ...human, ...extra })).status, 400, JSON.stringify(extra).slice(0, 80));
});

test('players mark others\' builds useful, and the list sorts by the marks', async t => {
  const env = await fixture(t);
  const a = (await (await save(env, 'alice', human)).json()).build;
  await save(env, 'bob', { ...human, title: 'Orc rush' });
  const vote = (user, body) => call(env, '/racebuilds/vote', { method: 'POST', user, body });
  assert.equal((await vote(undefined, { id: a.id, useful: true })).status, 401);
  assert.equal((await vote('alice', { id: a.id, useful: true })).status, 403, 'not one\'s own');
  assert.equal((await vote('bob', { id: a.id, useful: 'yes' })).status, 400);
  assert.equal((await vote('bob', { id: 999, useful: true })).status, 404);
  const one = (await (await vote('bob', { id: a.id, useful: true })).json()).build;
  assert.deepEqual([one.useful, one.liked, one.canVote], [1, true, true]);
  assert.equal((await (await vote('bob', { id: a.id, useful: true })).json()).build.useful, 1, 'once a player');

  const list = async (q, user) => (await (await call(env, '/racebuilds/list' + q, { user })).json()).builds;
  assert.deepEqual((await list('')).map(x => x.title), ['Orc rush', 'Templar tower']);
  assert.deepEqual((await list('?sort=top')).map(x => [x.title, x.useful]), [['Templar tower', 1], ['Orc rush', 0]]);
  assert.deepEqual((await list('?sort=top', 'bob')).map(x => [x.liked, x.canVote]), [[true, true], [false, false]]);
  const got = (await (await call(env, `/racebuilds/get?id=${a.id}`, { user: 'alice' })).json()).build;
  assert.deepEqual([got.useful, got.liked, got.canVote], [1, false, false]);

  assert.equal((await (await vote('bob', { id: a.id, useful: false })).json()).build.useful, 0);
  assert.deepEqual((await list('?sort=top')).map(x => x.title), ['Orc rush', 'Templar tower']);
});
