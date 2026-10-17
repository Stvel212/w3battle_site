import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
import { environment, request } from "./helpers.js";

test("ranking uses exact MMR, excludes provisional games, and preserves legacy profile responses", async (t) => {
  const e = await environment(t);
  for (const [id, wins, losses, mmr, games] of [
    ["Leader", 2, 1, 1500.2, 10], ["Tied", 4, 2, 1500.2, 10],
    ["Veteran", 30, 30, 900, 100], ["New", 2, 0, 9999, 9],
    ["Low", 666, 334, 1500.1, 200],
  ]) e.db.prepare("INSERT INTO players(id,battletag,wins,losses,mmr,mmr_games) VALUES(?,?,?,?,?,?)")
      .run(id, id + "#1234", wins, losses, mmr, games);
  const get = async (path) => (await worker.fetch(request(path), e)).json();
  const list = await get("/v1/leaderboard");
  assert.deepEqual(list.players.map((p) => [p.battletag, p.rank]), [
    ["Leader#1234", 1], ["Tied#1234", 1], ["Low#1234", 3], ["Veteran#1234", 4],
  ]);
  for (const player of list.players) {
    const detail = await get("/v1/players?battletag=" + encodeURIComponent(player.battletag));
    assert.equal(detail.rank, player.rank);
  }
  assert.equal((await get("/v1/players?battletag=New%231234")).rank, null);
  assert.equal((await get("/v1/summary")).ranked_players, 4);
  const snapshot = await get("/v1/profiles?" + new URLSearchParams([
    ["battletag", "tied#1234"], ["battletag", "New#1234"],
    ["battletag", "Missing#1234"], ["battletag", "Veteran#1234"],
  ]));
  assert.deepEqual(snapshot, { version: 1, minimum_games: 3, players: [
    {slot: 0, battletag: "tied#1234", wins: 4, losses: 2, rank: 1},
    {slot: 1, battletag: "New#1234", wins: 2, losses: 0, rank: null},
    {slot: 2, battletag: "Missing#1234", wins: 0, losses: 0, rank: null},
    {slot: 3, battletag: "Veteran#1234", wins: 30, losses: 30, rank: 4},
  ]});
});

test("roster lookup requires exactly four unique full BattleTags", async (t) => {
  const e = await environment(t);
  for (const tags of [[], ["A#1234"], Array(4).fill("A#1234"),
    ["A#1234", "a#1234", "B#1234", "C#1234"],
    ["A#1234", "B#1234", "C#1234", "Missing"]]) {
    const url = "/v1/profiles?" + new URLSearchParams(tags.map((tag) => ["battletag", tag]));
    assert.equal((await worker.fetch(request(url), e)).status, 400);
  }
});
