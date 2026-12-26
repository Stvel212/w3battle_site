import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/worker.js";
import { ladderPlayers } from "../src/queries.js";
import { environment, keptTables, request, send } from "./helpers.js";

const tags = ["Alpha#1234", "Beta#1234", "Gamma#1234", "Delta#1234", "Echo#1234"];
const rankedPlayers = (e) => { for (let n = 0; n < tags.length; n++)
  e.db.prepare("INSERT INTO players(id,battletag,wins,losses,mmr,mmr_games) VALUES(?,?,?,?,?,10)")
    .run("player-" + n, tags[n], 10 - n, n, 1500 - n); };
const observing = (e) => async (id, time, players, mode) => {
  const response = await send(e, "/v1/bot/games", {
    event: "game_started", game_id: id, bot_id: "test-site-bot", bot_name: "Test bot",
    game_name: "Survival Chaos", map_name: "Survival Chaos Reborn", map_version: "1.59",
    started_at: time, ...(mode ? { mode } : {}),
    players: players.map((p, slot) => ({ slot, ...p })),
  });
  assert.equal(response.status, 201, await response.text());
};

test("regional standings filter before limiting and retain global ranks", async (t) => {
  const e = await environment(t), observe = observing(e);
  rankedPlayers(e);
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

test("a player's region is that of the last hosted game, in whatever order the games come in", async (t) => {
  const e = await environment(t), observe = observing(e), region = async () => (await ladderPlayers(e.DB, "ladder"))[0].battle_net_region;
  rankedPlayers(e);
  const alpha = (code) => [{ battletag: tags[0], ...(code && { battle_net_region: code }) }];
  await observe("regional-game-0002", "2026-01-02T12:00:00Z", alpha("kr"));
  await observe("regional-game-0001", "2026-01-01T12:00:00Z", alpha("eu"));
  assert.equal(await region(), "kr", "an older game that comes late changes nothing");
  await observe("regional-game-0003", "2026-01-02T12:00:00Z", alpha("us"));
  assert.equal(await region(), "us", "of two games of one moment the later id");
  await observe("regional-game-0004", "2026-01-04T12:00:00Z", alpha());
  await observe("regional-test-0005", "2026-01-05T12:00:00Z", alpha("cn"), "test");
  assert.equal(await region(), "us", "a game that does not know the region, or a test, does not count");
  // The site changes no game that has been written; the triggers keep up with it all the same.
  e.db.exec("UPDATE bot_games SET is_test=0 WHERE id='regional-test-0005'");
  assert.equal(await region(), "cn");
  e.db.exec("UPDATE bot_game_players SET role='observer' WHERE game_id='regional-test-0005'");
  assert.equal(await region(), "us");
  e.db.exec("DELETE FROM bot_game_players WHERE game_id='regional-game-0003'");
  assert.equal(await region(), "kr");
});

test("the ranking does not look through the hosted games, and the migration finds the last of those there are", async (t) => {
  const e = await environment(t, { through: "0119" }), asked = [];
  rankedPlayers(e);
  e.db.exec("INSERT INTO bots(id,name,collector_id) VALUES('bot','Bot','test')");
  for (const [id, at, region] of [["a", "2026-01-02", "kr"], ["b", "2026-01-01", "eu"], ["c", "2026-01-03", null]]) {
    e.db.prepare("INSERT INTO bot_games(id,bot_id,game_name,map_name,started_at,payload_hash) VALUES(?,'bot','Lobby','Survival Chaos Reborn',?,?)")
      .run(id, at + "T12:00:00.000Z", "a".repeat(64));
    e.db.prepare("INSERT INTO bot_game_players(game_id,player_id,slot,display_name,role,battle_net_region) VALUES(?,'player-0',0,'Alpha','player',?)").run(id, region);
  }
  e.db.exec(readFileSync(new URL("../migrations/0120_rows_read.sql", import.meta.url), "utf8"));
  keptTables(e.db);
  const players = await ladderPlayers({ prepare: (sql) => { asked.push(sql); return e.DB.prepare(sql); } }, "ladder");
  assert.deepEqual(players.map((p) => p.battle_net_region), ["kr", null, null, null, null]);
  const plan = asked.flatMap((sql) => e.db.prepare("EXPLAIN QUERY PLAN " + sql).all().map((row) => row.detail)).join("\n");
  assert.match(plan, /SEARCH player_regions USING/);
  assert.doesNotMatch(plan, /bot_game/);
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
