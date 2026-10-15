import { ApiError, isSlot } from "./http.js";
import { decodeStatistics } from "./match-statistics.js";

const alphabet = "0123456789abcdefghijklmnopqrstuv";
const rawAlphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

// r4 is one DNS question: 875 bits = 175 base32 characters, split into 59/58/58 labels.
// Rawcodes are losslessly base62-packed in 24 bits (zero is absent). The WIN and
// complete card are durably stored together before the existing rating path runs.
export function decodeFinalStatistics(payload) {
  if (typeof payload !== "string" || !/^[0-9a-v]{175}$/.test(payload))
    throw new ApiError(400, "invalid_final_statistics");
  let bit = 0;
  const take = (width) => {
    let result = 0;
    for (let n = 0; n < width; n++, bit++)
      result += ((alphabet.indexOf(payload[Math.floor(bit / 5)]) >> (bit % 5)) & 1) * 2 ** n;
    return result;
  };
  const hex = (n, width) => n.toString(16).padStart(width, "0");
  const rawcode = () => {
    let value = take(24);
    if (value === 0) return "00000000";
    if (value > 62 ** 4) throw new ApiError(400, "invalid_final_rawcode");
    value--;
    let result = "";
    for (let n = 0; n < 4; n++) {
      result = hex(rawAlphabet.charCodeAt(value % 62), 2) + result;
      value = Math.floor(value / 62);
    }
    return result;
  };
  let legacy = hex(take(2), 1) + hex(take(17), 6);
  for (let slot = 0; slot < 4; slot++) {
    for (let i = 0; i < 5; i++) legacy += rawcode();
    legacy += hex(take(3), 1) + hex(take(17), 6) + hex(take(2), 1);
    for (let i = 0; i < 3; i++) legacy += rawcode();
  }
  return decodeStatistics(legacy);
}

export async function persistFinalStatistics(db, collector, data) {
  if (data.event !== "final" || !isSlot(data.slot) ||
      typeof data.ticket !== "string" || !/^[0-9a-f]{15}$/.test(data.ticket))
    throw new ApiError(400, "invalid_final_receipt");
  const stats = decodeFinalStatistics(data.payload);
  const session = await db.prepare(`SELECT s.match_id,s.expires_at,m.collector_id FROM ladder_sessions s
    JOIN matches m ON m.id=s.match_id WHERE ticket=?`).bind(data.ticket).first();
  if (!session || session.collector_id !== collector) throw new ApiError(404, "session_not_found");
  if (session.expires_at <= Math.floor(Date.now() / 1000)) throw new ApiError(410, "session_expired");
  const payload = JSON.stringify({ ...stats, wire_version: 4 });
  // Preserve a loser's earlier self-report instead of replacing it with a wider ballot.
  const event = stats.winner_slot === data.slot ? "w" + stats.winner_slot : "l";
  const result = await db.batch([
    db.prepare(`INSERT INTO match_statistics(match_id,sender_slot,payload) VALUES(?,?,?)
      ON CONFLICT DO NOTHING`).bind(session.match_id, data.slot, payload),
    db.prepare(`INSERT INTO ladder_receipts(ticket,slot,event)
      SELECT ?,?,? WHERE EXISTS(SELECT 1 FROM match_statistics WHERE match_id=? AND sender_slot=? AND payload=?)
      ON CONFLICT DO NOTHING`).bind(data.ticket, data.slot, event, session.match_id, data.slot, payload),
  ]);
  const stored = await db.prepare(`SELECT payload FROM match_statistics WHERE match_id=? AND sender_slot=?`)
    .bind(session.match_id, data.slot).first();
  if (stored.payload !== payload) throw new ApiError(409, "conflicting_final_statistics");
  return { event, duplicate: result.every((r) => r.meta.changes === 0) };
}
