import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
import { timelineView } from "../src/match-timeline.js";
import { decodeFragment } from "../src/timeline-wire.js";
import { environment, registration, send, request, scores } from "./helpers.js";
import { timelinePackets, events, digits } from "./timeline-fixture.js";

async function session(e, mode = "ranked") {
  const r = await send(e, "/v1/ladder/sessions", { ...registration("timeline-test-001", mode), map_name: "Survival Chaos Reforged Rank" });
  assert.equal(r.status, 201);
  return r.json();
}
const part = (e, s, packet, slot = 0) => send(e, "/v1/ladder/receipts", {
  version: 5, event: "timeline", ticket: s.ticket, slot, ...packet,
});
async function eligible(e, s, slot = 0) {
  for (const event of ["s", "w0"]) assert.ok((await send(e, "/v1/ladder/receipts", { ticket: s.ticket, slot, event })).status < 300);
}
const get = async (e, path) => (await worker.fetch(request(path), e)).json();
const day = () => "/exports/daily/" + new Date().toISOString().slice(0, 10) + ".json";

test("r5 encodes every type, exact rawcode and 10ms time, within native path limits", () => {
  const input = events(), packets = timelinePackets(input);
  assert.equal(packets.length, 33);
  const decoded = packets.flatMap((p) => decodeFragment(p.header, p.payload).events);
  assert.equal(decoded.length, input.length);
  assert.deepEqual(decoded.map(({ slot, id, time }) => ({ slot, id, time })), input.map(({ slot, id, time }) => ({ slot, id, time })));
  for (const p of packets) {
    const host = `r5-0-0.${p.header}.${p.payload.slice(0,55)}.${p.payload.slice(55,110)}.${p.payload.slice(110)}.0123456789abcde.results.w3battle.net`;
    assert.ok(host.length <= 253);
    assert.ok(host.split(".").every((l) => l.length <= 63));
    assert.ok(("\\\\" + host + "\\ladder\\history.wav").length < 260);
  }
  for (const n of [0, 1, 15, 16, 4095]) {
    const rows = timelinePackets(events(n)).map((p) => ({ ...p, sender_slot: 0 }));
    assert.equal(timelineView(rows).status, "complete");
    assert.equal(timelineView(rows).events.length, n);
  }
});

test("missing parts survive disconnect; other eligible players complete them without changing scores", async (t) => {
  const e = await environment(t), s = await session(e), packets = timelinePackets(events(31));
  await eligible(e, s, 0); await eligible(e, s, 1);
  const before = scores(e);
  const index = await get(e, "/exports/daily/index.json");
  assert.equal((await part(e, s, packets[2])).status, 201);
  let m = (await get(e, day())).matches[0];
  assert.equal(m.timeline.status, "partial");
  assert.deepEqual(m.timeline.missing_parts, [0, 1]);
  assert.equal(m.timeline.events[0].sequence, 30);
  assert.equal((await part(e, s, packets[0], 1)).status, 201);
  assert.equal((await part(e, s, packets[1], 1)).status, 201);
  m = (await get(e, day())).matches[0];
  assert.equal(m.timeline.status, "complete");
  assert.equal(m.timeline.events.length, 31);
  assert.deepEqual(m.timeline.reporters, [0, 1]);
  assert.equal((await part(e, s, packets[1], 1)).status, 200);
  assert.deepEqual(scores(e), before);
  assert.ok((await get(e, "/exports/daily/index.json")).revision > index.revision);
  assert.ok(!JSON.stringify(m).includes(s.ticket));
});

test("history arriving before start and WIN stays hidden until sender becomes eligible", async (t) => {
  const e = await environment(t), s = await session(e);
  await part(e, s, timelinePackets(events(2))[0]);
  assert.deepEqual(scores(e).map((p) => [p.wins, p.losses]), [[0,0],[0,0],[0,0],[0,0]]);
  await send(e, "/v1/ladder/receipts", { ticket: s.ticket, slot: 0, event: "s" });
  assert.equal((await get(e, day())).matches[0].timeline.status, "missing");
  await eligible(e, s);
  assert.equal((await get(e, day())).matches[0].timeline.status, "complete");
});

