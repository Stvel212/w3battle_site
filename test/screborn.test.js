import test from "node:test";
import assert from "node:assert/strict";
import { fillScrebornStatistics } from "../src/screborn.js";
import { matchView } from "../src/reporting.js";
import worker from "../src/worker.js";
import { environment, request } from "./helpers.js";

const now = Date.parse("2026-11-02T12:00:00Z"), w3c = "6ae6565301d5ffcb2ad8f051";
const tags = ["Molotov#2846", "Sinigame#21662", "ANIMON#2194", "xomka#2447"];
const screborn = (names = tags) => ({ id: 899, platform: "W3Champions", platformId: w3c, type: "oz", version: "1.59a",
  duration: 4210962, players: names.map((name, i) => ({ name, place: i + 1, race: "A19" + i, timeAlive: 4210000 - i,
    bonus: ["n02J", "ncb7"], bonusRandom: "ncb7", ultimate: "A0OC", aura: null,
    events: [{ id: i ? "A19" + i : "A199", type: "INITIAL_RACE", time: 0 }] })) });

async function seeded(t) {
  const e = await environment(t);
  // Seats in another order than screborn's places: the BattleTags decide.
  e.db.exec(`INSERT INTO matches(id,map_version,map_name,ranked) VALUES('w1','1.59a','Survival Chaos Reborn',1);
    INSERT INTO w3c_imports(w3c_id,match_id,number,started_at,ended_at,imported_at)
      VALUES('${w3c}','w1',1,'2026-11-01T09:00:00.000Z','2026-11-01T10:10:00.000Z',0);
    INSERT INTO players(id,battletag) VALUES('a','${tags[0]}'),('b','${tags[1]}'),('c','${tags[2]}'),('d','${tags[3]}');
    INSERT INTO match_players(match_id,player_id,slot,game_name) VALUES('w1','d',0,'x'),('w1','c',1,'x'),('w1','b',2,'x'),('w1','a',3,'x');`);
  return e;
}

test("a W3Champions game takes races and bonuses from screborn, matched by BattleTag", async (t) => {
  const e = await seeded(t), asked = [];
  let body = null;
  const fetcher = async (url) => (asked.push(url), body ? Response.json(body) : new Response("{}", { status: 404 }));
  await fillScrebornStatistics(e.DB, fetcher, now);
  assert.deepEqual(asked, ["https://api.screborn.uk/match/get/W3Champions/" + w3c]);
  assert.equal((await matchView(e.DB, "w1")).statistics.status, "missing");
  await fillScrebornStatistics(e.DB, fetcher, now + 3600000);
  assert.equal(asked.length, 1, "asked again only half a day later");
  body = screborn();
  await fillScrebornStatistics(e.DB, fetcher, now + 13 * 3600000);
  const st = (await matchView(e.DB, "w1")).statistics;
  assert.equal(st.source, "screborn");
  assert.equal(st.winner_slot, 3);
  assert.deepEqual(st.players.map((p) => [p.slot, p.race, p.place]), [[0, "A193", 4], [1, "A192", 3], [2, "A191", 2], [3, "A190", 1]]);
  assert.deepEqual(st.players[3].bonus, ["n02J", "ncb7"]);
  assert.equal(st.players[3].initial_race, "A199");
  const day = await (await worker.fetch(request("/exports/daily/2026-11-01.json"), e)).json();
  assert.equal(day.matches[0].statistics.source, "screborn", "the daily export shows them too");
  assert.equal(day.matches[0].survivalchaos.players.find((p) => p.name === tags[0]).race, "A190");
  await fillScrebornStatistics(e.DB, fetcher, now + 30 * 3600000);
  assert.equal(asked.length, 2, "a game with statistics is not asked again");
});

test("another roster or a refusal stores nothing", async (t) => {
  const e = await seeded(t);
  await fillScrebornStatistics(e.DB, async () => Response.json(screborn([...tags.slice(0, 3), "Other#1"])), now);
  await fillScrebornStatistics(e.DB, async () => new Response("slow down", { status: 429 }), now + 13 * 3600000);
  assert.equal(e.db.prepare("SELECT COUNT(*) AS n FROM screborn_statistics").get().n, 0);
  assert.equal(e.db.prepare("SELECT looked_up_at FROM screborn_lookups").get().looked_up_at, now / 1000, "the refusal is not a lookup");
});
