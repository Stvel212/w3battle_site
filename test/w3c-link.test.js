import test from "node:test";
import assert from "node:assert/strict";
import { importW3Champions } from "../src/w3champions.js";
import { environment } from "./helpers.js";
import { T0, count, declare, game, gameId, history, receipt, record } from "./custom-games-fixture.js";

const minute = 60000;
const anonymous = ["Player 1", "Player 2", "Player 3", "Player 4"];
const tags = ["Rengo#2857", "YobaDrake#2755", "youus#3325", "FobelendTV#2871"];
// The map's places by slot: slot 2 wins, then slots 0, 3 and 1.
const places = [2, 4, 1, 3];

// Independent r4 encoder: winner slot, duration in seconds, then per slot five
// rawcodes, place (0 = none), time alive, a flag and three rawcodes.
function final(duration, { winner = 2, place = places } = {}) {
  let bits = 0n, offset = 0n;
  const put = (n, width) => { bits |= BigInt(n) << offset; offset += BigInt(width); };
  const raw = (value) => {
    const alphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    put(value ? [...value].reduce((n, c) => n * 62 + alphabet.indexOf(c), 0) + 1 : 0, 24);
  };
  put(winner, 2); put(duration, 17);
  for (let slot = 0; slot < 4; slot++) {
    ["A19C", "halt", "nefm", "A0AE", "A24P"].forEach(raw);
    put(place[slot], 3); put(duration - slot * 10, 17); put(1, 2);
    ["A190", "A19C", null].forEach(raw);
  }
  return Array.from({ length: 175 }, (_, n) =>
    "0123456789abcdefghijklmnopqrstuv"[Number((bits >> BigInt(5 * n)) & 31n)]).join("");
}

// W3Champions lists teams by final rank: rank r is the player the map placed r + 1.
function w3cMatch(n, startMs, lengthMinutes, players = tags) {
  return {
    id: n.toString(16).padStart(24, "0"), map: "SurvivalChaosRebornv1_59a", gameMode: 1002,
    startTime: new Date(startMs).toISOString(), endTime: new Date(startMs + lengthMinutes * minute).toISOString(),
    teams: players.map((battleTag, rank) => ({ players: [{ battleTag, won: rank === 0, matchRanking: rank }] })),
  };
}
const api = (matches) => async () => new Response(JSON.stringify({ matches }), { status: 200 });

async function clocked(t) {
  t.mock.timers.enable({ apis: ["Date"], now: T0 });
  const env = await environment(t);
  env.db.prepare("UPDATE w3c_import_state SET since=?").run(new Date(T0 - 60 * minute).toISOString());
  return env;
}
const at = (t, ms) => t.mock.timers.setTime(T0 + ms);

// A W3Champions game as two clients of the map report it: anonymous roster,
// starts, and the final card from both senders.
async function played(env, t, id, duration = 90 * 60, options) {
  for (const sender of [0, 1]) await declare(env, id, sender, record(id, { flags: 3, roster: anonymous }));
  for (let slot = 0; slot < 4; slot++) assert.equal((await receipt(env, id, slot, "s")).status, 202);
  t.mock.timers.tick(minute);
  await history(env);
  for (const slot of [0, 1])
    assert.equal((await receipt(env, id, slot, "final", { version: 4, payload: final(duration, options) })).status, 202);
}
const seats = (env, matchId) => env.db.prepare(`SELECT mp.slot,p.battletag FROM match_players mp
  JOIN players p ON p.id=mp.player_id WHERE mp.match_id=? ORDER BY mp.slot`).all(matchId).map((r) => [r.slot, r.battletag]);
const sweep = async (env, t, matches, ms) => { at(t, ms); await importW3Champions(env.DB, api(matches), T0 + ms); };

