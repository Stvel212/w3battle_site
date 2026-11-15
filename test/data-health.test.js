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
