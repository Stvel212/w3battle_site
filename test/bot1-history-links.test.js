import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { environment, seasonSchema } from "./helpers.js";
import { T0, botGame, botLink, declare, history, receipt, record } from "./custom-games-fixture.js";

const migration = readFileSync(new URL("../migrations/0052_link_verified_bot1_matches.sql", import.meta.url), "utf8");
const game = "d530f0480ef23c7a1e343e580a5e4777", match = "ged218fd9850f695";
const host = {bot_id: "ghost-5a1d541fed2517cfe77012e116891159", game_name: "[MMR>1300]SurvChaos #463"};

async function historical(t) {
  const env = await environment(t, {through: "0051_streamer.sql"});
  // This fixture exercises an old repair using the current application's reader.
  // Add only the newer result metadata it now reads, leaving the repair unapplied.
  for (const file of ['0075_stale_match_closures.sql','0101_corroborated_bot_results.sql'])
    env.db.exec(readFileSync(new URL('../migrations/'+file,import.meta.url),'utf8'));
  seasonSchema(env.db);
  t.mock.timers.enable({apis: ["Date"], now: T0});
  for (const slot of [0, 1]) await declare(env, match, slot, record(match));
  t.mock.timers.setTime(T0 + 60000);
  await history(env);
  assert.equal((await botGame(env, game, 463, T0 - 72000, host)).status, 201);
  // Recreate the historical state: a validated standalone declaration and an unlinked bot start.
  env.db.prepare("UPDATE bot_games SET ladder_match_id=NULL WHERE id=?").run(game);
  env.db.prepare("UPDATE custom_games SET number=16 WHERE id=?").run(match);
  for (let slot = 0; slot < 4; slot++) {
    await receipt(env, match, slot, "s");
    await receipt(env, match, slot, "w0");
  }
  assert.equal(env.db.prepare("SELECT status FROM matches WHERE id=?").get(match).status, "validated");
  assert.equal(env.db.prepare("SELECT COUNT(*) AS n FROM mmr_settlements WHERE match_id=?").get(match).n, 1);
  return env;
}

test("historical repair links a verified bot lobby and preserves its ranked settlement on retry", async t => {
  const env = await historical(t);
  const ledger = env.db.prepare("SELECT * FROM mmr_settlements").all();
  const ratings = env.db.prepare("SELECT id,mmr,wins,losses FROM players ORDER BY id").all();
  env.db.exec(migration);
  assert.equal(botLink(env, game), match);
  env.db.exec(migration);
  assert.deepEqual(env.db.prepare("SELECT * FROM mmr_settlements").all(), ledger);
  assert.deepEqual(env.db.prepare("SELECT id,mmr,wins,losses FROM players ORDER BY id").all(), ratings);
  assert.equal(env.db.prepare("SELECT number FROM custom_games WHERE id=?").get(match).number, 16);
});

test("historical repair refuses an untrusted collector, conflicting start, or other roster", async t => {
  const env = await historical(t);
  env.db.exec("INSERT INTO ingestion_keys(id,token_hash) SELECT 'untrusted',printf('%064d',0)");
  env.db.prepare("UPDATE custom_games SET collector_id='untrusted' WHERE id=?").run(match);
  env.db.exec(migration);
  assert.equal(botLink(env, game), null);
  env.db.prepare("UPDATE custom_games SET collector_id='test' WHERE id=?").run(match);
  const other = "another-unseeded-start";
  assert.equal((await botGame(env, other, 464, T0 - 60000, {...host, game_name: "[MMR>1300]SurvChaos #464"})).status, 201);
  env.db.prepare("UPDATE bot_games SET ladder_match_id=NULL WHERE id=?").run(other);
  env.db.exec(migration);
  assert.equal(botLink(env, game), null);
  assert.equal(botLink(env, other), null);
  env.db.prepare("UPDATE bot_game_players SET slot=22 WHERE slot=0 AND game_id IN (?,?)").run(game,other);
  env.db.exec(migration);
  assert.equal(botLink(env, game), null);
});
