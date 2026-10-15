// Independent whole-integer encoder for the map's streaming bit encoder.
const chars = "0123456789abcdefghijklmnopqrstuv", raw = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
export const digits = (value, count) => Array.from({ length: count }, (_, i) => chars[Number((BigInt(value) >> BigInt(5 * i)) & 31n)]).join("");
export function timelinePackets(events, flags = 0) {
  const records = events.map(({ slot, type = 3, id = "hfoo", time }) => {
    const code = [...id].reduce((n, c) => n * 62 + raw.indexOf(c), 0) + 1;
    return digits(BigInt(slot) | BigInt(type) << 2n | BigInt(code) << 7n | BigInt(time / 10) << 31n, 11);
  }).join("");
  let a = 1, b = 0;
  for (const c of records) { a = (a + chars.indexOf(c) + 1) % 32749; b = (b + a) % 32749; }
  const parts = Math.max(1, Math.ceil(events.length / 15));
  return Array.from({ length: parts }, (_, part) => ({
    header: digits(part, 2) + digits(parts, 2) + digits(events.length, 3) + digits(a + b * 32768, 6) + flags,
    payload: records.slice(part * 165, (part + 1) * 165).padEnd(165, "0"),
  }));
}
export const events = (count = 491) => Array.from({ length: count }, (_, i) =>
  ({ slot: i % 4, type: i % 18, id: "A19C", time: i * 10 }));
