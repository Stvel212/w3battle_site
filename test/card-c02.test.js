import test from "node:test";
import assert from "node:assert/strict";
import { decodeCardC02, CARD_TABLES } from "../src/card-c02.js";

const { RACE, AURA, ULT, BONUS } = CARD_TABLES;
const rawAlphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

// Independent whole-integer encoder mirroring the map's bit stream
// (wurst/Ladder/LadderStatistics.wurst). The map streams one bit at a time.
function encode(players) {
  let bits = 0n, offset = 0n;
  const put = (n, width) => { bits |= BigInt(n) << offset; offset += BigInt(width); };
  const raw = (code) => put(code ? [...code].reduce((n, c) => n * 62 + rawAlphabet.indexOf(c), 0) + 1 : 0, 24);
  // Sel: absent -> 0, a listed code -> index + 2, an unlisted code -> 1 then raw.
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
  const length = Number((offset + 4n) / 5n);
  return Array.from({ length }, (_, n) =>
    "0123456789abcdefghijklmnopqrstuv"[Number((bits >> BigInt(5 * n)) & 31n)]).join("");
}

// A plain four-player card: winner slot 0, places 1..4, alive descends by slot.
const basePlayers = () => [0, 1, 2, 3].map((slot) => ({
  slot, race: RACE[slot], bonus: ["halt", "nefm"], aura: AURA[slot], ultimate: ULT[slot],
  place: slot + 1, time_alive_ms: (1497 - slot * 100) * 1000, rerolls: 0,
  initial_race: null, reroll_races: [],
}));

test("c02 round-trips the fields the result page shows", () => {
  const players = basePlayers();
  const decoded = decodeCardC02(encode(players));
  assert.equal(decoded.winner_slot, 0);
  assert.equal(decoded.duration_ms, 1497000);
  assert.equal(decoded.players.length, 4);
  for (const p of players) {
    const got = decoded.players[p.slot];
    assert.equal(got.race, p.race);
    assert.deepEqual(got.bonus, ["halt", "nefm"]);
    assert.equal(got.aura, p.aura);
    assert.equal(got.ultimate, p.ultimate);
    assert.equal(got.place, p.place);
    assert.equal(got.time_alive_ms, p.time_alive_ms);
    assert.equal(got.rerolls, 0);
    assert.deepEqual(got.reroll_races, []);
  }
});

test("c02 carries the race reroll history only when a reroll happened", () => {
  const players = basePlayers();
  players[1] = { ...players[1], rerolls: 1, initial_race: "A194", reroll_races: ["A195"] };
  players[2] = { ...players[2], rerolls: 2, initial_race: "A196", reroll_races: ["A197", "A198"] };
  const decoded = decodeCardC02(encode(players));
  assert.equal(decoded.players[1].initial_race, "A194");
  assert.deepEqual(decoded.players[1].reroll_races, ["A195"]);
  assert.equal(decoded.players[2].initial_race, "A196");
  assert.deepEqual(decoded.players[2].reroll_races, ["A197", "A198"]);
  assert.equal(decoded.players[0].initial_race, null);
});

test("c02 keeps an absent bonus and an off-table code via the raw fallback", () => {
  const players = basePlayers();
  players[3] = { ...players[3], bonus: ["ABCD"] }; // not in BONUS -> raw fallback, one bonus only
  const decoded = decodeCardC02(encode(players));
  assert.deepEqual(decoded.players[3].bonus, ["ABCD"]);
});

test("c02 is compact and fits one DNS label in the no-reroll case", () => {
  const encoded = encode(basePlayers());
  assert.ok(encoded.length <= 63, `expected <=63 chars, got ${encoded.length}`);
  assert.match(encoded, /^[0-9a-v]+$/);
});

test("c02 rejects corrupt packets", () => {
  const good = encode(basePlayers());
  assert.throws(() => decodeCardC02(""));
  assert.throws(() => decodeCardC02(good + "0")); // wrong length
  assert.throws(() => decodeCardC02(good.slice(0, -1))); // truncated
  // Two players sharing place 1: no unique finishing order.
  const dup = basePlayers();
  dup[1].place = 1;
  assert.throws(() => decodeCardC02(encode(dup)));
});
