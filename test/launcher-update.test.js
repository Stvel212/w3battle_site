import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/worker.js';

test('launcher follows fresh release metadata and immutable versioned downloads', async () => {
  const env = { ASSETS: { fetch: async () => new Response('asset') } };
  for (const method of ['GET', 'HEAD']) {
    for (const [file, policy] of [['release.txt', 'no-store'], ['W3BattleLauncher-0.4.0-win64.zip', 'public, max-age=31536000, immutable']]) {
      const request = new Request('https://w3battle.net/assets/launcher/' + file, { method });
      const response = await worker.fetch(request, env, {});
      assert.equal(response.status, 200);
      assert.equal(response.headers.get('cache-control'), policy);
    }
  }
});
