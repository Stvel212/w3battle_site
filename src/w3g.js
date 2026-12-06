// Warcraft III .w3g replay reader: header, lobby, players, leaves, chat counts,
// per-player actions (APM) and the W3MMD messages the map synced into the game.
// Chat text is returned only when asked for (`{ chat: true }`): a summary is public, private ally
// chat is not. The moderation asks for it, for the staff to read a reported game's chat.
// Unknown actions end only their own command block, so a newer client action
// costs precision (`unknown_actions`), not the whole replay.

const MAGIC = "Warcraft III recorded game\x1a\0";
const BLOCK_SIZE = 8192;
const MAX_DATA = 64 * 1024 * 1024;
const MAX_MMD = 4096;
export const MAX_CHAT = 2000, MAX_CHAT_TEXT = 255;

export class ReplayError extends Error {}
export const ascii = (bytes) => String.fromCharCode(...bytes);

class Reader {
  constructor(bytes, offset = 0, end = bytes.length) {
    this.bytes = bytes;
    this.view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    this.offset = offset;
    this.end = end;
  }
  need(size) {
    if (this.offset + size > this.end) throw new ReplayError("truncated");
  }
  left() { return this.end - this.offset; }
  peek() { this.need(1); return this.bytes[this.offset]; }
  u8() { this.need(1); return this.bytes[this.offset++]; }
  u16() { this.need(2); const v = this.view.getUint16(this.offset, true); this.offset += 2; return v; }
  u32() { this.need(4); const v = this.view.getUint32(this.offset, true); this.offset += 4; return v; }
  skip(size) { this.need(size); this.offset += size; }
  take(size) { this.need(size); const v = this.bytes.subarray(this.offset, this.offset + size); this.offset += size; return v; }
  // Null-terminated UTF-8.
  string() {
    const start = this.offset;
    while (this.offset < this.end && this.bytes[this.offset] !== 0) this.offset++;
    if (this.offset >= this.end) throw new ReplayError("truncated");
    const text = new TextDecoder().decode(this.bytes.subarray(start, this.offset));
    this.offset++;
    return text;
  }
}

export function readHeader(bytes) {
  if (bytes.length < 0x44) throw new ReplayError("not_a_replay");
  const reader = new Reader(bytes);
  if (ascii(reader.take(28)) !== MAGIC) throw new ReplayError("not_a_replay");
  const headerSize = reader.u32(), compressedSize = reader.u32(), headerVersion = reader.u32();
  const dataSize = reader.u32(), blocks = reader.u32();
  if (headerVersion !== 1) throw new ReplayError("unsupported_header");
  const product = ascii(reader.take(4)).split("").reverse().join("");
  const version = reader.u32(), build = reader.u16(), flags = reader.u16(), durationMs = reader.u32();
  if (headerSize < 0x44 || headerSize > bytes.length || dataSize > MAX_DATA || blocks > MAX_DATA / BLOCK_SIZE + 1)
    throw new ReplayError("invalid_header");
  return { headerSize, compressedSize, dataSize, blocks, product, version, build,
    multiplayer: (flags & 0x8000) !== 0, durationMs };
}

// Each block is its own zlib stream. Some writers leave a block's stream
// unterminated, so whatever inflated before the error counts.
async function inflate(block) {
  const stream = new Blob([block]).stream().pipeThrough(new DecompressionStream("deflate"));
  const reader = stream.getReader(), chunks = [];
  let length = 0;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      chunks.push(value);
      length += value.length;
      if (length > BLOCK_SIZE * 2) throw new ReplayError("invalid_block");
    }
  } catch (error) {
    if (error instanceof ReplayError) throw error;
  }
  const out = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) { out.set(chunk, offset); offset += chunk.length; }
  return out;
}

