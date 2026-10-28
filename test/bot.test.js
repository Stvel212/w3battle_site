import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
import { digest } from "../src/http.js";
import { environment, request, send, scores } from "./helpers.js";

const game = (overrides = {}) => ({
  event: "game_started",
  game_id: "bot-game-test-000001",
  bot_id: "shadow-01",
  bot_name: "Shadow Reforged",
  game_name: "Survival Chaos #42",
  map_name: "Survival Chaos Reborn",
  map_version: "1.59",
  started_at: "2026-01-01T12:00:00Z",
  players: [
    {
      slot: 0,
      battletag: "Alpha#1234",
      display_name: "Alpha",
      battle_net_region: "EU",
    },
    {
      slot: 1,
      battletag: "Alpha#5678",
      display_name: "Alpha",
      battle_net_region: "usw",
    },
    { slot: 23, battletag: "Observer#1234", role: "observer" },
  ],
  ...overrides,
});
const post = (env, data) => send(env, "/v1/bot/games", data);
const get = (env, path, auth = false) =>
  worker.fetch(request(path, "GET", undefined, auth), env);
const playerPath = "/v1/bot/player?battletag=Alpha%231234";

test("started games count once across bots, preserve lobby names, regions and separate BattleTags", async (t) => {
  const env = await environment(t);
  const responses = await Promise.all(
    Array.from({ length: 16 }, () => post(env, game())),
  );
  assert.equal(responses.filter((r) => r.status === 201).length, 1);
  assert.equal(responses.filter((r) => r.status === 200).length, 15);
  assert.equal(
    (
      await post(
        env,
        game({
          game_id: "bot-game-test-000002",
          bot_id: "shadow-02",
          game_name: "Legion TD #1",
          map_name: "Legion TD",
          started_at: "2026-01-02T12:00:00Z",
          players: [
            {
              slot: 0,
              battletag: "Alpha#1234",
              display_name: "Alpha New",
              battle_net_region: "kr",
            },
          ],
        }),
      )
    ).status,
    201,
  );
  const p = await (await get(env, playerPath)).json();
  assert.equal(p.games_played, 2);
  assert.deepEqual(p.names, ["Alpha", "Alpha New"]);
  assert.equal(p.display_name, "Alpha New");
  assert.equal(p.region_label, "Asia");
  assert.deepEqual(
    p.games.map((g) => g.game_name),
    ["Legion TD #1", "Survival Chaos #42"],
  );
  assert.equal(
    (await (await get(env, playerPath + "&bot_id=shadow-01")).json())
      .games_played,
    1,
  );
  assert.equal(
    (await (await get(env, "/v1/bot/player?battletag=alpha%235678")).json())
      .games_played,
    1,
  );
  assert.equal(
    (await get(env, "/v1/bot/player?battletag=Observer%231234")).status,
    404,
  );
  const list = await (await get(env, "/v1/bot/players?limit=1")).json();
  assert.equal(list.players.length, 1);
  const next = await (
    await get(
      env,
      "/v1/bot/players?limit=1&after=" + encodeURIComponent(list.next_cursor),
    )
  ).json();
  assert.equal(next.players.length, 1);
  assert.notEqual(list.players[0].battletag, next.players[0].battletag);
  assert.equal(next.next_cursor, null);
  const detail = await (
    await get(env, "/v1/bot/games/bot-game-test-000001")
  ).json();
  assert.equal(detail.players.length, 3);
  assert.equal(detail.players[2].role, "observer");
  assert.equal(detail.players[2].battle_net_region, null);
  assert.equal(detail.players[0].region_label, "Europe");
  assert.ok(
    scores(env).every(
      (p) => p.wins === 0 && p.losses === 0 && p.rating === 1000,
    ),
  );
  assert.deepEqual(
    (await (await get(env, "/v1/leaderboard")).json()).players,
    [],
  );
});

