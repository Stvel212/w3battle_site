import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
import { routeReceipt } from "../src/custom-games.js";
import { decodeDeclaration } from "../src/custom-declaration.js";
import { digest } from "../src/http.js";
import { environment, registration, send } from "./helpers.js";
import { T0, checked, count, declaration, declare, encode, game, gameId, history, hostname, names, read, receipt,
  record } from "./custom-games-fixture.js";

async function clocked(t) {
  t.mock.timers.enable({ apis: ["Date"], now: T0 });
  return environment(t);
}
const at = (t, ms) => t.mock.timers.setTime(T0 + ms);
const players = (env) => env.db.prepare(`SELECT battletag,wins,losses,mmr,mmr_games FROM players
  ORDER BY battletag`).all().map((row) => ({ ...row }));
const seen = (code, offset = 0) => ({ code, source: "dns_ecs", observed_at: Math.floor(Date.now() / 1000) + offset });
const countries = (env) => env.db.prepare(`SELECT p.battletag,c.country_code FROM player_countries c
  JOIN players p ON p.id=c.player_id ORDER BY p.battletag`).all().map((row) => ({ ...row }));

test("two identical declarations admit at T0 + 60 s, then staged receipts follow the unchanged result and MMR logic", async (t) => {
  const e = await clocked(t), id = gameId(1), bytes = record(id);
  // DNS can deliver a start before the declaration: it is staged, not lost.
  assert.equal((await receipt(e, id, 1, "s")).status, 202);
  const parts = await declare(e, id, 0, bytes);
  assert.ok(parts.every((p) => hostname(p).length <= 253 && hostname(p).split(".").every((l) => l.length <= 63)));
  at(t, 5000);
  await declare(e, id, 2, bytes);
  for (const slot of [0, 2, 3]) assert.equal((await receipt(e, id, slot, "s")).status, 202);
  assert.equal((await receipt(e, id, 1, "l")).status, 202);
  assert.equal((await receipt(e, id, 1, "s")).status, 200, "an identical staged receipt is a duplicate");
  at(t, 59999);
  assert.deepEqual(await history(e), []);
  assert.equal(count(e, "matches"), 0);
  assert.equal(count(e, "players"), 0, "nothing ranked exists before admission");
  at(t, 60000);
  const [row] = await history(e);
  assert.equal(row.id, id);
  assert.equal(row.source, "custom");
  assert.equal(row.game_name, "Custom Game #1");
  assert.equal(row.game_number, 1);
  assert.equal(row.started_at, "2026-10-24T17:00:00.000Z");
  assert.equal(row.status, "pending");
  assert.deepEqual(row.players.map((p) => [p.slot, p.battletag, p.result]),
    names.map((name, slot) => [slot, name, null]));
  assert.equal(row.reports_received, 1, "the staged own loss is a ballot, scored only at validation");
  assert.equal(count(e, "custom_receipts"), 0);
  assert.equal(count(e, "ladder_receipts", "event='s'"), 4);
  assert.equal(e.db.prepare("SELECT ticket FROM ladder_sessions WHERE match_id=?").get(id).ticket, id.slice(1));
  // After admission the same g id resolves directly to the ladder session.
  assert.equal((await receipt(e, id, 0, "w0")).status, 201);
  assert.equal((await receipt(e, id, 2, "l")).status, 201);
  const final = await receipt(e, id, 3, "l");
  assert.equal(final.status, 201);
  assert.equal((await final.json()).match.status, "validated");
  assert.deepEqual(players(e).map((p) => [p.battletag, p.wins, p.losses, p.mmr, p.mmr_games]), [
    ["Alpha#1234", 1, 0, 1524, 1], ["Beta#1234", 0, 1, 1492, 1],
    ["Delta#1234", 0, 1, 1492, 1], ["Gamma#1234", 0, 1, 1492, 1]]);
  const view = await read(e, "/v1/matches/" + id);
  assert.deepEqual([view.source, view.game_name, view.game_number, view.map_name, view.map_version],
    ["custom", "Custom Game #1", 1, "Survival Chaos Reforged 1.59a Ranked", "1.59a"]);
  const profile = await read(e, "/v1/players?battletag=Alpha%231234");
  assert.deepEqual([profile.matches[0].source, profile.matches[0].game_name], ["custom", "Custom Game #1"]);
  const day = await read(e, "/exports/daily/2026-10-24.json");
  assert.deepEqual([day.matches[0].source, day.matches[0].game_name, day.matches[0].date_source],
    ["custom", "Custom Game #1", "map"]);
  assert.equal((await receipt(e, id, 0, "w0")).status, 200);
});

