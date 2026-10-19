import test from "node:test";
import assert from "node:assert/strict";
import { calculate } from "../src/mmr-model.js";
import { settleMmr } from "../src/mmr.js";
import { createSession, mmrPacketFits } from "../src/ladder-sessions.js";
import { environment, send, registration, ballot, request } from "./helpers.js";
import worker from "../src/worker.js";

const initial = () => Array.from({ length: 4 }, () => ({ mmr: 1500, sigma: 80 }));
test("equal first game is +24/-8; loser finishing order never enters model", () => {
  for (let winner = 0; winner < 4; winner++) {
    const result = calculate(initial(), winner);
    assert.deepEqual(result.map(p => p.delta), [0, 1, 2, 3].map(i => i === winner ? 24 : -8));
    assert.ok(result.every(p => p.factor === 1 && p.probability === null));
  }
  const roster = initial(); roster[0].mmr = 2000;
  assert.ok(calculate(roster, 0)[0].delta < 24);
  assert.ok(calculate(roster, 1)[1].delta > 24);
  assert.ok(calculate(roster, 1).every((p, i) => i === 1 ? p.delta > 0 : p.delta < 0));
  const experienced = initial().map(p => ({ ...p, sigma: 40 }));
  assert.equal(calculate(experienced, 0)[0].delta, 24);
});

const states = env => env.db.prepare("SELECT mmr,mmr_sigma,mmr_games FROM players ORDER BY battletag").all();
async function complete(env, id, winner = 0, mode = "ranked") {
  assert.equal((await send(env, "/v1/matches", registration(id, mode))).status, 201);
  for (let i = 0; i < 4; i++) assert.equal((await send(env, "/v1/reports", ballot(i, id, winner))).status, 201);
}
test("validated match settles exactly once and records all four deltas atomically", async t => {
  const env = await environment(t);
  await complete(env, "mmr-first-game-0001");
  assert.deepEqual(states(env).map(p => p.mmr).sort((a,b) => b-a), [1524, 1492, 1492, 1492]);
  assert.ok(states(env).every(p => p.mmr_games === 1));
  const before = states(env);
  await Promise.all(Array.from({ length: 12 }, () => send(env, "/v1/reports", ballot(0, "mmr-first-game-0001"))));
  await Promise.all(Array.from({ length: 8 }, () => settleMmr(env.DB)));
  assert.deepEqual(states(env), before);
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM mmr_events").get().n, 4);
});
test("test, pending, void and disputed matches cannot move MMR", async t => {
  const env = await environment(t);
  await complete(env, "mmr-test-game-0001", 0, "test");
  for (const status of ["pending", "void", "disputed"]) {
    const id = "mmr-excluded-" + status;
    await send(env, "/v1/matches", registration(id));
    await send(env, "/v1/reports", { ...ballot(0, id), messages: ["FlagP 0 loser"] });
    env.db.prepare("UPDATE matches SET status=? WHERE id=?").run(status, id);
  }
  await settleMmr(env.DB);
  assert.ok(states(env).every(p => p.mmr === 1500 && p.mmr_games === 0));
});
test("pregame values survive overlapping matches, deltas add without lost updates", async t => {
  const env = await environment(t);
  const ids = ["mmr-overlap-000001", "mmr-overlap-000002"];
  for (const id of ids) await send(env, "/v1/matches", registration(id));
  await Promise.all(ids.map(async id => {
    for (let i = 0; i < 4; i++) await send(env, "/v1/reports", ballot(i, id));
  }));
  await settleMmr(env.DB);
  assert.deepEqual(states(env).map(p => p.mmr).sort((a,b) => b-a), [1548, 1484, 1484, 1484]);
  assert.ok(states(env).every(p => p.mmr_games === 2));
});
test("new session freezes MMR, is idempotent, and rejects a wrong wire version", async t => {
  const env = await environment(t);
  const data = { ...registration("mmr-session-000001"), map_name: "Survival Chaos Reforged 1.59a Ranked", map_version: "1.59a", packet_version: 4 };
  const response = await send(env, "/v1/ladder/sessions", data);
  assert.equal(response.status, 201);
  const result = await response.json();
  assert.equal(result.version, 3);
  assert.equal(result.minimum_games, 3);
  assert.ok(result.players.every(p => p.mmr === 1500 && p.mmr_games === 0 && p.rank === null));
  assert.ok(mmrPacketFits(result.players));
  assert.equal((await (await send(env, "/v1/ladder/sessions", data)).json()).ticket, result.ticket);
  assert.equal((await send(env, "/v1/ladder/sessions", { ...data, packet_version: 3 })).status, 400);
  const url = "/v1/profiles?rating=mmr&" + data.players.map(p => "battletag=" + encodeURIComponent(p.battletag)).join("&");
  assert.equal((await (await worker.fetch(request(url), env)).json()).version, 2);
});
test("packet bounds keep signed MMR exact and reject overflowing fields", () => {
  const players = Array.from({length:4}, () => ({ rank: 4095, mmr: -1024, mmr_games:10 }));
  assert.ok(mmrPacketFits(players));
  assert.equal(mmrPacketFits(players.map(p => ({ ...p, mmr: 2048 }))), false);
  assert.equal(mmrPacketFits(players.map(p => ({ ...p, mmr: NaN }))), false);
});

