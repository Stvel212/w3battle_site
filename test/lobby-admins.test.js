import test from 'node:test';
import assert from 'node:assert/strict';
import { call, fixture } from './web-auth-helpers.js';
import { lobbyAdmins } from '../src/web-name-style.js';

test('admins and the owner grant bot lobby admin; the bots read the public list', async t => {
  const env = await fixture(t);
  const grant = (user, body) => call(env, '/chat/lobby-admin', { method: 'POST', user, body });
  assert.equal((await grant('moderator', { battletag: 'alice#1234', enabled: true })).status, 403);
  assert.equal((await grant('alice', { battletag: 'alice#1234', enabled: true })).status, 403);
  assert.equal((await grant('admin', { battletag: 'nobody#1234', enabled: true })).status, 404);
  assert.equal((await grant('admin', { battletag: 'alice#1234', enabled: 'yes' })).status, 400);
  assert.equal((await grant('admin', { battletag: 'alice#1234', enabled: true })).status, 200);
  assert.equal((await grant('owner', { battletag: 'bob#1234', enabled: true })).status, 200);
  // Site admins and the owner are lobby admins without a grant.
  assert.deepEqual((await lobbyAdmins(env.DB, env)).battletags.sort(),
    ['admin#1234', 'alice#1234', 'bob#1234', 'owner#1234']);
  const editor = await (await call(env, '/chat/style?battletag=alice%231234', { user: 'admin' })).json();
  assert.equal(editor.lobby_admin, true);
  assert.equal((await (await call(env, '/chat/style?battletag=alice%231234', { user: 'moderator' })).json()).lobby_admin, undefined);
  assert.equal((await grant('admin', { battletag: 'bob#1234', enabled: false })).status, 200);
  assert.ok(!(await lobbyAdmins(env.DB, env)).battletags.includes('bob#1234'));
  const actions = env.db.prepare("SELECT action FROM web_audit WHERE action LIKE 'lobby_admin.%' ORDER BY rowid").all().map(r => r.action);
  assert.deepEqual(actions, ['lobby_admin.grant', 'lobby_admin.grant', 'lobby_admin.revoke']);
});