test("game history pagination is stable with ties and late events do not replace latest region", async (t) => {
  const env = await environment(t);
  for (const id of [
    "bot-game-test-000001",
    "bot-game-test-000002",
    "bot-game-test-000003",
  ])
    await post(env, game({ game_id: id }));
  await post(
    env,
    game({
      game_id: "bot-game-test-000000",
      started_at: "2025-12-01T12:00:00Z",
      players: [{ slot: 0, battletag: "Alpha#1234", battle_net_region: "kr" }],
    }),
  );
  await post(
    env,
    game({
      game_id: "bot-game-test-000004",
      started_at: "2026-01-02T12:00:00Z",
      players: [{ slot: 0, battletag: "Alpha#1234" }],
    }),
  );
  const first = await (await get(env, playerPath + "&limit=2")).json();
  assert.equal(first.games_played, 5);
  assert.equal(first.battle_net_region, "eu");
  assert.equal(first.region_observed_at, "2026-01-01T12:00:00.000Z");
  const second = await (
    await get(env, playerPath + "&limit=2&before=" + first.next_cursor)
  ).json();
  const third = await (
    await get(env, playerPath + "&limit=2&before=" + second.next_cursor)
  ).json();
  assert.equal(
    new Set(
      [...first.games, ...second.games, ...third.games].map((g) => g.game_id),
    ).size,
    5,
  );
  assert.equal(third.next_cursor, null);
  assert.equal(
    (await get(env, playerPath + "&before=unknown-game-0000")).status,
    400,
  );
});

test("conflicting retries and collector/bot takeover never alter history or create players", async (t) => {
  const env = await environment(t);
  const other = "second_collector_key_abcdefghijklmnopqrstuvwxyz0123456789";
  env.db
    .prepare("INSERT INTO ingestion_keys(id,token_hash) VALUES(?,?)")
    .run("other", await digest(other));
  const foreign = (data) =>
    worker.fetch(
      new Request("https://w3ladder.net/v1/bot/games", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + other,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      }),
      env,
    );
  assert.equal((await post(env, game())).status, 201);
  for (const change of [
    { game_name: "Changed" },
    { started_at: "2026-01-02T12:00:00Z" },
    { mode: "test" },
    { players: [{ slot: 0, battletag: "Intruder#1234" }] },
    { bot_id: "unclaimed-bot" },
  ])
    assert.equal((await post(env, game(change))).status, 409);
  assert.equal((await foreign(game())).status, 409);
  assert.equal(
    (await foreign(game({ game_id: "foreign-game-00001" }))).status,
    409,
  );
  assert.equal(
    env.db.prepare("SELECT COUNT(*) AS n FROM bot_games").get().n,
    1,
  );
  assert.equal(env.db.prepare("SELECT COUNT(*) AS n FROM bots").get().n, 1);
  assert.equal(
    env.db
      .prepare(
        "SELECT COUNT(*) AS n FROM players WHERE battletag='Intruder#1234'",
      )
      .get().n,
    0,
  );
  assert.equal((await (await get(env, playerPath)).json()).games_played, 1);
});

test("competing different registrations commit one complete roster only", async (t) => {
  const env = await environment(t);
  const candidates = [
    game(),
    game({ players: [{ slot: 0, battletag: "Other#1234" }] }),
  ];
  const results = await Promise.all(candidates.map((g) => post(env, g)));
  assert.deepEqual(results.map((r) => r.status).sort(), [201, 409]);
  const winner = candidates[results.findIndex((r) => r.status === 201)];
  assert.equal(
    env.db.prepare("SELECT COUNT(*) AS n FROM bot_game_players").get().n,
    winner.players.length,
  );
  assert.equal(
    env.db.prepare("SELECT COUNT(*) AS n FROM players").get().n,
    winner.players.length,
  );
});

