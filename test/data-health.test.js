import test from "node:test";
import assert from "node:assert/strict";
import { checkIntake, dataHealth } from "../src/data-health.js";
import { environment } from "./helpers.js";

const HOUR = 3600000, now = Date.parse("2026-11-10T12:00:00Z");
const hook = "https://discord.com/api/webhooks/123456/" + "a".repeat(40);

test("the staff see how the games come in, and Discord hears when a source goes silent", async (t) => {
  const e = await environment(t), db = e.db;
  const at = (h) => new Date(now - h * HOUR).toISOString();
  db.exec(`INSERT INTO bots(id,name,collector_id) VALUES('bot','Test bot','test');
    INSERT INTO bot_games(id,bot_id,game_name,map_name,started_at,payload_hash) VALUES
      ('g1','bot','Game','Survival Chaos Reborn','${at(30)}','${"0".repeat(64)}'),
      ('g2','bot','Game','Survival Chaos Reborn','${at(12)}','${"1".repeat(64)}');
    INSERT INTO matches(id,map_version,map_name,ranked,status) VALUES('w1','1.59a','Survival Chaos Reborn',1,'validated'),('w2','1.59a','Survival Chaos Reborn',1,'validated');
    INSERT INTO w3c_imports(w3c_id,match_id,number,started_at,ended_at,imported_at) VALUES
      ('${"a".repeat(24)}','w1',1,'${at(3)}','${at(2.5)}','${at(2)}'),('${"b".repeat(24)}','w2',2,'${at(200)}','${at(199)}','${at(199)}');`);

  const h = await dataHealth(e.DB, {}, now);
  assert.deepEqual([h.sources.bot.week, h.sources.bot.day, h.sources.w3c.week, h.sources.w3c.day], [2, 1, 1, 1], "only the last week counted");
  assert.deepEqual([h.sources.bot.silent, h.sources.w3c.silent, h.alerts.configured], [true, false, false]);
  assert.equal(h.sources.bot.hourly.reduce((a, b) => a + b, 0), 2);
  // By day for 60 days (Moscow): the older W3Champions game is in it too, each on its own day.
  assert.equal(h.days.length, 60);
  assert.equal(h.days.at(-1), "2026-11-10");
  assert.deepEqual([h.sources.bot.daily.at(-1), h.sources.bot.daily.at(-2), h.sources.w3c.daily.reduce((a, b) => a + b, 0), h.sources.w3c.daily.at(-9)], [1, 1, 2, 1]);

  const sent = [], send = async (url, text) => sent.push([url, text]);
  assert.deepEqual(await checkIntake(e.DB, {}, now, send), [], "no webhook, no message");
  await checkIntake(e.DB, { DISCORD_ALERT_WEBHOOK: hook }, now, send);
  assert.equal(sent.length, 1);
  assert.match(sent[0][1], /No games from the bot lobbies for 12 h/);
  await checkIntake(e.DB, { DISCORD_ALERT_WEBHOOK: hook }, now + HOUR, send);
  assert.equal(sent.length, 1, "once a silence");
  db.exec(`INSERT INTO bot_games(id,bot_id,game_name,map_name,started_at,payload_hash) VALUES('g3','bot','Game','Survival Chaos Reborn','${at(-1.5)}','${"2".repeat(64)}')`);
  await checkIntake(e.DB, { DISCORD_ALERT_WEBHOOK: hook }, now + 2 * HOUR, send);
  assert.match(sent[1][1], /bot lobbies come in again/);
  assert.equal((await dataHealth(e.DB, { DISCORD_ALERT_WEBHOOK: hook }, now + 2 * HOUR)).alerts.configured, true);
});

test("the admins choose who gets the warnings as Discord messages; each turns them off for themselves", async (t) => {
  const { fixture, webRequest } = await import("./web-auth-helpers.js");
  const { webRoute } = await import("../src/web-router.js");
  const { ApiError, json } = await import("../src/http.js");
  const env = await fixture(t);
  const call = async (path, options = {}) => {
    const request = webRequest(path, options);
    try { return await webRoute(request, env, env.DB, new URL(request.url)); } catch (e) { if (!(e instanceof ApiError)) throw e; return json({ error: e.message }, e.status); }
  };
  await env.DB.batch([env.DB.prepare("UPDATE web_users SET discord_id='111111111111111111',discord_name='alice_dc' WHERE battletag='alice#1234'")]);
  assert.equal((await call("/admin/alerts", { method: "POST", user: "moderator", body: { battletag: "alice#1234", on: true } })).status, 403, "admins only");
  const set = await (await call("/admin/alerts", { method: "POST", user: "admin", body: { battletag: "alice#1234", on: true } })).json();
  assert.deepEqual(set.people.map((p) => [p.bt, p.discord, p.off]), [["alice#1234", "alice_dc", false]]);
  await call("/admin/alerts", { method: "POST", user: "admin", body: { battletag: "bob#1234", on: true } });

  const dms = [], deps = { send: async () => {}, dm: async (e, id, text) => dms.push([id, text]) };
  const { deliver } = await import("../src/data-health.js");
  const r = await deliver(env.DB, { DISCORD_BOT_TOKEN: "x".repeat(40) }, ["hello"], deps);
  assert.deepEqual(r.people, [{ bt: "alice#1234", ok: true }, { bt: "bob#1234", ok: false, why: "no_discord" }]);
  assert.deepEqual(dms, [["111111111111111111", "hello"]]);

  assert.deepEqual(await (await call("/auth/discord/alerts", { user: "alice" })).json(), { chosen: true, on: true });
  assert.deepEqual(await (await call("/auth/discord/alerts", { method: "POST", user: "alice", body: { on: false } })).json(), { chosen: true, on: false });
  assert.deepEqual(await (await call("/auth/discord/alerts", { method: "POST", user: "moderator", body: { on: true } })).json(), { chosen: false, on: false }, "not chosen, nothing to switch on");
  dms.length = 0;
  await deliver(env.DB, { DISCORD_BOT_TOKEN: "x".repeat(40) }, ["again"], deps);
  assert.deepEqual(dms, [], "turned off");
});
