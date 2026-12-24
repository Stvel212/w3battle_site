import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { Miniflare, convertV4MiniflareOptions } from 'miniflare';

test('Cloudflare runtime completes OAuth and rejects token/profile redirects without following them', async t => {
  const bundle = await build({
    stdin: {
      contents: `import {authRoute} from './src/web-auth.js';
        export default { fetch(request,env) { return authRoute(request,env,env.DB,new URL(request.url)); } };`,
      resolveDir: fileURLToPath(new URL('../', import.meta.url)),
    },
    bundle: true, write: false, format: 'esm', platform: 'neutral',
  });
  const requests = [];
  let redirectStage = null;
  const mf = new Miniflare(convertV4MiniflareOptions({
    name: 'auth-test', modules: true, compatibilityDate: '2026-10-13',
    script: bundle.outputFiles[0].text,
    d1Databases: { DB: 'auth-test' },
    bindings: { BNET_CLIENT_ID: 'test-client', BNET_CLIENT_SECRET: 'test-secret',
      BNET_REDIRECT_URI: 'https://w3battle.net/auth/callback' },
    outboundService: async request => {
      const url = new URL(request.url);
      requests.push({ url: request.url, authorization: request.headers.get('Authorization') });
      assert.equal(url.origin, 'https://oauth.battle.net');
      if (url.pathname === `/${redirectStage}`)
        return new Response(null, { status: 302, headers: { Location: 'https://untrusted.test/' } });
      if (url.pathname === '/token') {
        assert.equal(request.method, 'POST');
        const body = new URLSearchParams(await request.text());
        assert.equal(body.get('grant_type'), 'authorization_code');
        assert.equal(body.get('redirect_uri'), 'https://w3battle.net/auth/callback');
        assert.match(body.get('code_verifier'), /^[A-Za-z0-9_-]{43}$/);
        return Response.json({ access_token: 'test-token', token_type: 'bearer' });
      }
      assert.equal(url.pathname, '/userinfo');
      assert.equal(request.headers.get('Authorization'), 'Bearer test-token');
      return Response.json({ id: 999, sub: '999', battletag: 'Verified#1234' });
    },
  }));
  t.after(() => mf.dispose());
  const db = await mf.getD1Database('DB');
  const schema = await fs.readFile(new URL('../migrations/0017_web_identity.sql', import.meta.url), 'utf8');
  for (const sql of schema.split(';').filter(sql => sql.trim())) await db.prepare(sql).run();
  // Sign-in also applies balance access granted before it (0043, 0047).
  const balance = await fs.readFile(new URL('../migrations/0043_balance_proposals.sql', import.meta.url), 'utf8');
  await db.prepare(balance.match(/ALTER TABLE web_users ADD COLUMN balance_role[^;]*/)[0]).run();
  await db.prepare((await fs.readFile(new URL('../migrations/0047_balance_invites.sql', import.meta.url), 'utf8')).replace(/^--.*$/gm, '')).run();
  // An account is told with its player's country (0001, 0016).
  await db.prepare((await fs.readFile(new URL('../migrations/0001_initial.sql', import.meta.url), 'utf8')).match(/CREATE TABLE IF NOT EXISTS players[^;]*/)[0]).run();
  await db.prepare((await fs.readFile(new URL('../migrations/0016_player_countries.sql', import.meta.url), 'utf8')).match(/CREATE TABLE player_countries[^;]*/)[0]).run();
  await db.prepare("INSERT INTO players(id,battletag) VALUES('p1','verified#1234')").run();
  await db.prepare("INSERT INTO player_countries VALUES('p1','PL','dns_ecs',1)").run();
  const origin = 'https://w3battle.net';
  async function login() {
    const start = await mf.dispatchFetch(origin + '/auth/login', { redirect: 'manual' });
    assert.equal(start.status, 302);
    const state = new URL(start.headers.get('Location')).searchParams.get('state');
    const cookie = start.headers.get('Set-Cookie').split(';')[0];
    return mf.dispatchFetch(origin + '/auth/callback?code=test-code&state=' + state,
      { redirect: 'manual', headers: { Cookie: cookie } });
  }
  const success = await login();
  assert.equal(success.status, 302);
  assert.equal(requests.length, 2);
  const cookies = success.headers.getSetCookie();
  const session = cookies.find(value => value.startsWith('__Host-w3l_session=')).split(';')[0];
  const me = await mf.dispatchFetch(origin + '/auth/me', { headers: { Cookie: session } });
  assert.deepEqual(await me.json(), { battletag: 'Verified#1234', id: '999', role: null, balance: null, country: 'PL', discord: null, discordLink: false });
  for (const stage of ['token', 'userinfo']) {
    redirectStage = stage;
    requests.length = 0;
    const failed = await login();
    assert.equal(failed.status, 502);
    assert.deepEqual(await failed.json(), {
      error: 'bnet_unavailable', stage, status: 302,
      provider: { stage, reason: 'http_error', status: 302 },
    });
    assert.equal(requests.length, stage === 'token' ? 1 : 2);
    assert.ok(requests.every(r => new URL(r.url).origin === 'https://oauth.battle.net'));
  }
  assert.equal((await db.prepare('SELECT COUNT(*) AS n FROM web_sessions').first()).n, 1);
});