test("one differing declaration vetoes; staged and later receipts are acknowledged and dropped", async (t) => {
  const e = await clocked(t), id = gameId(2);
  await declare(e, id, 0, record(id));
  await declare(e, id, 1, record(id));
  await declare(e, id, 3, record(id, { roster: [...names.slice(0, 3), "Other#1234"] }));
  assert.equal((await receipt(e, id, 0, "s")).status, 202);
  at(t, 60000);
  assert.deepEqual(await history(e), []);
  assert.deepEqual([game(e, id).status, game(e, id).reason], ["refused", "conflicting_declarations"]);
  assert.equal(count(e, "custom_receipts"), 0);
  const late = await receipt(e, id, 0, "w0");
  assert.equal(late.status, 200);
  assert.deepEqual(await late.json(), { dropped: "refused" });
  assert.equal(count(e, "custom_receipts") + count(e, "matches") + count(e, "players"), 0);
});

test("a single sender is unconfirmed, and one sender with two records refuses", async (t) => {
  const e = await clocked(t), alone = gameId(3), twice = gameId(4);
  await declare(e, alone, 0, record(alone));
  await receipt(e, alone, 0, "s");
  await declare(e, twice, 0, record(twice));
  await declare(e, twice, 0, record(twice, { flags: 3 }));
  await declare(e, twice, 1, record(twice));
  at(t, 60000);
  await history(e);
  assert.deepEqual([game(e, alone).status, game(e, alone).reason], ["unconfirmed", "single_sender"]);
  assert.deepEqual([game(e, twice).status, game(e, twice).reason], ["refused", "conflicting_declarations"]);
  assert.equal(count(e, "custom_receipts") + count(e, "matches"), 0);
  assert.equal((await (await receipt(e, alone, 0, "w0")).json()).dropped, "unconfirmed");
});

test("corrupt declarations never vote or veto; T0 is the first valid declaration", async (t) => {
  const e = await clocked(t), id = gameId(5), other = record(id, { roster: [...names.slice(0, 3), "Other#1234"] });
  await declare(e, id, 1, record(id, { check: 12345 }));
  await declare(e, id, 3, [...other.slice(0, -3), 0, 0, 0]);
  assert.equal(count(e, "custom_declarations"), 0);
  assert.equal(game(e, id).first_valid_at, null);
  at(t, 1000);
  await declare(e, id, 0, record(id));
  at(t, 30000);
  await declare(e, id, 2, record(id));
  assert.equal(game(e, id).first_valid_at, T0 + 1000);
  at(t, 60999);
  await history(e);
  assert.equal(game(e, id).status, "collecting");
  at(t, 61000);
  await declare(e, id, 1, record(id));
  assert.equal(game(e, id).status, "admitted");
  assert.equal(e.db.prepare("SELECT status FROM matches WHERE id=?").get(id).status, "pending",
    "a late identical declaration is recorded without contradiction");
  assert.equal(count(e, "custom_declarations"), 3);
});

test("the worker decoder enforces canonical base32hex, zero pad bits and an id-bound check", () => {
  const id = gameId(30), roster = ["A".repeat(20) + "#1234", "B".repeat(20) + "#1234", "C".repeat(21) + "#1234",
    "D".repeat(21) + "#1234"];
  const bytes = record(id, { roster }), payload = encode(bytes);
  assert.equal(bytes.length, 113);
  assert.equal(payload.length, 181, "904 bits leave one zero pad bit");
  assert.equal(decodeDeclaration(id, payload).status, "valid");
  assert.equal(decodeDeclaration(id, payload).fingerprint, Buffer.from(bytes).toString("hex"));
  const last = "0123456789abcdefghijklmnopqrstuv".indexOf(payload.at(-1));
  for (const corrupt of [payload.slice(0, -1) + "0123456789abcdefghijklmnopqrstuv"[last | 1], payload + "0",
    payload.slice(0, -1), payload.replace(/.$/, "w"), "0".repeat(24)])
    assert.equal(decodeDeclaration(id, corrupt).status, "corrupt", corrupt.slice(-4));
  assert.equal(decodeDeclaration(gameId(31), payload).status, "corrupt", "the check covers the id");
  assert.deepEqual(decodeDeclaration(id, encode(record(id, { roster, flags: 3 }))).source, "w3c");
  // Only a decoding or check failure is corrupt, however short the record.
  for (let n = 0; n < 12; n++)
    assert.equal(decodeDeclaration(id, encode(checked(id, bytes.slice(0, n)))).status, "invalid", `${n + 3} bytes`);
  for (const short of [[1], [1, 1], [0, 0, 0]]) assert.equal(decodeDeclaration(id, encode(short)).status, "corrupt");
});

