import test from "node:test";
import assert from "node:assert/strict";
import { fillW3cCountries } from "../src/w3c-countries.js";
import { environment } from "./helpers.js";

const day = 86400000, now = Date.parse("2026-11-01T12:00:00Z");

test("players with no country take W3Champions' flag or estimate, once a week each", async (t) => {
  const e = await environment(t), db = e.db;
  db.exec(`INSERT INTO matches(id,map_version,map_name) VALUES('m1','1.59a','Survival Chaos Reborn');
    INSERT INTO players(id,battletag) VALUES('a','Flag#1'),('b','Guess#2'),('c','Gone#3'),('d','Known#4'),('e','Idle#5'),('f','Bot#6'),('g','Watch#7');
    INSERT INTO match_players(match_id,player_id,slot,game_name) VALUES('m1','a',0,'Flag'),('m1','b',1,'Guess'),('m1','c',2,'Gone'),('m1','d',3,'Known');
    INSERT INTO bots(id,name,collector_id) VALUES('bot','Test bot','test');
    INSERT INTO bot_games(id,bot_id,game_name,map_name,started_at,payload_hash) VALUES('g1','bot','Game','Survival Chaos Reborn','2026-11-01T10:00:00.000Z','0000000000000000000000000000000000000000000000000000000000000000');
    INSERT INTO bot_game_players(game_id,player_id,slot,display_name,role) VALUES('g1','f',0,'Bot','player'),('g1','g',5,'Watch','observer');
    INSERT INTO player_countries(player_id,country_code,country_source,country_observed_at) VALUES('d','DE','dns_ecs',1);`);
  const asked = [];
  const fetcher = async (url) => {
    const tag = decodeURIComponent(url.split("/").pop());
    asked.push(tag);
    if (tag === "Gone#3") return new Response("not found", { status: 404 });
    return Response.json(tag === "Flag#1" ? { countryCode: "pl", location: "RU" } : { countryCode: null, location: "UA" });
  };
  await fillW3cCountries(e.DB, fetcher, now);
  assert.deepEqual(asked.sort(), ["Bot#6", "Flag#1", "Gone#3", "Guess#2"], "players of a game (bot games too) with no country only");
  assert.deepEqual(db.prepare("SELECT player_id,country_code,country_source FROM player_countries ORDER BY player_id").all().map((r) => ({ ...r })), [
    { player_id: "a", country_code: "PL", country_source: "w3champions" },
    { player_id: "b", country_code: "UA", country_source: "w3champions" },
    { player_id: "d", country_code: "DE", country_source: "dns_ecs" },
    { player_id: "f", country_code: "UA", country_source: "w3champions" }]);
  asked.length = 0;
  await fillW3cCountries(e.DB, fetcher, now + day);
  assert.deepEqual(asked, [], "an unknown player waits a week");
  await fillW3cCountries(e.DB, fetcher, now + 8 * day);
  assert.deepEqual(asked, ["Gone#3"]);
});

test("a refusal leaves the players for the next hour", async (t) => {
  const e = await environment(t), db = e.db;
  db.exec(`INSERT INTO matches(id,map_version,map_name) VALUES('m1','1.59a','Survival Chaos Reborn');
    INSERT INTO players(id,battletag) VALUES('a','One#1');
    INSERT INTO match_players(match_id,player_id,slot,game_name) VALUES('m1','a',0,'One');`);
  await fillW3cCountries(e.DB, async () => new Response("slow down", { status: 429 }), now);
  assert.equal(db.prepare("SELECT COUNT(*) AS n FROM w3c_country_lookups").get().n, 0);
});