test("a storage fault cannot leave a partial settlement; next receipt repairs it", async t => {
  const env = await environment(t);
  const id = "mmr-retry-fault-0001";
  await send(env, "/v1/matches", registration(id));
  for (let i = 0; i < 3; i++) await send(env, "/v1/reports", ballot(i, id));
  env.db.exec(`CREATE TRIGGER mmr_test_fault BEFORE INSERT ON mmr_events
    WHEN (SELECT COUNT(*) FROM mmr_events)=2 BEGIN SELECT RAISE(ABORT,'simulated'); END`);
  assert.equal((await send(env, "/v1/reports", ballot(3, id))).status, 503);
  assert.equal(env.db.prepare("SELECT status FROM matches WHERE id=?").get(id).status, "validated");
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM mmr_events").get().n, 0);
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM mmr_settlements").get().n, 0);
  assert.ok(states(env).every(p => p.mmr === 1500 && p.mmr_games === 0));
  env.db.exec("DROP TRIGGER mmr_test_fault");
  assert.equal((await send(env, "/v1/reports", ballot(3, id))).status, 200);
  assert.deepEqual(states(env).map(p => p.mmr).sort((a,b) => b-a), [1524,1492,1492,1492]);
});

test("pre-migration matches replay in completion order without fabricated winners", async t => {
  const env = await environment(t);
  const id = "mmr-legacy-replay-001";
  await send(env, "/v1/matches", registration(id));
  env.db.exec("DELETE FROM mmr_rosters");
  for (let i = 0; i < 4; i++) await send(env, "/v1/reports", ballot(i, id));
  assert.equal(env.db.prepare("SELECT source FROM mmr_settlements").get().source, "historical_replay");
  await complete(env, "mmr-new-after-replay");
  const event = env.db.prepare(`SELECT probability,delta_milli FROM mmr_events e JOIN match_players mp
    ON mp.match_id=e.match_id AND mp.player_id=e.player_id WHERE e.match_id=? AND mp.slot=0`)
    .get("mmr-new-after-replay");
  assert.equal(event.probability, null);
  assert.ok(event.delta_milli > 0 && event.delta_milli < 24000);
});

for (const timing of ["before registration", "after registration"]) {
  test(`session display and scoring freeze the same state when results arrive ${timing}`, async t => {
    const env = await environment(t);
    const previous = "mmr-race-previous-0001";
    await send(env, "/v1/matches", registration(previous));
    for (let i=0; i<3; i++) await send(env, "/v1/reports", ballot(i, previous));
    env.db.exec("UPDATE players SET mmr_games=2");
    let injected = false;
    const finish = async () => {
      if (injected) return;
      injected = true;
      assert.equal((await send(env, "/v1/reports", ballot(3, previous))).status, 201);
    };
    const wrap = (statement, sql) => ({ ...statement,
      bind: (...args) => wrap(statement.bind(...args), sql),
      all: async () => {
        const value = await statement.all();
        if (timing === "before registration" && sql.includes("roster(slot,battletag)")) await finish();
        return value;
      }
    });
    const db = { prepare: sql => wrap(env.DB.prepare(sql), sql), batch: async statements => {
      const value = await env.DB.batch(statements);
      if (timing === "after registration") await finish();
      return value;
    }};
    const data = { ...registration("mmr-race-new-session"), map_name: "Survival Chaos Reforged 1.59a Ranked",
      map_version: "1.59a", packet_version: 4 };
    const result = await createSession(db, "test", data);
    assert.ok(injected);
    const rows = env.db.prepare(`SELECT mp.slot,r.* FROM mmr_rosters r JOIN match_players mp
      ON mp.match_id=r.match_id AND mp.player_id=r.player_id WHERE r.match_id=? ORDER BY mp.slot`).all(data.match_id);
    assert.deepEqual(result.players.map(p => [p.mmr,p.mmr_games,p.rank]),
      rows.map(p => [Math.round(p.mmr),p.games,p.rank]));
    assert.equal(result.players[0].mmr, timing === "before registration" ? 1524 : 1500);
    assert.equal(result.players[0].rank, timing === "before registration" ? 1 : null);
    env.db.exec("UPDATE players SET mmr=2000,mmr_games=30");
    assert.deepEqual((await createSession(env.DB,"test",data)).players,result.players);
  });
}

test("the packet uses its entire variable rank capacity", () => {
  const rows = Array.from({length:4}, () => ({rank:262144,mmr:0,mmr_games:10}));
  assert.ok(mmrPacketFits(rows));
  assert.ok(mmrPacketFits(rows.map(p => ({...p,rank:8388607}))));
  assert.equal(mmrPacketFits(rows.map(p => ({...p,rank:8388608}))),false);
});