test("parts reassemble in any order with retries; a 267-byte non-ASCII roster spans three parts", async (t) => {
  const e = await clocked(t), id = gameId(6);
  const roster = ["Ж".repeat(28) + "#1234567", "第".repeat(19) + "#123456", "x" + "Ü".repeat(28) + "#123456",
    "Zoë".repeat(10) + "Ω".repeat(8) + "#9999999"];
  assert.deepEqual(roster.map((name) => Buffer.byteLength(name)), [64, 64, 64, 64]);
  const bytes = record(id, { roster }), receipts = declaration(id, 0, encode(bytes));
  assert.equal(bytes.length, 267);
  assert.deepEqual(receipts.map((r) => r.payload.length), [180, 180, 68]);
  const statuses = [];
  for (const index of [2, 0, 2, 1, 0])
    statuses.push((await send(e, "/v1/ladder/receipts", receipts[index])).status);
  assert.deepEqual(statuses, [201, 201, 200, 201, 200]);
  assert.equal(count(e, "custom_declaration_parts"), 3);
  assert.equal(count(e, "custom_declarations"), 1);
  await declare(e, id, 3, bytes, [1, 2, 0]);
  const short = gameId(7), small = ["ИгрокИгрок#1234", "第二名xxxxxxxxxxx#1234", "ZoëZoëZoëZoëZoëy#1234",
    "D".repeat(21) + "#1234"], split = declaration(short, 1, encode(record(short, { roster: small })));
  assert.deepEqual(split.map((r) => r.payload.length), [180, 1]);
  await declare(e, short, 1, record(short, { roster: small }), [1, 0]);
  await declare(e, short, 2, record(short, { roster: small }));
  at(t, 60000);
  const rows = await history(e);
  assert.deepEqual(rows.find((r) => r.id === id).players.map((p) => p.battletag), roster);
  assert.deepEqual(rows.find((r) => r.id === short).players.map((p) => p.battletag), small);
});

test("the retry of a stored part records the declaration a failed request lost: its vote, veto and T0", async (t) => {
  const e = await clocked(t), veto = gameId(32), vote = gameId(33), first = gameId(34);
  for (const sender of [0, 1]) await declare(e, veto, sender, record(veto));
  await declare(e, vote, 0, record(vote));
  const parts = [declaration(veto, 2, encode(record(veto, { roster: [...names.slice(0, 3), "Other#1234"] })))[0],
    declaration(vote, 1, encode(record(vote)))[0], declaration(first, 0, encode(record(first)))[0]];
  // Each part commits, then recording its declaration fails once.
  e.db.exec("CREATE TRIGGER lose_declaration BEFORE INSERT ON custom_declarations BEGIN SELECT RAISE(ABORT,'unavailable'); END");
  for (const part of parts) assert.equal((await send(e, "/v1/ladder/receipts", part)).status, 503);
  e.db.exec("DROP TRIGGER lose_declaration");
  assert.deepEqual([count(e, "custom_declaration_parts"), count(e, "custom_declarations")], [6, 3]);
  assert.equal(game(e, first).first_valid_at, null);
  at(t, 2000);
  for (const part of parts) {
    const retry = await send(e, "/v1/ladder/receipts", part);
    assert.deepEqual([retry.status, (await retry.json()).duplicate], [200, true]);
  }
  assert.equal(count(e, "custom_declarations"), 6);
  assert.equal(game(e, first).first_valid_at, T0 + 2000);
  await declare(e, first, 1, record(first));
  at(t, 62000);
  await history(e);
  assert.deepEqual([game(e, veto).status, game(e, veto).reason], ["refused", "conflicting_declarations"]);
  assert.deepEqual([vote, first].map((id) => game(e, id).status), ["admitted", "admitted"]);
});

