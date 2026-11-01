import test from "node:test";
import assert from "node:assert/strict";
import { send } from "./helpers.js";
import { call, fixture } from "./web-auth-helpers.js";

const tags = ["Alpha#1234", "Beta#1234", "Gamma#1234", "Delta#1234"];
const session = (env, id, map_name, map_version) => send(env, "/v1/ladder/sessions", { match_id: id, map_name, map_version,
  packet_version: 4, mode: "ranked", players: tags.map((battletag, slot) => ({ slot, battletag, game_name: battletag.split("#")[0] })) });

test("admins choose the ranked maps and versions a lobby session accepts", async (t) => {
  const env = await fixture(t), map = "Survival Chaos Reborn 1.60 Ranked";
  const list = (await (await call(env, "/admin/ranked-maps", { user: "admin" })).json()).maps;
  assert.ok(list.some((m) => m.name === "Survival Chaos Reborn 1.59a_fix5 Ranked" && m.session === "mmr"));
  assert.equal((await session(env, "match-ranked-map-001", map, "1.60")).status, 400);

  const save = (user, maps) => call(env, "/admin/ranked-maps", { method: "POST", user, body: { maps } });
  assert.equal((await save("moderator", [])).status, 403);
  assert.equal((await save("admin", [{ name: map, versions: [], session: "mmr" }, { name: map, versions: [], session: "mmr" }])).status, 400);
  const saved = await save("admin", [...list, { name: map, versions: [" 1.60 ", "1.60"], session: "mmr" }]);
  assert.equal(saved.status, 200);
  assert.deepEqual((await saved.json()).maps.find((m) => m.name === map).versions, ["1.60"]);
  assert.equal((await session(env, "match-ranked-map-002", map, "1.60")).status, 201);
  assert.equal((await session(env, "match-ranked-map-003", map, "1.61")).status, 400);
  assert.equal(env.db.prepare("SELECT COUNT(*) AS n FROM web_audit WHERE action='ranked_maps'").get().n, 1);
});
