import test from 'node:test';
import assert from 'node:assert/strict';
import { client } from './web-client-helpers.js';

test('the statistics keep the games of a lobby MMR range', async () => {
  const c = await client(), within = c.run('inMmrRange');
  assert.equal(within(null, '', ''), true, 'without bounds every game counts');
  assert.equal(within(null, '1200', ''), false, 'with a bound a game without MMR is left out');
  assert.equal(within(1200, '1200', '1500'), true);
  assert.equal(within(1500, '1200', '1500'), true);
  assert.equal(within(1501, '1200', '1500'), false);
  assert.equal(within(1100, '1200', ''), false);
  assert.equal(within(9000, '', '1500'), false);
});

test('typed MMR bounds replace the percentiles of the lab statistics', async () => {
  const c = await client(), bounds = (...a) => [...c.run('labMmrBounds')(...a)];
  const sorted = [1000, 1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900];
  assert.deepEqual(bounds(sorted, [0, 100], null), [-Infinity, Infinity]);
  assert.deepEqual(bounds([], [20, 80], null), [-Infinity, Infinity]);
  assert.deepEqual(bounds(sorted, [20, 80], null), [1200, 1800]);
  assert.deepEqual(bounds(sorted, [0, 50], null), [-Infinity, 1500]);
  assert.deepEqual(bounds(sorted, [20, 80], [1250, null]), [1250, Infinity]);
  assert.deepEqual(bounds(sorted, [0, 100], [null, 1450]), [-Infinity, 1450]);
});
