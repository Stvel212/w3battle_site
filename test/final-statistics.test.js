import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
import { decodeFinalStatistics } from "../src/final-statistics.js";
import { environment, registration, send, request, scores } from "./helpers.js";
import { timelinePackets, events } from "./timeline-fixture.js";

// Independent whole-integer encoder; the map streams one bit at a time.
function packet(duration = 120, race = "A19C") {
  let bits = 0n, offset = 0n;
  const put = (n, width) => { bits |= BigInt(n) << offset; offset += BigInt(width); };
  const raw = (value) => {
    const alphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    put(value ? [...value].reduce((n, c) => n * 62 + alphabet.indexOf(c), 0) + 1 : 0, 24);
  };
  put(0, 2); put(duration, 17);
  for (let slot = 0; slot < 4; slot++) {
    [race, "halt", "nefm", "A0AE", "A24P"].forEach(raw);
    put(slot + 1, 3); put(duration - slot * 10, 17); put(1, 2);
    ["A190", race, null].forEach(raw);
  }
  assert.equal(offset, 875n);
  return Array.from({ length: 175 }, (_, n) =>
    "0123456789abcdefghijklmnopqrstuv"[Number((bits >> BigInt(5 * n)) & 31n)]).join("");
}
async function session(e) {
  const r = await send(e, "/v1/ladder/sessions", { ...registration("final-stats-test01"),
    map_name: "Survival Chaos Reforged Rank" });
  assert.equal(r.status, 201);
  return r.json();
}
const final = (e, s, slot = 0, payload = packet(), country) => send(e, "/v1/ladder/receipts", {
  version: 4, event: "final", ticket: s.ticket, slot, payload, country,
});
const event = (e, s, slot, event) => send(e, "/v1/ladder/receipts", { ticket: s.ticket, slot, event });

test("r4 attaches a country only to its sender while persisting all four final statistics", async t => {
  const e = await environment(t), s = await session(e);
  const response = await final(e, s, 2, packet(), {
    code: "FR", source: "dns_ecs", observed_at: Math.floor(Date.now() / 1000),
  });
  assert.equal(response.status, 201);
  const rows = e.db.prepare("SELECT p.battletag,c.country_code FROM player_countries c JOIN players p ON p.id=c.player_id").all();
  assert.equal(rows.length, 1);
  assert.equal(rows[0].battletag, "Gamma#1234");
  assert.equal(rows[0].country_code, "FR");
  assert.equal(e.db.prepare("SELECT count(*) AS n FROM match_statistics").get().n, 1);
});

test("one r4 question encodes the complete card losslessly within DNS limits", () => {
  for (const race of ["A19C", "zzzz", "0000", "ZZZZ", "aB9z"]) {
    const encoded = packet(86400, race), decoded = decodeFinalStatistics(encoded);
    assert.equal(encoded.length, 175);
    assert.equal(decoded.duration_ms, 86400000);
    assert.equal(decoded.players[0].race, race);
    assert.deepEqual(decoded.players[0].bonus, ["halt", "nefm"]);
    assert.deepEqual(decoded.players[0].reroll_races, [race]);
    const hostname = `r4-0-0.${encoded.slice(0,59)}.${encoded.slice(59,117)}.${encoded.slice(117)}.0123456789abcde.results.w3ladder.net`;
    assert.ok(hostname.length <= 253);
    assert.ok(hostname.split(".").every((label) => label.length <= 63));
  }
  for (const invalid of ["", packet().slice(1), "z".repeat(175), "v".repeat(175), packet(86401)])
    assert.throws(() => decodeFinalStatistics(invalid));
});

test("one final packet persists WIN and all stats even when start arrives later", async (t) => {
  const e = await environment(t), s = await session(e);
  const r = await final(e, s);
  assert.equal(r.status, 201);
  assert.equal(e.db.prepare("SELECT count(*) AS n FROM match_statistics").get().n, 1);
  assert.equal(e.db.prepare("SELECT event FROM ladder_receipts").get().event, "w0");
  assert.equal((await r.json()).match.statistics.status, "missing");
  const start = await event(e, s, 0, "s"), m = (await start.json()).match;
  assert.equal(m.players[0].reported_result, "WIN");
  assert.equal(m.statistics.source, "dns_r4");
  assert.equal(m.statistics.players.length, 4);
  // Player can now disappear: no subsequent packet is needed to complete the card.
  const day = new Date().toISOString().slice(0, 10);
  const exported = await (await worker.fetch(request(`/exports/daily/${day}.json`), e)).json();
  assert.equal(exported.matches[0].survivalchaos.players[0].race, "A19C");
  assert.equal((await final(e, s)).status, 200);
});

