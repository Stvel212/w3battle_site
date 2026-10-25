import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import vm from "node:vm";
import worker from "../src/worker.js";
import { countryCodes } from "../src/player-country.js";
import { countryClient } from "../src/country-client.js";
import { timelinePackets, events } from "./timeline-fixture.js";
import { receiveReceipt } from "../src/ladder-sessions.js";
import { environment, send, request, registration } from "./helpers.js";

async function session(env, mode = "ranked", id = "country-test-0001") {
  return (await send(env, "/v1/ladder/sessions", {
    ...registration(id, mode), map_name: "Survival Chaos Reforged Rank",
  })).json();
}
const observation = (code = "FR", offset = 0) => ({
  code, source: "dns_ecs", observed_at: Math.floor(Date.now() / 1000) + offset,
});
const receipt = (s, country, extra = {}) => ({ ticket: s.ticket, slot: 0, event: "s", country, ...extra });
const rows = e => e.db.prepare("SELECT p.battletag,c.* FROM player_countries c JOIN players p ON p.id=c.player_id").all();

test("only accepted authenticated receipts enrich the sender, including peer departures", async t => {
  const e = await environment(t), s = await session(e);
  const body = receipt(s, observation(), { version: 2, slot: 2, event: "l1" });
  assert.equal((await worker.fetch(request("/v1/ladder/receipts", "POST", body), e)).status, 401);
  assert.equal((await send(e, "/v1/ladder/receipts", { ...body, ticket: "000000000000000" })).status, 404);
  assert.equal(rows(e).length, 0);
  await assert.rejects(receiveReceipt(e.DB, "other-collector", body), /session_not_found/);
  assert.equal((await send(e, "/v1/ladder/receipts", body)).status, 201);
  assert.equal(rows(e).length, 1);
  assert.equal(rows(e)[0].battletag, "Gamma#1234");
  assert.equal(rows(e)[0].country_code, "FR");
  e.db.prepare("UPDATE ladder_sessions SET expires_at=0").run();
  assert.equal((await send(e, "/v1/ladder/receipts", receipt(s, observation("US")))).status, 410);
  assert.equal(rows(e).length, 1);
});

test("r3/r5/r6 wrappers retain country metadata without copying event-player identities", async t => {
  const e = await environment(t), s = await session(e);
  for (const version of [3, 5, 6]) {
    const content = version === 3 ? { part: 0, payload: "0".repeat(100), event: "stats" } :
      { ...timelinePackets(events(2), 0, version)[0], event: "timeline" };
    const response = await send(e, "/v1/ladder/receipts", {
      ticket: s.ticket, slot: 3, version, ...content, country: observation("PL", version - 10),
    });
    assert.equal(response.status, 201);
    assert.equal(rows(e).length, 1);
    assert.equal(rows(e)[0].battletag, "Delta#1234");
    assert.equal(rows(e)[0].country_code, "PL");
  }
});

test("test matches cannot change public countries and invalid metadata never blocks a WIN", async t => {
  const e = await environment(t), s = await session(e, "test");
  await send(e, "/v1/ladder/receipts", receipt(s, observation()));
  assert.equal(rows(e).length, 0);
  const live = await session(e, "ranked", "country-live-0001");
  const invalid = [null, {}, observation("ZZ"), observation("EU"), observation("fr"),
    observation("<script>"), observation("FR", 3600), observation("FR", -100000),
    { ...observation(), source: "resolver_ip" }, { ...observation(), observed_at: "123" }];
  for (const country of invalid) {
    const result = await send(e, "/v1/ladder/receipts", receipt(live, country));
    assert.ok([200, 201].includes(result.status));
  }
  for (let slot = 0; slot < 4; slot++) {
    await send(e, "/v1/ladder/receipts", receipt(live, null, { slot }));
    await send(e, "/v1/ladder/receipts", receipt(live, observation("ZZ"), { slot, event: "w0" }));
  }
  assert.equal(e.db.prepare("SELECT status FROM matches WHERE id=?").get(live.match_id).status, "validated");
  assert.equal(rows(e).length, 0);
});

test("late ECS enrichment survives result deduplication and older observations cannot overwrite it", async t => {
  const e = await environment(t), s = await session(e);
  await send(e, "/v1/ladder/receipts", receipt(s, null));
  assert.equal((await send(e, "/v1/ladder/receipts", receipt(s, observation("FR", -10)))).status, 200);
  await send(e, "/v1/ladder/receipts", receipt(s, observation("US", -20)));
  assert.equal(rows(e)[0].country_code, "FR");
  await send(e, "/v1/ladder/receipts", receipt(s, observation("DE")));
  await send(e, "/v1/ladder/receipts", receipt(s, null));
  assert.equal(rows(e)[0].country_code, "DE");
});

test("public reads expose only country metadata and keep Battle.net regions separate", async t => {
  const e = await environment(t), s = await session(e);
  await send(e, "/v1/ladder/receipts", receipt(s, { ...observation(), ip: "1.2.3.4", subnet: "1.2.3.0/24" },
    { ip: "1.2.3.4", packet: "raw" }));
  e.db.prepare("UPDATE players SET mmr_games=3").run();
  const paths = ["/v1/leaderboard", "/v1/players?battletag=Alpha%231234", "/v1/matches", "/v1/matches/" + s.match_id];
  for (const path of paths) {
    const response = await worker.fetch(request(path), e);
    assert.equal(response.status, 200);
    const text = await response.text();
    assert.match(text, /"country_code":"FR"/);
    assert.doesNotMatch(text, /1\.2\.3|subnet|"ip"|packet/);
    if (path === "/v1/leaderboard") assert.ok(JSON.parse(text).players.every(p => p.region_label === null));
  }
  assert.deepEqual(Object.keys(rows(e)[0]).sort(), ["battletag", "country_code", "country_source", "country_observed_at", "player_id"].sort());
});

test("flags have local assets, accessible estimated-country labels and no unknown placeholder", () => {
  const element = (tag, text, className) => ({ tag, className, children: [], prepend(n) { this.children.unshift(n); } });
  const context = vm.createContext({ element, Intl });
  vm.runInContext(countryClient + ";globalThis.flag = countryFlag;globalThis.add = addCountry;", context);
  for (const code of countryCodes) {
    const flag = context.flag({ country_code: code, country_source: "dns_ecs" });
    assert.match(flag.alt, /estimated connection country/);
    const file = new URL("../public" + flag.src, import.meta.url);
    assert.ok(existsSync(file), code);
    assert.doesNotMatch(readFileSync(file, "utf8"), /<script|<foreignObject|(?:href|src)=["']https?:/i);
  }
  for (const code of [null, undefined, "ZZ", "../x", "<img>"])
    assert.equal(context.flag({ country_code: code, country_source: "dns_ecs" }), null);
  assert.equal(context.flag({ country_code: "FR", country_source: "resolver_ip" }), null);
  assert.match(context.flag({ country_code: "BR", country_source: "w3champions" }).alt, /^Brazil \(country from W3Champions\)$/);
  const node = element("span");
  assert.equal(context.add(node, {}), node);
  assert.equal(node.children.length, 0);
});
