import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
import { activeBans } from "../src/game-bans.js";
import { environment, request, send, registration } from "./helpers.js";
import { ApiError, json } from "../src/http.js";
import { webRoute } from "../src/web-router.js";
import { fixture, webRequest } from "./web-auth-helpers.js";

async function call(env, path, options = {}) {
  const req = webRequest(path, options);
  try {
    return await webRoute(req, env, env.DB, new URL(req.url));
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return json({ error: error.message }, error.status);
  }
}

const DAY = 86400000;
let n = 0;
function punish(env, target, days, { platform = "bnet", ago = 0, cancelled = false, game = "survival-chaos" } = {}) {
  const now = Date.now();
  env.db.prepare(`INSERT INTO web_mod_punishments(key,game_id,platform,target,step,days,by_id,until,created_at,cancelled_at)
    VALUES(?,?,?,?,0,?,NULL,0,?,?)`).run("k" + ++n, game, platform, target, days, now - ago, cancelled ? now : null);
}
const bans = async (env, authenticated = true) => worker.fetch(request("/v1/bans", "GET", undefined, authenticated), env);
const session = (env, id, mode = "ranked") =>
  send(env, "/v1/ladder/sessions", { ...registration(id, mode), map_name: "Survival Chaos Reforged Rank" });
const rows = (env, table, id) => env.db.prepare(`SELECT COUNT(*) AS n FROM ${table} WHERE match_id=?`).get(id).n;

test("the ban list: running W3Battle bans only, one row a player, the latest end, for collectors only", async (t) => {
  const e = await environment(t);
  punish(e, "Run#1111", 3, { ago: DAY });                  // two days left
  punish(e, "run#1111", 7, { ago: 2 * DAY });              // same player, other case, ends later
  punish(e, "Over#1111", 1, { ago: DAY + 1 });             // ended a millisecond ago
  punish(e, "Warn#1111", 0);                               // a warning bans nobody
  punish(e, "Gone#1111", 7, { cancelled: true });          // taken back
  punish(e, "Champ#1111", 30, { platform: "w3c" });        // W3Champions bans are W3Champions'
  punish(e, "Other#1111", 7, { game: "other-game" });      // another game's moderation
  punish(e, "Ever#1111", -1, { ago: 400 * DAY });          // permanent
  assert.equal((await bans(e, false)).status, 401);
  const response = await bans(e);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("Cache-Control"), /no-store/);
  const body = await response.json();
  assert.ok(Math.abs(body.now - Date.now()) < 60000);
  assert.deepEqual(body.bans.map((b) => [b.battletag.toLowerCase(), b.until === null]), [["ever#1111", true], ["run#1111", false]]);
  const run = body.bans.find((b) => b.battletag.toLowerCase() === "run#1111");
  assert.ok(Math.abs(run.until - (Date.now() + 5 * DAY)) < 60000, "the latest end of the two");
  assert.deepEqual((await activeBans(e.DB, Date.now(), "survival-chaos", ["RUN#1111", "Nobody#1"])).length, 1);
});

test("a ranked session or match with a banned player is refused and leaves nothing behind", async (t) => {
  const e = await environment(t);
  // Issued before the ban: its retry still answers with the ticket.
  const before = await session(e, "session-ban-000001");
  assert.equal(before.status, 201);
  punish(e, "gamma#1234", 1);
  const retry = await session(e, "session-ban-000001");
  assert.equal(retry.status, 200);
  assert.equal((await retry.json()).ticket, (await before.json()).ticket);

  const refused = await session(e, "session-ban-000002");
  assert.equal(refused.status, 403);
  const body = await refused.json();
  assert.equal(body.error, "player_banned");
  assert.deepEqual(body.banned.map((b) => b.battletag), ["gamma#1234"]);
  assert.equal(rows(e, "match_players", "session-ban-000002"), 0);
  assert.equal(rows(e, "ladder_sessions", "session-ban-000002"), 0);
  assert.equal(e.db.prepare("SELECT COUNT(*) AS n FROM matches WHERE id='session-ban-000002'").get().n, 0);

  // The direct registration door is closed as well; a test match is not a ladder game.
  assert.equal((await send(e, "/v1/matches", registration("match-ban-0000003"))).status, 403);
  assert.equal((await send(e, "/v1/matches", registration("match-ban-0000004", "test"))).status, 201);

  // Taken back: the player plays again.
  e.db.prepare("UPDATE web_mod_punishments SET cancelled_at=? WHERE target='gamma#1234'").run(Date.now());
  assert.equal((await session(e, "session-ban-000005")).status, 201);
});

test("a punishment given on the site reaches the bots' list and is gone once taken back", async (t) => {
  const env = await fixture(t);
  env.db.prepare("INSERT INTO matches(id,map_version) VALUES('g1','1.59b')").run();
  for (const [slot, tag] of ["alice#1234", "bob#1234"].entries()) {
    env.db.prepare("INSERT INTO players(id,battletag) VALUES(?,?)").run("pl-" + slot, tag);
    env.db.prepare("INSERT INTO match_players(match_id,player_id,slot) VALUES('g1',?,?)").run("pl-" + slot, slot);
  }
  const post = (user, name, body) => call(env, "/moderation/" + name, { method: "POST", user, body });
  const report = async () => (await (await post("alice", "report",
    { battletag: "bob#1234", platform: "bnet", reason: "leave", match: "g1", text: "Left the game in minute five." })).json()).report;
  const listed = async () => (await (await bans(env)).json()).bans.map((b) => b.battletag);

  // A warning first: nobody is kept out.
  assert.equal((await post("moderator", "punish", { id: (await report()).id })).status, 200);
  assert.deepEqual(await listed(), []);
  const second = await report();
  assert.equal((await post("moderator", "punish", { id: second.id, days: 3 })).status, 200);
  assert.deepEqual(await listed(), ["bob#1234"]);
  const id = env.db.prepare("SELECT id FROM web_mod_punishments WHERE days=3").get().id;
  const queue = await (await call(env, "/moderation/queue", { user: "admin" })).json();
  assert.ok(queue.reports.some((r) => r.punishment?.id === id));
  env.db.prepare("UPDATE web_mod_punishments SET cancelled_at=? WHERE id=?").run(Date.now(), id);
  assert.deepEqual(await listed(), []);
});
