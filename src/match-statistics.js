import { ApiError, isSlot } from "./http.js";
import { standIn, withScreborn } from "./screborn.js";

// r3: winner(1), duration seconds(6), then four 72-hex player records.
// Each record: race/bonus1/bonus2/aura/ultimate (5*8), place(1), alive(6),
// rerolls(1), initial race/reroll1/reroll2 (3*8). Zero rawcodes mean absent.
export function decodeStatistics(hex) {
  if (typeof hex !== "string" || !/^[0-9a-f]{295}$/.test(hex))
    throw new ApiError(400, "invalid_statistics_packet");
  let offset = 0;
  const number = (width) => { const n = parseInt(hex.slice(offset, offset + width), 16); offset += width; return n; };
  const rawcode = () => {
    const n = number(8);
    if (n === 0) return null;
    const text = String.fromCharCode(n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255);
    if (!/^[A-Za-z0-9]{4}$/.test(text)) throw new ApiError(400, "invalid_statistics_rawcode");
    return text;
  };
  const winner_slot = number(1), duration_ms = number(6) * 1000;
  if (!isSlot(winner_slot) || duration_ms > 86400000)
    throw new ApiError(400, "invalid_statistics_duration_or_winner");
  const players = Array.from({ length: 4 }, (_, slot) => {
    const race = rawcode(), bonus = [rawcode(), rawcode()].filter(Boolean), aura = rawcode(), ultimate = rawcode();
    const place = number(1), time_alive_ms = number(6) * 1000, rerolls = number(1);
    const initial_race = rawcode(), reroll_races = [rawcode(), rawcode()].filter(Boolean);
    if (place > 4 || time_alive_ms > duration_ms || rerolls > 2 || reroll_races.length !== rerolls ||
        (slot === winner_slot ? place !== 1 : place === 1))
      throw new ApiError(400, "invalid_player_statistics");
    return { slot, race, bonus, aura, ultimate, place: place || null,
      time_alive_ms: place ? time_alive_ms : null, rerolls, initial_race, reroll_races };
  });
  const places = players.map((p) => p.place).filter(Boolean);
  if (new Set(places).size !== places.length) throw new ApiError(400, "duplicate_statistics_place");
  return { winner_slot, duration_ms, players };
}

export async function receiveStatistics(db, collector, data) {
  if (data.event !== "stats" || !isSlot(data.slot) || ![0, 1, 2].includes(data.part) ||
      typeof data.ticket !== "string" || !/^[0-9a-f]{15}$/.test(data.ticket) ||
      typeof data.payload !== "string" ||
      !(new RegExp(`^[0-9a-f]{${data.part === 2 ? 95 : 100}}$`)).test(data.payload))
    throw new ApiError(400, "invalid_statistics_fragment");
  const session = await db.prepare(`SELECT s.match_id,s.expires_at,m.collector_id FROM ladder_sessions s
    JOIN matches m ON m.id=s.match_id WHERE ticket=?`).bind(data.ticket).first();
  if (!session || session.collector_id !== collector) throw new ApiError(404, "session_not_found");
  if (session.expires_at <= Math.floor(Date.now() / 1000)) throw new ApiError(410, "session_expired");
  const inserted = await db.batch([db.prepare(`INSERT INTO statistics_fragments(match_id,sender_slot,part,payload)
    VALUES(?,?,?,?) ON CONFLICT DO NOTHING`).bind(session.match_id, data.slot, data.part, data.payload)]);
  const { results } = await db.prepare(`SELECT part,payload FROM statistics_fragments
    WHERE match_id=? AND sender_slot=? ORDER BY part`).bind(session.match_id, data.slot).all();
  if (results.find((r) => r.part === data.part).payload !== data.payload)
    throw new ApiError(409, "conflicting_statistics_fragment");
  if (results.length === 3) {
    const stats = decodeStatistics(results.map((r) => r.payload).join(""));
    await db.batch([db.prepare(`INSERT INTO match_statistics(match_id,sender_slot,payload)
      VALUES(?,?,?) ON CONFLICT DO NOTHING`).bind(session.match_id, data.slot, JSON.stringify(stats))]);
  }
  return { duplicate: inserted[0].meta.changes === 0, match_id: session.match_id,
    fragments_received: results.length, complete: results.length === 3 };
}

export function statisticsView(reports, players) {
  if (!reports.length) return { status: "missing" };
  const values = reports.map(({ payload: { wire_version, ...stats } }) => stats);
  const snapshots = new Set(values.map((s) => JSON.stringify(s)));
  const stats = values[0];
  const scoredWinner = players.find((p) => p.result === "WIN");
  if (snapshots.size !== 1 || (scoredWinner && scoredWinner.slot !== stats.winner_slot))
    return { status: "conflicting", reporters: reports.map((r) => r.sender_slot) };
  const versions = new Set(reports.map((r) => r.payload.wire_version ?? 3));
  const source = versions.size === 1 ? `dns_r${[...versions][0]}` : "mixed_dns";
  return { status: reports.length > 1 ? "corroborated" : "reported", source,
    reporters: reports.map((r) => r.sender_slot), ...stats };
}

export async function matchStatistics(db, id, players) {
  const { results } = await db.prepare(`SELECT st.sender_slot,st.payload FROM match_statistics st
    JOIN ladder_sessions s ON s.match_id=st.match_id WHERE st.match_id=?
    AND EXISTS(SELECT 1 FROM ladder_receipts r WHERE r.ticket=s.ticket AND r.slot=st.sender_slot AND r.event='s')
    AND EXISTS(SELECT 1 FROM ladder_receipts r WHERE r.ticket=s.ticket AND r.slot=st.sender_slot AND r.event IN ('l','w0','w1','w2','w3'))
    ORDER BY st.sender_slot`).bind(id).all();
  const screborn = results.length ? null : await db.prepare(`SELECT ${standIn("?1")}`).bind(id).first();
  return withScreborn(statisticsView(results.map((r) => ({ ...r, payload: JSON.parse(r.payload) })), players),
    screborn?.screborn_json, players, screborn?.stand_in_source);
}