test("invalid, duplicate and unknown declarations refuse the game even when senders agree", async (t) => {
  const e = await clocked(t);
  const cases = [
    [{ roster: ["Alpha", "Beta#1234", "Gamma#1234", "Delta#1234"] }, "no discriminator"],
    [{ roster: ["Alpha#1234", "alpha#1234", "Gamma#1234", "Delta#1234"] }, "case-insensitive duplicate"],
    [{ roster: ["Alpha#1234", "Beta 2#1234", "Gamma#1234", "Delta#1234"] }, "whitespace"],
    [{ build: 1590 }, "unknown build"], [{ flags: 0 }, "LADDER bit missing"], [{ flags: 5 }, "unknown flag"],
    [{ format: 2 }, "unknown format"], [{ extra: [0] }, "trailing byte"],
  ];
  for (const [n, [options, label]] of cases.entries()) {
    const id = gameId(16 + n);
    await declare(e, id, 0, record(id, options));
    await declare(e, id, 1, record(id, options));
    assert.deepEqual([game(e, id).status, game(e, id).reason], ["refused", "invalid_declaration"], label);
  }
  const mixed = gameId(40), short = gameId(41);
  await declare(e, mixed, 0, record(mixed));
  await declare(e, mixed, 1, record(mixed));
  await declare(e, mixed, 2, record(mixed, { build: 1590 }));
  await declare(e, short, 0, record(short));
  await declare(e, short, 1, record(short));
  await declare(e, short, 2, checked(short, [1, 1]));
  assert.deepEqual([game(e, short).status, game(e, short).reason], ["refused", "invalid_declaration"],
    "a 5-byte record whose check matches is a statement too");
  at(t, 60000);
  await history(e);
  assert.equal(game(e, mixed).status, "refused", "an invalid record inside the window vetoes valid ones");
  assert.equal(count(e, "matches") + count(e, "players"), 0);
});

test("declaration receipts are strictly shaped; bot tickets cannot declare", async (t) => {
  const e = await clocked(t), id = gameId(8), [first, second] = declaration(id, 0, encode(record(id, {
    roster: names.map((name) => name.replace("#", "x".repeat(40) + "#")) })));
  for (const value of [{ part: 2 }, { header: "5" }, { header: 2 }, { payload: second.payload }, { slot: 4 },
    { payload: first.payload.toUpperCase() }, { payload: first.payload.slice(1) }, { event: "roster" },
    { ticket: id.slice(1) }, { ticket: "g" + "0".repeat(16) }])
    assert.equal((await send(e, "/v1/ladder/receipts", { ...first, ...value })).status, 400, JSON.stringify(value));
  assert.equal(count(e, "custom_games"), 0);
});

test("a game belongs to its first collector, and each sender's stored part variants are bounded", async (t) => {
  const e = await clocked(t), id = gameId(28), key = "other_collector_key_abcdefghijklmnopqrstuvwxyz0123456789";
  e.db.prepare("INSERT INTO ingestion_keys(id,token_hash) VALUES(?,?)").run("other", await digest(key));
  const [part] = declaration(id, 0, encode(record(id)));
  assert.equal((await send(e, "/v1/ladder/receipts", part)).status, 201);
  const foreign = await worker.fetch(new Request("https://w3ladder.net/v1/ladder/receipts", { method: "POST",
    headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
    body: JSON.stringify({ ...part, slot: 1 }) }), e);
  assert.equal(foreign.status, 404);
  for (let n = 1; n < 12; n++)
    assert.equal((await send(e, "/v1/ladder/receipts", { ...part, payload: part.payload.slice(0, -2) + n.toString(32).padStart(2, "0") })).status, 201);
  const extra = await send(e, "/v1/ladder/receipts", { ...part, payload: "0".repeat(80) });
  assert.deepEqual([extra.status, await extra.json()], [200, { dropped: "declaration_part_limit" }]);
  assert.equal(count(e, "custom_declaration_parts"), 12);
  assert.equal(count(e, "custom_declarations"), 1, "corrupt variants never become declarations");
});

