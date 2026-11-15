import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiError, json } from '../src/http.js';
import { webRoute } from '../src/web-router.js';
import { sendDiscordNotifications } from '../src/discord-notify.js';
import { fixture, webRequest } from './web-auth-helpers.js';

async function call(env, path, options = {}) {
  const request = webRequest(path, options);
  try { return await webRoute(request, env, env.DB, new URL(request.url)); } catch (e) { if (!(e instanceof ApiError)) throw e; return json({ error: e.message }, e.status); }
}
const build = { race: 'A196', version: '1.59a', title: 'Templar tower', bonuses: ['hwtw'], note: '', stages: [{ until: 0, note: 'Late', items: [] }] };

test('a player turns on the bell in Discord messages and gets what is new, once', async t => {
  const env = await fixture(t), dms = [], dm = async (e, id, text) => dms.push([id, text]);
  env.DISCORD_BOT_TOKEN = 'x'.repeat(40);
  const setting = async (user, body) => (await call(env, '/auth/discord/notify', body ? { method: 'POST', user, body } : { user })).json();
  assert.deepEqual(await setting('alice'), { on: false, available: true, linked: false });
  assert.deepEqual(await setting('alice', { on: true, lang: 'ru' }), { on: false, available: true, linked: false }, 'no Discord linked, nothing to turn on');

  const { build: b } = await (await call(env, '/racebuilds/save', { method: 'POST', user: 'alice', body: build })).json();
  await call(env, '/racebuilds/vote', { method: 'POST', user: 'bob', body: { id: b.id, useful: true } });
  await env.DB.batch([env.DB.prepare("UPDATE web_users SET discord_id='111111111111111111',discord_name='alice_dc' WHERE battletag='alice#1234'")]);
  assert.deepEqual(await setting('alice', { on: true, lang: 'ru' }), { on: true, available: true, linked: true });
  assert.equal(await sendDiscordNotifications(env.DB, env, Date.now() + 1000, dm), 0, 'what came before it was on is not sent');

  await call(env, '/racebuilds/vote', { method: 'POST', user: 'admin', body: { id: b.id, useful: true } });
  assert.equal(await sendDiscordNotifications(env.DB, env, Date.now() + 2000, dm), 1);
  assert.equal(dms.length, 1);
  assert.equal(dms[0][0], '111111111111111111');
  assert.match(dms[0][1], /новых 1/);
  assert.match(dms[0][1], /admin — ваша сборка отмечена полезной: «Templar tower» — https:\/\/w3battle\.net\/builds\/\d+/);
  assert.equal(await sendDiscordNotifications(env.DB, env, Date.now() + 3000, dm), 0, 'sent once');

  assert.deepEqual(await setting('alice', { on: false }), { on: false, available: true, linked: true });
  await call(env, '/racebuilds/vote', { method: 'POST', user: 'admin', body: { id: b.id, useful: false } });
  await call(env, '/racebuilds/vote', { method: 'POST', user: 'moderator', body: { id: b.id, useful: true } });
  assert.equal(await sendDiscordNotifications(env.DB, env, Date.now() + 4000, dm), 0, 'turned off');
  assert.equal(await sendDiscordNotifications(env.DB, {}, Date.now() + 4000, dm), 0, 'no bot, nothing');
});
