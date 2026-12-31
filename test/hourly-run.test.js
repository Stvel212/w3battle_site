import test from 'node:test';
import assert from 'node:assert/strict';
import worker, { w3cImportCron } from '../src/worker.js';
import { environment } from './helpers.js';

// At the full hour two calls come at the same moment: the minute's and the hour's. When both did the minute's work, the
// news of the bell could be sent to Discord twice.
test("the hour's run leaves the minute's work to the minute's own run", async t => {
  const e = await environment(t), prepare = e.DB.prepare, sql = [];
  e.DB.prepare = text => { sql.push(text); return prepare(text); };
  t.mock.method(globalThis, 'fetch', async () => new Response('[]'));
  t.mock.method(console, 'error', () => {});
  const sweeps = async controller => {
    sql.length = 0;
    await worker.scheduled({ scheduledTime: Date.parse('2026-12-20T12:00:00Z'), ...controller }, e);
    // The search for pending games with their evidence, a part of every minute's work.
    return sql.filter(text => /FROM bot_games g CROSS JOIN matches m ON m.id=g.ladder_match_id/.test(text)).length;
  };
  assert.deepEqual([await sweeps({ cron: '* * * * *' }), await sweeps({ cron: w3cImportCron }), await sweeps({})], [1, 0, 1]);
  assert.ok(sql.length > 0);
});
