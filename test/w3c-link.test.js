import test from "node:test";
import assert from "node:assert/strict";
import { importW3Champions } from "../src/w3champions.js";
import { tagsAgree } from "../src/w3c-link.js";
import { CARD_TABLES } from "../src/card-c02.js";
import { environment } from "./helpers.js";
import { T0, count, declare, game, gameId, history, read, receipt, record } from "./custom-games-fixture.js";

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
async function played(env, t, id, duration = 90 * 60, options, roster = () => anonymous) {
  for (const sender of [0, 1]) await declare(env, id, sender, record(id, { flags: 3, roster: roster(sender) }));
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

test("the BattleTag each sender keeps tells apart W3Champions games of the same shape", async (t) => {
  const e = await clocked(t), ids = [gameId(46), gameId(47)];
  const others = ["Alpha#1111", "Bravo#2222", "Charlie#3333", "Delta#4444"];
  // FLO renames the other seats only: each sender sees its own BattleTag in its slot.
  const own = (players) => (sender) => anonymous.map((name, slot) => slot === sender ? [players[1], players[3], players[0], players[2]][slot] : name);
  await played(e, t, ids[0], 90 * 60, undefined, own(tags));
  await played(e, t, ids[1], 90 * 60, undefined, own(others));
  await sweep(e, t, [w3cMatch(6, T0 - 3 * minute, 93), w3cMatch(7, T0 - 3 * minute, 93, others)], 200 * minute);
  assert.deepEqual(ids.map((id) => [game(e, id).w3c_state, game(e, id).w3c_match_id]),
    [["linked", "w3c-" + "6".padStart(24, "0")], ["linked", "w3c-" + "7".padStart(24, "0")]]);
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

// Independent c02 encoder (map 1.59 fix5 r8 card): per slot race, two bonuses,
// aura, ultimate as table selectors (index + 2), place - 1, seconds alive, no rerolls.
function c02(duration, place = places) {
  let bits = [];
  const put = (n, width) => { for (let i = 0; i < width; i++) bits.push((n >> i) & 1); };
  for (let slot = 0; slot < 4; slot++) {
    put(13, 5); put(79, 8); put(2, 8); put(12, 6); put(11, 4);
    put(place[slot] - 1, 2); put(place[slot] === 1 ? duration : duration - 10 * place[slot], 17); put(0, 2);
  }
  const chars = [];
  for (let i = 0; i < bits.length; i += 5)
    chars.push("0123456789abcdefghijklmnopqrstuv"[bits.slice(i, i + 5).reduce((n, b, k) => n + (b << k), 0)]);
  const payload = chars.join("");
  return Array.from({ length: Math.ceil(payload.length / 25) }, (_, n) => payload.slice(n * 25, n * 25 + 25));
}
async function cards(env, id, duration = 90 * 60) {
  const parts = c02(duration);
  for (const slot of [0, 1]) for (const [part, payload] of parts.entries())
    assert.equal((await receipt(env, id, slot, "card", { version: 8, part, parts: parts.length, payload })).status, 202);
}
async function started(env, t, id) {
  for (const sender of [0, 1]) await declare(env, id, sender, record(id, { flags: 3, roster: anonymous }));
  for (let slot = 0; slot < 4; slot++) assert.equal((await receipt(env, id, slot, "s")).status, 202);
  t.mock.timers.tick(minute);
  await history(env);
}
const statsOf = (env, matchId) => env.db.prepare("SELECT sender_slot,payload FROM match_statistics WHERE match_id=? ORDER BY sender_slot")
  .all(matchId).map((r) => [r.sender_slot, JSON.parse(r.payload)]);

test("the r8 card of map 1.59 fix5 links a W3Champions game like the r4 card", async (t) => {
  const e = await clocked(t), id = gameId(47);
  await started(e, t, id);
  await cards(e, id);
  await sweep(e, t, [w3cMatch(6, T0 - 3 * minute, 93)], 200 * minute);
  const matchId = "w3c-" + "6".padStart(24, "0");
  assert.equal(game(e, id).w3c_state, "linked");
  assert.deepEqual(seats(e, matchId), [[0, tags[1]], [1, tags[3]], [2, tags[0]], [3, tags[2]]]);
  const stats = statsOf(e, matchId);
  assert.deepEqual(stats.map(([slot, s]) => [slot, s.winner_slot, s.players[2].race]), [[0, 2, "A19B"], [1, 2, "A19B"]]);
  assert.equal(count(e, "mmd_ballots"), 4, "only the import votes");
});

test("a game imported before its r8 card is linked by a later sweep onto its import seats", async (t) => {
  const e = await clocked(t), id = gameId(48), match = w3cMatch(7, T0 - 3 * minute, 93);
  const matchId = "w3c-" + "7".padStart(24, "0");
  await started(e, t, id);
  await sweep(e, t, [match], 200 * minute);
  assert.equal(game(e, id).w3c_state, "waiting", "no card yet: imported unlinked");
  const before = seats(e, matchId);
  await cards(e, id);
  await sweep(e, t, [match], 260 * minute);
  assert.equal(game(e, id).w3c_state, "linked");
  assert.deepEqual(seats(e, matchId), before, "the import seats stay");
  // Map slot 2 won; it is Rengo, seated 1 by BattleTag. Senders 0 and 1 are YobaDrake (2) and FobelendTV (0).
  const stats = statsOf(e, matchId);
  assert.deepEqual(stats.map(([slot, s]) => [slot, s.winner_slot, s.players.map((p) => p.slot)]), [[0, 1, [0, 1, 2, 3]], [2, 1, [0, 1, 2, 3]]]);
  assert.equal(stats[0][1].players[1].place, 1);
  assert.equal(count(e, "custom_receipts"), 0);
  assert.equal(count(e, "mmd_ballots"), 4);
  const [row] = await history(e);
  assert.equal(row.winner, tags[0]);
});

test("one sender under another BattleTag still links when two others confirm the seats", () => {
  const slots = new Map([["Smoker#1179", 0], ["zerchi#21926", 1], ["żŬŗȎŋ#2943", 2], ["f0restlzll#2373", 3]]);
  const own = [[0, "smoker#1179"], [1, "zerchi#21926"], [2, "żŬŗȎŋ#2943"]];
  assert.equal(tagsAgree([...own, [3, "f0restlzll#2373"]], slots), true);
  assert.equal(tagsAgree([...own, [3, "Toasty#22404"]], slots), true, "renamed account");
  assert.equal(tagsAgree([own[0], [3, "Toasty#22404"]], slots), false, "one confirming sender is not enough");
  assert.equal(tagsAgree([own[0], own[1], [2, "Other#1"], [3, "Toasty#22404"]], slots), false, "two strangers");
  assert.equal(tagsAgree([[0, "zerchi#21926"], own[1], own[2]], slots), false, "a tag in the wrong seat");
});

// Independent c03 encoder: per slot race, two bonuses, aura, ultimate as Sel
// table indices (0 = none), then the reroll count; LSB-first base32.
function picksCard(players) {
  const bits = [], put = (n, width) => { for (let i = 0; i < width; i++) bits.push((n >> i) & 1); };
  const sel = (code, table, width) => put(code ? table.indexOf(code) + 2 : 0, width);
  for (const p of players) {
    sel(p.race, CARD_TABLES.RACE, 5); sel(p.bonus[0], CARD_TABLES.BONUS, 8); sel(p.bonus[1], CARD_TABLES.BONUS, 8);
    sel(p.aura, CARD_TABLES.AURA, 6); sel(p.ultimate, CARD_TABLES.ULT, 4); put(0, 2);
  }
  while (bits.length % 5) bits.push(0);
  return Array.from({ length: bits.length / 5 }, (_, n) =>
    "0123456789abcdefghijklmnopqrstuv"[bits.slice(n * 5, n * 5 + 5).reduce((v, b, i) => v + (b << i), 0)]).join("");
}
const picked = (aura) => ["A190", "A191", "A192", "A193"].map((race, slot) =>
  ({ race, bonus: ["halt", slot === 0 ? "nefm" : null], aura: aura ? "A0AE" : null, ultimate: null }));
async function sendPicks(env, id, slot, round, payload) {
  const parts = Math.ceil(payload.length / 25);
  for (let part = 0; part < parts; part++)
    assert.equal((await receipt(env, id, slot, "picks", { version: 8, round, part, parts,
      payload: payload.slice(part * 25, part * 25 + 25) })).status, 202);
}
// FLO renames the other seats only: slot s keeps its own BattleTag.
const own = (sender) => anonymous.map((name, slot) => slot === sender ? [tags[1], tags[3], tags[0], tags[2]][slot] : name);

test("a game the map never finished links by its picks card and the senders' own BattleTags", async (t) => {
  const e = await clocked(t), id = gameId(60);
  // Every opponent left; the winner closed the game before its final card went out.
  for (const sender of [0, 1, 2]) await declare(e, id, sender, record(id, { flags: 3, roster: own(sender) }));
  for (let slot = 0; slot < 4; slot++) assert.equal((await receipt(e, id, slot, "s")).status, 202);
  t.mock.timers.tick(minute);
  await history(e);
  assert.equal(game(e, id).w3c_state, "waiting");
  for (const slot of [0, 1, 2]) await sendPicks(e, id, slot, 0, picksCard(picked(false)));
  for (const slot of [0, 1]) await sendPicks(e, id, slot, 1, picksCard(picked(true)));
  await sweep(e, t, [w3cMatch(20, T0 - 3 * minute, 16)], 200 * minute);
  const matchId = "w3c-" + (20).toString(16).padStart(24, "0");
  assert.deepEqual([game(e, id).w3c_state, game(e, id).w3c_match_id], ["linked", matchId]);
  assert.deepEqual(seats(e, matchId), [[0, tags[1]], [1, tags[3]], [2, tags[0]], [3, tags[2]]]);
  assert.equal(count(e, "custom_receipts"), 0);
  const { statistics } = await read(e, "/v1/matches/" + matchId);
  assert.equal(statistics.source, "dns_picks");
  assert.equal(statistics.winner_slot, 2);
  assert.deepEqual(statistics.players.map((p) => [p.slot, p.race, p.place, p.aura]),
    [[0, "A190", 2, "A0AE"], [1, "A191", 4, "A0AE"], [2, "A192", 1, "A0AE"], [3, "A193", 3, "A0AE"]]);
  assert.deepEqual(statistics.players[0].bonus, ["halt", "nefm"]);
  assert.equal(statistics.players[2].time_alive_ms, 16 * minute);
  assert.equal(count(e, "mmd_ballots"), 4, "only the import votes");
});

test("picks the receiver sent without their round link by their order of arrival", async (t) => {
  const e = await clocked(t), id = gameId(63);
  for (const sender of [0, 1, 2]) await declare(e, id, sender, record(id, { flags: 3, roster: own(sender) }));
  for (let slot = 0; slot < 4; slot++) assert.equal((await receipt(e, id, slot, "s")).status, 202);
  t.mock.timers.tick(minute);
  await history(e);
  // A fragment the next round repeats unchanged is a duplicate (200) here.
  const send = async (slot, payload) => { for (let part = 0; part < Math.ceil(payload.length / 25); part++)
    assert.ok([200, 202].includes((await receipt(e, id, slot, "picks", { version: 8, part, parts: Math.ceil(payload.length / 25),
      payload: payload.slice(part * 25, part * 25 + 25) })).status)); };
  for (const slot of [0, 1, 2]) await send(slot, picksCard(picked(false)));
  for (const slot of [0, 1, 2]) await send(slot, picksCard(picked(true)));
  await sweep(e, t, [w3cMatch(22, T0 - 3 * minute, 16)], 200 * minute);
  const matchId = "w3c-" + (22).toString(16).padStart(24, "0");
  assert.equal(game(e, id).w3c_state, "linked");
  const { statistics } = await read(e, "/v1/matches/" + matchId);
  assert.deepEqual(statistics.players.map((p) => [p.race, p.aura]), [["A190", "A0AE"], ["A191", "A0AE"], ["A192", "A0AE"], ["A193", "A0AE"]]);
});

test("picks alone never link a game whose senders name fewer than three seats or another roster", async (t) => {
  const e = await clocked(t), ids = [gameId(61), gameId(62)];
  for (const sender of [0, 1]) await declare(e, ids[0], sender, record(ids[0], { flags: 3, roster: own(sender) }));
  const strangers = (sender) => anonymous.map((name, slot) => slot === sender ? ["Alpha#1111", "Bravo#2222", "Charlie#3333", "Delta#4444"][slot] : name);
  for (const sender of [0, 1, 2]) await declare(e, ids[1], sender, record(ids[1], { flags: 3, roster: strangers(sender) }));
  t.mock.timers.tick(minute);
  await history(e);
  for (const id of ids) for (const slot of [0, 1]) await sendPicks(e, id, slot, 0, picksCard(picked(false)));
  await sweep(e, t, [w3cMatch(21, T0 - 3 * minute, 16)], 200 * minute);
  assert.deepEqual(ids.map((id) => game(e, id).w3c_state), ["waiting", "waiting"]);
  assert.equal(count(e, "w3c_imports"), 1);
});
