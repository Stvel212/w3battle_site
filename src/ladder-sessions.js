import { model } from "./mmr-model.js";
import { ApiError, isSlot } from "./http.js";
import { profiles } from "./queries.js";
import { registration, registerMatch, submitReport, matchView } from "./reporting.js";
import { applyDepartures } from "./ladder-departures.js";
import { receiveStatistics } from "./match-statistics.js";
import { persistFinalStatistics } from "./final-statistics.js";
import { receiveCard } from "./card-c02.js";
import { receiveTimeline } from "./match-timeline.js";
import { countryObservation, recordCountry } from "./player-country.js";
import { rankedSession } from "./ranked-maps.js";
import { refuseBanned } from "./game-bans.js";
import { SEASONS, seasonAt } from "./seasons.js";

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

// V4: two 5-bit widths + 60-bit ticket, then rank, signed MMR and
// provisional flag for each player. The original v1/v2/v3 wire is unchanged.
export function mmrPacketFits(players) {
  const widths = [Math.max(...players.map(p => bits(p.rank ?? 0))),
    Math.max(...players.map(p => bits(p.mmr >= 0 ? p.mmr * 2 : -p.mmr * 2 - 1)))];
  return players.length === 4 && players.every(p => Number.isSafeInteger(p.mmr) &&
    Number.isSafeInteger(p.mmr_games) && p.mmr_games >= 0 &&
    (p.rank === null || (Number.isSafeInteger(p.rank) && p.rank > 0 && p.mmr_games >= model.provisional_games))) &&
    widths[0] <= 23 && widths[1] <= 23 && 74 + 4 * (widths[0] + widths[1]) <= 168;
}

export async function createSession(db, collector, data) {
  // The map and version decide the packet (ranked_maps, edited in the admin panel).
  const kind = await rankedSession(db, data?.map_name, data?.map_version);
  const mmr = kind === "mmr" && data.packet_version === 4;
  if (!mmr && (kind !== "legacy" || data.packet_version !== undefined))
    throw new ApiError(400, "unsupported_ranked_map");
  const roster = registration(data);
  const existing = await db.prepare("SELECT * FROM ladder_sessions WHERE match_id=?")
    .bind(data.match_id).first();
  if (existing) {
    // Validate the same owner and complete registration before revealing a ticket.
    await registerMatch(db, collector, data);
    return sessionView(existing, true);
  }
  // Before anything is written: a banned player leaves no match and no session behind.
  await refuseBanned(db, data);
  const url = new URL("https://w3battle.net/v1/profiles");
  if (mmr) url.searchParams.set("rating", "mmr");
  for (const p of roster.players)
    url.searchParams.append("battletag", p.battletag);
  let snapshot = await profiles(db, url);
  if (!(mmr ? mmrPacketFits : packetFits)(snapshot.players)) throw new ApiError(422, "lobby_packet_capacity");
  const registered = await registerMatch(db, collector, data);
  if (registered.match.status !== "pending") throw new ApiError(409, "match_closed");
  if (mmr) {
    // Registration froze these fields atomically with the scoring roster. A
    // concurrent result may have changed live profiles since the preflight.
    const { results } = await db.prepare(`SELECT mp.slot,p.battletag,r.wins,r.losses,r.rank,
      CAST(ROUND(r.mmr) AS INTEGER) AS mmr,r.games AS mmr_games
      FROM mmr_rosters r JOIN match_players mp ON mp.match_id=r.match_id AND mp.player_id=r.player_id
      JOIN players p ON p.id=r.player_id WHERE r.match_id=? ORDER BY mp.slot`)
      .bind(data.match_id).all();
    if (results.length !== 4) throw new ApiError(503, "missing_rating_snapshot");
    snapshot = { version: 2, minimum_games: model.provisional_games, players: results };
    if (!mmrPacketFits(results)) throw new ApiError(422, "lobby_packet_capacity");
  }
  const random = crypto.getRandomValues(new Uint8Array(8));
  snapshot.rating_season = seasonAt(Date.now());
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
  const snapshot = JSON.parse(row.snapshot);
  // The installed bot refreshes preparation one hour before expires_at.
  // Limit that preparation lease at the season boundary; keep the real database
  // receipt expiry unchanged so games in progress can still report afterwards.
  const next = SEASONS.find(s => s.no > (snapshot.rating_season ?? 0))?.from;
  const expires = next == null ? row.expires_at : Math.min(row.expires_at, Math.floor(next / 1000) + 3600);
  return { ...snapshot, version: snapshot.version === 2 ? 3 : 2, match_id: row.match_id,
    ticket: row.ticket, expires_at: expires, duplicate };
}

// This is a shared match capability, not cryptographic proof of player identity.
// Only the server-side receiver holds the collector credential.
export async function receiveReceipt(db, collector, data) {
  const country = countryObservation(data.country);
  const result = await receiveResult(db, collector, data);
  await recordCountry(db, collector, data, country);
  return result;
}

async function receiveResult(db, collector, data) {
  if (data.version === 5 || data.version === 6) return receiveTimeline(db, collector, data);
  if (data.version === 4) {
    const final = await persistFinalStatistics(db, collector, data);
    const result = await receiveResult(db, collector, { ticket: data.ticket, slot: data.slot, event: final.event });
    return { ...result, duplicate: final.duplicate };
  }
  // The picks card serves only W3Champions games the map never finished (w3c-link.js).
  if (data.version === 8 && data.event === "picks") return { ignored: true };
  if (data.version === 8) {
    const card = await receiveCard(db, collector, data);
    if (!card.complete || !card.event) return card;
    const result = await receiveResult(db, collector, { ticket: data.ticket, slot: data.slot, event: card.event });
    return { ...result, duplicate: card.duplicate };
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
