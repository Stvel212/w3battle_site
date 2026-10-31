import assert from "node:assert/strict";
import worker from "../src/worker.js";
import { request, send } from "./helpers.js";

// Independent encoder written from the r7 contract text (section 4), not from
// the worker decoder: bytes become one big-endian bit string, zero padded to a
// multiple of five bits, read five bits per base32hex character.
const base32 = "0123456789abcdefghijklmnopqrstuv";
export const T0 = Date.parse("2026-10-24T17:00:00.000Z");
export const names = ["Alpha#1234", "Beta#1234", "Gamma#1234", "Delta#1234"];
export const gameId = (n) => "g" + n.toString(16).padStart(15, "0");

export function record(id, { roster = names, format = 1, flags = 1, build = 1591, check, extra = [] } = {}) {
  const body = [format, flags, build >> 8, build & 255];
  for (const name of roster) {
    const bytes = [...Buffer.from(name, "utf8")];
    body.push(bytes.length, ...bytes);
  }
  body.push(...extra);
  return checked(id, body, check);
}

// Any byte string followed by its 3-byte check h (section 4).
export function checked(id, body, check) {
  let h = 0;
  for (const byte of [...Buffer.from(id, "ascii"), ...body]) h = (h * 257 + byte + 1) % 1048573;
  h = check ?? h;
  return [...body, h >> 16, h >> 8 & 255, h & 255];
}

export function encode(bytes) {
  const bits = bytes.map((byte) => byte.toString(2).padStart(8, "0")).join("");
  return bits.padEnd(Math.ceil(bits.length / 5) * 5, "0").match(/.{5}/g)
    .map((group) => base32[parseInt(group, 2)]).join("");
}

// Canonical split: 180 characters per part except the last, 60 per label.
export function declaration(id, sender, payload) {
  const parts = payload.match(/.{1,180}/g);
  return parts.map((chars, part) => ({ ticket: id, slot: sender, event: "declaration", version: 7,
    part, header: String(parts.length), payload: chars }));
}

export const hostname = (receipt, attempt = 0) =>
  [`r7-${receipt.slot}-${receipt.part}-${receipt.header}-${attempt}`, ...receipt.payload.match(/.{1,60}/g),
    receipt.ticket, "results.w3battle.net"].join(".");

export async function declare(env, id, sender, bytes, order) {
  const receipts = declaration(id, sender, encode(bytes));
  for (const index of order ?? receipts.keys()) {
    const response = await send(env, "/v1/ladder/receipts", receipts[index]);
    assert.ok([200, 201].includes(response.status), await response.clone().text());
  }
  return receipts;
}

export const receipt = (env, ticket, slot, event, extra = {}) =>
  send(env, "/v1/ladder/receipts", { ticket, slot, event, ...extra });

// An unseeded bot lobby (no ladder session) of the given roster, as the bot reports its start.
export const botStart = (game_id, number, startedAt, { roster = names, ...extra } = {}) => ({ version: 2,
  event: "game_started", game_id, ladder_match_id: null, game_number: number, bot_id: "custom-guard",
  bot_name: "GHost Reforged", game_name: `[RANKED] Survival Chaos #${number}`,
  map_name: "Survival Chaos Reforged 1.59a Ranked", map_version: "1.59a", started_at_ms: startedAt, mode: "live",
  players: roster.map((battletag, slot) => ({ slot, battletag })), ...extra });
export const botGame = (env, ...start) => send(env, "/v1/bot/games", botStart(...start));
export const botLink = (env, id) =>
  env.db.prepare("SELECT ladder_match_id FROM bot_games WHERE id=?").get(id).ladder_match_id;

// Concurrent requests interleaved deterministically over the test D1:
// hold(pattern) parks the first batch whose first statement matches, until release().
export function interleave(env) {
  const { prepare, batch } = env.DB, holds = [];
  const tag = (statement, sql) => ({ ...statement, sql, bind: (...values) => tag(statement.bind(...values), sql) });
  env.DB.prepare = (sql) => tag(prepare(sql), sql);
  env.DB.batch = async (statements) => {
    const index = holds.findIndex((hold) => hold.pattern.test(statements[0].sql));
    if (index >= 0) await holds.splice(index, 1)[0].park();
    return batch(statements);
  };
  return (pattern) => {
    let arrive, release;
    const reached = new Promise((resolve) => { arrive = resolve; });
    const released = new Promise((resolve) => { release = resolve; });
    holds.push({ pattern, park: () => (arrive(), released) });
    return { reached, release };
  };
}
export const read = async (env, path) => (await worker.fetch(request(path), env)).json();
export const history = async (env) => (await read(env, "/v1/matches")).matches;
export const game = (env, id) => env.db.prepare("SELECT * FROM custom_games WHERE id=?").get(id);
export const count = (env, table, where = "1") =>
  env.db.prepare(`SELECT COUNT(*) AS n FROM ${table} WHERE ${where}`).get().n;
