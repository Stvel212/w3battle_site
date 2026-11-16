import test from "node:test";
import assert from "node:assert/strict";
import { environment, send, registration } from "./helpers.js";
import { closeStaleBotGames, staleAfter } from "../src/stale-bot-games.js";
import worker from "../src/worker.js";

const hour = 3600000;

async function botGame(env, id, startedAgo, now) {
  const res = await send(env, "/v1/ladder/sessions", { ...registration(id), map_name: "Survival Chaos Reforged Rank" });
  assert.equal(res.status, 201);
  const { ticket } = await res.json();
  env.db.prepare("INSERT OR IGNORE INTO bots(id,name,collector_id) VALUES('bot1','Deadnoobs','test')").run();
  env.db.prepare(`INSERT INTO bot_games(id,bot_id,game_name,map_name,started_at,payload_hash,ladder_match_id)
    VALUES(?,'bot1',?,'Survival Chaos Reforged Rank',?,?,?)`)
    .run("bot-" + id, id, new Date(now - startedAgo).toISOString(), "0".repeat(64), id);
  const receipt = async (slot, event, version) =>
    assert.ok([200, 201].includes((await send(env, "/v1/ladder/receipts", { ticket, slot, event, version })).status));
  return receipt;
}
const row = (env, id) => env.db.prepare(`SELECT m.status,c.reason,c.detail FROM matches m
  LEFT JOIN stale_match_closures c ON c.match_id=m.id WHERE m.id=?`).get(id);

test("bot games pending six hours after their start close as void, with what the map had sent", async (t) => {
  const env = await environment(t), now = Date.now();
  await botGame(env, "stale-none-000001", staleAfter + hour, now);
  const startOnly = await botGame(env, "stale-start-00001", staleAfter + hour, now);
  for (const slot of [0, 1, 3]) await startOnly(slot, "s");
  const partial = await botGame(env, "stale-part-000001", staleAfter + hour, now);
  for (const slot of [0, 1, 2, 3]) await partial(slot, "s");
  await partial(3, "l0", 2);
  await partial(3, "w3");
  const recent = await botGame(env, "stale-recent-0001", staleAfter - hour, now);
  await recent(0, "s");

  await closeStaleBotGames(env.DB, now);
  assert.deepEqual({ ...row(env, "stale-none-000001"), detail: undefined }, { status: "void", reason: "no_receipts", detail: undefined });
  const start = row(env, "stale-start-00001");
  assert.deepEqual([start.status, start.reason, JSON.parse(start.detail).started], ["void", "start_only", [0, 1, 3]]);
  const part = row(env, "stale-part-000001"), detail = JSON.parse(part.detail);
  assert.deepEqual([part.status, part.reason], ["void", "missing_ballots"]);
  assert.deepEqual(detail.ballots, { 0: "LOSS", 3: "WIN" });
  assert.deepEqual([detail.missing, detail.departures, detail.events], [[1, 2], ["3>0"], ["3:w3"]]);
  assert.deepEqual({ ...row(env, "stale-recent-0001") }, { status: "pending", reason: null, detail: null });
  // Only the departure loss counted at once stays; no winner is ever recorded.
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM reports WHERE result='WIN'").get().n, 0);

  const day = env.db.prepare("SELECT substr(started_at,1,10) d FROM bot_games WHERE ladder_match_id='stale-start-00001'").get().d;
  const res = await worker.fetch(new Request("https://w3battle.net/exports/daily/" + day + ".json"), env);
  const { matches } = await res.json();
  assert.equal(matches.find((m) => m.id === "stale-start-00001").closure.reason, "start_only");
  assert.equal(matches.find((m) => m.id === "stale-recent-0001")?.closure ?? null, null);
});
