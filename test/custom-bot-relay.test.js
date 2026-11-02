import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
import { digest } from "../src/http.js";
import { environment } from "./helpers.js";
import { T0, botLink, botStart, declare, game, gameId, history, names, record } from "./custom-games-fixture.js";

const hostKey = "host_collector_key_abcdefghijklmnopqrstuvwxyz0123456789";

async function setup(t) {
  t.mock.timers.enable({ apis: ["Date"], now: T0 });
  const env = await environment(t);
  env.db.prepare("INSERT INTO ingestion_keys(id,token_hash) VALUES(?,?)")
    .run("host", await digest(hostKey));
  env.db.exec("UPDATE ingestion_keys SET relays_receipts=1 WHERE id='test'");
  return env;
}

async function start(env, extra = {}) {
  const response = await worker.fetch(new Request("https://w3ladder.net/v1/bot/games", {
    method: "POST",
    headers: { Authorization: "Bearer " + hostKey, "Content-Type": "application/json" },
    body: JSON.stringify(botStart("bot-relay-0463", 463, T0 - 73000, extra)),
  }), env);
  assert.equal(response.status, 201, await response.clone().text());
}

async function declarations(env, id, options) {
  for (const slot of [0, 1]) await declare(env, id, slot, record(id, options));
}

for (const order of ["bot first", "declaration first"]) {
  test(`a trusted DNS relay's unseeded game links to its host collector (${order})`, async (t) => {
    const env = await setup(t), id = gameId(463);
    if (order === "bot first") await start(env);
    await declarations(env, id);
    t.mock.timers.setTime(T0 + 60000);
    await history(env);
    if (order === "declaration first") await start(env);
    assert.equal(botLink(env, "bot-relay-0463"), id);
    const rows = await history(env);
    assert.equal(rows.length, 1, "one game must not appear as both a bot number and Custom");
    assert.equal(rows[0].game_name, "[RANKED] Survival Chaos #463");
    assert.equal(rows[0].match_id, id);
    assert.equal(game(env, id).number, order === "bot first" ? null : 1);
    assert.equal(env.db.prepare("SELECT collector_id FROM matches WHERE id=?").get(id).collector_id, "test");
    assert.equal(env.db.prepare("SELECT collector_id FROM bots WHERE id='custom-guard'").get().collector_id, "host");
    assert.equal(env.db.prepare("SELECT COUNT(*) n FROM mmr_settlements").get().n, 0,
      "linking metadata neither changes ownership nor produces a result");
  });
}

for (const [label, extra, declarationOptions, permission] of [
  ["untrusted collector", {}, {}, "relays_receipts=0"],
  ["disabled relay", {}, {}, "enabled=0"],
  ["different player slots", { roster: [names[1], names[0], ...names.slice(2)] }, {}],
  ["different map", { map_name: "Survival Chaos Reforged Rank" }, {}],
  ["test bot", { mode: "test" }, {}],
  ["W3Champions declaration", {}, { flags: 3 }],
]) {
  test(`relay linking still excludes ${label}`, async (t) => {
    const env = await setup(t), id = gameId(464);
    await start(env, extra);
    await declarations(env, id, declarationOptions);
    if (permission) env.db.exec(`UPDATE ingestion_keys SET ${permission} WHERE id='test'`);
    t.mock.timers.setTime(T0 + 60000);
    await history(env);
    assert.equal(botLink(env, "bot-relay-0463"), null);
    if (label === "W3Champions declaration") {
      assert.equal(game(env, id).source, "w3c");
      assert.equal(game(env, id).w3c_state, "waiting");
    }
  });
}
