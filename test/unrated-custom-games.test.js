import test from "node:test";
import assert from "node:assert/strict";
import { CUSTOM_UNRATED_SINCE } from "../src/mmr.js";
import { call, fixture } from "./web-auth-helpers.js";
import { count, declare, gameId, history, read, receipt, record } from "./custom-games-fixture.js";

const players = (env) => env.db.prepare(`SELECT battletag,mmr_games FROM players
  WHERE battletag IN ('Alpha#1234','Beta#1234','Gamma#1234','Delta#1234') ORDER BY battletag`).all().map((p) => ({ ...p }));

// A Battle.net custom game declared, admitted and won at `start`.
async function play(t, env, id, start) {
  t.mock.timers.setTime(start);
  for (const slot of [0, 1]) await declare(env, id, slot, record(id));
  t.mock.timers.setTime(start + 61000);
  await history(env);
  for (let slot = 0; slot < 4; slot++) {
    await receipt(env, id, slot, "s");
    await receipt(env, id, slot, "w0");
  }
  assert.equal(env.db.prepare("SELECT status FROM matches WHERE id=?").get(id).status, "validated");
  await history(env);
}

test("custom games decided from 16.11.2026 18:00 UTC move no rating; earlier ones keep theirs, also through a rebuild", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: CUSTOM_UNRATED_SINCE - 3600000 });
  const env = await fixture(t);
  const before = gameId(0x76a), after = gameId(0x76b);
  await play(t, env, before, CUSTOM_UNRATED_SINCE - 3600000);
  await play(t, env, after, CUSTOM_UNRATED_SINCE + 60000);
  assert.equal(count(env, "mmr_settlements", `match_id='${before}'`), 1);
  assert.equal(count(env, "mmr_settlements", `match_id='${after}'`), 0, "the later custom game is not rated");
  assert.ok(players(env).every((p) => p.mmr_games === 1));
  const listed = await history(env);
  assert.deepEqual(listed.filter((m) => [before, after].includes(m.id)).map((m) => m.source), ["custom", "custom"]);
  const one = await read(env, "/v1/matches/" + after);
  assert.ok(one.players.every((p) => p.mmr_change == null), "no rating change shown");

  const status = await (await call(env, "/admin/mmr-pools", { user: "admin" })).json();
  assert.equal(status.ladder_matches, 1);
  const done = await call(env, "/admin/mmr-pools/rebuild", { method: "POST", user: "admin", body: { confirm: true } });
  assert.equal(done.status, 200, await done.clone().text());
  assert.equal(count(env, "mmr_settlements"), 1);
  assert.equal(count(env, "mmr_settlements", `match_id='${after}'`), 0);
  assert.ok(players(env).every((p) => p.mmr_games === 1));
});