test("a ticket that already belongs to a bot session refuses admission and the bot game is untouched", async (t) => {
  const e = await clocked(t);
  const body = { ...registration("custom-collision-01"), map_name: "Survival Chaos Reforged Rank" };
  const session = await (await send(e, "/v1/ladder/sessions", body)).json();
  const id = "g" + session.ticket;
  await declare(e, id, 0, record(id));
  await declare(e, id, 1, record(id));
  await receipt(e, id, 0, "s");
  at(t, 60000);
  await history(e);
  assert.deepEqual([game(e, id).status, game(e, id).reason], ["refused", "ticket_collision"]);
  assert.equal(count(e, "matches"), 1);
  for (let slot = 0; slot < 4; slot++) {
    assert.equal((await receipt(e, session.ticket, slot, "s")).status, 201);
    assert.equal((await receipt(e, session.ticket, slot, "w0")).status, 201);
  }
  assert.equal(e.db.prepare("SELECT status FROM matches").get().status, "validated");
  assert.equal((await receipt(e, id, 1, "w0")).status, 200);
});

test("a later differing declaration disputes a pending match and is only recorded once it is final", async (t) => {
  const e = await clocked(t), pending = gameId(9), final = gameId(10), between = gameId(11);
  const other = (id) => record(id, { roster: [...names.slice(0, 3), "Other#1234"] });
  for (const id of [pending, final, between]) {
    await declare(e, id, 0, record(id));
    await declare(e, id, 1, record(id));
  }
  at(t, 60500);
  // A concurrent request can store a declaration after T0 + 60 s before any
  // sweep decided the game: the decision is still taken as of T0 + 60 s.
  for (const part of declaration(between, 2, encode(other(between))))
    assert.equal((await routeReceipt(e.DB, "test", part)).duplicate, false);
  assert.equal(game(e, between).status, "collecting");
  await history(e);
  assert.deepEqual([pending, final, between].map((id) => game(e, id).status), ["admitted", "admitted", "admitted"]);
  assert.equal(e.db.prepare("SELECT status FROM matches WHERE id=?").get(between).status, "disputed");
  for (let slot = 0; slot < 4; slot++) {
    await receipt(e, final, slot, "s");
    await receipt(e, final, slot, "w0");
    await receipt(e, pending, slot, "s");
  }
  assert.equal(e.db.prepare("SELECT status FROM matches WHERE id=?").get(final).status, "validated");
  const settled = players(e);
  await declare(e, pending, 2, other(pending));
  await declare(e, final, 3, other(final));
  assert.equal(e.db.prepare("SELECT status FROM matches WHERE id=?").get(pending).status, "disputed");
  assert.equal(e.db.prepare("SELECT status FROM matches WHERE id=?").get(final).status, "validated");
  assert.ok(game(e, final).contradicted_at && game(e, pending).contradicted_at);
  for (let slot = 0; slot < 4; slot++) await receipt(e, pending, slot, "w0");
  assert.equal(e.db.prepare("SELECT status FROM matches WHERE id=?").get(pending).status, "disputed");
  assert.deepEqual(players(e).filter((p) => p.battletag !== "Other#1234"), settled, "no MMR for the vetoed match");
  assert.equal(count(e, "mmr_settlements"), 1);
});

test("a veto stored inside the window after the decision read it still refuses the game", async (t) => {
  const e = await clocked(t), id = gameId(35);
  for (const sender of [0, 1]) await declare(e, id, sender, record(id));
  const [veto] = declaration(id, 2, encode(record(id, { roster: [...names.slice(0, 3), "Other#1234"] })));
  const { prepare, batch } = e.DB;
  let admission;
  // The admission reads the bot games between decide() and its batch. The
  // sender's request read the clock before T0 + 60 s and commits right then.
  e.DB.prepare = (sql) => {
    if (sql.includes("FROM bot_games g")) {
      e.DB.prepare = prepare;
      e.DB.batch = async (statements) => {
        e.DB.batch = batch;
        at(t, 59999);
        await routeReceipt(e.DB, "test", veto);
        at(t, 60000);
        return admission = await batch(statements);
      };
    }
    return prepare(sql);
  };
  at(t, 60000);
  assert.deepEqual(await history(e), []);
  assert.ok(admission, "the admission batch ran after the veto was stored");
  assert.equal(count(e, "custom_declarations", `sender_slot=2 AND received_at=${T0 + 59999}`), 1);
  assert.equal(game(e, id).status, "collecting");
  assert.equal(count(e, "matches") + count(e, "ladder_sessions") + count(e, "players"), 0);
  await history(e);
  assert.deepEqual([game(e, id).status, game(e, id).reason, game(e, id).number],
    ["refused", "conflicting_declarations", null]);
  assert.deepEqual(await history(e), []);
});

