import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
import { environment, request, send, registration } from "./helpers.js";

const read = async (env, path) => {
  const response = await worker.fetch(request(path), env);
  assert.equal(response.status, 200);
  return response.json();
};

test("standings paginate tied ranks in deterministic order and count the filtered region", async (t) => {
  const e = await environment(t);
  for (let n = 0; n < 43; n++) {
    const id = String(n).padStart(3, "0");
    e.db.prepare("INSERT INTO players(id,battletag,wins,losses,mmr_games) VALUES(?,?,3,3,10)")
      .run("page-player-" + id, "Player" + id + "#1234");
  }
  const all = [];
  for (let page = 1; page <= 3; page++) {
    const result = await read(e, "/v1/leaderboard?limit=20&page=" + page);
    assert.deepEqual(result.pagination, { page, limit: 20, total: 43, total_pages: 3 });
    assert.equal(result.players.length, page === 3 ? 3 : 20);
    assert.ok(result.players.every(player => player.rank === 1));
    all.push(...result.players.map(player => player.id));
  }
  assert.equal(new Set(all).size, 43);
  assert.deepEqual(all, [...all].sort());
  const response = await send(e, "/v1/bot/games", {
    event: "game_started", game_id: "region-pagination-001", bot_id: "pagination-test", bot_name: "Test",
    game_name: "Pagination", map_name: "Survival Chaos Reborn", map_version: "1.59",
    started_at: "2026-01-01T12:00:00Z",
    players: [40, 41, 42].map((n, slot) => ({ slot, battletag: "Player0" + n + "#1234", battle_net_region: "eu" })),
  });
  assert.equal(response.status, 201);
  const regional = await read(e, "/v1/leaderboard?region=eu&limit=2&page=2");
  assert.deepEqual(regional.pagination, { page: 2, limit: 2, total: 3, total_pages: 2 });
  assert.equal(regional.players[0].battletag, "Player042#1234");
  assert.equal(regional.players[0].rank, 1);
  const beyond = await read(e, "/v1/leaderboard?region=eu&limit=2&page=999999");
  assert.deepEqual(beyond, regional);
});

test("public history reaches all older games and excludes test and unstarted matches from its total", async (t) => {
  const e = await environment(t);
  const ids = [];
  for (let n = 0; n < 23; n++) {
    const id = "pagination-game-" + String(n).padStart(3, "0");
    ids.push(id);
    const response = await send(e, "/v1/bot/games", {
      event: "game_started", game_id: id, bot_id: "pagination-test", bot_name: "Test",
      game_name: "Pagination " + n, map_name: "Survival Chaos Reborn", map_version: "1.59",
      started_at: "2026-01-01T12:00:00Z", players: registration().players,
    });
    assert.equal(response.status, 201);
  }
  await send(e, "/v1/matches", registration("pagination-not-started"));
  await send(e, "/v1/bot/games", {
    event: "game_started", game_id: "pagination-test-game", bot_id: "pagination-test", bot_name: "Test",
    game_name: "Test", map_name: "Survival Chaos Reborn", map_version: "1.59", mode: "test",
    started_at: "2026-01-02T12:00:00Z", players: registration().players,
  });
  const first = await read(e, "/v1/matches?limit=20");
  const last = await read(e, "/v1/matches?limit=20&page=2");
  assert.deepEqual(last.pagination, { page: 2, limit: 20, total: 23, total_pages: 2 });
  assert.equal(first.matches.length, 20);
  assert.equal(last.matches.length, 3);
  assert.deepEqual([...first.matches, ...last.matches].map(match => match.id), ids.reverse());
  assert.equal(last.matches[0].players.length, 4);
  assert.deepEqual(await read(e, "/v1/matches?limit=20&page=99"), last);
});

test("player history supports older pages without changing profile totals or including unranked games", async (t) => {
  const e = await environment(t);
  for (let n = 0; n < 12; n++)
    assert.equal((await send(e, "/v1/matches", registration("profile-pagination-" + String(n).padStart(3, "0")))).status, 201);
  await send(e, "/v1/matches", registration("profile-pagination-test", "test"));
  const path = "/v1/players?battletag=Alpha%231234";
  const first = await read(e, path);
  const last = await read(e, path + "&page=2");
  assert.deepEqual(last.pagination, { page: 2, limit: 10, total: 12, total_pages: 2 });
  assert.equal(first.matches.length, 10);
  assert.equal(last.matches.length, 2);
  assert.equal(new Set([...first.matches, ...last.matches].map(match => match.id)).size, 12);
  for (const key of ["battletag", "wins", "losses", "games", "rank", "winrate"])
    assert.equal(last[key], first[key]);
});

test("pagination rejects invalid inputs and represents empty collections and oversized pages consistently", async (t) => {
  const e = await environment(t);
  await send(e, "/v1/matches", registration());
  for (const endpoint of ["/v1/leaderboard?", "/v1/matches?", "/v1/players?battletag=Alpha%231234&"]) {
    for (const page of ["", "0", "-1", "1.5", "01", "1000000", "abc", "1%20OR%201=1"])
      assert.equal((await worker.fetch(request(endpoint + "page=" + page), e)).status, 400);
    for (const limit of ["0", "101", "abc"])
      assert.equal((await worker.fetch(request(endpoint + "limit=" + limit), e)).status, 400);
  }
  for (const endpoint of ["/v1/leaderboard", "/v1/matches"]) {
    const result = await read(e, endpoint + "?page=10&limit=20");
    assert.deepEqual(result.pagination, { page: 1, limit: 20, total: 0, total_pages: 1 });
  }
});

test("the list of matches and a profile read the rows they show, not every match there is", async (t) => {
  const e = await environment(t), { prepare } = e.DB, asked = [];
  for (let n = 0; n < 3; n++)
    assert.equal((await send(e, "/v1/matches", registration("read-few-rows-" + String(n).padStart(3, "0")))).status, 201);
  e.db.exec("UPDATE matches SET status='void'; INSERT INTO reports(match_id,player_id,result) SELECT match_id,player_id,'LOSS' FROM match_players WHERE slot=0");
  e.DB.prepare = (sql) => { asked.push(sql); return prepare(sql); };
  assert.equal((await read(e, "/v1/matches?limit=2")).pagination.total, 3);
  assert.equal((await read(e, "/v1/players?battletag=Alpha%231234")).pagination.total, 3);
  const plans = asked.filter((sql) => /^\s*(SELECT|WITH)\b/.test(sql) && /match_players|history_/.test(sql))
    .map((sql) => [sql, e.db.prepare("EXPLAIN QUERY PLAN " + sql).all().map((row) => row.detail)]);
  assert.ok(plans.length >= 4);
  // m: matches, g: bot_games, h: the games picked for the page.
  for (const [sql, plan] of plans) assert.deepEqual(plan.filter((step) => /^SCAN (m|g|mp|matches|bot_games|match_players|history_games)\b/.test(step)
    && !/USING (COVERING )?INDEX history_games_at/.test(step) || /matches_recent/.test(step)), [], sql);
});
