import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
import { environment, request, send } from "./helpers.js";

test("regional standings filter before limiting and retain global ranks", async (t) => {
  const e = await environment(t);
  const tags = ["Alpha#1234", "Beta#1234", "Gamma#1234", "Delta#1234", "Echo#1234"];
  for (let n = 0; n < tags.length; n++)
    e.db.prepare("INSERT INTO players(id,battletag,wins,losses,mmr,mmr_games) VALUES(?,?,?,?,?,10)")
      .run("player-" + n, tags[n], 10 - n, n, 1500 - n);
  const observe = async (id, time, players, mode) => {
    const response = await send(e, "/v1/bot/games", {
      event: "game_started", game_id: id, bot_id: "test-site-bot", bot_name: "Test bot",
      game_name: "Survival Chaos", map_name: "Survival Chaos Reborn", map_version: "1.59",
      started_at: time, ...(mode ? { mode } : {}),
      players: players.map((p, slot) => ({ slot, ...p })),
    });
    assert.equal(response.status, 201, await response.text());
  };
  await observe("regional-game-0001", "2026-01-01T12:00:00Z", [
    { battletag: tags[0], battle_net_region: "eu" },
    { battletag: tags[1], battle_net_region: "use" },
    { battletag: tags[2], battle_net_region: "eu" },
    { battletag: tags[3], battle_net_region: "cn", role: "observer" },
  ]);
  await observe("regional-game-0002", "2026-01-02T12:00:00Z", [
    { battletag: tags[0], battle_net_region: "kr" },
    { battletag: tags[2] },
  ]);
  await observe("regional-test-0003", "2026-01-03T12:00:00Z", [
    { battletag: tags[0], battle_net_region: "cn" },
  ], "test");
  const read = async (query) => (await worker.fetch(request("/v1/leaderboard" + query), e)).json();
  const eu = await read("?region=eu&limit=1");
  assert.equal(eu.players.length, 1);
  assert.equal(eu.players[0].battletag, tags[2]);
  assert.equal(eu.players[0].rank, 3);
  assert.equal(eu.players[0].region_label, "Europe");
  const asia = await read("?region=asia");
  assert.equal(asia.players[0].battletag, tags[0]);
  assert.equal(asia.players[0].rank, 1);
  assert.equal(asia.players[0].region_label, "Asia");
  assert.equal((await read("?region=americas")).players[0].rank, 2);
  assert.deepEqual((await read("?region=cn")).players, []);
  const unknown = (await read("?region=unknown")).players;
  assert.deepEqual(unknown.map((p) => p.rank), [4, 5]);
  assert.ok(unknown.every((p) => p.battle_net_region === null && p.region_label === null));
  assert.equal((await read("")).players.length, 5);
  for (const value of ["", "invalid", "EU", "toString", "eu%27%20OR%201=1"])
    assert.equal((await worker.fetch(request("/v1/leaderboard?region=" + value), e)).status, 400);
});

test("site assets retain safe types, caching and HEAD without a database", async () => {
  const paths = [];
  const env = { ASSETS: { fetch: async (req) => {
    paths.push(new URL(req.url).pathname);
    return new Response(req.method === "HEAD" ? null : "asset-body", {
      headers: { "Content-Type": "text/css", ETag: '"asset-version"' },
    });
  } } };
  const asset = await worker.fetch(request("/assets/site-v1.css"), env);
  assert.equal(asset.status, 200);
  assert.equal(await asset.text(), "asset-body");
  assert.equal(asset.headers.get("Content-Type"), "text/css");
  assert.equal(asset.headers.get("X-Content-Type-Options"), "nosniff");
  assert.equal(asset.headers.get("ETag"), '"asset-version"');
  assert.match(asset.headers.get("Cache-Control"), /immutable/);
  const head = await worker.fetch(request("/assets/site-v1.css", "HEAD"), env);
  assert.equal(head.status, 200);
  assert.equal(await head.text(), "");
  assert.equal(paths.length, 2);
  env.ASSETS.fetch = async () => new Response("missing", { status: 404 });
  const missing = await worker.fetch(request("/assets/missing.webp"), env);
  assert.equal(missing.status, 404);
  assert.doesNotMatch(missing.headers.get("Cache-Control") || "", /immutable/);
  assert.equal((await worker.fetch(request("/assets/site-v1.css"), {})).status, 404);
});

test("community page protects scripts and keeps the API host contract", async (t) => {
  const e = await environment(t);
  const response = await worker.fetch(request("/"), e);
  const policy = response.headers.get("Content-Security-Policy");
  assert.match(policy, /style-src 'self'/);
  assert.match(policy, /img-src 'self'/);
  // The site's own scripts and Cloudflare Web Analytics' one; nothing written into the page, nothing else.
  assert.match(policy, /script-src 'self' https:\/\/static\.cloudflareinsights\.com;/);
  assert.match(policy, /connect-src 'self' https:\/\/cloudflareinsights\.com;/);
  assert.doesNotMatch(policy, /unsafe-eval/);
  const html = await response.text();
  assert.match(html, /\/assets\/site-v1\/app-[a-f0-9]+\.js/);
  assert.match(html, /id="app"/);
  assert.doesNotMatch(html, /Shideneyu|EmberClaw|#\/shop/);
  const api = await worker.fetch(new Request("https://api.w3battle.net/"), e);
  assert.equal((await api.json()).service, "w3ladder");
});