test("W3Champions and Custom games are numbered per source under concurrent admissions", async (t) => {
  const e = await clocked(t), ids = [12, 13, 14, 15].map(gameId);
  for (const [n, id] of ids.entries()) {
    const flags = n % 2 ? 3 : 1, roster = names.map((name) => name.replace("#", n + "#"));
    await declare(e, id, 0, record(id, { flags, roster }));
    await declare(e, id, 3, record(id, { flags, roster }));
  }
  at(t, 60000);
  await Promise.all(Array.from({ length: 6 }, () => history(e)));
  const rows = await history(e);
  assert.equal(rows.length, 4);
  const titles = rows.map((r) => [r.source, r.game_number, r.game_name]).sort();
  assert.deepEqual(titles, [["custom", 1, "Custom Game #1"], ["custom", 2, "Custom Game #2"],
    ["w3c", 1, "W3Champion game #1"], ["w3c", 2, "W3Champion game #2"]]);
  assert.equal(count(e, "custom_games", "status='admitted'"), 4);
  assert.equal(count(e, "ladder_sessions"), 4);
  assert.equal(count(e, "match_players"), 16);
});

test("an unseeded bot game started shortly before T0 is linked and listed once; earlier, later or test games are not", async (t) => {
  const e = await clocked(t), linked = gameId(20), distant = gameId(21);
  const seated = (roster) => roster.map((battletag, slot) => ({ slot, battletag }));
  const start = (id, number, startedAt, extra = {}) => send(e, "/v1/bot/games", {
    version: 2, event: "game_started", game_id: id, ladder_match_id: null, game_number: number,
    bot_id: "custom-guard", bot_name: "GHost Reforged", game_name: `[RANKED] Survival Chaos #${number}`,
    map_name: "Survival Chaos Reforged 1.59a Ranked", map_version: "1.59a", started_at_ms: startedAt,
    mode: "live", players: seated(names), ...extra });
  const late = names.map((name) => name.replace("#", "2#")), other = names.map((name) => name.replace("#", "3#"));
  // Native loading always precedes the declaration: the latest start before T0
  // wins, and an earlier game of the same players, or a later one, is another game.
  assert.equal((await start("bot-unseeded-0076", 76, T0 - 8 * 60000)).status, 201);
  assert.equal((await start("bot-unseeded-0077", 77, T0 - 120000)).status, 201);
  assert.equal((await start("bot-unseeded-test", 78, T0 - 60000, { mode: "test" })).status, 201);
  assert.equal((await start("bot-unseeded-0079", 79, T0 - 11 * 60000, { players: seated(late) })).status, 201);
  assert.equal((await start("bot-other-roster", 80, T0, { players: seated(other) })).status, 201);
  assert.equal((await start("bot-after-declaration", 81, T0 + 30000)).status, 201);
  for (const sender of [0, 1]) {
    await declare(e, linked, sender, record(linked));
    await declare(e, distant, sender, record(distant, { roster: late }));
  }
  at(t, 60000);
  await history(e);
  assert.equal(e.db.prepare("SELECT ladder_match_id FROM bot_games WHERE id='bot-unseeded-0077'").get().ladder_match_id, linked);
  assert.equal(game(e, linked).number, null, "no custom number is spent on a bot game");
  assert.equal(game(e, distant).number, 1);
  for (let slot = 0; slot < 4; slot++) {
    await receipt(e, linked, slot, "s");
    await receipt(e, linked, slot, "w0");
  }
  const rows = (await history(e)).filter((r) => r.match_id === linked || r.game_id === "bot-unseeded-0077");
  assert.equal(rows.length, 1);
  assert.deepEqual([rows[0].source, rows[0].game_name, rows[0].status, rows[0].winner],
    ["bot", "[RANKED] Survival Chaos #77", "validated", "Alpha#1234"]);
  const view = await read(e, "/v1/matches/" + linked);
  assert.deepEqual([view.source, view.game_number], ["bot", 77]);
  for (const id of ["bot-unseeded-0076", "bot-unseeded-test", "bot-unseeded-0079", "bot-other-roster", "bot-after-declaration"])
    assert.equal(e.db.prepare("SELECT ladder_match_id FROM bot_games WHERE id=?").get(id).ladder_match_id, null, id);
  const own = (await history(e)).find((r) => r.match_id === distant);
  assert.deepEqual([own.source, own.game_name, own.started_at], ["custom", "Custom Game #1", "2026-10-24T17:00:00.000Z"]);
});

