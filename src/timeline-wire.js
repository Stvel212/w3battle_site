import { ApiError } from "./http.js";

export const alphabet = "0123456789abcdefghijklmnopqrstuv";
const rawAlphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
export const eventTypes = ["INITIAL_RACE", "REPICK_RACE", "PICK_BONUS", "UNIT_BUY",
  "HERO_BUY", "BASE_UPGRADE", "TOWER_UPGRADE", "CANCEL_UPGRADE", "UP_FORT2",
  "UP_FORT3", "UP_BARRACK2", "UP_BARRACK3", "UP_BARRACK4", "USE_ULTIMATE",
  "BAN_RACE", "PICK_AURA", "PICK_ULTIMATE", "BONUS_UPGRADE"];
export const perPart = 15, maxEvents = 4095;
const invalid = () => { throw new ApiError(400, "invalid_timeline_fragment"); };
export function number(text) {
  return [...text].reduceRight((n, c) => n * 32 + alphabet.indexOf(c), 0);
}
export function checksum(text) {
  let a = 1, b = 0;
  for (const c of text) { a = (a + alphabet.indexOf(c) + 1) % 32749; b = (b + a) % 32749; }
  return a + b * 32768;
}

// r5 is independent of r4. Header: part(2), parts(2), count(3), checksum(6), flags(1).
// Fifteen 55-bit records: slot(2), type(5), rawcode base62(24), centiseconds(24).
export function decodeFragment(header, payload) {
  if (typeof header !== "string" || !/^[0-9a-v]{14}$/.test(header) ||
      typeof payload !== "string" || !/^[0-9a-v]{165}$/.test(payload)) invalid();
  const part = number(header.slice(0, 2)), parts = number(header.slice(2, 4)),
    count = number(header.slice(4, 7)), hash = number(header.slice(7, 13)), flags = number(header.slice(13));
  if (count > maxEvents || parts !== Math.max(1, Math.ceil(count / perPart)) || part >= parts || flags > 1) invalid();
  const length = Math.min(perPart, count - part * perPart);
  if (!/^0*$/.test(payload.slice(length * 11))) invalid();
  const events = [];
  for (let i = 0; i < length; i++) {
    const record = payload.slice(i * 11, (i + 1) * 11);
    let bits = 0n;
    for (let j = 10; j >= 0; j--) bits = bits * 32n + BigInt(alphabet.indexOf(record[j]));
    const take = (n) => { const value = Number(bits & ((1n << BigInt(n)) - 1n)); bits >>= BigInt(n); return value; };
    const slot = take(2), type = eventTypes[take(5)];
    let raw = take(24);
    const time = take(24) * 10;
    if (!type || raw < 1 || raw > 62 ** 4 || time > 86400000) invalid();
    raw--;
    let id = "";
    for (let j = 0; j < 4; j++) { id = rawAlphabet[raw % 62] + id; raw = Math.floor(raw / 62); }
    events.push({ sequence: part * perPart + i, slot, id, type, time });
  }
  return { part, parts, count, hash, flags, manifest: header.slice(2), events };
}
