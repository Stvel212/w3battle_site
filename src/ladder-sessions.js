import { ApiError, isSlot } from "./http.js";
import { profiles } from "./queries.js";
import { registration, registerMatch, submitReport, matchView } from "./reporting.js";
import { applyDepartures } from "./ladder-departures.js";
import { receiveStatistics } from "./match-statistics.js";
import { persistFinalStatistics } from "./final-statistics.js";
import { receiveTimeline } from "./match-timeline.js";

const mapName = "Survival Chaos Reforged Rank";
const events = new Set(["s", "l", "w0", "w1", "w2", "w3", "v"]);
const bits = (n) => n === 0 ? 0 : Math.floor(Math.log2(n)) + 1;

// V2 uses 60 ticket bits, three 4-bit widths, then four exact profiles.
// Its 168-bit capacity is explicit; statistics are never rounded or truncated.
export function packetFits(players) {
  const widths = ["rank", "wins", "losses"].map((key) =>
    Math.max(...players.map((p) => bits(p[key] ?? 0))));
  return widths[0] <= 15 && widths[1] <= 12 && widths[2] <= 12 &&
    72 + 4 * widths.reduce((a, b) => a + b, 0) <= 168;
}

export async function createSession(db, collector, data) {
  if (data.map_name !== mapName || data.map_version !== "1.59")
    throw new ApiError(400, "unsupported_ranked_map");
  const roster = registration(data);
  const existing = await db.prepare("SELECT * FROM ladder_sessions WHERE match_id=?")
    .bind(data.match_id).first();
  if (existing) {
    // Validate the same owner and complete registration before revealing a ticket.
    await registerMatch(db, collector, data);
    return sessionView(existing, true);
  }
  const url = new URL("https://w3ladder.net/v1/profiles");
  for (const p of roster.players)
    url.searchParams.append("battletag", p.battletag);
  const snapshot = await profiles(db, url);
  if (!packetFits(snapshot.players)) throw new ApiError(422, "lobby_packet_capacity");
  const registered = await registerMatch(db, collector, data);
  if (registered.match.status !== "pending") throw new ApiError(409, "match_closed");
  const random = crypto.getRandomValues(new Uint8Array(8));
  const ticket = [...random].map((v) => v.toString(16).padStart(2, "0")).join("").slice(1);
  const expires = Math.floor(Date.now() / 1000) + 86400;
  await db.batch([db.prepare(`INSERT INTO ladder_sessions(match_id,ticket,snapshot,expires_at)
    VALUES(?,?,?,?) ON CONFLICT(match_id) DO NOTHING`)
    .bind(data.match_id, ticket, JSON.stringify(snapshot), expires)]);
  const stored = await db.prepare("SELECT * FROM ladder_sessions WHERE match_id=?")
    .bind(data.match_id).first();
  return sessionView(stored, stored.ticket !== ticket);
}

function sessionView(row, duplicate) {
  if (row.expires_at <= Math.floor(Date.now() / 1000))
    throw new ApiError(410, "session_expired");
  return { ...JSON.parse(row.snapshot), version: 2, match_id: row.match_id,
    ticket: row.ticket, expires_at: row.expires_at, duplicate };
}

// This is a shared match capability, not cryptographic proof of player identity.
// Only the server-side receiver holds the collector credential.
export async function receiveReceipt(db, collector, data) {
  if (data.version === 5 || data.version === 6) return receiveTimeline(db, collector, data);
  if (data.version === 4) {
    const final = await persistFinalStatistics(db, collector, data);
    const result = await receiveReceipt(db, collector, { ticket: data.ticket, slot: data.slot, event: final.event });
    return { ...result, duplicate: final.duplicate };
  }
  if (data.version === 3) return receiveStatistics(db, collector, data);
  const departure = data.version === 2 && /^l[0-3]$/.test(data.event);
  const legacy = (data.version === undefined || data.version === 1) && events.has(data.event);
  if (typeof data.ticket !== "string" || !/^[0-9a-f]{15}$/.test(data.ticket) ||
      !isSlot(data.slot) || (!legacy && !departure) ||
      (departure && +data.event[1] === data.slot))
    throw new ApiError(400, "invalid_ladder_receipt");
  const session = await db.prepare(`SELECT s.*,m.collector_id FROM ladder_sessions s
    JOIN matches m ON m.id=s.match_id WHERE ticket=?`).bind(data.ticket).first();
  if (!session || session.collector_id !== collector)
    throw new ApiError(404, "session_not_found");
  if (session.expires_at <= Math.floor(Date.now() / 1000))
    throw new ApiError(410, "session_expired");
  const inserted = await db.batch([departure ?
    db.prepare(`INSERT INTO ladder_departures(ticket,sender_slot,leaver_slot)
      VALUES(?,?,?) ON CONFLICT DO NOTHING`).bind(data.ticket, data.slot, +data.event[1]) :
    db.prepare(`INSERT INTO ladder_receipts(ticket,slot,event)
      VALUES(?,?,?) ON CONFLICT DO NOTHING`).bind(data.ticket, data.slot, data.event)]);
  const { results } = await db.prepare("SELECT event FROM ladder_receipts WHERE ticket=? AND slot=?")
    .bind(data.ticket, data.slot).all();
  const received = new Set(results.map((r) => r.event));
  // DNS can reorder start and end. Keep both durably and process once start arrives.
  if (received.has("s")) {
    if (received.has("v")) {
      await db.batch([db.prepare(`UPDATE matches SET status='void',finalized_at=CURRENT_TIMESTAMP
        WHERE id=? AND status='pending'`).bind(session.match_id)]);
    }
    await applyDepartures(db, session, data.slot);
    if (!received.has("v") && !departure) {
      for (const event of [...received].filter((e) => e !== "s").sort()) {
        const messages = event === "l" ? [`FlagP ${data.slot} loser`] :
          [0, 1, 2, 3].map((slot) => `FlagP ${slot} ${slot === +event[1] ? "winner" : "loser"}`);
        await submitReport(db, collector, { match_id: session.match_id,
          sender_slot: data.slot, version: 1, format: "w3mmd", messages }, "dns_result");
      }
    }
  }
  return { duplicate: inserted[0].meta.changes === 0,
    match: await matchView(db, session.match_id) };
}