test("staging is bounded per id, retryable when full, and an admitted backlog keeps arrival order", async (t) => {
  const e = await clocked(t), id = gameId(22);
  const fill = (n) => receipt(e, id, n % 4, "timeline", { version: 5, header: "h" + n, payload: "p" });
  for (let n = 0; n < 63; n++) assert.equal((await fill(n)).status, 202);
  assert.equal((await receipt(e, id, 0, "s")).status, 202);
  assert.equal((await fill(70)).status, 429);
  assert.equal((await fill(3)).status, 200);
  assert.equal((await receipt(e, id, 0, "s", { country: seen("FR") })).status, 200, "a full stage still takes a newer country");
  await declare(e, id, 0, record(id));
  await declare(e, id, 1, record(id));
  at(t, 60000);
  await history(e);
  assert.equal(count(e, "custom_receipts"), 56, "eight staged receipts replay per request");
  assert.equal((await receipt(e, id, 1, "s")).status, 202, "a backlog keeps later receipts in order");
  for (let n = 0; n < 8; n++) await history(e);
  assert.equal(count(e, "custom_receipts"), 0);
  assert.equal(count(e, "ladder_receipts", "event='s'"), 2);
  assert.equal((await receipt(e, id, 2, "s")).status, 201);
  assert.deepEqual(countries(e), [{ battletag: "Alpha#1234", country_code: "FR" }]);
});

test("a staged receipt retried with a newer country observation records it at replay, like the direct path", async (t) => {
  const e = await clocked(t), id = gameId(36);
  assert.equal((await receipt(e, id, 2, "s")).status, 202);
  assert.equal((await receipt(e, id, 2, "s", { country: seen("FR") })).status, 200);
  assert.equal((await receipt(e, id, 2, "s", { country: seen("US", -60) })).status, 200, "an older observation is ignored");
  assert.equal((await receipt(e, id, 2, "s", { country: seen("ZZ", 60) })).status, 200, "an invalid one too");
  assert.equal(count(e, "custom_receipts"), 1);
  for (const sender of [0, 1]) await declare(e, id, sender, record(id));
  at(t, 60000);
  await history(e);
  assert.equal(count(e, "custom_receipts"), 0);
  assert.deepEqual(countries(e), [{ battletag: "Gamma#1234", country_code: "FR" }]);
});

test("a departure and a remake inside the window replay into the existing loss and void rules", async (t) => {
  const e = await clocked(t), id = gameId(29);
  assert.equal((await receipt(e, id, 0, "s")).status, 202);
  assert.equal((await receipt(e, id, 0, "l1", { version: 2 })).status, 202);
  assert.equal((await receipt(e, id, 0, "v")).status, 202);
  await declare(e, id, 0, record(id));
  await declare(e, id, 2, record(id));
  at(t, 60000);
  const [row] = await history(e);
  assert.deepEqual([row.status, row.drawn], ["void", true]);
  assert.deepEqual(row.players.map((p) => p.result), [null, "LOSS", null, null]);
  assert.deepEqual(players(e).map((p) => [p.battletag, p.wins, p.losses]),
    [["Alpha#1234", 0, 0], ["Beta#1234", 0, 1], ["Delta#1234", 0, 0], ["Gamma#1234", 0, 0]]);
});

test("staged receipts replay in arrival order, so a sender's first statistics fragment wins", async (t) => {
  const e = await clocked(t), id = gameId(27);
  const fragment = (payload) => receipt(e, id, 0, "stats", { version: 3, part: 0, payload });
  assert.equal((await fragment("b".repeat(100))).status, 202);
  assert.equal((await fragment("a".repeat(100))).status, 202);
  await declare(e, id, 0, record(id));
  await declare(e, id, 1, record(id));
  at(t, 60000);
  await history(e);
  assert.equal(e.db.prepare("SELECT payload FROM statistics_fragments WHERE match_id=?").get(id).payload,
    "b".repeat(100));
  assert.equal(count(e, "custom_receipts"), 0, "the later conflicting fragment is a final 409");
});