test("early loser reports and final bundles agree, four senders score once", async (t) => {
  const e = await environment(t), s = await session(e);
  for (let slot = 0; slot < 4; slot++) await event(e, s, slot, "s");
  await event(e, s, 1, "l");
  for (const slot of [1, 3, 2, 0]) assert.equal((await final(e, s, slot)).status, 201);
  assert.equal(e.db.prepare("SELECT status FROM matches").get().status, "validated");
  assert.deepEqual(scores(e).map(p => [p.wins,p.losses]), [[1,0],[0,1],[0,1],[0,1]]);
  for (let slot = 0; slot < 4; slot++) assert.equal((await final(e, s, slot)).status, 200);
  assert.equal(e.db.prepare("SELECT count(*) AS n FROM report_conflicts").get().n, 0);
  assert.equal(scores(e)[0].wins, 1);
});

test("invalid and conflicting bundles cannot replace a stored card or forge a new result", async (t) => {
  const e = await environment(t), s = await session(e);
  assert.equal((await final(e, s, 0, "v".repeat(175))).status, 400);
  assert.equal(e.db.prepare("SELECT count(*) AS n FROM ladder_receipts").get().n, 0);
  assert.equal((await final(e, s)).status, 201);
  assert.equal((await final(e, s, 0, packet(121))).status, 409);
  assert.equal(e.db.prepare("SELECT count(*) AS n FROM ladder_receipts").get().n, 1);
  assert.equal((await final(e, s, 4)).status, 400);
  assert.equal((await final(e, { ...s, ticket: "000000000000000" })).status, 404);
  e.db.prepare("UPDATE ladder_sessions SET expires_at=0").run();
  assert.equal((await final(e, s)).status, 410);
});

test("second-phase timeline enriches the exported card without altering the immediate WIN", async (t) => {
  const e = await environment(t), s = await session(e);
  await event(e,s,0,"s");
  await final(e,s);
  const before = e.db.prepare("SELECT * FROM ladder_receipts ORDER BY event").all();
  const exportPath = `/exports/daily/${new Date().toISOString().slice(0,10)}.json`;
  const first = await worker.fetch(request(exportPath), e), etag = first.headers.get("ETag");
  const original = (await first.json()).matches[0];
  assert.equal(original.timeline.status,"missing");
  assert.ok(!("events" in original.survivalchaos.players[0]));
  const packets = timelinePackets(events(31));
  for (let i=0;i<packets.length;i++) {
    assert.equal((await send(e,"/v1/ladder/receipts",{ticket:s.ticket,slot:0,version:5,event:"timeline",...packets[i]})).status,201);
    const m = (await (await worker.fetch(request(exportPath),e)).json()).matches[0];
    assert.deepEqual(m.statistics,original.statistics);
    assert.deepEqual(e.db.prepare("SELECT * FROM ladder_receipts ORDER BY event").all(),before);
    if(i<packets.length-1) assert.ok(!("events" in m.survivalchaos.players[0]));
    else assert.equal(m.survivalchaos.players.reduce((n,p)=>n+p.events.length,0),31);
  }
  const refreshed = await worker.fetch(new Request('https://w3ladder.net'+exportPath,{headers:{'If-None-Match':etag}}),e);
  assert.equal(refreshed.status,200);
  const bad = timelinePackets([{slot:0,type:3,id:'hfoo',time:130000}])[0];
  await event(e,s,1,'s'); await final(e,s,1);
  await send(e,'/v1/ladder/receipts',{ticket:s.ticket,slot:1,version:5,event:'timeline',...bad});
  assert.equal((await (await worker.fetch(request(exportPath),e)).json()).matches[0].timeline.status,'conflicting');
});