export async function decompress(bytes, header) {
  const reader = new Reader(bytes, header.headerSize);
  const data = new Uint8Array(header.blocks * BLOCK_SIZE);
  let offset = 0;
  for (let n = 0; n < header.blocks; n++) {
    // Reforged: u32 compressed, u32 decompressed, u32 checksum. Classic: u16, u16, u32.
    // The decompressed size is always one full block, which tells the two apart.
    reader.need(8);
    const reforged = reader.view.getUint32(reader.offset + 4, true) === BLOCK_SIZE;
    let compressed, size;
    if (reforged) { compressed = reader.u32(); size = reader.u32(); reader.skip(4); }
    else { compressed = reader.u16(); size = reader.u16(); reader.skip(4); }
    if (size !== BLOCK_SIZE) throw new ReplayError("invalid_block");
    const block = await inflate(reader.take(compressed));
    if (!block.length) throw new ReplayError("invalid_block");
    data.set(block.subarray(0, BLOCK_SIZE), offset);
    offset += BLOCK_SIZE;
  }
  return data.subarray(0, Math.min(header.dataSize || data.length, data.length));
}

// Game settings and the map path travel in a masked string: every eighth byte
// says which of the next seven had 1 added to avoid zeros.
function decodeSettings(encoded) {
  const out = [];
  for (let i = 0; i < encoded.length; i += 8) {
    const mask = encoded[i];
    for (let j = 1; j < 8 && i + j < encoded.length; j++)
      out.push(mask & (1 << j) ? encoded[i + j] : encoded[i + j] - 1);
  }
  const reader = new Reader(Uint8Array.from(out));
  try {
    reader.skip(13);
    return { map: reader.string(), host: reader.string() };
  } catch {
    return { map: null, host: null };
  }
}

function playerRecord(reader) {
  reader.u8();
  const id = reader.u8(), name = reader.string(), extra = reader.u8();
  reader.skip(extra);
  return { id, name };
}