test("conflicts and corrupted checksums never publish a fabricated complete history", async (t) => {
  const e = await environment(t), s = await session(e), packets = timelinePackets(events(16));
  await eligible(e, s);
  await part(e, s, packets[0]);
  const changed = { ...packets[0], payload: "1" + packets[0].payload.slice(1) };
  assert.equal((await part(e, s, changed)).status, 409);
  await part(e, s, packets[1]);
  assert.equal((await get(e, day())).matches[0].timeline.status, "conflicting");
  const rows = packets.map((p) => ({ ...p, sender_slot: 0 }));
  rows[0].payload = changed.payload;
  assert.equal(timelineView(rows).status, "conflicting");
  const other = timelinePackets(events(17)).map((p) => ({ ...p, sender_slot: 1 }));
  assert.equal(timelineView([...rows, ...other]).status, "conflicting");
});

test("overflow, bad padding, unknown types, invalid counts and expiry are explicit", async (t) => {
  const p = timelinePackets(events(2))[0];
  assert.equal(timelineView([{ ...p, header: p.header.slice(0,13)+"1", sender_slot: 0 }]).status, "truncated");
  assert.throws(() => decodeFragment(p.header, p.payload.slice(0,-1)+"1"));
  assert.throws(() => decodeFragment(p.header.slice(0,4)+digits(4096,3)+p.header.slice(7),p.payload));
  assert.throws(() => decodeFragment("vv"+p.header.slice(2),p.payload));
  const unknown = timelinePackets([{slot:0,type:31,id:"hfoo",time:0}])[0];
  assert.throws(() => decodeFragment(unknown.header,unknown.payload));
  const e = await environment(t), s = await session(e);
  assert.equal((await part(e, s, p, 4)).status, 400);
  assert.equal((await part(e, {ticket:"000000000000000"}, p)).status, 404);
  e.db.prepare("UPDATE ladder_sessions SET expires_at=0").run();
  assert.equal((await part(e,s,p)).status,410);
});

test("private tests never enter the public daily export", async(t) => {
  const e=await environment(t), s=await session(e,"test");
  await eligible(e,s); await part(e,s,timelinePackets(events(2))[0]);
  assert.equal((await get(e,day())).total_matches,0);
});

test("r6 preserves generated IDs with punctuation and merges multiple senders", async(t) => {
  const input=events(491).map((e,i)=>({...e,id:["AM0{","x1!~","A19C","!!!!"][i%4]}));
  const packets=timelinePackets(input,0,6);
  assert.equal(packets.length,38);
  for(const p of packets) {
    const decoded=decodeFragment(p.header,p.payload,6);
    assert.equal(p.payload.length,156);
    const host=`r6-0-0.${p.header}.${p.payload.slice(0,52)}.${p.payload.slice(52,104)}.${p.payload.slice(104)}.0123456789abcde.results.w3battle.net`;
    assert.ok(("\\\\"+host+"\\ladder\\history.wav").length<260);
    for(const e of decoded.events) assert.equal(e.id,input[e.sequence].id);
  }
  const e=await environment(t),s=await session(e);
  await eligible(e,s,0);await eligible(e,s,1);
  for(let i=packets.length-1;i>=0;i--) assert.equal((await part(e,s,{...packets[i],version:6},i%2)).status,201);
  const m=(await get(e,day())).matches[0];
  assert.equal(m.timeline.source,'dns_r6');assert.equal(m.timeline.status,'complete');
  assert.deepEqual(m.timeline.events.map(e=>e.id),input.map(e=>e.id));
  const max=timelinePackets(events(4095),0,6).map(p=>({...p,version:6,sender_slot:0}));
  assert.equal(timelineView(max).events.length,4095);
  const bad={...packets[0],payload:packets[0].payload.slice(0,11)+'v'+packets[0].payload.slice(12)};
  assert.throws(()=>decodeFragment(bad.header,bad.payload,6));
});