test("the cron trigger decides due games; ids without valid declarations expire after an hour", async (t) => {
  const e = await clocked(t), due = gameId(23), corrupt = gameId(24), orphan = gameId(25);
  await declare(e, due, 0, record(due));
  await declare(e, due, 1, record(due));
  await declare(e, corrupt, 0, record(corrupt, { check: 1 }));
  await receipt(e, orphan, 0, "s");
  await receipt(e, corrupt, 0, "s");
  at(t, 60000);
  await worker.scheduled({}, e);
  assert.equal(game(e, due).status, "admitted");
  assert.equal(count(e, "custom_receipts"), 2);
  at(t, 3600001);
  await worker.scheduled({}, e);
  assert.deepEqual([game(e, corrupt).status, game(e, corrupt).reason], ["unconfirmed", "no_valid_declaration"]);
  assert.equal(count(e, "custom_receipts"), 0);
  assert.equal((await receipt(e, corrupt, 1, "s")).status, 200);
});

test("a sweep never walks the decided games: staged receipts drive the backlog, the replay and the expiry", async (t) => {
  const e = await clocked(t), decided = e.db.prepare(`INSERT INTO custom_games(id,collector_id,status,created_at,
    decided_at,fingerprint,source,number) VALUES(?,'test',?,0,0,?,?,?)`);
  for (let n = 1; n <= 400; n++)
    decided.run(gameId(4096 + n), ...(n % 2 ? ["admitted", "00".repeat(15), "custom", n] : ["unconfirmed", null, null, null]));
  // One due game, one staged receipt and one stale orphan exercise every step.
  const due = gameId(37);
  await receipt(e, due, 0, "s");
  for (const sender of [0, 1]) await declare(e, due, sender, record(due));
  await receipt(e, gameId(38), 0, "s");
  at(t, 3600001);
  const statements = [], { prepare } = e.DB;
  e.DB.prepare = (sql) => (statements.push(sql), prepare(sql));
  await worker.scheduled({}, e);
  e.DB.prepare = prepare;
  assert.equal(game(e, due).status, "admitted");
  assert.equal(count(e, "ladder_receipts", "event='s'"), 1, "the staged start was replayed");
  assert.equal(count(e, "custom_receipts"), 0, "and the stale orphan expired");
  const swept = statements.filter((sql) => /custom_(games|receipts)/.test(sql));
  for (const analyzed of [false, true]) {
    if (analyzed) e.db.exec("ANALYZE");
    for (const sql of swept) {
      const plan = e.db.prepare("EXPLAIN QUERY PLAN " + sql).all().map((row) => row.detail);
      assert.ok(!plan.some((step) => /\bSCAN (?:g|custom_games)\b|custom_games_due \(status=\?\)/.test(step)),
        `${analyzed ? "analyzed" : "fresh"}: ${sql}\n${plan.join("\n")}`);
    }
  }
});

test("bot tickets resolve exactly as before while custom games are collecting or admitted", async (t) => {
  const e = await clocked(t), id = gameId(26);
  await declare(e, id, 0, record(id));
  await declare(e, id, 1, record(id));
  const body = { ...registration("custom-neighbour-01"), map_name: "Survival Chaos Reforged Rank" };
  const s = await (await send(e, "/v1/ladder/sessions", body)).json();
  assert.equal((await receipt(e, "000000000000000", 0, "s")).status, 404);
  assert.equal((await receipt(e, s.ticket, 0, "s", { version: 7 })).status, 400);
  for (let slot = 0; slot < 4; slot++) {
    assert.equal((await receipt(e, s.ticket, slot, "s")).status, 201);
    if (slot === 1) at(t, 60000);
    assert.equal((await receipt(e, s.ticket, slot, slot ? "l" : "w0")).status, 201);
  }
  assert.equal(game(e, id).status, "admitted");
  assert.equal(e.db.prepare("SELECT status FROM matches WHERE id=?").get(s.match_id).status, "validated");
  const tags = players(e).filter((p) => p.mmr_games).map((p) => [p.battletag, p.wins, p.losses]);
  assert.deepEqual(tags, [["Alpha#1234", 1, 0], ["Beta#1234", 0, 1], ["Delta#1234", 0, 1], ["Gamma#1234", 0, 1]]);
  e.db.prepare("UPDATE ladder_sessions SET expires_at=0 WHERE match_id=?").run(s.match_id);
  assert.equal((await receipt(e, s.ticket, 0, "s")).status, 410);
});
