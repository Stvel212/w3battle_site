import { ApiError, isSlot } from "./http.js";
import { checksum, decodeFragment } from "./timeline-wire.js";

export async function receiveTimeline(db, collector, data) {
  if (data.event !== "timeline" || !isSlot(data.slot) ||
      typeof data.ticket !== "string" || !/^[0-9a-f]{15}$/.test(data.ticket))
    throw new ApiError(400, "invalid_timeline_receipt");
  const fragment = decodeFragment(data.header, data.payload, data.version);
  const table = data.version === 6 ? "timeline6_fragments" : "timeline_fragments";
  const session = await db.prepare(`SELECT s.match_id,s.expires_at,m.collector_id FROM ladder_sessions s
    JOIN matches m ON m.id=s.match_id WHERE ticket=?`).bind(data.ticket).first();
  if (!session || session.collector_id !== collector) throw new ApiError(404, "session_not_found");
  if (session.expires_at <= Math.floor(Date.now() / 1000)) throw new ApiError(410, "session_expired");
  const result = await db.batch([db.prepare(`INSERT INTO ${table}(match_id,sender_slot,part,header,payload)
    VALUES(?,?,?,?,?) ON CONFLICT(match_id,sender_slot,part) DO UPDATE SET conflicted=1
    WHERE ${table}.conflicted=0 AND (${table}.header!=excluded.header OR ${table}.payload!=excluded.payload)`)
    .bind(session.match_id, data.slot, fragment.part, data.header, data.payload)]);
  const stored = await db.prepare(`SELECT conflicted FROM ${table} WHERE match_id=? AND sender_slot=? AND part=?`)
    .bind(session.match_id, data.slot, fragment.part).first();
  if (stored.conflicted) throw new ApiError(409, "conflicting_timeline_fragment");
  // Timeline never invokes scoring, and may arrive before the terminal receipt.
  return { duplicate: result[0].meta.changes === 0, part: fragment.part, parts: fragment.parts };
}

export function timelineView(rows, statistics = null) {
  if (!rows.length) return { status: "missing", complete: false };
  const fragments = rows.map((r) => ({ ...r, ...decodeFragment(r.header, r.payload, r.version ?? 5) }));
  const reporters = [...new Set(rows.map((r) => r.sender_slot))].sort();
  const conflict = () => ({ status: "conflicting", complete: false, reporters });
  if (rows.some((r) => r.conflicted) || new Set(fragments.map((f) => f.manifest)).size !== 1) return conflict();
  const unique = new Map();
  for (const f of fragments) {
    if (unique.has(f.part) && unique.get(f.part).payload !== f.payload) return conflict();
    unique.set(f.part, f);
  }
  const first = fragments[0], ordered = [...unique.values()].sort((a, b) => a.part - b.part);
  const events = ordered.flatMap((f) => f.events);
  for (let i = 1; i < events.length; i++) if (events[i].time < events[i - 1].time) return conflict();
  if (statistics?.duration_ms != null && events.some((e) => e.time >= statistics.duration_ms + 1000)) return conflict();
  const received = unique.size === first.parts;
  if (received && checksum(ordered.map((f) => f.payload.slice(0, f.events.length * f.width)).join("")) !== first.hash) return conflict();
  const complete = received && !first.flags;
  return { status: complete ? "complete" : first.flags ? "truncated" : "partial", complete,
    source: `dns_r${first.version}`, reporters, events_expected: first.count, events_received: events.length,
    parts_expected: first.parts, parts_received: unique.size,
    missing_parts: Array.from({ length: first.parts }, (_, i) => i).filter((i) => !unique.has(i)),
    time_precision_ms: 10, events };
}

// Eligibility is checked on read, so reordered starts/finals expose stored fragments later.
export const timelineRows = `SELECT f.sender_slot,f.part,f.header,f.payload,f.conflicted,f.version FROM (
  SELECT *,5 AS version FROM timeline_fragments UNION ALL SELECT *,6 AS version FROM timeline6_fragments) f
  JOIN ladder_sessions s ON s.match_id=f.match_id WHERE f.match_id=?
  AND EXISTS(SELECT 1 FROM ladder_receipts r WHERE r.ticket=s.ticket AND r.slot=f.sender_slot AND r.event='s')
  AND EXISTS(SELECT 1 FROM ladder_receipts r WHERE r.ticket=s.ticket AND r.slot=f.sender_slot AND r.event IN ('l','w0','w1','w2','w3'))
  ORDER BY f.sender_slot,f.part`;

export async function matchTimeline(db, id, statistics) {
  const { results } = await db.prepare(timelineRows).bind(id).all();
  return timelineView(results, statistics);
}