// Minimal protobuf walk over the Reforged player metadata: any message with
// field 1 (player id) and field 2 (BattleTag) is a player.
function protobufPlayers(bytes, found, depth = 0) {
  const fields = {};
  let offset = 0;
  const varint = () => {
    let value = 0, shift = 0, byte;
    do {
      if (offset >= bytes.length || shift > 28) throw new ReplayError("protobuf");
      byte = bytes[offset++];
      value += (byte & 0x7f) * 2 ** shift;
      shift += 7;
    } while (byte & 0x80);
    return value;
  };
  try {
    while (offset < bytes.length) {
      const key = varint(), field = Math.floor(key / 8), wire = key & 7;
      if (wire === 0) fields[field] = varint();
      else if (wire === 2) {
        const length = varint();
        if (offset + length > bytes.length) return null;
        const value = bytes.subarray(offset, offset + length);
        offset += length;
        if (depth < 4) protobufPlayers(value, found, depth + 1);
        if (field === 2 && typeof fields[2] === "undefined")
          fields[2] = new TextDecoder("utf-8", { fatal: true }).decode(value);
      } else if (wire === 1) offset += 8;
      else if (wire === 5) offset += 4;
      else return null;
    }
  } catch {
    return null;
  }
  if (Number.isInteger(fields[1]) && typeof fields[2] === "string" && /^[^\s#]{1,32}#\d{3,12}$/u.test(fields[2]))
    found.set(fields[1], fields[2]);
  return fields;
}

// Byte length after the action id; a function for variable-length actions.
const stringsThen = (count, tail) => (r) => { for (let n = 0; n < count; n++) r.string(); r.skip(tail); };
const ACTIONS = {
  0x01: 0, 0x02: 0, 0x03: 1, 0x04: 0, 0x05: 0, 0x06: stringsThen(1, 0), 0x07: 4,
  0x10: 14, 0x11: 22, 0x12: 30, 0x13: 38, 0x14: 43,
  0x16: (r) => { r.skip(1); r.skip(r.u16() * 8); },
  0x17: (r) => { r.skip(1); r.skip(r.u16() * 8); },
  0x18: 2, 0x19: 12, 0x1a: 0, 0x1b: 9, 0x1c: 9, 0x1d: 8, 0x1e: 5, 0x21: 8,
  0x20: 0, 0x22: 0, 0x23: 0, 0x24: 0, 0x25: 0, 0x26: 0, 0x27: 5, 0x28: 5, 0x29: 0,
  0x2a: 0, 0x2b: 0, 0x2c: 0, 0x2d: 5, 0x2e: 4, 0x2f: 0, 0x30: 0, 0x31: 0, 0x32: 0,
  0x50: 5, 0x51: 9, 0x60: (r) => { r.skip(8); r.string(); }, 0x61: 0, 0x62: 12,
  0x66: 0, 0x67: 0, 0x68: 12, 0x69: 16, 0x6a: 16, 0x75: 1,
};
// Pause, speed, save and other non-command actions are not counted as APM.
const NOT_APM = new Set([0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x1a, 0x6b, 0x75]);

const LEAVE_RESULTS = { 0x07: "left", 0x08: "lost", 0x09: "won", 0x0a: "draw", 0x0b: "observer_left" };

export function parseData(data, header, { chat: withChat = false } = {}) {
  const reader = new Reader(data);
  reader.skip(4);
  const host = playerRecord(reader);
  const gameName = reader.string();
  reader.string();
  // The masked settings string never contains a zero byte, so it ends at one.
  const encodedStart = reader.offset;
  reader.string();
  const settings = decodeSettings(data.subarray(encodedStart, reader.offset - 1));
  // Player count, game type, language.
  reader.skip(12);
  const records = new Map([[host.id, host]]);
  while (reader.left() && reader.peek() === 0x16) {
    const record = playerRecord(reader);
    records.set(record.id, record);
    reader.skip(4);
  }
  const battletags = new Map();
  while (reader.left() && [0x38, 0x39].includes(reader.peek())) {
    reader.u8();
    reader.u8();
    protobufPlayers(reader.take(reader.u32()), battletags);
  }
  if (reader.u8() !== 0x19) throw new ReplayError("missing_game_start");
  const startLength = reader.u16(), startEnd = reader.offset + startLength;
  const slotCount = reader.u8(), recordSize = Math.floor((startLength - 7) / Math.max(slotCount, 1));
  if (!slotCount || recordSize < 9) throw new ReplayError("invalid_slots");
  const slots = [];
  for (let slot = 0; slot < slotCount; slot++) {
    const base = reader.offset;
    const id = reader.u8(); reader.u8();
    const status = reader.u8(), computer = reader.u8(), team = reader.u8(), color = reader.u8(), race = reader.u8();
    reader.offset = base + recordSize;
    if (status === 2) slots.push({ slot, id, computer: computer === 1, team, color, race });
  }
  reader.offset = startEnd;

  const players = new Map();
  for (const s of slots) {
    if (s.computer) continue;
    const observer = s.team === 24 || (slotCount <= 12 && s.team === 12);
    players.set(s.id, { id: s.id, name: records.get(s.id)?.name ?? null,
      battletag: battletags.get(s.id) ?? null, slot: s.slot, team: observer ? null : s.team,
      color: s.color, race_flags: s.race, observer,
      actions: 0, apm: 0, chat_messages: 0, left_at_ms: null, leave_reason: null, leave_result: null });
  }
  const mmd = new Map();
  let time = 0, unknownActions = 0, truncated = false;
  const chat = [];
  // A W3Champions game hosted by Flo writes no chat blocks: its messages are only in the actions, as the
  // chat events the map's triggers listen to (0x60), one copy for each event, with no audience. Those
  // are the chat when the replay has no other. In a replay with chat blocks they hold what its owner did
  // not see: the map listens to every message, so another team's words to its allies, or a whisper, are
  // there too; those are added, their audience -2 (not to all, to whom unknown).
  const heard = [];

  const actions = (player, block) => {
    const r = new Reader(block);
    while (r.left()) {
      const id = r.u8();
      if (id === 0x60 && withChat && player) {
        r.skip(8);
        const text = r.string().replace(/[ -]/g, " ").trim().slice(0, MAX_CHAT_TEXT), last = heard.at(-1);
        if (text && heard.length < MAX_CHAT && !(last && last[0] === time && last[1] === player.id && last[3] === text)) heard.push([time, player.id, -1, text]);
        continue;
      }
      if (id === 0x6b) {
        const file = r.string(), group = r.string(), key = r.string();
        r.skip(4);
        if (file === "MMD.Dat" && /^val:\d+$/.test(group) && !mmd.has(group) && mmd.size < MAX_MMD)
          mmd.set(group, key);
        continue;
      }
      const size = ACTIONS[id];
      if (size === undefined) { unknownActions++; return; }
      if (typeof size === "function") size(r); else r.skip(size);
      if (player && !NOT_APM.has(id)) player.actions++;
    }
  };

  try {
    while (reader.left()) {
      const kind = reader.u8();
      if (kind === 0x00) break;
      if (kind === 0x17) {
        const reason = reader.u32(), id = reader.u8(), result = reader.u32();
        reader.skip(4);
        const player = players.get(id);
        if (player && player.left_at_ms === null)
          Object.assign(player, { left_at_ms: time, leave_reason: reason, leave_result: LEAVE_RESULTS[result] ?? null });
      } else if ([0x1a, 0x1b, 0x1c].includes(kind)) reader.skip(4);
      else if (kind === 0x1e || kind === 0x1f) {
        const length = reader.u16(), end = reader.offset + length;
        if (end > reader.end) throw new ReplayError("truncated");
        time += reader.u16();
        while (reader.offset < end) {
          const id = reader.u8(), size = reader.u16();
          if (reader.offset + size > end) throw new ReplayError("truncated");
          const block = reader.take(size);
          try { actions(players.get(id), block); } catch { unknownActions++; }
        }
        reader.offset = end;
      } else if (kind === 0x20) {
        const id = reader.u8(), length = reader.u16(), block = reader.take(length);
        const player = players.get(id);
        if (player) player.chat_messages++;
        // Flags 0x20: a message in the game, its audience next (0 all, 1 allies, 2 observers,
        // 3 + n the player in slot n); 0x10: one before the game started, to all.
        if (withChat && chat.length < MAX_CHAT && length > 1) {
          const r = new Reader(block), flags = r.u8(), to = flags === 0x20 && r.left() > 4 ? r.u32() : 0;
          try {
            const text = r.string().replace(/[ -]/g, " ").trim().slice(0, MAX_CHAT_TEXT);
            if (text) chat.push([time, id, to, text]);
          } catch { /* a message cut short is left out */ }
        }
      } else if (kind === 0x22) reader.skip(reader.u8());
      else if (kind === 0x23) reader.skip(10);
      else if (kind === 0x2f) reader.skip(8);
      else throw new ReplayError("unknown_block");
    }
  } catch (error) {
    if (!(error instanceof ReplayError)) throw error;
    truncated = true;
  }

  const durationMs = header.durationMs || time;
  for (const player of players.values()) {
    const played = player.left_at_ms ?? durationMs;
    player.apm = played > 0 ? Math.round(player.actions / (played / 60000)) : 0;
  }
  return {
    format: 1,
    product: header.product, version: header.version, build: header.build,
    multiplayer: header.multiplayer, duration_ms: durationMs,
    game_name: gameName, map: settings.map, host: settings.host ?? host.name,
    players: [...players.values()].sort((a, b) => a.slot - b.slot),
    mmd: [...mmd.entries()].sort((a, b) => +a[0].slice(4) - +b[0].slice(4)).map(([, message]) => message),
    unknown_actions: unknownActions, truncated,
    ...(withChat ? { chat: chat.length ? withUnseen(chat, heard) : heard } : {}),
  };
}

// The chat events not among the chat blocks: by the same player with the same words, a few seconds apart.
const SAME_MESSAGE_MS = 3000;
function withUnseen(chat, heard) {
  const unseen = heard.filter(([t, id, , text]) => !chat.some(([c, cid, , ctext]) => cid === id && ctext === text && Math.abs(c - t) <= SAME_MESSAGE_MS));
  if (!unseen.length) return chat;
  return [...chat, ...unseen.map(([t, id, , text]) => [t, id, -2, text])].sort((a, b) => a[0] - b[0]).slice(0, MAX_CHAT);
}

export async function parseReplay(bytes, options) {
  const header = readHeader(bytes);
  return parseData(await decompress(bytes, header), header, options);
}
