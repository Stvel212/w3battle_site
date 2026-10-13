import { digest } from "./http.js";
import { parseMmd } from "./mmd.js";

// Process only reports from a peer whose start receipt arrived. A departure can
// arrive after the draw because DNS delivery is unordered; its loss is retained.
export async function applyDepartures(db, session, sender) {
  const { results } = await db.prepare(`SELECT d.leaver_slot FROM ladder_departures d
    WHERE d.ticket=? AND d.sender_slot=? AND EXISTS(
      SELECT 1 FROM ladder_receipts r WHERE r.ticket=d.ticket
        AND r.slot=d.sender_slot AND r.event='s')`)
    .bind(session.ticket, sender).all();
  for (const { leaver_slot: slot } of results) {
    const ballot = parseMmd([`FlagP ${slot} loser`], slot, []);
    const hash = await digest(JSON.stringify(ballot));
    await db.batch([
      db.prepare(`INSERT INTO reports(match_id,player_id,result)
        SELECT p.match_id,p.player_id,'LOSS' FROM match_players p
        JOIN matches m ON m.id=p.match_id
        WHERE p.match_id=? AND p.slot=? AND m.status<>'validated'
          AND NOT EXISTS(SELECT 1 FROM mmd_ballots b WHERE b.match_id=p.match_id
            AND b.sender_slot=p.slot AND b.outcome='WIN')
        ON CONFLICT(match_id,player_id) DO NOTHING`).bind(session.match_id, slot),
      // Replace the absent player's terminal ballot, not any existing ballot.
      // A later matching self-report remains a duplicate, not a second loss.
      db.prepare(`INSERT INTO mmd_ballots(match_id,sender_slot,outcome,observations,void_reason,payload_hash)
        SELECT ?,?,'LOSS',?,NULL,? WHERE EXISTS(
          SELECT 1 FROM matches WHERE id=? AND status='pending')
        ON CONFLICT(match_id,sender_slot) DO NOTHING`)
        .bind(session.match_id, slot, JSON.stringify(ballot.observations), hash, session.match_id),
    ]);
  }
}
