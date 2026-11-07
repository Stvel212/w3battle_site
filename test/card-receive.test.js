import test from "node:test";
import assert from "node:assert/strict";
import { CARD_TABLES, decodeCardC02 } from "../src/card-c02.js";
import { environment, registration, send } from "./helpers.js";

const { RACE, AURA, ULT, BONUS } = CARD_TABLES;
const rawAlphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

// Mirror the map's c02 bit stream (wurst/Ladder/LadderStatistics.wurst).
function encodeCard(players, tail = false) {
  let bits = 0n, offset = 0n;
  const put = (n, width) => { bits |= BigInt(n) << offset; offset += BigInt(width); };
  const raw = (code) => put(code ? [...code].reduce((n, c) => n * 62 + rawAlphabet.indexOf(c), 0) + 1 : 0, 24);
  const sel = (code, table, width) => {
    if (code == null) return put(0, width);
    const i = table.indexOf(code);
    if (i >= 0) return put(i + 2, width);
    put(1, width); raw(code);
  };
  for (const p of players) {
    sel(p.race, RACE, 5);
    sel(p.bonus[0] ?? null, BONUS, 8);
    sel(p.bonus[1] ?? null, BONUS, 8);
    sel(p.aura, AURA, 6);
    sel(p.ultimate, ULT, 4);
    put(p.place - 1, 2);
    put(Math.round(p.time_alive_ms / 1000), 17);
    put(p.rerolls, 2);
    if (p.rerolls >= 1) { sel(p.initial_race, RACE, 5); sel(p.reroll_races[0], RACE, 5); }
    if (p.rerolls >= 2) sel(p.reroll_races[1], RACE, 5);
  }
  // From map 1.59b: Draconid's aspect and whether it was random, per player.
  if (tail) for (const p of players) { put(p.aspect || 0, 2); put(p.aspect_random ? 1 : 0, 1); }
  const length = Number((offset + 4n) / 5n);
  return Array.from({ length }, (_, n) =>
    "0123456789abcdefghijklmnopqrstuv"[Number((bits >> BigInt(5 * n)) & 31n)]).join("");
}

// The map splits the packet into <=25-char base32 fragments (SCLadderShortSend).
const fragments = (packet) =>
  Array.from({ length: Math.ceil(packet.length / 25) }, (_, i) => packet.slice(i * 25, i * 25 + 25));

const players = () => [0, 1, 2, 3].map((slot) => ({
  slot, race: RACE[slot], bonus: ["halt", "nefm"], aura: AURA[slot], ultimate: ULT[slot],
  place: slot + 1, time_alive_ms: (1497 - slot * 100) * 1000, rerolls: 0,
  initial_race: null, reroll_races: [],
}));

async function session(e) {
  const r = await send(e, "/v1/ladder/sessions", { ...registration("card-c02-test0001"),
    map_name: "Survival Chaos Reforged Rank" });
  assert.equal(r.status, 201);
  return r.json();
}
const frag = (e, s, slot, part, parts, payload) => send(e, "/v1/ladder/receipts",
  { version: 8, event: "card", ticket: s.ticket, slot, part, parts, payload });

test("c02 card fragments reassemble, decode and persist to match_statistics", async (t) => {
  const e = await environment(t), s = await session(e);
  const parts = fragments(encodeCard(players()));
  assert.ok(parts.length >= 1 && parts.length <= 3);
  for (let i = 0; i < parts.length; i++) assert.equal((await frag(e, s, 0, i, parts.length, parts[i])).status, 201);
  assert.equal(e.db.prepare("SELECT count(*) AS n FROM match_statistics").get().n, 1);
  const stored = JSON.parse(e.db.prepare("SELECT payload FROM match_statistics").get().payload);
  assert.equal(stored.wire_version, 8);
  assert.equal(stored.winner_slot, 0);
  assert.equal(stored.players[0].race, RACE[0]);
  assert.deepEqual(stored.players[0].bonus, ["halt", "nefm"]);
  assert.equal(stored.players[0].aura, AURA[0]);
  assert.equal(stored.players[0].ultimate, ULT[0]);
  assert.equal(stored.players[3].place, 4);
  assert.equal(stored.players[3].time_alive_ms, 1197000);
  // The winner's own report records a WIN so the match validates.
  assert.equal(e.db.prepare("SELECT event FROM ladder_receipts WHERE slot=0").get().event, "w0");
});

test("an incomplete card stores the fragment but writes no statistics yet", async (t) => {
  const e = await environment(t), s = await session(e);
  const parts = fragments(encodeCard(players()));
  assert.ok(parts.length >= 2, "test needs a multi-fragment packet");
  assert.equal((await frag(e, s, 0, 0, parts.length, parts[0])).status, 201);
  assert.equal(e.db.prepare("SELECT count(*) AS n FROM match_statistics").get().n, 0);
  assert.equal(e.db.prepare("SELECT count(*) AS n FROM card_fragments").get().n, 1);
});

test("a conflicting fragment cannot overwrite a stored one", async (t) => {
  const e = await environment(t), s = await session(e);
  const parts = fragments(encodeCard(players()));
  await frag(e, s, 0, 0, parts.length, parts[0]);
  assert.equal((await frag(e, s, 0, 0, parts.length, parts[0])).status, 200); // duplicate
  // A different but valid base32 payload; "z" is outside the 0-9a-v alphabet and is a 400.
  const other = (parts[0][0] === "0" ? "1" : "0") + parts[0].slice(1);
  assert.equal((await frag(e, s, 0, 0, parts.length, other)).status, 409);
});

test("invalid c02 card fragments are rejected", async (t) => {
  const e = await environment(t), s = await session(e);
  assert.equal((await frag(e, s, 0, 0, 1, "!!!")).status, 400);         // non-base32
  assert.equal((await frag(e, s, 0, 2, 2, "abcde")).status, 400);        // part >= parts
  assert.equal((await frag(e, s, 4, 0, 1, "abcde")).status, 400);        // bad slot
  assert.equal((await frag(e, { ticket: "000000000000000" }, 0, 0, 1, "abcde")).status, 404);
});

test("a c02 card from map 1.59b ends with each Draconid player's aspect; an older card has none", () => {
  const ps = players();
  ps[1].aspect = 3, ps[1].aspect_random = true, ps[2].aspect = 2;
  const decoded = decodeCardC02(encodeCard(ps, true)).players;
  assert.equal(decoded[1].aspect, 3); assert.equal(decoded[1].aspect_random, true);
  assert.equal(decoded[2].aspect, 2); assert.equal(decoded[2].aspect_random, false);
  assert.ok(!("aspect" in decoded[0]) && !("aspect" in decoded[3]));
  assert.ok(decodeCardC02(encodeCard(ps)).players.every((p) => !("aspect" in p)));
  assert.equal(decodeCardC02(encodeCard(ps, true)).players[0].race, RACE[0]);
});
