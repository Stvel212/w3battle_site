import { ApiError, isBattleTag, isSlot } from "./http.js";

const alphabet = "0123456789abcdefghijklmnopqrstuv";
// Build codes the map may declare. Unknown builds are never admitted.
export const builds = new Map([
  [1591, { map_name: "Survival Chaos Reforged 1.59a Ranked", map_version: "1.59a" }],
]);
const checkBytes = 3;
// The name FLO gives the seat it renames.
const placeholder = (slot) => `Player ${slot + 1}`;
const isPlaceholder = (name) => /^Player ([1-9]|1[0-9]|2[0-4])$/.test(name);

// r7 part: <count> parts of the base32hex record, 180 characters except the last.
export function declarationPart(data) {
  const count = typeof data.header === "string" && /^[1-4]$/.test(data.header) ? +data.header : 0;
  if (data.event !== "declaration" || !isSlot(data.slot) || typeof data.ticket !== "string" ||
      !/^g[0-9a-f]{15}$/.test(data.ticket) || !Number.isInteger(data.part) || data.part < 0 ||
      data.part >= count || typeof data.payload !== "string" || !/^[0-9a-v]{1,180}$/.test(data.payload) ||
      (data.part < count - 1 && data.payload.length !== 180))
    throw new ApiError(400, "invalid_declaration_receipt");
  return { id: data.ticket, sender: data.slot, part: data.part, count, payload: data.payload };
}

// Base32hex, most significant bit first. The character count must be exactly
// ceil(bytes * 8 / 5) and the unused low bits of the last character zero.
function decodeBase32(text) {
  const bytes = [];
  let value = 0, bits = 0;
  for (const character of text) {
    const digit = alphabet.indexOf(character);
    if (digit < 0) return null;
    value = value << 5 | digit;
    bits += 5;
    if (bits >= 8) {
      bits -= 8;
      bytes.push(value >> bits);
      value &= (1 << bits) - 1;
    }
  }
  return bits < 5 && value === 0 && Math.ceil(bytes.length * 8 / 5) === text.length ? bytes : null;
}

// h = (h * 257 + byte + 1) mod 1048573 over the ASCII id, then the record.
function check(id, bytes) {
  let h = 0;
  for (const byte of [...new TextEncoder().encode(id), ...bytes]) h = (h * 257 + byte + 1) % 1048573;
  return h;
}

// A corrupt record (decoding or check failure) is no declaration at all. Once
// the check matches, the record is the sender's statement, however short: it
// either is an admissible format-1 roster (valid) or it is invalid and can only veto.
export function decodeDeclaration(id, payload) {
  const bytes = decodeBase32(payload);
  if (!bytes || bytes.length < checkBytes) return { status: "corrupt" };
  const body = bytes.slice(0, -checkBytes), [a, b, c] = bytes.slice(-checkBytes);
  if ((a << 16 | b << 8 | c) !== check(id, body)) return { status: "corrupt" };
  const record = parseRecord(body);
  // A canonicalised record is fingerprinted as the anonymous roster it describes,
  // so the four senders of one W3Champions game agree (see parseRecord).
  const whole = record.canonical ? checked(id, reroster(body, record.names)) : bytes;
  const fingerprint = whole.map((n) => n.toString(16).padStart(2, "0")).join("");
  return { fingerprint, ...record };
}

// The same format-1 header carrying `names` as its roster.
function reroster(body, names) {
  const out = body.slice(0, 4);
  for (const name of names) {
    const text = new TextEncoder().encode(name);
    out.push(text.length, ...text);
  }
  return out;
}

function checked(id, body) {
  const h = check(id, body);
  return [...body, h >> 16 & 255, h >> 8 & 255, h & 255];
}

export function parseRecord(body) {
  const invalid = (reason) => ({ status: "invalid", reason });
  if (body[0] !== 1) return invalid("unsupported_declaration_format");
  if (!(body[1] & 1) || body[1] & ~3) return invalid("invalid_declaration_flags");
  const build = builds.get(body[2] << 8 | body[3]);
  if (!build) return invalid("unknown_map_build");
  const names = [];
  let offset = 4;
  for (let slot = 0; slot < 4; slot++) {
    const length = body[offset];
    if (!(length >= 1 && length <= 64) || offset + 1 + length > body.length)
      return invalid("invalid_declaration_entry");
    try {
      // Keep a leading BOM so the stored name is exactly the declared bytes.
      names.push(new TextDecoder("utf-8", { fatal: true, ignoreBOM: true })
        .decode(Uint8Array.from(body.slice(offset + 1, offset + 1 + length))));
    } catch {
      return invalid("invalid_declaration_name");
    }
    offset += 1 + length;
  }
  if (offset !== body.length) return invalid("invalid_declaration_entry");
  const source = body[1] & 2 ? "w3c" : "custom";
  // FLO names every W3Champions player "Player N": the import supplies the BattleTags.
  const anonymous = source === "w3c" && names.every(isPlaceholder);
  if (anonymous) return new Set(names).size === 4 ? { status: "valid", source, ...build, names, anonymous }
    : invalid("duplicate_battletag");
  // FLO renames only the other three seats, so each client keeps its own BattleTag and
  // the four declarations of one game differ by one name. Reduce such a record to the
  // anonymous roster it describes: every seat it does name must be its own placeholder,
  // and a named seat must be a BattleTag, so no other roster can take this shape. The
  // revealed name is dropped, exactly as when FLO renames all four.
  if (source === "w3c" && names.some(isPlaceholder)) {
    if (!names.every((name, slot) => isPlaceholder(name) ? name === placeholder(slot) : isBattleTag(name)))
      return invalid("invalid_battletag");
    if (names.some((name) => !isPlaceholder(name) && name.includes("?"))) return invalid("unencodable_name");
    // The sender's own BattleTag only tells which W3Champions game this is (w3c-link).
    return { status: "valid", source, ...build, anonymous: true, canonical: true,
      names: names.map((_, slot) => placeholder(slot)),
      revealed: names.flatMap((name, slot) => isPlaceholder(name) ? [] : [[slot, name]]) };
  }
  if (!names.every(isBattleTag)) return invalid("invalid_battletag");
  // The map sends 0x3F for a byte it cannot encode, so a name holding "?" is not
  // the player's name; a real BattleTag never contains it.
  if (names.some((name) => name.includes("?"))) return invalid("unencodable_name");
  if (new Set(names.map((name) => name.toLowerCase())).size !== 4) return invalid("duplicate_battletag");
  return { status: "valid", source, ...build, names };
}

export function recordBytes(fingerprint) {
  return fingerprint.match(/../g).map((pair) => parseInt(pair, 16));
}
