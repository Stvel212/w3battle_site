import test from "node:test";
import assert from "node:assert/strict";
import { Script } from "node:vm";
import worker from "../src/worker.js";
import { client } from "../src/site-client.js";
import { VERSION } from "../src/http.js";
import { environment, request, send, registration, ballot } from "./helpers.js";

test("the lobby-admin roster answers a collector key, not the open internet", async (t) => {
  const e = await environment(t);
  assert.equal((await worker.fetch(request("/v1/lobby-admins"), e)).status, 401);
  assert.equal(
    (await (await worker.fetch(request("/v1/lobby-admins"), e)).json()).error,
    "collector_authentication_required",
  );
  const response = await worker.fetch(
    request("/v1/lobby-admins", "GET", undefined, true),
    e,
  );
  assert.equal(response.status, 200);
  // A shared cache must never hold a roster of privileged accounts.
  assert.equal(response.headers.get("Cache-Control"), "private, max-age=60");
  assert.ok(Array.isArray((await response.json()).battletags));
});
test("health requires current schema and distinguishes server readiness from map transport", async (t) => {
  const e = await environment(t);
  const data = await (await worker.fetch(request("/health"), e)).json();
  assert.equal(data.schema, 20);
  assert.equal(data.mmr_model, "winner-pool-v2");
  assert.equal(data.initial_mmr, 1500);
  assert.equal(data.bot_reporting, "collector_ready");
  assert.equal(data.ranked_reporting, "collector_ready");
  assert.equal(data.map_transport, "not_connected");
  assert.equal((await worker.fetch(request("/health"), {})).status, 503);
});
test("leaderboard ties, full BattleTag lookup and history use actual ranked results", async (t) => {
  const e = await environment(t);
  for (let game = 0; game < 10; game++) {
    const id = "match-ranked-000" + game;
    await send(e, "/v1/matches", registration(id));
    for (let slot = 0; slot < 4; slot++)
      await send(e, "/v1/reports", ballot(slot, id));
    if (game < 2) {
      const before = await (await worker.fetch(request("/v1/leaderboard"), e)).json();
      assert.deepEqual(before.players, []);
      const unranked = await (await worker.fetch(request("/v1/players?battletag=Alpha%231234"), e)).json();
      assert.equal(unranked.rank, null);
    }
  }
  const data = await (await worker.fetch(request("/v1/leaderboard"), e)).json();
  assert.deepEqual(
    data.players.map((p) => p.rank),
    [1, 2, 2, 2],
  );
  const p = await (
    await worker.fetch(request("/v1/players?battletag=alpha%231234"), e)
  ).json();
  assert.equal(p.battletag, "Alpha#1234");
  assert.equal(p.winrate, 100);
  assert.equal(p.games, 10);
  assert.equal(p.rank, 1);
  assert.equal(p.matches[0].result, "WIN");
  const matches = await (await worker.fetch(request("/v1/matches"), e)).json();
  assert.equal(matches.matches[0].winner, "Alpha#1234");
});
test("public reads, redirects, HEAD, limits and content types remain bounded", async (t) => {
  const e = await environment(t);
  for (const path of [
    "/v1/leaderboard?limit=1000",
    "/v1/matches?limit=-1",
    "/v1/players?battletag=Missing",
  ])
    assert.equal((await worker.fetch(request(path), e)).status, 400);
  assert.equal(
    (await worker.fetch(request("/v1/players?battletag=Missing%231234"), e))
      .status,
    404,
  );
  assert.equal(
    await (await worker.fetch(request("/health", "HEAD"), e)).text(),
    "",
  );
  assert.equal(
    await (
      await worker.fetch(request("/v1/matches/invalid", "HEAD"), e)
    ).text(),
    "",
  );
  const redirect = await worker.fetch(
    new Request("https://www.w3ladder.net/a?q=b"),
    e,
  );
  assert.equal(redirect.status, 308);
  assert.equal(redirect.headers.get("Location"), "https://w3ladder.net/a?q=b");
  assert.equal(
    (await worker.fetch(request("/v1/reports", "PROPFIND"), e)).status,
    405,
  );
  const page = await worker.fetch(request("/"), e);
  assert.match(
    page.headers.get("Content-Security-Policy"),
    /script-src 'self'/,
  );
  assert.match(await page.text(), /W3Ladder/);
  new Script(client);
  assert.match(
    (await worker.fetch(request("/app.js"), e)).headers.get("Content-Type"),
    /javascript/,
  );
});
