import test from 'node:test';
import assert from 'node:assert/strict';
import { modules, plain } from './web-client-helpers.js';

const row = (id, t) => ({ id, t });
const response = value => ({ status: 200, headers: new Headers(), json: async () => value });
function deferred() {
  let resolve;
  const promise = new Promise(r => { resolve = r; });
  return { promise, resolve };
}

test('terminal refresh failure rejects full readers after cached readers finish, then retries', { timeout: 1000 }, async () => {
  const release = deferred();
  const cache = new Map([
    ['idx', { revision: 'old', days: [{ date: '2026-10-01' }] }],
    ['day:2026-10-01', { data: { matches: [row('cached', 1)] } }],
  ]);
  let available = false, calls = 0;
  const c = await modules(['10-data-03.js'], {
    normFull: x => x,
    idb: { get: async k => cache.get(k), set: async (k, v) => cache.set(k, v) },
    getJSON: async url => {
      if (url.endsWith('index.json')) return response({ revision: 'new', days: [{ date: '2026-10-02', url: '/new' }] });
      calls++;
      await release.promise;
      if (!available) throw Error('offline');
      return response({ matches: [row('fresh', 2)] });
    },
  });
  const load = c.get('loadMatches');
  const fast = load(), full = load(true), otherFull = load(true);
  const rejected = Promise.all([
    assert.rejects(full, /match_data_unavailable/),
    assert.rejects(otherFull, /match_data_unavailable/),
  ]);
  assert.deepEqual(plain(await fast), [row('cached', 1)]);
  release.resolve();
  await rejected;
  assert.equal(c.get('MS.loading'), null);
  assert.equal(cache.get('idx').revision, 'old');
  available = true;
  assert.deepEqual(plain(await load(true)), [row('fresh', 2)]);
  assert.equal(calls, 2, 'one failed run shared by readers, followed by one retry');
  assert.equal(cache.get('idx').revision, 'new');
});

test('full readers share a run and wait for every day before newest-first ordering', { timeout: 1000 }, async () => {
  const oldDay = deferred(), newDay = deferred();
  const calls = [];
  const c = await modules(['10-data-03.js'], {
    normFull: x => x, idb: { get: async () => undefined, set: async () => {} },
    getJSON: async url => {
      calls.push(url);
      if (url.endsWith('index.json')) return response({ revision: 'one', days: [
        { date: '2026-10-01', url: '/old' }, { date: '2026-10-02', url: '/new' },
      ] });
      return response(await (url === '/old' ? oldDay.promise : newDay.promise));
    },
  });
  const load = c.get('loadMatches');
  const fast = load(), full = load(true), otherFull = load(true);
  let completed = false;
  full.then(() => { completed = true; });
  oldDay.resolve({ matches: [row('old', 1)] });
  assert.deepEqual(plain(await fast), [row('old', 1)]);
  assert.equal(completed, false);
  newDay.resolve({ matches: [row('new', 2)] });
  const expected = [row('new', 2), row('old', 1)];
  assert.deepEqual(plain(await full), expected);
  assert.deepEqual(plain(await otherFull), expected);
  assert.equal(calls.length, 3);
  assert.equal(c.get('MS.done'), true);
});

test('unavailable index settles cached full readers and an empty index settles empty readers', async () => {
  const cache = new Map([
    ['idx', { revision: 'old', days: [{ date: '2026-10-01' }] }],
    ['day:2026-10-01', { data: { matches: [row('cached', 1)] } }],
  ]);
  const c = await modules(['10-data-03.js'], {
    normFull: x => x, idb: { get: async k => cache.get(k), set: async () => {} },
    getJSON: async () => { throw Error('offline'); },
  });
  assert.deepEqual(plain(await c.get('loadMatches')(true)), [row('cached', 1)]);
  assert.equal(c.get('MS.stale'), true);
  const empty = await modules(['10-data-03.js'], {
    normFull: x => x, idb: { get: async () => undefined, set: async () => {} },
    getJSON: async () => response({ revision: 'empty', days: [] }),
  });
  assert.deepEqual(plain(await empty.get('loadMatches')(true)), []);
  assert.equal(empty.get('MS.done'), true);
});
