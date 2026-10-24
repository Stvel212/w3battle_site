import test from 'node:test';
import assert from 'node:assert/strict';
import { begin, finish, fixture } from './web-auth-helpers.js';

test('provider failures report only stage, reason and HTTP status without credentials or payloads', async t => {
  const env = await fixture(t);
  const logs = [];
  t.mock.method(console, 'warn', (...args) => logs.push(args));
  const cases = [
    { stage: 'token', reason: 'http_error', status: 401 },
    { stage: 'userinfo', reason: 'http_error', status: 403 },
    { stage: 'token', reason: 'http_error', status: 302 },
    { stage: 'userinfo', reason: 'http_error', status: 307 },
    { stage: 'token', reason: 'invalid_json', status: 200 },
    { stage: 'userinfo', reason: 'network_error', status: null },
  ];
  for (const expected of cases) {
    logs.length = 0;
    const mock = t.mock.method(globalThis, 'fetch', async url => {
      if (url.endsWith('/token') && expected.stage === 'userinfo')
        return Response.json({ access_token: 'private-provider-token', token_type: 'bearer' });
      if (expected.reason === 'network_error') throw Error('private-network-details');
      return new Response('private-response-data', { status: expected.status });
    });
    const response = await finish(env, await begin(env));
    assert.equal(response.status, 502);
    const code = expected.reason === 'network_error' ? 'network'
      : expected.reason === 'invalid_json' ? 'invalid_json' : null;
    assert.deepEqual(await response.json(), { error: 'bnet_unavailable', provider: expected,
      stage: expected.stage, status: expected.status ?? 0, ...(code ? { code } : {}) });
    assert.deepEqual(logs, [['bnet_oauth_failure', expected]]);
    mock.mock.restore();
  }
});

test('upstream OAuth codes use an allowlist and timeout errors expose no exception text', async t => {
  const env = await fixture(t), logs = [];
  t.mock.method(console, 'warn', (...args) => logs.push(args));
  for (const code of ['invalid_client', 'private_secret', '<script>private</script>', 42]) {
    const mock = t.mock.method(globalThis, 'fetch', async () => Response.json({
      error: code, error_description: 'private-detail', access_token: 'private-token',
    }, { status: 401 }));
    const body = await (await finish(env, await begin(env))).json();
    assert.equal(body.code, code === 'invalid_client' ? code : undefined);
    assert.doesNotMatch(JSON.stringify([body, logs]), /private/);
    mock.mock.restore();
  }
  t.mock.method(globalThis, 'fetch', async () => { throw new DOMException('private-timeout', 'TimeoutError'); });
  const body = await (await finish(env, await begin(env))).json();
  assert.deepEqual(body, { error: 'bnet_unavailable', stage: 'token', status: 0, code: 'timeout',
    provider: { stage: 'token', reason: 'network_error', status: null } });
  assert.doesNotMatch(JSON.stringify([body, logs]), /private/);
});
