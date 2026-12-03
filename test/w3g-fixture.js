import { deflateSync } from 'node:zlib';

// A small Reforged-layout .w3g with chat: a host and two players (alice#1234 and bob#1234 in slots
// 1 and 2, teams 0 and 1), and the messages given as [ms, player id, to, text]: to 0 all, 1 allies,
// 2 observers, 3 + n the player in slot n. Each message's time is the game's time when it was said.
const bytes = (...parts) => Uint8Array.from(parts.flatMap(p =>
  typeof p === 'string' ? [...new TextEncoder().encode(p)] : Array.isArray(p) ? p : [p]));
const u16 = n => [n & 255, n >> 8];
const u32 = n => [n & 255, (n >> 8) & 255, (n >> 16) & 255, n >>> 24];
const z = s => [...new TextEncoder().encode(s), 0];
function encodeSettings(raw) {
  const out = [];
  for (let i = 0; i < raw.length; i += 7) {
    const group = raw.slice(i, i + 7);
    let mask = 1;
    const encoded = group.map((b, j) => {
      if (b % 2) { mask |= 1 << (j + 1); return b; }
      return b + 1;
    });
    out.push(mask, ...encoded);
  }
  return out;
}

export function chatReplay(messages = [], { durationMs = 600000, names = ['alice#1234', 'bob#1234'] } = {}) {
  const settings = encodeSettings([2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 4, ...z('Maps/Download/SurvivalChaos.w3x'), ...z('Host'), 0]);
  const slot = (id, team, color) => [id, 100, 2, 0, team, color, 0x20, 1, 100];
  const start = [2, ...slot(2, 0, 0), ...slot(3, 1, 1), ...u32(7), 0, 2];
  let time = 0;
  const timeline = messages.flatMap(([ms, id, to, text]) => {
    // A tick moves the time at most 65 seconds: a long pause takes several.
    const ticks = [];
    for (let step = Math.max(0, ms - time); ticks.length === 0 || step > 0; step -= Math.min(step, 60000))
      ticks.push(0x1f, ...u16(2), ...u16(Math.min(step, 60000)));
    time = ms;
    // [ms, id, { leave: [reason, result] }]: the player leaves the game then.
    if (to && to.leave) return [...ticks, 0x17, ...u32(to.leave[0]), id, ...u32(to.leave[1]), ...u32(0)];
    // [ms, id, { flo: n }, text]: said in a game hosted by Flo, which writes no chat block: only the
    // chat event the map listens to (action 0x60), n copies of it.
    if (to && to.flo) {
      const acts = Array.from({ length: to.flo }, (_, k) => [0x60, ...u32(0x7dab + k), ...u32(0x7dae + k), ...z(text)]).flat();
      return [...ticks, 0x1f, ...u16(2 + 3 + acts.length), ...u16(0), id, ...u16(acts.length), ...acts];
    }
    const body = [0x20, ...u32(to), ...z(text)];
    return [...ticks, 0x20, id, ...u16(body.length), ...body];
  });
  const data = bytes(u32(0x110), 0, 1, z('Host'), 1, 0, z('Survival Chaos #42'), 0, settings, 0, u32(2), u32(9), u32(0),
    0x16, 2, z(names[0]), 1, 0, u32(0), 0x16, 3, z(names[1]), 1, 0, u32(0),
    0x19, u16(start.length), start, timeline, 0, 0, 0);
  const blocks = [];
  for (let offset = 0; offset < data.length; offset += 8192) {
    const block = new Uint8Array(8192);
    block.set(data.subarray(offset, offset + 8192));
    const compressed = deflateSync(block);
    blocks.push(bytes(u32(compressed.length), u32(8192), u32(0), [...compressed]));
  }
  const body = blocks.flatMap(b => [...b]);
  return bytes('Warcraft III recorded game\x1a\0', u32(0x44), u32(0x44 + body.length), u32(1), u32(data.length), u32(blocks.length),
    [...'W3XP'].map(c => c.charCodeAt(0)).reverse(), u32(10100), u16(24268), u16(0x8000), u32(durationMs), u32(0), body);
}