test("a declared W3Champions game is linked by the import: map slots, staged details, result from W3Champions only", async (t) => {
  const e = await clocked(t), id = gameId(40);
  await played(e, t, id);
  assert.equal(game(e, id).w3c_state, "waiting");
  assert.deepEqual(await history(e), [], "a waiting game is not listed");
  await sweep(e, t, [w3cMatch(1, T0 - 3 * minute, 93)], 200 * minute);
  const matchId = "w3c-" + "1".padStart(24, "0");
  assert.deepEqual([game(e, id).w3c_state, game(e, id).w3c_match_id, game(e, id).number], ["linked", matchId, null]);
  assert.deepEqual(seats(e, matchId), [[0, tags[1]], [1, tags[3]], [2, tags[0]], [3, tags[2]]]);
  assert.equal(count(e, "custom_receipts"), 0);
  assert.equal(count(e, "ladder_receipts", "event='s'"), 4);
  assert.equal(count(e, "match_statistics", `match_id='${matchId}'`), 2, "one card per sender");
  assert.equal(count(e, "mmd_ballots"), 4, "only the import votes");
  const [row] = await history(e);
  assert.deepEqual([row.id, row.game_name, row.status, row.winner], [matchId, "W3Champion game #1", "validated", tags[0]]);
  // A late receipt goes straight to the linked session; it never votes.
  assert.equal((await receipt(e, id, 3, "l")).status, 201);
  assert.equal(count(e, "ladder_receipts", "event='l'"), 3, "two from the staged cards, one late");
  await receipt(e, id, 2, "v", { version: 1 });
  assert.equal(count(e, "mmd_ballots"), 4);
  // The next sweep sees the game as imported and changes nothing.
  await sweep(e, t, [w3cMatch(1, T0 - 3 * minute, 93)], 260 * minute);
  assert.deepEqual([count(e, "matches"), count(e, "w3c_imports")], [1, 1]);
});

for (const [label, duration, won] of [["length", 30 * 60, 0], ["winner", 90 * 60, 1]])
  test(`a game whose ${label} contradicts the map is imported unlinked; the declaration expires after six hours`, async (t) => {
    const e = await clocked(t), id = gameId(41);
    await played(e, t, id, duration);
    const match = w3cMatch(2, T0 - 3 * minute, 93);
    match.teams.forEach((team, rank) => { team.players[0].won = rank === won; });
    await sweep(e, t, [match], 200 * minute);
    assert.equal(game(e, id).w3c_state, "waiting");
    assert.deepEqual(seats(e, "w3c-" + "2".padStart(24, "0")).map(([, tag]) => tag),
      [...tags].sort((a, b) => a.toLowerCase() < b.toLowerCase() ? -1 : 1), "alphabetical slots");
    at(t, minute + 6 * 60 * minute + 1);
    await history(e);
    assert.deepEqual([game(e, id).status, game(e, id).reason, game(e, id).w3c_state], ["unconfirmed", "w3c_unmatched", null]);
    assert.equal(count(e, "custom_receipts"), 0);
  });

test("two declarations that fit one game link neither", async (t) => {
  const e = await clocked(t), ids = [gameId(43), gameId(44)];
  for (const id of ids) await played(e, t, id);
  await sweep(e, t, [w3cMatch(4, T0 - 3 * minute, 93)], 200 * minute);
  assert.deepEqual(ids.map((id) => game(e, id).w3c_state), ["waiting", "waiting"]);
  assert.equal(count(e, "w3c_imports"), 1);
  assert.equal(count(e, "custom_receipts"), 12);
});

test("a game that ended under ten minutes ago waits for the next sweep, which links it", async (t) => {
  const e = await clocked(t), id = gameId(45), match = w3cMatch(5, T0 - 3 * minute, 93);
  await played(e, t, id);
  await sweep(e, t, [match], 95 * minute);
  assert.equal(count(e, "w3c_imports"), 0);
  await sweep(e, t, [match], 155 * minute);
  assert.equal(game(e, id).w3c_state, "linked");
});

test("anonymous names declared as a custom game stay refused", async (t) => {
  const e = await clocked(t), id = gameId(46);
  for (const sender of [0, 1]) await declare(e, id, sender, record(id, { roster: anonymous }));
  at(t, minute);
  await history(e);
  assert.notEqual(game(e, id).status, "admitted");
  assert.equal(game(e, id).w3c_state, null);
  assert.equal(count(e, "matches"), 0);
});
