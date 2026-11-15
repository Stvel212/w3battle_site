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
  assert.match(dms[0][1], /admin — ваша сборка отмечена полезной: «Templar tower» — <https:\/\/w3battle\.net\/builds\/\d+>/);
  assert.equal(await sendDiscordNotifications(env.DB, env, Date.now() + 3000, dm), 0, 'sent once');

  assert.deepEqual(await setting('alice', { on: false }), { on: false, available: true, linked: true });
  await call(env, '/racebuilds/vote', { method: 'POST', user: 'admin', body: { id: b.id, useful: false } });
  await call(env, '/racebuilds/vote', { method: 'POST', user: 'moderator', body: { id: b.id, useful: true } });
  assert.equal(await sendDiscordNotifications(env.DB, env, Date.now() + 4000, dm), 0, 'turned off');
  assert.equal(await sendDiscordNotifications(env.DB, {}, Date.now() + 4000, dm), 0, 'no bot, nothing');
});

test('a helper hears in Discord of a comment, a vote and a mark on their proposal', async t => {
  const env = await fixture(t), dms = [], dm = async (e, id, text) => dms.push([id, text]);
  env.DISCORD_BOT_TOKEN = 'x'.repeat(40);
  const post = (user, path, body) => call(env, path, { method: 'POST', user, body });
  await post('owner', '/balancevotes/helper', { battletag: 'alice#1234', role: 'helper' });
  await post('owner', '/balancevotes/helper', { battletag: 'bob#1234', role: 'developer' });
  await env.DB.batch([env.DB.prepare("UPDATE web_users SET discord_id='111111111111111111' WHERE battletag='alice#1234'")]);
  await post('alice', '/auth/discord/notify', { on: true, lang: 'en' });
  const { proposal: p } = await (await post('alice', '/balancevotes/propose', { kind: 'race', race: 'A196', code: 'A196', text: 'Footmen cost 5 gold less.' })).json();
  assert.ok(p && p.id, 'proposed');
  assert.equal((await post('bob', '/balancevotes/comment', { id: p.id, text: '123' })).status, 200);
  assert.equal((await post('bob', '/balancevotes/vote', { id: p.id, vote: 'for' })).status, 200);
  assert.equal(await sendDiscordNotifications(env.DB, env, Date.now() + 1000, dm), 1);
  assert.match(dms[0][1], /2 new/);
  assert.match(dms[0][1], /bob commented on your proposal: «Footmen cost 5 gold less\.» — <https:\/\/w3battle\.net\/balance#p\d+>/);
  assert.match(dms[0][1], /bob voted for your proposal/);

  // Each run is written down for the Data tab, with what Discord said to a message it refused.
  const { readSetting } = await import("../src/data-health.js");
  const { at, ...run } = await readSetting(env.DB, "discord_notify_run", null);
  assert.ok(at > 0);
  assert.deepEqual(run, { on: 1, news: 1, sent: 1, failed: [] });
  await post("bob", "/balancevotes/comment", { id: p.id, text: "again" });
  const refuse = async () => { throw new Error("dm_send 403"); };
  assert.equal(await sendDiscordNotifications(env.DB, env, Date.now() + 2000, refuse), 0);
  assert.deepEqual((await readSetting(env.DB, "discord_notify_run", null)).failed, [{ bt: "alice#1234", why: "dm_send 403" }]);
  const health = await (await call(env, "/admin/health", { user: "admin" })).json();
  assert.equal(health.notify.failed[0].why, "dm_send 403");
});

test('a run that breaks leaves its error for the Data tab', async t => {
  const env = await fixture(t);
  env.DISCORD_BOT_TOKEN = 'x'.repeat(40);
  await env.DB.batch([env.DB.prepare("UPDATE web_users SET discord_id='111111111111111111',discord_notify=1 WHERE battletag='alice#1234'")]);
  const { readSetting } = await import('../src/data-health.js');
  const broken = { prepare: (sql) => /FROM web_users WHERE discord_notify/.test(sql) ? { all: async () => { throw new Error('D1_ERROR: boom'); } } : env.DB.prepare(sql), batch: (s) => env.DB.batch(s) };
  await assert.rejects(sendDiscordNotifications(broken, env, 5, async () => {}), /boom/);
  assert.deepEqual(await readSetting(env.DB, 'discord_notify_run', null), { at: 5, error: 'D1_ERROR: boom' });
});

test('a proposal is named by its card title or its first line, without markup', async () => {
  const { titleOf } = await import('../src/discord-notify.js');
  assert.equal(titleOf('{{{"n":"Taste for Blood","i":"Rorb"}}}\n<span class="w3-colored" style="color:#ffcc00">Gives:</span> more'), 'Taste for Blood');
  assert.equal(titleOf('<span class="x">Gives:</span> 1 gem\nmore'), 'Gives: 1 gem');
  assert.equal(titleOf('Footmen cost 5 gold less.'), 'Footmen cost 5 gold less.');
});