test("test mode is private, excluded from live counts, scoped to its collector and never changes ranking", async (t) => {
  const env = await environment(t);
  assert.equal((await post(env, game({ mode: "test" }))).status, 201);
  assert.equal((await get(env, playerPath)).status, 404);
  assert.equal(
    (await get(env, "/v1/players?battletag=Alpha%231234")).status,
    404,
  );
  assert.equal((await get(env, playerPath + "&mode=test")).status, 401);
  assert.equal(
    (await get(env, "/v1/bot/games/bot-game-test-000001")).status,
    404,
  );
  assert.equal(
    (await get(env, "/v1/bot/games/bot-game-test-000001?mode=test", true))
      .status,
    200,
  );
  assert.equal(
    (await (await get(env, playerPath + "&mode=test", true)).json())
      .games_played,
    1,
  );
  const other = "third_collector_key_abcdefghijklmnopqrstuvwxyz0123456789";
  env.db
    .prepare("INSERT INTO ingestion_keys(id,token_hash) VALUES(?,?)")
    .run("other", await digest(other));
  const url = "https://w3ladder.net" + playerPath + "&mode=test";
  assert.equal(
    (
      await worker.fetch(
        new Request(url, { headers: { Authorization: "Bearer " + other } }),
        env,
      )
    ).status,
    404,
  );
  assert.deepEqual(
    (await (await get(env, "/v1/bot/players")).json()).players,
    [],
  );
  assert.deepEqual(await (await get(env, "/v1/summary")).json(), {
    ranked_players: 0,
    w3c_ranked_players: 0,
    validated_matches: 0,
    pending_matches: 0,
  });
});

test("only explicit actual game starts with valid humans, dates and regions are accepted", async (t) => {
  const env = await environment(t);
  for (const change of [
    { event: "lobby_join" },
    { event: "countdown" },
    { event: "cancelled" },
    { game_id: "short" },
    { bot_id: "bad/id" },
    { players: [] },
    {
      players: Array.from({ length: 25 }, (_, slot) => ({
        slot,
        battletag: `Name${slot}#1234`,
      })),
    },
    { started_at: "2026-02-30T00:00:00Z" },
    { started_at: "2026-01-01" },
    { started_at: "2999-01-01T00:00:00Z" },
    { players: [{ slot: 0, battletag: "Alpha" }] },
    { players: [{ slot: 0, battletag: "Alpha#1234", role: "computer" }] },
    {
      players: [
        { slot: 0, battletag: "Alpha#1234", battle_net_region: "constructor" },
      ],
    },
    {
      players: [
        { slot: 0, battletag: "Alpha#1234", battle_net_region: ["eu"] },
      ],
    },
    {
      players: [
        { slot: 0, battletag: "Alpha#1234", battle_net_region: "unknown" },
      ],
    },
    { game_name: "\nBad" },
    { mode: "ranked" },
    {
      players: [
        { slot: 0, battletag: "Alpha#1234" },
        { slot: 1, battletag: "alpha#1234" },
      ],
    },
  ])
    assert.equal(
      (await post(env, game(change))).status,
      400,
      JSON.stringify(change),
    );
  assert.equal(
    env.db.prepare("SELECT COUNT(*) AS n FROM bot_games").get().n,
    0,
  );
  assert.equal(
    (await worker.fetch(request("/v1/bot/games", "POST", game()), env)).status,
    401,
  );
  assert.equal(
    (
      await post(
        env,
        game({
          players: Array.from({ length: 24 }, (_, slot) => ({
            slot,
            battletag: `Name${slot}#1234`,
          })),
        }),
      )
    ).status,
    201,
  );
  const unknown = await (
    await get(env, "/v1/bot/player?battletag=Name0%231234")
  ).json();
  assert.equal(unknown.region_label, null);
  assert.equal(unknown.region_source, "unknown");
  for (const q of [
    "limit=101",
    "limit=-1",
    "bot_id=bad/id",
    "mode=private",
    "after=bad",
  ])
    assert.equal((await get(env, "/v1/bot/players?" + q)).status, 400);
});

test("failed storage rolls back whole game, then a retry records it once", async (t) => {
  const env = await environment(t);
  env.db.exec(
    "CREATE TRIGGER fail_bot_storage BEFORE INSERT ON bot_game_players WHEN NEW.slot=1 BEGIN SELECT RAISE(ABORT,'injected storage failure'); END;",
  );
  assert.equal((await post(env, game())).status, 503);
  for (const table of ["bots", "bot_games", "bot_game_players", "players"])
    assert.equal(
      env.db.prepare("SELECT COUNT(*) AS n FROM " + table).get().n,
      0,
    );
  env.db.exec("DROP TRIGGER fail_bot_storage");
  assert.equal((await post(env, game())).status, 201);
  assert.equal((await post(env, game())).status, 200);
  assert.equal((await (await get(env, playerPath)).json()).games_played, 1);
  env.db.exec("UPDATE ingestion_keys SET enabled=0");
  assert.equal((await post(env, game())).status, 401);
});
